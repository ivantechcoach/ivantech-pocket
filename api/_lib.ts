/**
 * Shared helpers for the Vercel proxy (Phase 3).
 * Keys come from environment variables only and are never echoed back.
 * Minimal local request/response types avoid a @vercel/node dependency;
 * the shapes match Vercel Functions' Node runtime.
 */
export interface ProxyRequest {
  method?: string;
  headers: Record<string, string | string[] | undefined>;
  body?: unknown;
  // Node stream bits used by transcribe to read the raw multipart body.
  on?: (event: string, cb: (chunk?: Buffer) => void) => void;
}

export interface ProxyResponse {
  status: (code: number) => ProxyResponse;
  json: (body: unknown) => void;
  setHeader: (name: string, value: string) => void;
  end: () => void;
}

const ALLOWED_ORIGINS = (process.env.ALLOWED_ORIGINS ?? '')
  .split(',').map((o: string) => o.trim()).filter(Boolean);

export function applyCors(req: ProxyRequest, res: ProxyResponse): boolean {
  const origin = req.headers.origin;
  if (typeof origin === 'string' && ALLOWED_ORIGINS.includes(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');
  }
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') { res.status(204).end(); return true; }
  return false;
}

export function requirePost(req: ProxyRequest, res: ProxyResponse): boolean {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'method-not-allowed' });
    return false;
  }
  return true;
}

/** 501 = backend present but not configured; the app falls back to DEMO. */
export function notConfigured(res: ProxyResponse): void {
  res.status(501).json({ error: 'backend-not-configured' });
}

export function readRawBody(req: ProxyRequest, maxBytes: number): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    let total = 0;
    req.on?.('data', (chunk) => {
      if (!chunk) return;
      total += chunk.length;
      if (total > maxBytes) { reject(new Error('payload-too-large')); return; }
      chunks.push(chunk);
    });
    req.on?.('end', () => resolve(Buffer.concat(chunks)));
    req.on?.('error', () => reject(new Error('read-error')));
  });
}
