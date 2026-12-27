import { Pressable, Text } from 'react-native';

import { useTheme } from './theme';

export function Chip({ label, isOn, onPress }: { label: string; isOn: boolean; onPress: () => void }) {
  const theme = useTheme();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected: isOn }}
      onPress={onPress}
      style={{ borderWidth: 1, borderRadius: 999, paddingHorizontal: 16, paddingVertical: 9, borderColor: isOn ? theme.accent : theme.line, backgroundColor: isOn ? theme.accent : theme.card }}
    >
      <Text style={{ color: isOn ? theme.bg : theme.ink }}>{label}</Text>
    </Pressable>
  );
}
