import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import fs from "node:fs/promises";
import path from "node:path";
import { authOptions } from "@/lib/auth";

interface InquiryRecord {
  inquiryId: string;
  name: string;
  organization: string;
  email: string;
  phone: string;
  country: string;
  subject: string;
  message: string;
  receivedAt: string;
  forwarded: boolean;
}

const RATE_LIMIT_MAX = 5;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const contactHits = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = contactHits.get(ip);
  if (!entry || now > entry.resetAt) {
    contactHits.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return true;
  }
  if (entry.count >= RATE_LIMIT_MAX) {
    return false;
  }
  entry.count += 1;
  return true;
}

function getInquiryLogPath(): string {
  const custom = process.env.M2_INQUIRY_LOG_PATH;
  if (custom) return custom;
  return path.join(process.cwd(), ".data", "inquiries.jsonl");
}

async function appendInquiry(record: InquiryRecord): Promise<boolean> {
  // Never write PII into world-accessible /tmp; persist only to configured path or local .data/.
  const target = getInquiryLogPath();
  try {
    await fs.mkdir(path.dirname(target), { recursive: true, mode: 0o700 });
    await fs.appendFile(target, `${JSON.stringify(record)}\n`, { encoding: "utf8", mode: 0o600 });
    return true;
  } catch {
    return false;
  }
}

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json(
      { ok: false, error: "Unauthorized" },
      { status: 401, headers: { "Cache-Control": "no-store" } }
    );
  }

  try {
    const raw = await fs.readFile(getInquiryLogPath(), "utf8");
    const items = raw
      .split("\n")
      .filter(Boolean)
      .map((line) => JSON.parse(line) as InquiryRecord)
      .reverse()
      .slice(0, 50);
    return NextResponse.json(
      { ok: true, inquiries: items },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch {
    return NextResponse.json(
      { ok: true, inquiries: [] },
      { headers: { "Cache-Control": "no-store" } }
    );
  }
}

export async function POST(req: NextRequest) {
  const clientIp = (req.headers.get("x-forwarded-for")?.split(",")[0] ?? "unknown").trim() || "unknown";
  if (!checkRateLimit(clientIp)) {
    return NextResponse.json(
      { ok: false, error: "Too many submissions. Please wait a few minutes and try again." },
      { status: 429 }
    );
  }

  try {
    const body = await req.json();
    const firstName = String(body.firstName || "").trim().slice(0, 100);
    const lastName = String(body.lastName || "").trim().slice(0, 100);
    const fullName = String(body.name || `${firstName} ${lastName}`).trim().slice(0, 200);
    const organization = String(body.organization || "").trim().slice(0, 200);
    const email = String(body.email || "").trim().slice(0, 254);
    const phone = String(body.phone || "").trim().slice(0, 40);
    const country = String(body.country || "").trim().slice(0, 100);
    const subject = String(body.interest || body.subject || "General Inquiry").trim().slice(0, 150);
    const message = String(body.message || "").trim().slice(0, 5000);

    if (!fullName || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || message.length < 10) {
      return NextResponse.json(
        {
          ok: false,
          error: "Please provide your name, a valid email address, and a message (at least 10 characters).",
        },
        { status: 400 }
      );
    }

    const inquiryId = `M2-INQ-${Date.now()}`;
    const receivedAt = new Date().toISOString();
    let forwarded = false;

    const webhookUrl = process.env.N8N_CONTACT_WEBHOOK_URL;
    if (webhookUrl) {
      try {
        const res = await fetch(webhookUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            inquiryId,
            name: fullName,
            organization,
            email,
            phone,
            country,
            subject,
            message,
            receivedAt,
          }),
          signal: AbortSignal.timeout(5000),
        });
        forwarded = res.ok;
      } catch {
        forwarded = false;
      }
    }

    const stored = await appendInquiry({
      inquiryId,
      name: fullName,
      organization,
      email,
      phone,
      country,
      subject,
      message,
      receivedAt,
      forwarded,
    });

    // Fail loudly rather than silently dropping a lead.
    if (!forwarded && !stored) {
      return NextResponse.json(
        {
          ok: false,
          error: "We could not record your inquiry right now. Please email consulting@m2creativeconsultancy.com directly.",
        },
        { status: 503 }
      );
    }

    return NextResponse.json({
      ok: true,
      inquiryId,
      stored,
      forwarded,
      receivedAt,
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
