import { NextResponse } from "next/server";
import { z } from "zod";
import {
  buildWtkKnowledgeFallback,
  WTK_SYSTEM_PROMPT,
  type ConciergeLocale,
  type ConciergeMessage,
} from "@/lib/ai/wtk-concierge";
import {
  checkRateLimit,
  getClientIp,
  recordRateLimitHit,
} from "@/lib/security/rate-limit";

const CONCIERGE_MAX_REQUESTS = 20;
const CONCIERGE_WINDOW_MS = 10 * 60 * 1000; // 10 minutes

const conciergeRequestSchema = z.object({
  locale: z.enum(["id", "en"]).default("id"),
  messages: z
    .array(
      z.object({
        role: z.enum(["user", "assistant"]),
        content: z.string().trim().min(1).max(1500),
      })
    )
    .min(1)
    .max(12),
});

async function callGeminiDirect(
  messages: ConciergeMessage[],
  locale: ConciergeLocale,
  apiKey: string
): Promise<string | null> {
  const contents = messages.map((m) => ({
    role: m.role === "assistant" ? "model" : "user",
    parts: [{ text: m.content }],
  }));

  const response = await fetch(
    "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": apiKey,
      },
      body: JSON.stringify({
        system_instruction: {
          parts: [
            {
              text: `${WTK_SYSTEM_PROMPT}\nPreferred default language if ambiguous: ${locale === "en" ? "English" : "Indonesian"}.`,
            },
          ],
        },
        contents,
        generationConfig: {
          temperature: 0.4,
          maxOutputTokens: 500,
        },
      }),
      signal: AbortSignal.timeout(15000),
    }
  );

  if (!response.ok) return null;
  const data = (await response.json()) as {
    candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
  };
  const text = data.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
  return text || null;
}

async function callVercelAiGateway(
  messages: ConciergeMessage[],
  locale: ConciergeLocale,
  apiKey: string
): Promise<string | null> {
  const response = await fetch(
    "https://ai-gateway.vercel.sh/v1/chat/completions",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        temperature: 0.4,
        max_tokens: 450,
        messages: [
          {
            role: "system",
            content: `${WTK_SYSTEM_PROMPT}\nPreferred default language if ambiguous: ${locale === "en" ? "English" : "Indonesian"}.`,
          },
          ...messages.map((m) => ({ role: m.role, content: m.content })),
        ],
      }),
      signal: AbortSignal.timeout(12000),
    }
  );

  if (!response.ok) return null;
  const data = (await response.json()) as {
    choices?: Array<{ message?: { content?: string } }>;
  };
  const text = data.choices?.[0]?.message?.content?.trim();
  return text || null;
}

export async function POST(request: Request) {
  const rateKey = `concierge:${getClientIp(request)}`;
  const rate = checkRateLimit(
    rateKey,
    CONCIERGE_MAX_REQUESTS,
    CONCIERGE_WINDOW_MS
  );
  if (!rate.allowed) {
    return NextResponse.json(
      {
        error:
          "Terlalu banyak pesan dalam waktu singkat. Silakan tunggu beberapa menit atau hubungi WhatsApp kami di +62 813-8433-3404.",
      },
      {
        status: 429,
        headers: { "Retry-After": String(rate.retryAfterSeconds) },
      }
    );
  }

  try {
    const raw = await request.json();
    const parsed = conciergeRequestSchema.safeParse(raw);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Format pesan tidak valid." },
        { status: 400 }
      );
    }

    recordRateLimitHit(rateKey, CONCIERGE_WINDOW_MS);

    const { locale, messages } = parsed.data;
    const latestUserMessage =
      [...messages].reverse().find((m) => m.role === "user")?.content || "";

    const fallback = buildWtkKnowledgeFallback(latestUserMessage, locale);

    const geminiKey =
      process.env.GEMINI_API_KEY?.trim() ||
      process.env.GOOGLE_GENERATIVE_AI_API_KEY?.trim();
    const gatewayKey =
      process.env.AI_GATEWAY_API_KEY?.trim() ||
      process.env.VERCEL_OIDC_TOKEN?.trim();

    if (geminiKey) {
      try {
        const reply = await callGeminiDirect(messages, locale, geminiKey);
        if (reply) {
          return NextResponse.json({
            reply,
            suggestedAction: fallback.suggestedAction,
            links: fallback.links,
            source: "gemini",
          });
        }
      } catch {
        // Gracefully fall back to built-in WTK knowledge engine
      }
    } else if (gatewayKey) {
      try {
        const reply = await callVercelAiGateway(messages, locale, gatewayKey);
        if (reply) {
          return NextResponse.json({
            reply,
            suggestedAction: fallback.suggestedAction,
            links: fallback.links,
            source: "ai-gateway",
          });
        }
      } catch {
        // Gracefully fall back to built-in WTK knowledge engine
      }
    }

    return NextResponse.json(fallback);
  } catch {
    return NextResponse.json(
      { error: "Terjadi kesalahan saat memproses pesan Anda." },
      { status: 500 }
    );
  }
}
