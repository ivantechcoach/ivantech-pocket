import { formatQuoteSummary, quoteRows, sampleQuote } from '../src/lib/quote';

describe('quote summary', () => {
  it('renders all six fields with Spanish labels', () => {
    const rows = quoteRows(sampleQuote, 'es');
    expect(rows).toHaveLength(6);
    expect(rows[0]).toEqual({
      label: 'Tipo de reforma',
      value: 'Baño completo (bañera → ducha)',
    });
    expect(rows.map((row) => row.label)).toContain('Zona');
  });

  it('formats a plain-text summary with Catalan labels', () => {
    const summary = formatQuoteSummary(sampleQuote, 'ca');
    expect(summary).toContain('Tipus de reforma:');
    expect(summary).toContain('El Vendrell');
    expect(summary.split('\n')).toHaveLength(6);
  });

  it('keeps the sample fictional: no contact data', () => {
    const summary = formatQuoteSummary(sampleQuote, 'en');
    expect(summary).not.toMatch(/\d{9}/); // no phone-like number
    expect(summary).not.toContain('@');
  });
});
