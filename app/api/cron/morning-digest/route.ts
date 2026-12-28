import { NextResponse } from "next/server";
import {
  buildMorningDigestHtml,
  sendTelegramMessage,
} from "@/lib/telegram/wtk-cloud-bot";

function isAuthorizedCron(request: Request): boolean {
  const secret = (process.env.CRON_SECRET || "").trim();
  if (!secret) return false;
  const authHeader = request.headers.get("authorization") || "";
  return authHeader === `Bearer ${secret}`;
}

export async function GET(request: Request) {
  if (!isAuthorizedCron(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const html = await buildMorningDigestHtml();
  const sent = await sendTelegramMessage(html);

  return NextResponse.json({
    ok: sent,
    job: "wtk-morning-digest",
    sentAt: new Date().toISOString(),
  });
}
