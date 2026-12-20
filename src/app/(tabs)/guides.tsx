import { useState } from 'react';
import { StyleSheet, Text } from 'react-native';

import { GuidePlayer } from '../../components/GuidePlayer';
import {
  ActionButton,
  Body,
  Card,
  CardTitle,
  Notice,
  Screen,
  Title,
} from '../../components/ui';
import {
  estimateNarrationSeconds,
  getGuide,
  guides,
  type GuideId,
} from '../../data/guides';
import { useLanguage } from '../../i18n/LanguageContext';
import { theme } from '../../theme';

export default function GuidesScreen() {
  const { language, t } = useLanguage();
  const [selectedId, setSelectedId] = useState<GuideId | null>(null);

  if (selectedId !== null) {
    const guide = getGuide(selectedId);
    const content = guide.content[language];
    const seconds = estimateNarrationSeconds(content.script);

    return (
      <Screen>
        <ActionButton label={t('guides.back')} onPress={() => setSelectedId(null)} />
        <Title>{content.title}</Title>
        <Body>{content.description}</Body>
        <Text style={styles.meta}>
          {t('guides.duration')}: {seconds} {t('guides.seconds')}
        </Text>
        <GuidePlayer guideId={guide.id} />
        <Card>
          <CardTitle>{t('guides.scriptTitle')}</CardTitle>
          <Text style={styles.script} selectable>
            {content.script}
          </Text>
        </Card>
      </Screen>
    );
  }

  return (
    <Screen>
      <Title>{t('guides.title')}</Title>
      <Body>{t('guides.body')}</Body>
      <Notice>{t('guides.status')}</Notice>
      {guides.map((guide) => {
        const content = guide.content[language];
        const seconds = estimateNarrationSeconds(content.script);
        return (
          <Card key={guide.id}>
            <CardTitle>♪  {content.title}</CardTitle>
            <Body>{content.description}</Body>
            <Text style={styles.meta}>
              {t('guides.duration')}: {seconds} {t('guides.seconds')}
            </Text>
            <ActionButton
              label={t('guides.open')}
              onPress={() => setSelectedId(guide.id)}
            />
          </Card>
        );
      })}
    </Screen>
  );
}

const styles = StyleSheet.create({
  meta: {
    color: theme.colors.textMuted,
    fontSize: theme.fontSize.small,
    fontWeight: '600',
  },
  script: {
    color: theme.colors.text,
    fontSize: theme.fontSize.body,
    lineHeight: 27,
  },
});
