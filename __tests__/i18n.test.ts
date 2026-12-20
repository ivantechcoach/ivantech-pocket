import { ca, en, es, translate } from '../src/i18n/translations';

describe('translations', () => {
  it('has exactly the same keys in es, ca and en', () => {
    const keys = Object.keys(es).sort();
    expect(Object.keys(ca).sort()).toEqual(keys);
    expect(Object.keys(en).sort()).toEqual(keys);
  });

  it('has no empty strings in any language', () => {
    for (const dictionary of [es, ca, en]) {
      for (const [key, value] of Object.entries(dictionary)) {
        expect(value.trim().length).toBeGreaterThan(0);
        expect(key).toMatch(/^[a-z]+(\.[a-zA-Z0-9]+)+$/);
      }
    }
  });

  it('keeps Ivan without an accent and the demo clearly fictional', () => {
    for (const dictionary of [es, ca, en]) {
      expect(Object.values(dictionary).join(' ')).not.toContain('Iván');
      expect(dictionary['demo.title']).toContain('DEMO');
      expect(dictionary['demo.notice']).toContain('ReforCAT');
    }
  });

  it('translates tab labels per language', () => {
    expect(translate('es', 'tab.home')).toBe('Inicio');
    expect(translate('ca', 'tab.home')).toBe('Inici');
    expect(translate('en', 'tab.home')).toBe('Home');
  });
});
