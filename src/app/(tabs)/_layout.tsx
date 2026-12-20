import { Tabs } from 'expo-router';
import { Text, type ColorValue } from 'react-native';

import { useLanguage } from '../../i18n/LanguageContext';
import { theme } from '../../theme';

function TabIcon({ glyph, color }: { glyph: string; color: ColorValue }) {
  return <Text style={{ color, fontSize: 20 }}>{glyph}</Text>;
}

export default function TabsLayout() {
  const { t } = useLanguage();

  return (
    <Tabs
      screenOptions={{
        headerStyle: { backgroundColor: theme.colors.background },
        headerTintColor: theme.colors.text,
        headerTitleStyle: { fontWeight: '800' },
        tabBarStyle: {
          backgroundColor: theme.colors.surface,
          borderTopColor: theme.colors.border,
          minHeight: 64,
        },
        tabBarActiveTintColor: theme.colors.accent,
        tabBarInactiveTintColor: theme.colors.textMuted,
        tabBarLabelStyle: { fontSize: 13, fontWeight: '700' },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: t('tab.home'),
          tabBarIcon: ({ color }) => <TabIcon glyph="⌂" color={color} />,
        }}
      />
      <Tabs.Screen
        name="triage"
        options={{
          title: t('tab.triage'),
          tabBarIcon: ({ color }) => <TabIcon glyph="🎙" color={color} />,
        }}
      />
      <Tabs.Screen
        name="guides"
        options={{
          title: t('tab.guides'),
          tabBarIcon: ({ color }) => <TabIcon glyph="♪" color={color} />,
        }}
      />
      <Tabs.Screen
        name="demo"
        options={{
          title: t('tab.demo'),
          tabBarIcon: ({ color }) => <TabIcon glyph="▣" color={color} />,
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: t('tab.settings'),
          tabBarIcon: ({ color }) => <TabIcon glyph="⚙" color={color} />,
        }}
      />
    </Tabs>
  );
}
