import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    status: "ok",
    service: "m2creative-website",
    timestamp: new Date().toISOString(),
  });
}
