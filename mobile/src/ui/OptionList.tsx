import { Pressable, Text, View } from 'react-native';

import { useTheme } from './theme';

interface OptionListProps<Value> {
  title: string;
  options: { value: Value; label: string }[];
  selected: Value;
  onSelect: (value: Value) => void;
}

export function OptionList<Value extends string>({ title, options, selected, onSelect }: OptionListProps<Value>) {
  const theme = useTheme();

  return (
    <View style={{ gap: 10 }}>
      <Text style={{ fontWeight: '600', color: theme.muted }}>{title}</Text>
      <View accessibilityRole="radiogroup" style={{ borderWidth: 1, borderRadius: 16, borderColor: theme.line, backgroundColor: theme.card }}>
        {options.map(({ value, label }, index) => (
          <Pressable
            key={value}
            accessibilityRole="radio"
            accessibilityState={{ checked: value === selected }}
            onPress={() => onSelect(value)}
            style={{ flexDirection: 'row', justifyContent: 'space-between', padding: 16, borderTopWidth: index > 0 ? 1 : 0, borderColor: theme.line }}
          >
            <Text style={{ fontSize: 17, color: theme.ink }}>{label}</Text>
            {value === selected ? <Text style={{ fontSize: 17, fontWeight: '700', color: theme.accent }}>✓</Text> : null}
          </Pressable>
        ))}
      </View>
    </View>
  );
}
