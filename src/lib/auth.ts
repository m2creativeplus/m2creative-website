import crypto from "node:crypto";
import type { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

const MAX_FAILED_ATTEMPTS = 5;
const LOCKOUT_WINDOW_MS = 15 * 60 * 1000;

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

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "M2 Admin Portal",
      credentials: {
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials, req) {
        const expected = process.env.ADMIN_PASSWORD;
        const provided = credentials?.password;

        // Fail closed when ADMIN_PASSWORD is not configured or empty.
        if (!expected || expected.length < 8 || typeof provided !== "string" || provided.length === 0) {
          return null;
        }

        const clientKey = getClientKey(req);
        if (isLockedOut(clientKey)) {
          return null;
        }

        if (timingSafeEqualString(provided, expected)) {
          failedAttempts.delete(clientKey);
          return { id: "m2-admin", name: "M2 Admin" };
        }

        recordFailure(clientKey);
        return null;
      },
    }),
  ],
  session: {
    strategy: "jwt",
    maxAge: 8 * 60 * 60, // 8 hours
  },
  secret: process.env.NEXTAUTH_SECRET,
  pages: {
    signIn: "/login",
  },
};
