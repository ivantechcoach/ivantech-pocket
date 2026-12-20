/**
 * Ticket model + offline/demo classification (Phase 3).
 *
 * The real classification comes from Gemini through the Vercel proxy
 * (api/classify.ts). `demoClassify` is a transparent keyword heuristic used
 * only in DEMO mode (no backend configured) so the full flow can be tried
 * on device without spending credits. It is always labelled DEMO in the UI.
 */
import type { Language } from '../i18n/translations';

export type TicketCategory = 'wifi' | 'printer' | 'phishing' | 'backup' | 'other';
export type TicketUrgency = 'low' | 'medium' | 'high';

export interface Classification {
  category: TicketCategory;
  urgency: TicketUrgency;
  summary: string;
}

export interface Ticket extends Classification {
  id: string;
  transcript: string;
  language: Language;
  createdAt: string; // ISO 8601
  /** True when produced without the real backend (demo transcription/heuristic). */
  demo: boolean;
}

export const MAX_VOICE_NOTE_SECONDS = 60;

const CATEGORIES: readonly TicketCategory[] = ['wifi', 'printer', 'phishing', 'backup', 'other'];
const URGENCIES: readonly TicketUrgency[] = ['low', 'medium', 'high'];

/** Validate untrusted classification JSON (from the proxy/Gemini). */
export function parseClassification(value: unknown): Classification | null {
  if (typeof value !== 'object' || value === null) return null;
  const v = value as Record<string, unknown>;
  if (!CATEGORIES.includes(v.category as TicketCategory)) return null;
  if (!URGENCIES.includes(v.urgency as TicketUrgency)) return null;
  if (typeof v.summary !== 'string' || v.summary.trim().length === 0) return null;
  return {
    category: v.category as TicketCategory,
    urgency: v.urgency as TicketUrgency,
    summary: v.summary.trim().slice(0, 280),
  };
}

const KEYWORDS: Record<Exclude<TicketCategory, 'other'>, string[]> = {
  wifi: ['wifi', 'wi-fi', 'router', 'internet', 'conexión', 'connexió', 'connection', 'fibra', 'red', 'xarxa', 'network'],
  printer: ['impresora', 'impressora', 'printer', 'imprimir', 'imprimeix', 'print', 'tinta', 'tóner', 'toner', 'papel', 'paper'],
  phishing: ['phishing', 'correo falso', 'correu fals', 'fake email', 'banco', 'banc', 'bank', 'contraseña', 'contrasenya', 'password', 'estafa', 'frau', 'scam', 'enlace', 'enllaç', 'link'],
  backup: ['copia', 'còpia', 'backup', 'respaldo', 'fotos', 'photos', 'disco', 'disc', 'drive', 'nube', 'núvol', 'cloud'],
};

const HIGH_URGENCY = ['urgente', 'urgent', 'ahora', 'ara mateix', 'right now', 'no funciona nada', 'res no funciona', 'nothing works', 'bloqueado', 'bloquejat', 'blocked', 'robado', 'robat', 'stolen'];
const LOW_URGENCY = ['sin prisa', 'sense pressa', 'no rush', 'cuando puedas', 'quan puguis', 'whenever', 'la semana que viene', 'la setmana que ve', 'next week'];

/** DEMO-only keyword heuristic. Never presented as AI classification. */
export function demoClassify(transcript: string): Classification {
  const text = transcript.toLowerCase();
  let category: TicketCategory = 'other';
  let best = 0;
  (Object.keys(KEYWORDS) as Exclude<TicketCategory, 'other'>[]).forEach((cat) => {
    const hits = KEYWORDS[cat].filter((k) => text.includes(k)).length;
    if (hits > best) { best = hits; category = cat; }
  });
  const urgency: TicketUrgency = HIGH_URGENCY.some((k) => text.includes(k))
    ? 'high'
    : LOW_URGENCY.some((k) => text.includes(k)) ? 'low' : 'medium';
  const summary = transcript.trim().replace(/\s+/g, ' ').slice(0, 140);
  return { category, urgency, summary };
}

export const DEMO_TRANSCRIPTS: Record<Language, string> = {
  es: 'Hola, soy un cliente de ejemplo. El wifi de la tienda se corta cada rato y el router está en el almacén. ¿Podéis revisarlo esta semana?',
  ca: "Hola, soc un client d'exemple. La impressora de l'oficina no imprimeix i té una llum vermella. Podeu revisar-ho sense pressa?",
  en: 'Hi, I am a sample customer. I got a strange email from my bank asking for my password. Is it real or a scam?',
};

export function createTicket(
  classification: Classification,
  transcript: string,
  language: Language,
  demo: boolean,
  now: Date = new Date(),
): Ticket {
  return {
    ...classification,
    id: `${now.getTime()}-${Math.random().toString(36).slice(2, 8)}`,
    transcript: transcript.trim(),
    language,
    createdAt: now.toISOString(),
    demo,
  };
}

/** Plain-text ticket for email/WhatsApp share. Labels passed in (i18n). */
export function formatTicketText(
  ticket: Ticket,
  labels: { title: string; category: string; urgency: string; summary: string; detail: string; demo: string },
  categoryLabel: string,
  urgencyLabel: string,
): string {
  const lines = [
    labels.title,
    `${labels.category}: ${categoryLabel}`,
    `${labels.urgency}: ${urgencyLabel}`,
    `${labels.summary}: ${ticket.summary}`,
    `${labels.detail}: ${ticket.transcript}`,
  ];
  if (ticket.demo) lines.push(labels.demo);
  return lines.join('\n');
}

export function isTicket(value: unknown): value is Ticket {
  if (typeof value !== 'object' || value === null) return false;
  const v = value as Record<string, unknown>;
  return (
    typeof v.id === 'string' &&
    typeof v.transcript === 'string' &&
    typeof v.createdAt === 'string' &&
    typeof v.demo === 'boolean' &&
    ['es', 'ca', 'en'].includes(v.language as string) &&
    parseClassification(v) !== null
  );
}
