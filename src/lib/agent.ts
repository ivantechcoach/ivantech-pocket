/**
 * Live triage agent (Phase 4) — pure session logic, unit-tested.
 *
 * Cost guardrail: every live session is capped at 3 minutes with a visible
 * countdown and automatic cut-off, against the ElevenLabs Starter allowance
 * of 75 agent minutes/month. The cap is also set server-side in the agent
 * configuration (see docs/agent-prompt.md).
 */

export const MAX_AGENT_SESSION_SECONDS = 180;

export type AgentPhase =
  | 'idle'
  | 'connecting'
  | 'listening'
  | 'speaking'
  | 'finishing'
  | 'done'
  | 'notConfigured'
  | 'needsDevBuild'
  | 'error';

export interface AgentMessage {
  source: 'user' | 'ai';
  text: string;
}

/** Seconds left in the session, never negative. */
export function remainingSeconds(elapsedSeconds: number): number {
  return Math.max(0, MAX_AGENT_SESSION_SECONDS - Math.floor(elapsedSeconds));
}

export function isSessionExpired(elapsedSeconds: number): boolean {
  return elapsedSeconds >= MAX_AGENT_SESSION_SECONDS;
}

/** m:ss countdown label, e.g. 180 -> "3:00", 65 -> "1:05". */
export function formatCountdown(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const minutes = Math.floor(safe / 60);
  const seconds = safe % 60;
  return `${minutes}:${String(seconds).padStart(2, '0')}`;
}

/** Validate the /api/agent-token response before handing it to the SDK. */
export function parseAgentToken(value: unknown): string | null {
  if (typeof value !== 'object' || value === null) return null;
  const token = (value as Record<string, unknown>).conversationToken;
  return typeof token === 'string' && token.length > 0 ? token : null;
}

/**
 * Plain transcript of the conversation for ticket classification.
 * Labels are fixed (not UI text): the classifier reads any of es/ca/en.
 */
export function buildAgentTranscript(messages: AgentMessage[]): string {
  return messages
    .map((m) => ({ source: m.source, text: m.text.trim() }))
    .filter((m) => m.text.length > 0)
    .map((m) => `${m.source === 'user' ? 'Cliente' : 'Agente'}: ${m.text}`)
    .join('\n')
    .slice(0, 2000);
}
