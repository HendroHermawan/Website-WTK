import { createClient } from "@supabase/supabase-js";
import { buildWtkKnowledgeFallback, WTK_SYSTEM_PROMPT } from "@/lib/ai/wtk-concierge";

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://warnatimur.com").replace(/\/$/, "");

export function escapeTelegramHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

export async function sendTelegramMessage(
  text: string,
  chatIdOverride?: string
): Promise<boolean> {
  const token = (process.env.TELEGRAM_BOT_TOKEN || "").trim();
  const chatId = (chatIdOverride || process.env.TELEGRAM_CHAT_ID || "").trim();
  if (!token || !chatId) return false;

  const trimmed = text.length > 3800 ? `${text.slice(0, 3800)}\n...` : text;
  const res = await fetch(
    `https://api.telegram.org/bot${encodeURIComponent(token)}/sendMessage`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text: trimmed,
        parse_mode: "HTML",
        disable_web_page_preview: true,
      }),
      signal: AbortSignal.timeout(10000),
    }
  );
  return res.ok;
}

export async function sendTelegramDocumentUrl(
  fileUrl: string,
  caption: string,
  chatIdOverride?: string
): Promise<boolean> {
  const token = (process.env.TELEGRAM_BOT_TOKEN || "").trim();
  const chatId = (chatIdOverride || process.env.TELEGRAM_CHAT_ID || "").trim();
  if (!token || !chatId) return false;

  const res = await fetch(
    `https://api.telegram.org/bot${encodeURIComponent(token)}/sendDocument`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        document: fileUrl,
        caption,
      }),
      signal: AbortSignal.timeout(15000),
    }
  );
  return res.ok;
}

export interface RecentInquiry {
  id: string;
  full_name: string;
  email: string;
  company: string | null;
  services: string[] | null;
  project_brief: string;
  status: string | null;
  created_at: string;
}

export async function fetchRecentWebsiteInquiries(limit = 5): Promise<{
  total: number;
  recent: RecentInquiry[];
}> {
  const url = (process.env.NEXT_PUBLIC_SUPABASE_URL || "").trim();
  const key = (process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "").trim();
  const adminEmail = (process.env.SUPABASE_CMS_ADMIN_EMAIL || "").trim();
  const adminPassword = (process.env.SUPABASE_CMS_ADMIN_PASSWORD || "").trim();

  if (!url || !key) return { total: 0, recent: [] };

  try {
    const supabase = createClient(url, key, {
      auth: { persistSession: false, autoRefreshToken: false },
    });

    if (adminEmail && adminPassword) {
      await supabase.auth.signInWithPassword({
        email: adminEmail,
        password: adminPassword,
      });
    }

    const { data, count, error } = await supabase
      .from("inquiries")
      .select("id, full_name, email, company, services, project_brief, status, created_at", {
        count: "exact",
      })
      .order("created_at", { ascending: false })
      .limit(limit);

    if (error || !data) return { total: 0, recent: [] };
    return { total: count ?? data.length, recent: data as RecentInquiry[] };
  } catch {
    return { total: 0, recent: [] };
  }
}

export async function buildMorningDigestHtml(): Promise<string> {
  const nowWib = new Intl.DateTimeFormat("id-ID", {
    timeZone: "Asia/Jakarta",
    weekday: "long",
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date());

  const { total, recent } = await fetchRecentWebsiteInquiries(5);
  const last24h = recent.filter(
    (item) => Date.now() - new Date(item.created_at).getTime() <= 24 * 60 * 60 * 1000
  );

  const lines: string[] = [
    `<b>☀️ WTK MORNING BRIEFING (CLOUD 24/7)</b>`,
    `<i>${escapeTelegramHtml(nowWib)} · 08:00 WIB</i>`,
    "",
    `<b>📩 Inquiry Website (warnatimur.com):</b>`,
    `• Total masuk: <b>${total}</b> | 24 jam terakhir: <b>${last24h.length}</b>`,
  ];

  if (recent.length > 0) {
    lines.push("");
    lines.push("<b>Daftar Inquiry Terbaru:</b>");
    for (const item of recent.slice(0, 3)) {
      const comp = item.company ? ` (${escapeTelegramHtml(item.company)})` : "";
      const brief = escapeTelegramHtml(
        item.project_brief.replace(/\s+/g, " ").slice(0, 90)
      );
      lines.push(`• <b>${escapeTelegramHtml(item.full_name)}</b>${comp} — ${brief}`);
    }
  } else {
    lines.push("• Belum ada inquiry baru dari formulir website.");
  }

  lines.push(
    "",
    "<b>⚡ Pintasan Cepat Hari Ini:</b>",
    `• Admin CMS: ${SITE_URL}/admin`,
    `• Analytics: https://vercel.com/wtk5/website-wtk/analytics`,
    `• Ketik <code>/radar</code> untuk lihat target B2B, atau <code>/compro</code> untuk unduh Company Profile.`
  );

  return lines.join("\n");
}

export function buildB2bRadarHtml(): string {
  const nowWib = new Intl.DateTimeFormat("id-ID", {
    timeZone: "Asia/Jakarta",
    weekday: "long",
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date());

  return [
    `<b>🎯 WTK RADAR PROSPEK B2B (CLOUD 24/7)</b>`,
    `<i>${escapeTelegramHtml(nowWib)} · Domestik &amp; Mancanegara</i>`,
    "",
    "<b>🇮🇩 3 Target Domestik Prioritas:</b>",
    "1. <b>MIND ID / PT Antam Tbk / Bukit Asam</b> — Siklus Sustainability Report (ESG/GRI) &amp; Indonesia Miner 2027 (Mei).",
    "   👉 <a href=\"https://www.linkedin.com/search/results/people/?keywords=Corporate%20Communication%20Antam\">Cari VIP Antam di LinkedIn</a>",
    "2. <b>PT Pertamina Geothermal Energy (PGE)</b> — Film korporasi transisi energi &amp; IPA Convex 2027 (Mei, ICE BSD).",
    "   👉 <a href=\"https://www.linkedin.com/search/results/people/?keywords=Corporate%20Communication%20Pertamina%20Geothermal\">Cari VIP PGE di LinkedIn</a>",
    "3. <b>Amman Mineral / Harita Nickel / AlamTri</b> — Exhibition booth CON-MINE 2027 (Mei, JIExpo) &amp; dokumentasi site.",
    "   👉 <a href=\"https://www.linkedin.com/search/results/people/?keywords=Corporate%20Communication%20Amman%20Mineral\">Cari VIP Amman di LinkedIn</a>",
    "",
    "<b>🌏 3 Target Mancanegara (APAC &amp; Global):</b>",
    "4. <b>Global Mining OEMs (Australia/Jepang/Eropa)</b> — Butuh mitra booth lokal Jakarta untuk Mining Indonesia 2027 (Sep).",
    "5. <b>Investor Smelter &amp; Hilirisasi EV (SG/JP/EU)</b> — Fotografi industri, film fasilitas &amp; laporan ESG dwibahasa.",
    "6. <b>Eksibitor Internasional IPA Convex 2027</b> — Turnkey exhibition booth &amp; dokumentasi event berbahasa Inggris.",
    "",
    `📎 <b>Company Profile EN:</b> ${SITE_URL}/downloads/WTK-Company-Profile-2026-EN.pdf`,
  ].join("\n");
}

export async function generateCloudAiReply(userText: string): Promise<string> {
  const geminiKey =
    process.env.GEMINI_API_KEY?.trim() ||
    process.env.GOOGLE_GENERATIVE_AI_API_KEY?.trim();
  const gatewayKey =
    process.env.AI_GATEWAY_API_KEY?.trim() ||
    process.env.VERCEL_OIDC_TOKEN?.trim();

  const prompt = `Pak Hendro (Founder PT Warna Timur Kreasindo) mengirim perintah lewat Telegram: "${userText}". Berikan jawaban yang ringkas, langsung pakai, dan praktis dalam bahasa Indonesia (maksimal 180 kata). Jika diminta draf email/LinkedIn/proposal, langsung tuliskan draf siap copy-paste.`;

  if (geminiKey) {
    try {
      const res = await fetch(
        "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-goog-api-key": geminiKey,
          },
          body: JSON.stringify({
            system_instruction: { parts: [{ text: WTK_SYSTEM_PROMPT }] },
            contents: [{ role: "user", parts: [{ text: prompt }] }],
            generationConfig: { temperature: 0.5, maxOutputTokens: 600 },
          }),
          signal: AbortSignal.timeout(15000),
        }
      );
      if (res.ok) {
        const data = (await res.json()) as {
          candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
        };
        const text = data.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
        if (text) return escapeTelegramHtml(text);
      }
    } catch {
      // Fallback below
    }
  } else if (gatewayKey) {
    try {
      const res = await fetch("https://ai-gateway.vercel.sh/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${gatewayKey}`,
        },
        body: JSON.stringify({
          model: "google/gemini-2.5-flash",
          temperature: 0.5,
          max_tokens: 500,
          messages: [
            { role: "system", content: WTK_SYSTEM_PROMPT },
            { role: "user", content: prompt },
          ],
        }),
        signal: AbortSignal.timeout(12000),
      });
      if (res.ok) {
        const data = (await res.json()) as {
          choices?: Array<{ message?: { content?: string } }>;
        };
        const text = data.choices?.[0]?.message?.content?.trim();
        if (text) return escapeTelegramHtml(text);
      }
    } catch {
      // Fallback below
    }
  }

  const fb = buildWtkKnowledgeFallback(userText, "id");
  return `${escapeTelegramHtml(fb.reply.replace(/\*\*/g, ""))}\n\n<i>Tip: Ketik /help untuk melihat daftar perintah cepat Cloud 24/7.</i>`;
}
