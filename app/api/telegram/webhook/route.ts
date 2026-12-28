import { NextResponse } from "next/server";
import {
  buildB2bRadarHtml,
  buildMorningDigestHtml,
  escapeTelegramHtml,
  fetchRecentWebsiteInquiries,
  generateCloudAiReply,
  sendTelegramDocumentUrl,
  sendTelegramMessage,
} from "@/lib/telegram/wtk-cloud-bot";

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://warnatimur.com").replace(/\/$/, "");

interface TelegramUpdate {
  message?: {
    chat?: { id?: number | string };
    text?: string;
  };
}

export async function POST(request: Request) {
  const expectedSecret = (process.env.TELEGRAM_WEBHOOK_SECRET || "").trim();
  if (expectedSecret) {
    const incomingSecret = request.headers.get("x-telegram-bot-api-secret-token") || "";
    if (incomingSecret !== expectedSecret) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
  }

  try {
    const update = (await request.json()) as TelegramUpdate;
    const chatId = String(update?.message?.chat?.id ?? "");
    const allowedChatId = (process.env.TELEGRAM_CHAT_ID || "").trim();

    if (!chatId || !allowedChatId || chatId !== allowedChatId) {
      // Silently ignore unauthorized chats so Telegram stops retrying
      return NextResponse.json({ ok: true, ignored: true });
    }

    const text = (update?.message?.text || "").trim();
    if (!text) {
      return NextResponse.json({ ok: true });
    }

    // 1. /start or /help
    if (/^\/(start|help)\b/i.test(text)) {
      await sendTelegramMessage(
        [
          "<b>⚡ WTK Personal Assistant — CLOUD 24/7 AKTIF!</b>",
          "<i>Berjalan langsung di server Vercel — tetap aktif meski PC Bapak mati.</i>",
          "",
          "<b>Perintah Instan (&lt;2 detik):</b>",
          "• <code>/briefing</code> — Ringkasan pagi &amp; inquiry terbaru website",
          "• <code>/inquiry</code> — Cek 5 Project Brief terakhir dari warnatimur.com",
          "• <code>/radar</code> — Radar Prospek B2B Domestik &amp; Mancanegara",
          "• <code>/logo</code> — Kirim paket Logo &amp; Logogram WTK (PNG)",
          "• <code>/compro</code> — Kirim Company Profile WTK 2026 (PDF)",
          "",
          "<b>Jadwal Otomatis 24/7 (Cloud):</b>",
          "• Senin–Jumat <b>08:00 WIB</b> — Morning Briefing",
          "• Senin &amp; Kamis <b>09:00 WIB</b> — Radar Prospek B2B",
          "• <b>Real-time</b> — Notifikasi setiap Project Brief baru di warnatimur.com",
        ].join("\n"),
        chatId
      );
      return NextResponse.json({ ok: true });
    }

    // 2. Logo / Logogram
    if (/^\/logo\b/i.test(text) || /\b(logo|logogram)\b/i.test(text)) {
      await Promise.all([
        sendTelegramDocumentUrl(
          `${SITE_URL}/favicon-192x192.png`,
          "Logogram WTK (192x192 PNG)",
          chatId
        ),
        sendTelegramDocumentUrl(
          `${SITE_URL}/images/wtk/logo/wtk-logo-fc.png`,
          "Logo WTK — Full Color (PNG Resolusi Asli)",
          chatId
        ),
        sendTelegramDocumentUrl(
          `${SITE_URL}/images/wtk/logo/wtk-logo-white-letter.png`,
          "Logo WTK — White Letter (PNG Resolusi Asli)",
          chatId
        ),
      ]);
      return NextResponse.json({ ok: true });
    }

    // 3. Company Profile PDF
    if (/^\/compro\b/i.test(text) || /(compro|company\s*profile|profil\s*perusahaan)/i.test(text)) {
      await sendTelegramDocumentUrl(
        `${SITE_URL}/downloads/WTK-Company-Profile-2026-EN.pdf`,
        "PT Warna Timur Kreasindo — Company Profile 2026 (EN)",
        chatId
      );
      return NextResponse.json({ ok: true });
    }

    // 4. Morning Briefing
    if (/^\/briefing\b/i.test(text) || /briefing/i.test(text)) {
      const html = await buildMorningDigestHtml();
      await sendTelegramMessage(html, chatId);
      return NextResponse.json({ ok: true });
    }

    // 5. Latest Website Inquiries
    if (/^\/inquiry\b/i.test(text) || /(inquiry|inquiries|project\s*brief|klien\s*masuk)/i.test(text)) {
      const { total, recent } = await fetchRecentWebsiteInquiries(5);
      if (recent.length === 0) {
        await sendTelegramMessage(
          `<b>📩 Inquiry Website (warnatimur.com)</b>\nTotal: <b>${total}</b>\nBelum ada inquiry terbaru.`,
          chatId
        );
      } else {
        const lines = [
          `<b>📩 5 Inquiry Terbaru — warnatimur.com</b> (Total: ${total})`,
          "",
        ];
        for (const item of recent) {
          const dt = new Intl.DateTimeFormat("id-ID", {
            timeZone: "Asia/Jakarta",
            day: "numeric",
            month: "short",
            hour: "2-digit",
            minute: "2-digit",
          }).format(new Date(item.created_at));
          const comp = item.company ? ` · ${escapeTelegramHtml(item.company)}` : "";
          const brief = escapeTelegramHtml(
            item.project_brief.replace(/\s+/g, " ").slice(0, 120)
          );
          lines.push(
            `• <b>${escapeTelegramHtml(item.full_name)}</b>${comp} (${dt} WIB)\n  <i>${escapeTelegramHtml(item.email)}</i>\n  ${brief}`
          );
        }
        await sendTelegramMessage(lines.join("\n"), chatId);
      }
      return NextResponse.json({ ok: true });
    }

    // 6. B2B Prospecting Radar
    if (/^\/radar\b/i.test(text) || /(radar|prospek|prospect)/i.test(text)) {
      await sendTelegramMessage(buildB2bRadarHtml(), chatId);
      return NextResponse.json({ ok: true });
    }

    // 7. General AI / WTK Knowledge Reply (24/7 Cloud)
    const reply = await generateCloudAiReply(text);
    await sendTelegramMessage(reply, chatId);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Telegram webhook error:", err);
    return NextResponse.json({ ok: true });
  }
}
