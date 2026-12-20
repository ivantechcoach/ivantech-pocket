/**
 * Offline guide player (Phase 2), built on expo-audio (SDK 58, included
 * in Expo Go). The source is a bundled local asset, so playback works
 * with no connection and spends zero voice credits.
 *
 * While the MP3 for a guide/language has not been generated yet
 * (registry entry is null), this renders the honest "audio pending"
 * state instead of a player that cannot play. The moment the asset is
 * registered in src/data/guideAudio.ts, the same component plays it.
 */

import { useAudioPlayer, useAudioPlayerStatus } from 'expo-audio';
import { StyleSheet, Text, View } from 'react-native';

import { getGuideAudioSource } from '../data/guideAudio';
import type { GuideId } from '../data/guides';
import { useLanguage } from '../i18n/LanguageContext';
import { theme } from '../theme';
import { ActionButton, Notice } from './ui';

interface GuidePlayerProps {
  guideId: GuideId;
}

function formatTime(totalSeconds: number): string {
  const safe = Number.isFinite(totalSeconds) && totalSeconds > 0 ? totalSeconds : 0;
  const minutes = Math.floor(safe / 60);
  const seconds = Math.floor(safe % 60);
  return `${minutes}:${seconds.toString().padStart(2, '0')}`;
}

export function GuidePlayer({ guideId }: GuidePlayerProps) {
  const { language, t } = useLanguage();
  const source = getGuideAudioSource(guideId, language);
  // Hooks run unconditionally; a null source simply loads nothing.
  const player = useAudioPlayer(source);
  const status = useAudioPlayerStatus(player);

  if (source === null) {
    return (
      <View style={styles.block}>
        <Notice>{t('guides.audioPending')}</Notice>
        <ActionButton label={t('guides.play')} disabled />
      </View>
    );
  }

  const finished =
    status.duration > 0 && status.currentTime >= status.duration - 0.25;

  return (
    <View style={styles.block}>
      <Text style={styles.time} accessibilityLiveRegion="polite">
        {formatTime(status.currentTime)} / {formatTime(status.duration)}
      </Text>
      {status.playing ? (
        <ActionButton label={t('guides.pause')} onPress={() => player.pause()} />
      ) : (
        <ActionButton
          label={finished ? t('guides.replay') : t('guides.play')}
          onPress={() => {
            if (finished) {
              void player.seekTo(0);
            }
            player.play();
          }}
        />
      )}
      <Text style={styles.offline}>{t('guides.offlineNote')}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  block: { gap: theme.spacing.sm },
  time: {
    color: theme.colors.text,
    fontSize: theme.fontSize.body,
    fontWeight: '700',
    textAlign: 'center',
  },
  offline: {
    color: theme.colors.textMuted,
    fontSize: theme.fontSize.small,
    textAlign: 'center',
  },
});
