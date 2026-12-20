import {
  MAX_AGENT_SESSION_SECONDS,
  buildAgentTranscript,
  formatCountdown,
  isSessionExpired,
  parseAgentToken,
  remainingSeconds,
} from '../src/lib/agent';

describe('live agent session cap (Phase 4)', () => {
  it('caps sessions at 3 minutes', () => {
    expect(MAX_AGENT_SESSION_SECONDS).toBe(180);
    expect(isSessionExpired(179)).toBe(false);
    expect(isSessionExpired(180)).toBe(true);
    expect(isSessionExpired(600)).toBe(true);
  });

  it('counts down and never goes negative', () => {
    expect(remainingSeconds(0)).toBe(180);
    expect(remainingSeconds(65)).toBe(115);
    expect(remainingSeconds(999)).toBe(0);
  });

  it('formats the countdown as m:ss', () => {
    expect(formatCountdown(180)).toBe('3:00');
    expect(formatCountdown(65)).toBe('1:05');
    expect(formatCountdown(9)).toBe('0:09');
    expect(formatCountdown(-5)).toBe('0:00');
  });
});

describe('agent token parsing', () => {
  it('accepts a well-formed token response', () => {
    expect(parseAgentToken({ conversationToken: 'abc' })).toBe('abc');
  });

  it('rejects anything else', () => {
    expect(parseAgentToken(null)).toBeNull();
    expect(parseAgentToken({})).toBeNull();
    expect(parseAgentToken({ conversationToken: '' })).toBeNull();
    expect(parseAgentToken({ conversationToken: 42 })).toBeNull();
  });
});

describe('conversation transcript for the ticket', () => {
  it('labels speakers and drops empty messages', () => {
    const transcript = buildAgentTranscript([
      { source: 'ai', text: 'Hola, soy Jaime.' },
      { source: 'user', text: '  El wifi se corta.  ' },
      { source: 'ai', text: '   ' },
    ]);
    expect(transcript).toBe('Agente: Hola, soy Jaime.\nCliente: El wifi se corta.');
  });

  it('caps the transcript at the classification limit', () => {
    const long = buildAgentTranscript([{ source: 'user', text: 'x'.repeat(5000) }]);
    expect(long.length).toBeLessThanOrEqual(2000);
  });
});
