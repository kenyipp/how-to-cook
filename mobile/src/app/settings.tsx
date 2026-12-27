import Constants from 'expo-constants';
import { ScrollView, Text } from 'react-native';

import { LANGS } from '@shared/i18n';
import type { Lang } from '@shared/i18n';

import { APPEARANCES, setAppearance, useAppearance } from '@/ui/appearance';
import type { AppearanceChoice } from '@/ui/appearance';
import { BackButton } from '@/ui/BackButton';
import { setLanguage, useLanguage } from '@/ui/language';
import { OptionList } from '@/ui/OptionList';
import { useTheme } from '@/ui/theme';

// each name in its own language, so it can be found from either one
const NAMES: Record<Lang, string> = { en: 'English', zh: '中文' };

export default function SettingsScreen() {
  const theme = useTheme();
  const { lang, text } = useLanguage();
  const appearance = useAppearance();
  const appearanceNames: Record<AppearanceChoice, string> = { system: text.matchPhone, light: text.light, dark: text.dark };

  return (
    <ScrollView contentContainerStyle={{ padding: 16, gap: 20 }}>
      <BackButton />
      <Text accessibilityRole="header" style={{ fontSize: 30, fontWeight: '700', color: theme.ink }}>
        {text.settings}
      </Text>
      <OptionList title={text.language} options={LANGS.map((value) => ({ value, label: NAMES[value] }))} selected={lang} onSelect={setLanguage} />
      <OptionList title={text.appearance} options={APPEARANCES.map((value) => ({ value, label: appearanceNames[value] }))} selected={appearance} onSelect={setAppearance} />
      <Text style={{ textAlign: 'center', color: theme.muted }}>
        {text.version} {Constants.expoConfig?.version}
      </Text>
    </ScrollView>
  );
}
