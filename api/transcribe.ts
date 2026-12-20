/**
 * POST /api/transcribe — voice note → ElevenLabs Scribe (Phase 3).
 * Multipart form: file=<audio>, language=es|ca|en.
 * The 60 s client cap plus the 8 MB body cap bound the cost per call.
 * ELEVENLABS_API_KEY lives only in the Vercel environment.
 */
import { applyCors, notConfigured, readRawBody, requirePost, type ProxyRequest, type ProxyResponse } from './_lib';

const MAX_BYTES = 8 * 1024 * 1024;

export const config = { api: { bodyParser: false } };

export default async function handler(req: ProxyRequest, res: ProxyResponse): Promise<void> {
  if (applyCors(req, res)) return;
  if (!requirePost(req, res)) return;
  const apiKey = process.env.ELEVENLABS_API_KEY;
  if (!apiKey) return notConfigured(res);

  const contentType = req.headers['content-type'];
  if (typeof contentType !== 'string' || !contentType.includes('multipart/form-data')) {
    res.status(400).json({ error: 'expected-multipart' });
    return;
  }

  let raw: Buffer;
  try {
    raw = await readRawBody(req, MAX_BYTES);
  } catch {
    res.status(413).json({ error: 'payload-too-large' });
    return;
  }

  // Rebuild the multipart body for Scribe, forcing our model choice so a
  // client cannot pick a pricier model. The file part is forwarded as-is.
  const incoming = await new Request('http://internal/upload', {
    method: 'POST',
    headers: { 'content-type': contentType },
    body: new Uint8Array(raw),
  }).formData().catch(() => null);
  const file = (incoming as unknown as { get(name: string): unknown } | null)?.get('file');
  if (!file || typeof file === 'string') {
    res.status(400).json({ error: 'missing-file' });
    return;
  }
  const language = (incoming as unknown as { get(name: string): unknown } | null)?.get('language');

  const form = new FormData();
  const named = file as Blob & { name?: string };
  form.append('file', named, named.name || 'voice-note.m4a');
  form.append('model_id', process.env.SCRIBE_MODEL_ID ?? 'scribe_v1');
  if (language === 'es' || language === 'ca' || language === 'en') {
    form.append('language_code', language === 'ca' ? 'cat' : language);
  }

  const upstream = await fetch('https://api.elevenlabs.io/v1/speech-to-text', {
    method: 'POST',
    headers: { 'xi-api-key': apiKey },
    body: form,
  }).catch(() => null);
  if (!upstream || !upstream.ok) {
    res.status(502).json({ error: 'transcription-failed', upstreamStatus: upstream?.status ?? null });
    return;
  }
  const data = (await upstream.json().catch(() => null)) as { text?: unknown } | null;
  if (!data || typeof data.text !== 'string' || !data.text.trim()) {
    res.status(502).json({ error: 'empty-transcript' });
    return;
  }
  res.status(200).json({ text: data.text.trim() });
}
