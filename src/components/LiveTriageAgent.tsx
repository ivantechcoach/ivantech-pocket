/**
 * Phase 4: live voice triage agent (ElevenAgents, WebRTC via LiveKit).
 *
 * The official @elevenlabs/react-native SDK needs native WebRTC modules, so
 * it runs in a development build / internal APK — NOT in Expo Go. In Expo Go
 * this card shows that honest state and the rest of the app keeps working;
 * the SDK is only required outside Expo Go so its native code is never
 * loaded there.
 *
 * Guardrails: 3-minute visible countdown with automatic cut-off (also capped
 * in the agent settings server-side), ephemeral token from the Vercel proxy
 * (master key never in the app), and an honest "not configured yet" state
 * when the backend answers 501. On finish, the conversation transcript goes
 * through the existing classification pipeline and is saved as a ticket.
 */
import Constants from 'expo-constants';
import { requestRecordingPermissionsAsync } from 'expo-audio';
import { useEffect, useRef, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { useLanguage } from '../i18n/LanguageContext';
import type { TranslationKey } from '../i18n/translations';
import {
  MAX_AGENT_SESSION_SECONDS,
  buildAgentTranscript,
  formatCountdown,
  isSessionExpired,
  remainingSeconds,
  type AgentMessage,
  type AgentPhase,
} from '../lib/agent';
import { BackendNotConfiguredError, fetchAgentToken, isBackendConfigured, textToDraft } from '../lib/api';
import { createTicket, type Ticket } from '../lib/ticket';
import { saveTicket } from '../lib/ticketStore';
import { theme } from '../theme';
import { ActionButton, Body, Card, CardTitle, Notice } from './ui';

const isExpoGo = Constants.appOwnership === 'expo';

/* eslint-disable @typescript-eslint/no-explicit-any */
type Sdk = any;

function loadSdk(): Sdk | null {
  if (isExpoGo) return null;
  try {
    // Lazy require: native WebRTC modules exist only in a dev build.
    return require('@elevenlabs/react-native') as Sdk;
  } catch {
    return null;
  }
}

export function LiveTriageAgent() {
  const { t } = useLanguage();
  const [sdk] = useState<Sdk | null>(loadSdk);

  if (!sdk) {
    return (
      <Card>
        <CardTitle>{t('agent.title')}</CardTitle>
        <Body>{t('agent.body')}</Body>
        <Notice>{t('agent.needsDevBuild')}</Notice>
      </Card>
    );
  }
  const { ConversationProvider } = sdk;
  return (
    <ConversationProvider>
      <LiveTriageAgentInner sdk={sdk} />
    </ConversationProvider>
  );
}

function LiveTriageAgentInner({ sdk }: { sdk: Sdk }) {
  const { language, t } = useLanguage();
  const [phase, setPhase] = useState<AgentPhase>('idle');
  const [elapsed, setElapsed] = useState(0);
  const [errorDetail, setErrorDetail] = useState('');
  const [savedTicket, setSavedTicket] = useState<Ticket | null>(null);
  const messages = useRef<AgentMessage[]>([]);
  const startedAt = useRef<number | null>(null);
  const finishing = useRef(false);

  const conversation = sdk.useConversation({
    onConnect: () => {
      startedAt.current = Date.now();
      setElapsed(0);
      setPhase('listening');
    },
    onDisconnect: () => {
      if (!finishing.current) void finish();
    },
    onError: (message: string) => {
      setErrorDetail(message);
      setPhase('error');
    },
    onMessage: ({ message, source }: { message: unknown; source: string }) => {
      const text =
        typeof message === 'string'
          ? message
          : ((message as { message?: string })?.message ?? '');
      if (text.trim()) {
        messages.current.push({ source: source === 'user' ? 'user' : 'ai', text });
      }
    },
    onModeChange: ({ mode }: { mode: string }) => {
      setPhase((current) =>
        current === 'listening' || current === 'speaking'
          ? mode === 'speaking'
            ? 'speaking'
            : 'listening'
          : current,
      );
    },
  });

  const active = phase === 'listening' || phase === 'speaking' || phase === 'connecting';

  // Visible 3-minute cap: tick every second, cut the session at the limit.
  useEffect(() => {
    if (!active || startedAt.current === null) return;
    const timer = setInterval(() => {
      const seconds = (Date.now() - (startedAt.current ?? Date.now())) / 1000;
      setElapsed(seconds);
      if (isSessionExpired(seconds)) void finish();
    }, 500);
    return () => clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active]);

  const start = async () => {
    setErrorDetail('');
    setSavedTicket(null);
    messages.current = [];
    finishing.current = false;
    if (!isBackendConfigured) {
      setPhase('notConfigured');
      return;
    }
    const permission = await requestRecordingPermissionsAsync();
    if (!permission.granted) {
      setPhase('error');
      setErrorDetail(t('note.permission'));
      return;
    }
    setPhase('connecting');
    try {
      const conversationToken = await fetchAgentToken();
      await conversation.startSession({
        conversationToken,
        dynamicVariables: { language },
        overrides: {
          agent: { language },
          conversation: { maxDurationSeconds: MAX_AGENT_SESSION_SECONDS },
        },
      });
    } catch (error) {
      if (error instanceof BackendNotConfiguredError) {
        setPhase('notConfigured');
      } else {
        setErrorDetail(error instanceof Error ? error.message : String(error));
        setPhase('error');
      }
    }
  };

  const finish = async () => {
    if (finishing.current) return;
    finishing.current = true;
    setPhase('finishing');
    try {
      await conversation.endSession();
    } catch {
      // Already disconnected; the transcript is what matters.
    }
    const transcript = buildAgentTranscript(messages.current);
    if (transcript) {
      try {
        const draft = await textToDraft(transcript, language);
        const ticket = createTicket(draft.classification, transcript, language, draft.demo);
        await saveTicket(ticket);
        setSavedTicket(ticket);
      } catch {
        // Ticket generation failed; the conversation itself still happened.
      }
    }
    startedAt.current = null;
    setPhase('done');
  };

  const statusKey: Record<AgentPhase, TranslationKey> = {
    idle: 'agent.idle',
    connecting: 'agent.connecting',
    listening: 'agent.listening',
    speaking: 'agent.speaking',
    finishing: 'agent.finishing',
    done: 'agent.done',
    notConfigured: 'agent.notConfigured',
    needsDevBuild: 'agent.needsDevBuild',
    error: 'agent.error',
  };

  return (
    <Card>
      <CardTitle>{t('agent.title')}</CardTitle>
      <Body>{t('agent.body')}</Body>
      <Text style={styles.counter} accessibilityLiveRegion="polite">
        {active
          ? `${t(statusKey[phase])} · ${formatCountdown(remainingSeconds(elapsed))}`
          : t(statusKey[phase])}
      </Text>
      {phase === 'notConfigured' && <Notice>{t('agent.notConfigured')}</Notice>}
      {phase === 'error' && <Notice>{`${t('agent.error')} (${errorDetail})`}</Notice>}
      {active ? (
        <ActionButton label={t('agent.end')} onPress={() => void finish()} />
      ) : (
        <ActionButton
          label={t('agent.start')}
          disabled={phase === 'finishing'}
          onPress={() => void start()}
        />
      )}
      <Body>{t('agent.limitNote')}</Body>
      {savedTicket && (
        <View style={styles.block}>
          <Body>{t('agent.ticketSaved')}</Body>
          <Body>{`${t('ticket.category')}: ${t(`cat.${savedTicket.category}` as TranslationKey)}`}</Body>
          <Body>{`${t('ticket.urgency')}: ${t(`urg.${savedTicket.urgency}` as TranslationKey)}`}</Body>
          <Body>{`${t('ticket.summary')}: ${savedTicket.summary}`}</Body>
        </View>
      )}
    </Card>
  );
}

const styles = StyleSheet.create({
  block: { gap: theme.spacing.sm },
  counter: {
    color: theme.colors.text,
    fontSize: theme.fontSize.body,
    fontWeight: '700',
    textAlign: 'center',
  },
});
