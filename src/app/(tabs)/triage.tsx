import { LiveTriageAgent } from '../../components/LiveTriageAgent';
import { VoiceNoteTicket } from '../../components/VoiceNoteTicket';
import { Body, Card, Notice, Screen, Title } from '../../components/ui';
import { useLanguage } from '../../i18n/LanguageContext';

export default function TriageScreen() {
  const { t } = useLanguage();

  return (
    <Screen>
      <Title>{t('triage.title')}</Title>
      <Body>{t('triage.body')}</Body>
      <Notice>{t('triage.status')}</Notice>
      <LiveTriageAgent />
      <VoiceNoteTicket />
      <Card>
        <Body>{t('triage.next')}</Body>
      </Card>
    </Screen>
  );
}
