import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';

import type { Section } from '@shared/parseRecipe';

import { useTheme } from './theme';

// ticks last until the app closes, as on the website
const ticked = new Set<string>();

function Tick({ id, label }: { id: string; label: string }) {
  const theme = useTheme();
  const [isOn, setOn] = useState(() => ticked.has(id));

  const toggle = () => {
    if (isOn) {
      ticked.delete(id);
    } else {
      ticked.add(id);
    }
    setOn(!isOn);
  };

  return (
    <Pressable accessibilityRole="checkbox" accessibilityState={{ checked: isOn }} onPress={toggle} style={{ flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 12, borderBottomWidth: 1, borderColor: theme.line }}>
      <View style={{ width: 22, height: 22, borderRadius: 6, borderWidth: 2, alignItems: 'center', justifyContent: 'center', borderColor: isOn ? theme.accent : theme.muted, backgroundColor: isOn ? theme.accent : 'transparent' }}>
        {isOn ? <Text style={{ color: theme.bg, fontSize: 14, fontWeight: '700' }}>✓</Text> : null}
      </View>
      <Text style={{ flex: 1, fontSize: 16, color: isOn ? theme.muted : theme.ink, textDecorationLine: isOn ? 'line-through' : 'none' }}>{label}</Text>
    </Pressable>
  );
}

// `slug` keeps the ticks of one dish apart from another's
export function RecipeSection({ slug, section }: { slug: string; section: Section }) {
  const theme = useTheme();
  const card = { borderWidth: 1, borderRadius: 16, borderColor: theme.line, backgroundColor: theme.card, padding: 14 };
  const body = { fontSize: 16, lineHeight: 24, color: theme.ink };

  return (
    <View style={{ paddingHorizontal: 16, paddingTop: 14, paddingBottom: 10 }}>
      <Text accessibilityRole="header" style={{ fontSize: 22, fontWeight: '700', marginBottom: 10, color: theme.ink }}>
        {section.heading}
      </Text>
      {section.kind === 'checklist' ? section.items.map((item) => <Tick key={item} id={`${slug}:${section.heading}:${item}`} label={item} />) : null}
      {section.kind === 'steps' ? (
        <View style={{ gap: 12 }}>
          {section.steps.map(({ lead, text, tip }, index) => (
            <View key={index} style={card}>
              <Text style={body}>
                <Text style={{ fontWeight: '700', color: theme.accent }}>{index + 1}. </Text>
                {lead ? <Text style={{ fontWeight: '700' }}>{lead} </Text> : null}
                {text}
              </Text>
              {tip ? <Text style={{ marginTop: 6, fontSize: 14, color: theme.muted }}>{tip}</Text> : null}
            </View>
          ))}
        </View>
      ) : null}
      {section.kind === 'table' ? (
        <View style={{ gap: 12 }}>
          {section.rows.map((row) => (
            <View key={row[0]} style={card}>
              {row.map((cell, index) => (
                <Text key={index} style={body}>
                  <Text style={{ color: theme.muted }}>{section.columns[index]}: </Text>
                  {cell}
                </Text>
              ))}
            </View>
          ))}
        </View>
      ) : null}
    </View>
  );
}
