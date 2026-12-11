import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const firstName = String(body.firstName || "").trim();
    const lastName = String(body.lastName || "").trim();
    const email = String(body.email || "").trim();
    const phone = String(body.phone || "").trim();
    const subject = String(body.subject || "General Inquiry").trim();
    const message = String(body.message || "").trim();

    if (!firstName || !lastName || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !message) {
      return NextResponse.json({ ok: false, error: "Please provide valid required fields." }, { status: 400 });
    }

    const inquiryId = `M2-INQ-${Date.now()}`;
    const webhookUrl = process.env.N8N_CONTACT_WEBHOOK_URL;
    if (webhookUrl) {
      await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ inquiryId, firstName, lastName, email, phone, subject, message, receivedAt: new Date().toISOString() }),
      }).catch(() => {});
    }

    return NextResponse.json({ ok: true, inquiryId });
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request payload." }, { status: 400 });
  }
}
