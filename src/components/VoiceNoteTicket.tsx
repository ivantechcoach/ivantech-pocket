/**
 * Phase 3: voice note (≤60 s) → transcript → classification → local ticket.
 * Without a configured backend this runs in clearly-labelled DEMO mode:
 * sample editable transcript + local keyword classification, zero credits.
 */
import {
  RecordingPresets,
  requestRecordingPermissionsAsync,
  setAudioModeAsync,
  useAudioPlayer,
  useAudioPlayerStatus,
  useAudioRecorder,
  useAudioRecorderState,
} from 'expo-audio';
import { useEffect, useRef, useState } from 'react';
import { Linking, Share, StyleSheet, Text, TextInput, View } from 'react-native';

import { useLanguage } from '../i18n/LanguageContext';
import type { TranslationKey } from '../i18n/translations';
import { isBackendConfigured, textToDraft, voiceNoteToDraft, type TicketDraft } from '../lib/api';
import {
  MAX_VOICE_NOTE_SECONDS,
  createTicket,
  formatTicketText,
  type Ticket,
} from '../lib/ticket';
import { deleteTicket, loadTickets, saveTicket } from '../lib/ticketStore';
import { theme } from '../theme';
import { ActionButton, Body, Card, CardTitle, Notice } from './ui';

type Phase = 'idle' | 'working' | 'draft' | 'saved' | 'error' | 'permission';

export function VoiceNoteTicket() {
  const { language, t } = useLanguage();
  const recorder = useAudioRecorder(RecordingPresets.HIGH_QUALITY);
  const recorderState = useAudioRecorderState(recorder);
  const [uri, setUri] = useState<string | null>(null);
  const player = useAudioPlayer(uri ? { uri } : null);
  const playerStatus = useAudioPlayerStatus(player);
  const [phase, setPhase] = useState<Phase>('idle');
  const [typed, setTyped] = useState('');
  const [draft, setDraft] = useState<TicketDraft | null>(null);
  const [transcript, setTranscript] = useState('');
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [errorDetail, setErrorDetail] = useState('');
  const stopping = useRef(false);

  useEffect(() => { void loadTickets().then(setTickets); }, []);

  const seconds = Math.floor(recorderState.durationMillis / 1000);

  const stop = async () => {
    if (stopping.current) return;
    stopping.current = true;
    try {
      await recorder.stop();
      setUri(recorder.uri);
    } finally {
      stopping.current = false;
    }
  };

  // Visible 60 s cap: auto-stop.
  useEffect(() => {
    if (recorderState.isRecording && seconds >= MAX_VOICE_NOTE_SECONDS) void stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [seconds, recorderState.isRecording]);

  const record = async () => {
    setPhase('idle');
    const permission = await requestRecordingPermissionsAsync();
    if (!permission.granted) { setPhase('permission'); return; }
    await setAudioModeAsync({ playsInSilentMode: true, allowsRecording: true });
    setUri(null);
    setDraft(null);
    await recorder.prepareToRecordAsync();
    recorder.record();
  };

  const makeDraft = async (fromText: boolean) => {
    setPhase('working');
    try {
      const result = fromText
        ? await textToDraft(typed, language)
        : await voiceNoteToDraft(uri, language);
      setDraft(result);
      setTranscript(result.transcript);
      setPhase('draft');
    } catch (error) {
      setErrorDetail(error instanceof Error ? error.message : String(error));
      setPhase('error');
    }
  };

  const save = async () => {
    if (!draft) return;
    // If the user edited the transcript, re-classify honestly (demo heuristic
    // or backend) instead of keeping a stale classification.
    const finalDraft = transcript.trim() === draft.transcript
      ? draft
      : await textToDraft(transcript, language).catch(() => draft);
    const ticket = createTicket(finalDraft.classification, transcript, language, finalDraft.demo);
    setTickets(await saveTicket(ticket));
    setSelectedId(ticket.id);
    setDraft(null);
    setPhase('saved');
  };

  const ticketText = (ticket: Ticket) =>
    formatTicketText(
      ticket,
      {
        title: t('ticket.title'),
        category: t('ticket.category'),
        urgency: t('ticket.urgency'),
        summary: t('ticket.summary'),
        detail: t('ticket.detail'),
        demo: t('ticket.demo'),
      },
      t(`cat.${ticket.category}` as TranslationKey),
      t(`urg.${ticket.urgency}` as TranslationKey),
    );

  const selected = tickets.find((ticket) => ticket.id === selectedId) ?? null;

  return (
    <View style={styles.block}>
      <Card>
        <CardTitle>{t('note.title')}</CardTitle>
        <Body>{t('note.body')}</Body>
        {!isBackendConfigured && <Notice>{t('note.demoNotice')}</Notice>}
        <Text style={styles.counter} accessibilityLiveRegion="polite">
          {recorderState.isRecording
            ? `${t('note.recording')} ${seconds}s / ${MAX_VOICE_NOTE_SECONDS}s`
            : t('note.limit')}
        </Text>
        {recorderState.isRecording ? (
          <ActionButton label={t('note.stop')} onPress={() => void stop()} />
        ) : (
          <ActionButton label={t('note.record')} onPress={() => void record()} />
        )}
        {uri && !recorderState.isRecording && (
          <>
            <ActionButton
              label={playerStatus.playing ? t('note.pause') : t('note.play')}
              onPress={() => (playerStatus.playing ? player.pause() : player.play())}
            />
            <ActionButton label={t('note.delete')} onPress={() => { setUri(null); setDraft(null); }} />
            <ActionButton
              label={t('note.transcribe')}
              disabled={phase === 'working'}
              onPress={() => void makeDraft(false)}
            />
          </>
        )}
        {phase === 'permission' && <Notice>{t('note.permission')}</Notice>}
        {phase === 'working' && <Body>{t('note.working')}</Body>}
        {phase === 'error' && <Notice>{`${t('note.error')} (${errorDetail})`}</Notice>}

        <Text style={styles.label}>{t('note.writeLabel')}</Text>
        <TextInput
          accessibilityLabel={t('note.writeLabel')}
          multiline
          onChangeText={setTyped}
          placeholder={t('note.writePlaceholder')}
          placeholderTextColor={theme.colors.textMuted}
          style={styles.input}
          value={typed}
        />
        <ActionButton
          label={t('note.createFromText')}
          disabled={typed.trim().length < 3 || phase === 'working'}
          onPress={() => void makeDraft(true)}
        />
      </Card>

      {draft && phase === 'draft' && (
        <Card>
          {draft.demo && <Notice>{t('note.demoNotice')}</Notice>}
          <Text style={styles.label}>{t('note.transcriptLabel')}</Text>
          <TextInput
            accessibilityLabel={t('note.transcriptLabel')}
            multiline
            onChangeText={setTranscript}
            style={styles.input}
            value={transcript}
          />
          <Body>{`${t('ticket.category')}: ${t(`cat.${draft.classification.category}` as TranslationKey)}`}</Body>
          <Body>{`${t('ticket.urgency')}: ${t(`urg.${draft.classification.urgency}` as TranslationKey)}`}</Body>
          <Body>{`${t('ticket.summary')}: ${draft.classification.summary}`}</Body>
          <ActionButton label={t('note.saveTicket')} onPress={() => void save()} />
        </Card>
      )}
      {phase === 'saved' && <Notice>{t('note.saved')}</Notice>}

      <Card>
        <CardTitle>{t('ticket.listTitle')}</CardTitle>
        {tickets.length === 0 && <Body>{t('ticket.empty')}</Body>}
        {tickets.map((ticket) => (
          <ActionButton
            key={ticket.id}
            label={`${ticket.demo ? 'DEMO · ' : ''}${t(`cat.${ticket.category}` as TranslationKey)} · ${ticket.summary.slice(0, 48)}`}
            onPress={() => setSelectedId(ticket.id === selectedId ? null : ticket.id)}
            selected={ticket.id === selectedId}
          />
        ))}
        {selected && (
          <View style={styles.block}>
            <Body>{`${t('ticket.category')}: ${t(`cat.${selected.category}` as TranslationKey)}`}</Body>
            <Body>{`${t('ticket.urgency')}: ${t(`urg.${selected.urgency}` as TranslationKey)}`}</Body>
            <Body>{`${t('ticket.summary')}: ${selected.summary}`}</Body>
            <Body>{`${t('ticket.detail')}: ${selected.transcript}`}</Body>
            {selected.demo && <Notice>{t('ticket.demo')}</Notice>}
            <ActionButton
              label={t('ticket.sendEmail')}
              onPress={() => void Linking.openURL(
                `mailto:contact@ivantechcoach.com?subject=${encodeURIComponent(t('ticket.title'))}&body=${encodeURIComponent(ticketText(selected))}`,
              )}
            />
            <ActionButton
              label={t('ticket.share')}
              onPress={() => void Share.share({ message: ticketText(selected) })}
            />
            <Body>{t('ticket.shareNote')}</Body>
            <ActionButton
              label={t('ticket.delete')}
              onPress={() => void deleteTicket(selected.id).then((rest) => { setTickets(rest); setSelectedId(null); })}
            />
          </View>
        )}
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  block: { gap: theme.spacing.md },
  counter: { color: theme.colors.text, fontSize: theme.fontSize.body, fontWeight: '700', textAlign: 'center' },
  label: { color: theme.colors.text, fontSize: theme.fontSize.body, fontWeight: '700' },
  input: {
    minHeight: 96,
    borderColor: theme.colors.border,
    borderWidth: 1,
    borderRadius: theme.radius.md,
    color: theme.colors.text,
    fontSize: theme.fontSize.body,
    padding: theme.spacing.md,
    textAlignVertical: 'top',
    backgroundColor: theme.colors.surfaceMuted,
  },
});
