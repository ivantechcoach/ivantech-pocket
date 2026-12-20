import { ActionButton, Body, Card, CardTitle, Screen, Title } from '../../components/ui';
import { useLanguage } from '../../i18n/LanguageContext';
import { languageNames, type Language } from '../../i18n/translations';

const languages: readonly Language[] = ['es', 'ca', 'en'];

export default function SettingsScreen() {
  const { t, language, setLanguage } = useLanguage();

  return (
    <Screen>
      <Title>{t('settings.title')}</Title>

      <Card>
        <CardTitle>{t('settings.language')}</CardTitle>
        <Body>{t('settings.language.body')}</Body>
        {languages.map((code) => (
          <ActionButton
            key={code}
            label={languageNames[code]}
            selected={language === code}
            onPress={() => setLanguage(code)}
          />
        ))}
      </Card>

      <Card>
        <CardTitle>{t('settings.about.title')}</CardTitle>
        <Body>{t('settings.about.body')}</Body>
      </Card>

      <Card>
        <CardTitle>{t('settings.privacy.title')}</CardTitle>
        <Body>{t('settings.privacy.body')}</Body>
      </Card>
    </Screen>
  );
}
