import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { inquirySchema } from "@/lib/validation/cms";
import { createSupabasePublicClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import {
  readLocalCmsStore,
  writeLocalCmsStore,
} from "@/lib/cms/local-store";
import {
  checkRateLimit,
  getClientIp,
  recordRateLimitHit,
} from "@/lib/security/rate-limit";

const INQUIRY_MAX_SUBMISSIONS = 5;
const INQUIRY_WINDOW_MS = 60 * 60 * 1000; // 1 hour

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

async function sendInquiryEmail(data: {
  fullName: string;
  email: string;
  company: string;
  services: string[];
  projectBrief: string;
}): Promise<boolean> {
  const user = (process.env.SMTP_USER || "hello@warnatimur.com").trim();
  const pass = (process.env.SMTP_PASS || "").trim();
  if (!user || !pass) {
    return false;
  }

  const host = (process.env.SMTP_HOST || "smtp.hostinger.com").trim();
  const port = Number(process.env.SMTP_PORT || "465");
  const to = (process.env.INQUIRY_TO_EMAIL || user).trim();

  const transporter = nodemailer.createTransport({
    name: "warnatimur.com",
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
  });

  const servicesHtml =
    data.services.length > 0
      ? data.services.map((s) => escapeHtml(s)).join(", ")
      : "—";

  const replySubject = encodeURIComponent(
    `Re: Permintaan Proyek — ${data.fullName}`
  );

  const html = `
    <div style="font-family: Arial, sans-serif; color: #171717; max-width: 600px; line-height: 1.6;">
      <div style="background: #141413; color: #F7F5EF; padding: 20px 24px; border-radius: 12px 12px 0 0;">
        <p style="margin: 0; font-size: 11px; letter-spacing: 1.5px; color: #D9FF45; text-transform: uppercase;">
          Website Inquiry · warnatimur.com
        </p>
        <h2 style="margin: 8px 0 0; font-size: 20px;">Permintaan Proyek Baru</h2>
      </div>
      <div style="border: 1px solid #DFDDD5; border-top: 0; padding: 24px; border-radius: 0 0 12px 12px; background: #FFFFFF;">
        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          <tr><td style="padding: 8px 0; color: #787771; width: 150px;">Nama Lengkap</td><td style="padding: 8px 0; font-weight: 600;">${escapeHtml(data.fullName)}</td></tr>
          <tr><td style="padding: 8px 0; color: #787771;">Email</td><td style="padding: 8px 0;"><a href="mailto:${escapeHtml(data.email)}?subject=${replySubject}">${escapeHtml(data.email)}</a></td></tr>
          <tr><td style="padding: 8px 0; color: #787771;">Perusahaan</td><td style="padding: 8px 0;">${escapeHtml(data.company || "—")}</td></tr>
          <tr><td style="padding: 8px 0; color: #787771;">Layanan</td><td style="padding: 8px 0;">${servicesHtml}</td></tr>
        </table>
        <hr style="border: 0; border-top: 1px solid #E8E7E1; margin: 18px 0;" />
        <p style="margin: 0 0 8px; font-size: 12px; color: #787771; text-transform: uppercase; letter-spacing: 1px;">Ringkasan Proyek</p>
        <p style="margin: 0; white-space: pre-wrap; font-size: 14px; background: #F7F5EF; padding: 14px 16px; border-radius: 8px;">${escapeHtml(data.projectBrief)}</p>
        <p style="margin: 20px 0 0;">
          <a href="mailto:${escapeHtml(data.email)}?subject=${replySubject}" style="display: inline-block; background: #141413; color: #F7F5EF; text-decoration: none; padding: 10px 18px; border-radius: 999px; font-size: 13px; font-weight: 600;">
            Balas ke ${escapeHtml(data.fullName)}
          </a>
        </p>
      </div>
    </div>
  `;

  const domain = user.includes("@") ? user.split("@")[1] : "warnatimur.com";
  const uniqueId = `inquiry-${Date.now()}-${Math.random().toString(36).slice(2, 8)}@${domain}`;

  await transporter.sendMail({
    from: `"Warna Timur Kreasindo" <${user}>`,
    to,
    messageId: `<${uniqueId}>`,
    subject: `Permintaan Proyek Baru — ${data.fullName}${data.company ? ` (${data.company})` : ""}`,
    text: `Permintaan Proyek Baru dari warnatimur.com\n\nNama: ${data.fullName}\nEmail: ${data.email}\nPerusahaan: ${data.company || "-"}\nLayanan: ${data.services.join(", ") || "-"}\n\nRingkasan Proyek:\n${data.projectBrief}`,
    html,
  });

  return true;
}

async function sendTelegramInquiryNotification(data: {
  fullName: string;
  email: string;
  company: string;
  services: string[];
  projectBrief: string;
}): Promise<boolean> {
  const token = (process.env.TELEGRAM_BOT_TOKEN || "").trim();
  const chatId = (process.env.TELEGRAM_CHAT_ID || "").trim();
  if (!token || !chatId) return false;

  const servicesText =
    data.services.length > 0 ? data.services.map(escapeHtml).join(", ") : "-";
  const briefSnippet = escapeHtml(
    data.projectBrief.length > 900
      ? `${data.projectBrief.slice(0, 900)}...`
      : data.projectBrief
  );

  const text = [
    "<b>📩 PROJECT BRIEF BARU — warnatimur.com</b>",
    "",
    `<b>Nama:</b> ${escapeHtml(data.fullName)}`,
    `<b>Perusahaan:</b> ${escapeHtml(data.company || "-")}`,
    `<b>Email:</b> ${escapeHtml(data.email)}`,
    `<b>Layanan:</b> ${servicesText}`,
    "",
    `<b>Ringkasan Proyek:</b>`,
    briefSnippet,
  ].join("\n");

  const res = await fetch(
    `https://api.telegram.org/bot${encodeURIComponent(token)}/sendMessage`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text,
        parse_mode: "HTML",
      }),
      signal: AbortSignal.timeout(8000),
    }
  );
  return res.ok;
}

export async function POST(request: Request) {
  const rateKey = `inquiry:${getClientIp(request)}`;
  const rate = checkRateLimit(rateKey, INQUIRY_MAX_SUBMISSIONS, INQUIRY_WINDOW_MS);
  if (!rate.allowed) {
    return NextResponse.json(
      {
        error:
          "Terlalu banyak permintaan dalam waktu singkat. Silakan coba lagi nanti atau hubungi kami via WhatsApp.",
      },
      {
        status: 429,
        headers: { "Retry-After": String(rate.retryAfterSeconds) },
      }
    );
  }

  try {
    const body = await request.json();
    const parsed = inquirySchema.safeParse(body);

    if (!parsed.success) {
      const fieldErrors = parsed.error.flatten().fieldErrors;
      const firstMessage =
        Object.values(fieldErrors).flat().find(Boolean) ??
        "Mohon periksa kembali isian formulir Anda.";
      return NextResponse.json(
        {
          error: firstMessage,
          details: fieldErrors,
        },
        { status: 400 }
      );
    }

    // Honeypot check
    if (parsed.data.website && parsed.data.website.length > 0) {
      return NextResponse.json({ ok: true, mode: "filtered" }, { status: 200 });
    }

    recordRateLimitHit(rateKey, INQUIRY_WINDOW_MS);

    // 1. Send email notification via Hostinger SMTP & Telegram alert in parallel
    let emailSent = false;
    let telegramSent = false;
    const [emailResult, telegramResult] = await Promise.allSettled([
      sendInquiryEmail({
        fullName: parsed.data.fullName,
        email: parsed.data.email,
        company: parsed.data.company,
        services: parsed.data.services,
        projectBrief: parsed.data.projectBrief,
      }),
      sendTelegramInquiryNotification({
        fullName: parsed.data.fullName,
        email: parsed.data.email,
        company: parsed.data.company,
        services: parsed.data.services,
        projectBrief: parsed.data.projectBrief,
      }),
    ]);

    if (emailResult.status === "fulfilled") {
      emailSent = emailResult.value;
    } else {
      console.error("SMTP inquiry email failed:", emailResult.reason);
    }
    if (telegramResult.status === "fulfilled") {
      telegramSent = telegramResult.value;
    } else {
      console.error("Telegram inquiry alert failed:", telegramResult.reason);
    }

    // 2. Save to Supabase or Local/Blob CMS store
    if (!isSupabaseConfigured()) {
      try {
        const store = await readLocalCmsStore();
        store.inquiries = [
          {
            id: `inq-${Date.now()}`,
            fullName: parsed.data.fullName,
            email: parsed.data.email,
            company: parsed.data.company,
            services: parsed.data.services,
            projectBrief: parsed.data.projectBrief,
            status: "new",
            createdAt: new Date().toISOString(),
          },
          ...store.inquiries,
        ];
        await writeLocalCmsStore(store);
      } catch {
        // Ignore read-only FS error
      }

      return NextResponse.json(
        {
          ok: true,
          mode: emailSent ? "smtp" : "local",
          emailSent,
          message: "Inquiry saved successfully.",
        },
        { status: 201 }
      );
    }

    const supabase = createSupabasePublicClient();
    if (!supabase) {
      return NextResponse.json(
        { ok: true, mode: emailSent ? "smtp" : "demo", emailSent },
        { status: 200 }
      );
    }

    const { error } = await supabase.from("inquiries").insert({
      full_name: parsed.data.fullName,
      email: parsed.data.email,
      company: parsed.data.company,
      services: parsed.data.services,
      project_brief: parsed.data.projectBrief,
      status: "new",
    });

    if (error && !emailSent && !telegramSent) {
      return NextResponse.json(
        { error: "Failed to save inquiry to database." },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { ok: true, mode: "supabase", emailSent, telegramSent },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Malformed request payload." },
      { status: 400 }
    );
  }
}
