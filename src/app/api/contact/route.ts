import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import fs from "node:fs/promises";
import path from "node:path";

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

function getInquiryLogPath(): string {
  const custom = process.env.M2_INQUIRY_LOG_PATH;
  if (custom) return custom;
  return path.join(process.cwd(), ".data", "inquiries.jsonl");
}

async function appendInquiry(record: InquiryRecord): Promise<boolean> {
  const candidates = [getInquiryLogPath(), "/tmp/m2_inquiries.jsonl"];
  for (const target of candidates) {
    try {
      await fs.mkdir(path.dirname(target), { recursive: true });
      await fs.appendFile(target, `${JSON.stringify(record)}\n`, "utf8");
      return true;
    } catch {
      // Try next fallback location
    }
  }
  return false;
}

export async function GET() {
  const session = await getServerSession();
  if (!session) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  const candidates = [getInquiryLogPath(), "/tmp/m2_inquiries.jsonl"];
  for (const target of candidates) {
    try {
      const raw = await fs.readFile(target, "utf8");
      const items = raw
        .split("\n")
        .filter(Boolean)
        .map((line) => JSON.parse(line) as InquiryRecord)
        .reverse()
        .slice(0, 50);
      return NextResponse.json({ ok: true, inquiries: items });
    } catch {
      // Try next fallback
    }
  }

  return NextResponse.json({ ok: true, inquiries: [] });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const firstName = String(body.firstName || "").trim();
    const lastName = String(body.lastName || "").trim();
    const fullName = String(body.name || `${firstName} ${lastName}`).trim();
    const organization = String(body.organization || "").trim();
    const email = String(body.email || "").trim();
    const phone = String(body.phone || "").trim();
    const country = String(body.country || "").trim();
    const subject = String(body.interest || body.subject || "General Inquiry").trim();
    const message = String(body.message || "").trim();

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
