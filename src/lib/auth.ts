import crypto from "node:crypto";
import type { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

const MAX_FAILED_ATTEMPTS = 5;
const LOCKOUT_WINDOW_MS = 15 * 60 * 1000;
const BASE32_ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";

interface AttemptState {
  count: number;
  resetAt: number;
}

const failedAttempts = new Map<string, AttemptState>();

function timingSafeEqualString(a: string, b: string): boolean {
  const hashA = crypto.createHash("sha256").update(a, "utf8").digest();
  const hashB = crypto.createHash("sha256").update(b, "utf8").digest();
  return crypto.timingSafeEqual(hashA, hashB);
}

function decodeBase32(input: string): Buffer {
  const clean = input.toUpperCase().replace(/[^A-Z2-7]/g, "");
  let bits = 0;
  let value = 0;
  const output: number[] = [];

  for (const char of clean) {
    const idx = BASE32_ALPHABET.indexOf(char);
    if (idx === -1) continue;
    value = (value << 5) | idx;
    bits += 5;
    if (bits >= 8) {
      output.push((value >>> (bits - 8)) & 0xff);
      bits -= 8;
    }
  }
  return Buffer.from(output);
}

function generateTotp(secretBase32: string, stepOffset = 0): string {
  const key = decodeBase32(secretBase32);
  const counter = Math.floor(Date.now() / 30000) + stepOffset;
  const buf = Buffer.alloc(8);
  buf.writeUInt32BE(Math.floor(counter / 0x100000000), 0);
  buf.writeUInt32BE(counter >>> 0, 4);
  const hmac = crypto.createHmac("sha1", key).update(buf).digest();
  const offset = hmac[hmac.length - 1] & 0x0f;
  const code =
    ((hmac[offset] & 0x7f) << 24) |
    ((hmac[offset + 1] & 0xff) << 16) |
    ((hmac[offset + 2] & 0xff) << 8) |
    (hmac[offset + 3] & 0xff);
  return String(code % 1_000_000).padStart(6, "0");
}

function verifyTotp(secretBase32: string, token: string): boolean {
  const normalized = token.replace(/\s+/g, "");
  if (!/^\d{6}$/.test(normalized)) return false;
  // Allow ±1 time step (30s drift) using timing-safe comparison.
  for (const offset of [-1, 0, 1]) {
    if (timingSafeEqualString(normalized, generateTotp(secretBase32, offset))) {
      return true;
    }
  }
  return false;
}

function getClientKey(req: { headers?: Record<string, string | string[] | undefined> } | undefined): string {
  const fwd = req?.headers?.["x-forwarded-for"];
  const raw = Array.isArray(fwd) ? fwd[0] : fwd;
  return (raw?.split(",")[0] ?? "unknown").trim() || "unknown";
}

function isLockedOut(key: string): boolean {
  const entry = failedAttempts.get(key);
  if (!entry) return false;
  if (Date.now() > entry.resetAt) {
    failedAttempts.delete(key);
    return false;
  }
  return entry.count >= MAX_FAILED_ATTEMPTS;
}

function recordFailure(key: string): void {
  const now = Date.now();
  const entry = failedAttempts.get(key);
  if (!entry || now > entry.resetAt) {
    failedAttempts.set(key, { count: 1, resetAt: now + LOCKOUT_WINDOW_MS });
    return;
  }
  entry.count += 1;
}

const isProduction = process.env.NODE_ENV === "production";

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "M2 Admin Portal",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
        totp: { label: "Authenticator Code", type: "text" },
      },
      async authorize(credentials, req) {
        const expectedPassword = process.env.ADMIN_PASSWORD;
        const expectedEmail = process.env.ADMIN_EMAIL;
        const totpSecret = process.env.ADMIN_TOTP_SECRET;

        const providedPassword = credentials?.password;
        const providedEmail = credentials?.email?.trim().toLowerCase() ?? "";
        const providedTotp = credentials?.totp ?? "";

        // Fail closed when ADMIN_PASSWORD is not configured or too weak.
        if (
          !expectedPassword ||
          expectedPassword.length < 8 ||
          typeof providedPassword !== "string" ||
          providedPassword.length === 0
        ) {
          return null;
        }

        const clientKey = getClientKey(req);
        if (isLockedOut(clientKey)) {
          return null;
        }

        // Enforce ADMIN_EMAIL when configured.
        if (expectedEmail && !timingSafeEqualString(providedEmail, expectedEmail.trim().toLowerCase())) {
          recordFailure(clientKey);
          return null;
        }

        if (!timingSafeEqualString(providedPassword, expectedPassword)) {
          recordFailure(clientKey);
          return null;
        }

        // Enforce RFC 6238 TOTP authenticator app 2FA when ADMIN_TOTP_SECRET is configured.
        if (totpSecret && !verifyTotp(totpSecret, providedTotp)) {
          recordFailure(clientKey);
          return null;
        }

        failedAttempts.delete(clientKey);
        return {
          id: "m2-admin",
          name: "M2 Admin",
          email: expectedEmail || undefined,
        };
      },
    }),
  ],
  session: {
    strategy: "jwt",
    maxAge: 8 * 60 * 60, // 8 hours
  },
  cookies: {
    sessionToken: {
      name: isProduction ? "__Secure-next-auth.session-token" : "next-auth.session-token",
      options: {
        httpOnly: true,
        sameSite: "lax",
        path: "/",
        secure: isProduction,
      },
    },
  },
  secret: process.env.NEXTAUTH_SECRET,
  pages: {
    signIn: "/login",
  },
};
