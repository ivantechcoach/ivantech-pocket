import { useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';

import {
  ActionButton,
  Body,
  Card,
  CardTitle,
  Notice,
  Screen,
  Title,
} from '../../components/ui';
import { useLanguage } from '../../i18n/LanguageContext';
import { quoteRows, sampleQuote } from '../../lib/quote';
import { theme } from '../../theme';

/**
 * ReforCAT DEMO — two levels, by design:
 *  1. Public guided tour (this screen): fictional business, sample
 *     conversation and structured quote summary. No live agent, zero cost.
 *  2. Admin live demo (Phase 5): Jaime unlocks it with a PIN to show the
 *     real agent in person, with visible session caps. The PIN check will
 *     live server-side; no secret is ever hardcoded in the client.
 */
export default function DemoScreen() {
  const { t, language } = useLanguage();
  const [pin, setPin] = useState('');

  return (
    <Screen>
      <Title>{t('demo.title')}</Title>
      <Notice>{t('demo.notice')}</Notice>
      <Body>{t('demo.intro')}</Body>

      <Card>
        <CardTitle>{t('demo.conversation.title')}</CardTitle>
        <Body>{t('demo.conversation.client')}</Body>
        <Body>{t('demo.conversation.agent')}</Body>
        <Body>{t('demo.conversation.client2')}</Body>
      </Card>

      <Card>
        <CardTitle>{t('demo.summary.title')}</CardTitle>
        {quoteRows(sampleQuote, language).map((row) => (
          <View key={row.label} style={styles.row}>
            <Text style={styles.label}>{row.label}</Text>
            <Text style={styles.value}>{row.value}</Text>
          </View>
        ))}
      </Card>

      <Card>
        <CardTitle>{t('demo.admin.title')}</CardTitle>
        <Body>{t('demo.admin.body')}</Body>
        <Text style={styles.label}>{t('demo.admin.pinLabel')}</Text>
        <TextInput
          accessibilityLabel={t('demo.admin.pinLabel')}
          value={pin}
          onChangeText={(value) => setPin(value.replace(/\D/g, '').slice(0, 4))}
          placeholder={t('demo.admin.pinPlaceholder')}
          placeholderTextColor={theme.colors.textMuted}
          keyboardType="number-pad"
          secureTextEntry
          editable={false}
          style={styles.pinInput}
        />
        {/* TODO(Phase 5): verify the PIN against the backend proxy and only
            then request an ephemeral agent token. Never hardcode a PIN or
            any API key in the client. */}
        <ActionButton label={t('demo.admin.button')} disabled />
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  row: { gap: 2, paddingVertical: theme.spacing.xs },
  label: {
    color: theme.colors.accent,
    fontSize: theme.fontSize.small,
    fontWeight: '800',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  value: { color: theme.colors.text, fontSize: theme.fontSize.body, lineHeight: 24 },
  pinInput: {
    minHeight: theme.touchTarget,
    borderColor: theme.colors.border,
    borderWidth: 1,
    borderRadius: theme.radius.md,
    color: theme.colors.text,
    fontSize: 22,
    letterSpacing: 8,
    paddingHorizontal: theme.spacing.md,
    opacity: 0.6,
  },
});
