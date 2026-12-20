/**
 * POST /api/classify — transcript → Gemini classification (Phase 3).
 * Body: { transcript: string, language: 'es'|'ca'|'en' }
 * Returns validated { category, urgency, summary }.
 * GEMINI_API_KEY lives only in the Vercel environment.
 */
import { applyCors, notConfigured, requirePost, type ProxyRequest, type ProxyResponse } from './_lib';

const CATEGORIES = ['wifi', 'printer', 'phishing', 'backup', 'other'];
const URGENCIES = ['low', 'medium', 'high'];
const MAX_TRANSCRIPT_CHARS = 2000;

function parseClassification(value: unknown): { category: string; urgency: string; summary: string } | null {
  if (typeof value !== 'object' || value === null) return null;
  const v = value as Record<string, unknown>;
  if (!CATEGORIES.includes(v.category as string)) return null;
  if (!URGENCIES.includes(v.urgency as string)) return null;
  if (typeof v.summary !== 'string' || !v.summary.trim()) return null;
  return { category: v.category as string, urgency: v.urgency as string, summary: v.summary.trim().slice(0, 280) };
}

export default async function handler(req: ProxyRequest, res: ProxyResponse): Promise<void> {
  if (applyCors(req, res)) return;
  if (!requirePost(req, res)) return;
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return notConfigured(res);

  const body = (typeof req.body === 'string' ? safeJson(req.body) : req.body) as
    | { transcript?: unknown; language?: unknown }
    | null;
  const transcript = typeof body?.transcript === 'string' ? body.transcript.trim() : '';
  const language = ['es', 'ca', 'en'].includes(body?.language as string) ? (body?.language as string) : 'es';
  if (!transcript || transcript.length > MAX_TRANSCRIPT_CHARS) {
    res.status(400).json({ error: 'invalid-transcript' });
    return;
  }

  const model = process.env.GEMINI_MODEL ?? 'gemini-3.5-flash-lite';
  const prompt = [
    'You classify IT support tickets for Ivan Tech Coach (Level 1-2 support, Tarragona).',
    `Reply with ONLY a JSON object: {"category": one of ${CATEGORIES.join('|')}, "urgency": one of ${URGENCIES.join('|')}, "summary": one short sentence in language "${language}"}.`,
    'Category guide: wifi=connectivity/router, printer=printing, phishing=suspicious email/security, backup=backups/data loss, other=anything else.',
    'Urgency: high = work stopped or security incident, low = explicitly no rush, medium = otherwise.',
    `Ticket text: ${JSON.stringify(transcript)}`,
  ].join('\n');

  const upstream = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { responseMimeType: 'application/json', maxOutputTokens: 1000 },
      }),
    },
  ).catch(() => null);
  if (!upstream || !upstream.ok) {
    res.status(502).json({ error: 'classification-failed', upstreamStatus: upstream?.status ?? null });
    return;
  }
  const data = (await upstream.json().catch(() => null)) as {
    candidates?: { content?: { parts?: { text?: string }[] } }[];
  } | null;
  const text = data?.candidates?.[0]?.content?.parts?.map((p) => p.text ?? '').join('') ?? '';
  const parsed = parseClassification(safeJson(text));
  if (!parsed) {
    res.status(502).json({ error: 'invalid-classification' });
    return;
  }
  res.status(200).json(parsed);
}

function safeJson(text: string): unknown {
  try { return JSON.parse(text); } catch { return null; }
}
