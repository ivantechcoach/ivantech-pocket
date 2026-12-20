import {
  getGuideAudioSource,
  guideAudio,
  isGuideAudioReady,
  readyGuideAudioCount,
} from '../src/data/guideAudio';
import {
  estimateNarrationSeconds,
  getGuide,
  guideAudioAssetPath,
  guideAudioFileName,
  guideIds,
  guides,
  totalScriptCharacters,
  type GuideId,
} from '../src/data/guides';
import type { Language } from '../src/i18n/translations';

const languages: Language[] = ['es', 'ca', 'en'];
const expectedIds: GuideId[] = ['wifi', 'printer', 'phishing', 'backup'];

describe('audio guides data (Phase 2)', () => {
  it('has exactly the four planned guides, each once', () => {
    expect(guideIds).toEqual(expectedIds);
    expect(new Set(guideIds).size).toBe(4);
    for (const id of expectedIds) {
      expect(getGuide(id).id).toBe(id);
    }
  });

  it('has title, description and script in es, ca and en for every guide', () => {
    for (const guide of guides) {
      expect(Object.keys(guide.content).sort()).toEqual([...languages].sort());
      for (const language of languages) {
        const content = guide.content[language];
        expect(content.title.trim().length).toBeGreaterThan(0);
        expect(content.description.trim().length).toBeGreaterThan(0);
        expect(content.script.trim().length).toBeGreaterThan(0);
      }
    }
  });

  it('keeps every narration in the 60–90 second spoken range', () => {
    for (const guide of guides) {
      for (const language of languages) {
        const seconds = estimateNarrationSeconds(guide.content[language].script);
        expect(seconds).toBeGreaterThanOrEqual(60);
        expect(seconds).toBeLessThanOrEqual(90);
      }
    }
  });

  it('never asks for credentials and always escalates to Jaime', () => {
    for (const guide of guides) {
      for (const language of languages) {
        const script = guide.content[language].script;
        // Escalation contact, spoken form per language.
        expect(script).toContain('ivantechcoach');
        expect(script).not.toContain('Iván');
      }
    }
    // The phishing guide must state the golden rule explicitly.
    expect(getGuide('phishing').content.es.script).toContain(
      'nunca te pedirá la contraseña',
    );
    expect(getGuide('phishing').content.en.script).toContain(
      'never ask for your password',
    );
  });

  it('uses consistent bundled-audio paths for all 12 narrations', () => {
    const paths = new Set<string>();
    for (const id of expectedIds) {
      for (const language of languages) {
        expect(guideAudioFileName(id, language)).toBe(`${id}-${language}.mp3`);
        const path = guideAudioAssetPath(id, language);
        expect(path).toBe(`assets/audio/${id}-${language}.mp3`);
        paths.add(path);
      }
    }
    expect(paths.size).toBe(12);
  });

  it('registers audio for every guide and language (null until generated)', () => {
    expect(Object.keys(guideAudio).sort()).toEqual([...expectedIds].sort());
    for (const id of expectedIds) {
      expect(Object.keys(guideAudio[id]).sort()).toEqual([...languages].sort());
      for (const language of languages) {
        const source = getGuideAudioSource(id, language);
        expect(source === null || typeof source === 'number').toBe(true);
        expect(isGuideAudioReady(id, language)).toBe(source !== null);
      }
    }
    expect(readyGuideAudioCount()).toBeGreaterThanOrEqual(0);
    expect(readyGuideAudioCount()).toBeLessThanOrEqual(12);
  });

  it('counts script characters per language for the TTS cost estimate', () => {
    const perLanguage = languages.map((language) =>
      totalScriptCharacters(language),
    );
    for (const count of perLanguage) {
      expect(count).toBeGreaterThan(0);
    }
    expect(totalScriptCharacters()).toBe(
      perLanguage.reduce((sum, count) => sum + count, 0),
    );
  });
});
