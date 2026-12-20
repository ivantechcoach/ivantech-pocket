import {
  DEMO_TRANSCRIPTS,
  createTicket,
  demoClassify,
  formatTicketText,
  isTicket,
  parseClassification,
} from '../src/lib/ticket';

describe('demoClassify (DEMO heuristic)', () => {
  it('classifies wifi in Spanish', () => {
    expect(demoClassify('El wifi de la tienda se corta y el router falla').category).toBe('wifi');
  });
  it('classifies printer in Catalan, low urgency when no rush', () => {
    const c = demoClassify("La impressora no imprimeix, sense pressa");
    expect(c.category).toBe('printer');
    expect(c.urgency).toBe('low');
  });
  it('classifies phishing in English', () => {
    expect(demoClassify('Fake email from my bank asking for my password').category).toBe('phishing');
  });
  it('falls back to other/medium and summarises', () => {
    const c = demoClassify('La pantalla parpadea a veces');
    expect(c.category).toBe('other');
    expect(c.urgency).toBe('medium');
    expect(c.summary).toContain('pantalla');
  });
  it('demo transcripts classify into their intended categories', () => {
    expect(demoClassify(DEMO_TRANSCRIPTS.es).category).toBe('wifi');
    expect(demoClassify(DEMO_TRANSCRIPTS.ca).category).toBe('printer');
    expect(demoClassify(DEMO_TRANSCRIPTS.en).category).toBe('phishing');
  });
});

describe('parseClassification', () => {
  it('accepts valid payloads and trims summary', () => {
    expect(parseClassification({ category: 'wifi', urgency: 'high', summary: '  Sin red  ' }))
      .toEqual({ category: 'wifi', urgency: 'high', summary: 'Sin red' });
  });
  it('rejects invalid payloads', () => {
    expect(parseClassification(null)).toBeNull();
    expect(parseClassification({ category: 'nope', urgency: 'high', summary: 'x' })).toBeNull();
    expect(parseClassification({ category: 'wifi', urgency: 'urgent', summary: 'x' })).toBeNull();
    expect(parseClassification({ category: 'wifi', urgency: 'low', summary: ' ' })).toBeNull();
  });
});

describe('ticket creation + formatting', () => {
  it('creates a demo ticket and formats it with the DEMO label', () => {
    const ticket = createTicket(
      { category: 'wifi', urgency: 'medium', summary: 'Wifi se corta' },
      'El wifi se corta',
      'es',
      true,
      new Date('2026-12-20T19:00:00Z'),
    );
    expect(ticket.demo).toBe(true);
    expect(isTicket(ticket)).toBe(true);
    const text = formatTicketText(
      ticket,
      { title: 'Ticket', category: 'Categoría', urgency: 'Urgencia', summary: 'Resumen', detail: 'Detalle', demo: 'DEMO' },
      'Wifi / red',
      'Media',
    );
    expect(text).toContain('Categoría: Wifi / red');
    expect(text).toContain('DEMO');
  });
  it('rejects malformed stored tickets', () => {
    expect(isTicket({ id: 1 })).toBe(false);
    expect(isTicket(null)).toBe(false);
  });
});
