/**
 * Bundled guide audio registry (Phase 2).
 *
 * Metro requires static `require()` calls for bundled assets, so each
 * generated MP3 is registered here explicitly.
 *
 * Generated 20 Dec 2026 with Jaime's cloned voice `jivan01` from the
 * scripts in `src/data/guides.ts` (single source): es/en on Eleven
 * Multilingual v2 (speed 1.10, stability 0.30, similarity 0.75, style
 * 0.35, speaker boost), ca on Eleven v4 (stability 0.30, similarity
 * 0.75; v4 has no speed/style/boost controls). Total 12,156 credits;
 * 43,796 remained. Listening is offline and free. On-device playback
 * test on Jaime's Galaxy Tab S9 still pending.
 *
 * To regenerate a narration: generate from `src/data/guides.ts`, save as
 * `assets/audio/<guide>-<language>.mp3`, keep the static require below,
 * then run `pnpm run typecheck && pnpm test` and test offline.
 */

import type { Language } from '../i18n/translations';
import type { GuideId } from './guides';

/** A bundled asset module id from `require()`, or null while pending. */
export type GuideAudioSource = number | null;

export const guideAudio: Record<GuideId, Record<Language, GuideAudioSource>> = {
  wifi: {
    es: require('../../assets/audio/wifi-es.mp3'),
    ca: require('../../assets/audio/wifi-ca.mp3'),
    en: require('../../assets/audio/wifi-en.mp3'),
  },
  printer: {
    es: require('../../assets/audio/printer-es.mp3'),
    ca: require('../../assets/audio/printer-ca.mp3'),
    en: require('../../assets/audio/printer-en.mp3'),
  },
  phishing: {
    es: require('../../assets/audio/phishing-es.mp3'),
    ca: require('../../assets/audio/phishing-ca.mp3'),
    en: require('../../assets/audio/phishing-en.mp3'),
  },
  backup: {
    es: require('../../assets/audio/backup-es.mp3'),
    ca: require('../../assets/audio/backup-ca.mp3'),
    en: require('../../assets/audio/backup-en.mp3'),
  },
};

export function getGuideAudioSource(
  id: GuideId,
  language: Language,
): GuideAudioSource {
  return guideAudio[id][language];
}

export function isGuideAudioReady(id: GuideId, language: Language): boolean {
  return getGuideAudioSource(id, language) !== null;
}

/** How many of the 12 narrations (4 guides × 3 languages) are bundled. */
export function readyGuideAudioCount(): number {
  return Object.values(guideAudio).reduce(
    (sum, byLanguage) =>
      sum + Object.values(byLanguage).filter((source) => source !== null).length,
    0,
  );
}
