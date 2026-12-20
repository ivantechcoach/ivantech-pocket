import { translate, type Language, type TranslationKey } from '../i18n/translations';

/**
 * Structured quote request produced by the ReforCAT DEMO template.
 * In Phase 5 the live agent fills this shape; in Phase 1 the public guided
 * tour renders a fixed fictional example.
 */
export interface QuoteRequest {
  type: string;
  size: string;
  area: string;
  urgency: string;
  visit: string;
  notes: string;
}

/** Fictional example — never a real customer or a real business. */
export const sampleQuote: QuoteRequest = {
  type: 'Baño completo (bañera → ducha)',
  size: '6 m²',
  area: 'El Vendrell',
  urgency: 'Sin prisa',
  visit: 'Semana que viene, mañanas desde las 10:00',
  notes: 'Cliente de ejemplo de la demo pública. Sin datos de contacto.',
};

const fields: ReadonlyArray<{ key: keyof QuoteRequest; label: TranslationKey }> = [
  { key: 'type', label: 'quote.type' },
  { key: 'size', label: 'quote.size' },
  { key: 'area', label: 'quote.area' },
  { key: 'urgency', label: 'quote.urgency' },
  { key: 'visit', label: 'quote.visit' },
  { key: 'notes', label: 'quote.notes' },
];

/** Rows for rendering the summary card in the active language. */
export function quoteRows(
  quote: QuoteRequest,
  language: Language,
): Array<{ label: string; value: string }> {
  return fields.map(({ key, label }) => ({
    label: translate(language, label),
    value: quote[key],
  }));
}

/** Plain-text summary, ready to paste into WhatsApp/email in later phases. */
export function formatQuoteSummary(quote: QuoteRequest, language: Language): string {
  return quoteRows(quote, language)
    .map(({ label, value }) => `${label}: ${value}`)
    .join('\n');
}
