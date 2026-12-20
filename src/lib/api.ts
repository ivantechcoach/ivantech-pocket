/**
 * Typed client for the Vercel proxy (Phase 3).
 *
 * Only the public base URL ships in the app (EXPO_PUBLIC_API_BASE_URL).
 * ElevenLabs/Gemini keys live exclusively in the backend environment.
 * When no backend is configured — or it answers 501 "not configured" —
 * callers fall back to clearly-labelled DEMO mode; nothing is faked.
 */
import type { Language } from '../i18n/translations';
import { parseAgentToken } from './agent';
import { DEMO_TRANSCRIPTS, demoClassify, parseClassification, type Classification } from './ticket';

export const API_BASE_URL: string | undefined =
  process.env.EXPO_PUBLIC_API_BASE_URL?.replace(/\/$/, '') || undefined;

export const isBackendConfigured = Boolean(API_BASE_URL);

export class BackendNotConfiguredError extends Error {
  constructor() { super('backend-not-configured'); }
}

async function postJson(path: string, body: unknown): Promise<unknown> {
  if (!API_BASE_URL) throw new BackendNotConfiguredError();
  const res = await fetch(`${API_BASE_URL}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  if (res.status === 501) throw new BackendNotConfiguredError();
  if (!res.ok) throw new Error(`backend-${res.status}`);
  return res.json();
}

/** Transcribe a recorded voice note via the proxy → ElevenLabs Scribe. */
export async function transcribeVoiceNote(uri: string, language: Language): Promise<string> {
  if (!API_BASE_URL) throw new BackendNotConfiguredError();
  const form = new FormData();
  // Expo's fetch rejects file FormData parts ("Unsupported FormDataPart
  // implementation"); React Native's XMLHttpRequest networking accepts the
  // classic {uri,name,type} part, so upload through XHR instead.
  form.append('file', { uri, name: 'voice-note.m4a', type: 'audio/m4a' } as unknown as Blob);
  form.append('language', language);
  const { status, body } = await new Promise<{ status: number; body: string }>((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open('POST', `${API_BASE_URL}/api/transcribe`);
    xhr.onload = () => resolve({ status: xhr.status, body: xhr.responseText });
    xhr.onerror = () => reject(new Error('network-error'));
    xhr.send(form);
  });
  if (status === 501) throw new BackendNotConfiguredError();
  if (status < 200 || status >= 300) throw new Error(`backend-${status}`);
  const data = JSON.parse(body) as { text?: unknown };
  if (typeof data.text !== 'string' || !data.text.trim()) throw new Error('empty-transcript');
  return data.text.trim();
}

/**
 * Ephemeral ElevenAgents conversation token (Phase 4). The master key and
 * agent ID stay in the backend; a 501 means the agent is not configured yet
 * and the UI must say so honestly instead of faking a conversation.
 */
export async function fetchAgentToken(): Promise<string> {
  const data = await postJson('/api/agent-token', {});
  const token = parseAgentToken(data);
  if (!token) throw new Error('invalid-agent-token');
  return token;
}

/** Classify a transcript via the proxy → Gemini. Output is validated. */
export async function classifyTranscript(transcript: string, language: Language): Promise<Classification> {
  const data = await postJson('/api/classify', { transcript, language });
  const parsed = parseClassification(data);
  if (!parsed) throw new Error('invalid-classification');
  return parsed;
}

export interface TicketDraft {
  transcript: string;
  classification: Classification;
  demo: boolean;
}

/**
 * Full voice-note pipeline with honest DEMO fallback: if the backend is
 * absent/unconfigured, returns the sample transcript (editable in the UI)
 * classified by the local keyword heuristic, flagged demo=true.
 */
export async function voiceNoteToDraft(uri: string | null, language: Language): Promise<TicketDraft> {
  if (uri && isBackendConfigured) {
    try {
      const transcript = await transcribeVoiceNote(uri, language);
      const classification = await classifyTranscript(transcript, language);
      return { transcript, classification, demo: false };
    } catch (error) {
      if (!(error instanceof BackendNotConfiguredError)) throw error;
      // fall through to demo
    }
  }
  const transcript = DEMO_TRANSCRIPTS[language];
  return { transcript, classification: demoClassify(transcript), demo: true };
}

/** Classify typed/edited text; demo heuristic when backend is absent. */
export async function textToDraft(transcript: string, language: Language): Promise<TicketDraft> {
  const clean = transcript.trim();
  if (isBackendConfigured) {
    try {
      const classification = await classifyTranscript(clean, language);
      return { transcript: clean, classification, demo: false };
    } catch (error) {
      if (!(error instanceof BackendNotConfiguredError)) throw error;
    }
  }
  return { transcript: clean, classification: demoClassify(clean), demo: true };
}
