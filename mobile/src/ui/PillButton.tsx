import { Pressable, Text } from 'react-native';
import type { StyleProp, ViewStyle } from 'react-native';

import { useTheme } from './theme';

interface PillButtonProps {
  label: string;
  // for a button whose label is only a symbol
  accessibilityLabel?: string;
  onPress: () => void;
  isPrimary?: boolean;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
}

export function PillButton({ label, accessibilityLabel, onPress, isPrimary = false, disabled = false, style }: PillButtonProps) {
  const theme = useTheme();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={[
        { minHeight: 52, borderRadius: 999, borderWidth: 1, paddingHorizontal: 12, alignItems: 'center', justifyContent: 'center' },
        { borderColor: isPrimary ? theme.accent : theme.line, backgroundColor: isPrimary ? theme.accent : theme.card },
        disabled ? { opacity: 0.35 } : null,
        style,
      ]}
    >
      <Text numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.7} style={{ fontSize: 17, fontWeight: '600', color: isPrimary ? theme.bg : theme.ink }}>
        {label}
      </Text>
    </Pressable>
  );
}
