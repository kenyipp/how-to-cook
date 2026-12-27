import { router } from 'expo-router';
import type { StyleProp, ViewStyle } from 'react-native';

import { useLanguage } from './language';
import { PillButton } from './PillButton';

// only an arrow is drawn; a screen reader still says where it goes
export function BackButton({ style }: { style?: StyleProp<ViewStyle> }) {
  const { text } = useLanguage();
  return <PillButton label="←" accessibilityLabel={text.back} onPress={() => router.back()} style={[{ alignSelf: 'flex-start', width: 44, minHeight: 44, paddingHorizontal: 0 }, style]} />;
}
