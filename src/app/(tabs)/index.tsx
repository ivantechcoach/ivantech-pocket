import { router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { ActionButton, Body, Card, CardTitle, Screen, Title } from '../../components/ui';
import { useLanguage } from '../../i18n/LanguageContext';
import type { TranslationKey } from '../../i18n/translations';
import { theme } from '../../theme';

const sections: ReadonlyArray<{
  route: '/triage' | '/guides' | '/demo' | '/settings';
  title: TranslationKey;
  body: TranslationKey;
}> = [
  { route: '/triage', title: 'home.card.triage.title', body: 'home.card.triage.body' },
  { route: '/guides', title: 'home.card.guides.title', body: 'home.card.guides.body' },
  { route: '/demo', title: 'home.card.demo.title', body: 'home.card.demo.body' },
  { route: '/settings', title: 'home.card.settings.title', body: 'home.card.settings.body' },
];

export default function HomeScreen() {
  const { t } = useLanguage();

  return (
    <Screen>
      <View style={styles.hero}>
        <Text style={styles.phase}>{t('app.phase')}</Text>
        <Title>{t('app.name')}</Title>
        <Text style={styles.byline}>{t('app.byline')}</Text>
        <Text style={styles.tagline}>{t('app.tagline')}</Text>
      </View>

      <Body>{t('home.intro')}</Body>

      {sections.map((section) => (
        <Card key={section.route}>
          <CardTitle>{t(section.title)}</CardTitle>
          <Body>{t(section.body)}</Body>
          <ActionButton
            label={`${t('home.open')} · ${t(section.title)}`}
            onPress={() => router.push(section.route)}
          />
        </Card>
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: { gap: theme.spacing.xs, paddingVertical: theme.spacing.md },
  phase: {
    color: theme.colors.accent,
    fontSize: theme.fontSize.small,
    fontWeight: '800',
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  byline: { color: theme.colors.textMuted, fontSize: theme.fontSize.body, fontWeight: '600' },
  tagline: { color: theme.colors.accent, fontSize: theme.fontSize.heading, fontWeight: '800' },
});
