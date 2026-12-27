import { router } from 'expo-router';
import { Pressable, ScrollView, Text, View } from 'react-native';

import { addMinute, formatClock, isDone, stopTimer } from '@shared/timers';

import { saveProgress } from '@/recipes/progress';
import { timerStore, useTimers } from '@/timers/store';

import { useLanguage } from './language';
import { useTheme } from './theme';

export function TimerBar() {
  const theme = useTheme();
  const { text } = useLanguage();
  const { timers, now } = useTimers();

  if (timers.length === 0) {
    return null;
  }

  // a timer's id is its dish, step and place in the step
  const open = (id: string) => {
    const [slug, step] = id.split(':');
    saveProgress({ slug, step: Number(step) });
    // nothing to dismiss on the list, and asking anyway is an error
    if (router.canDismiss()) {
      router.dismissAll();
    }
    router.push({ pathname: '/cook/[slug]', params: { slug } });
  };

  return (
    <ScrollView style={{ flexGrow: 0, maxHeight: 180, borderBottomWidth: 1, borderColor: theme.line, backgroundColor: theme.card }}>
      {timers.map((timer) => {
        const { id, label } = timer;
        const done = isDone({ timer, now });
        const color = done ? theme.bg : theme.ink;
        const button = { borderWidth: 1, borderColor: color, borderRadius: 999, paddingHorizontal: 14, paddingVertical: 8 };
        return (
          <View key={id} style={{ flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 16, paddingVertical: 8, backgroundColor: done ? theme.accent : 'transparent' }}>
            <Pressable accessibilityRole="button" style={{ flex: 1 }} onPress={() => open(id)}>
              <Text numberOfLines={1} style={{ fontSize: 13, color }}>
                {label}
              </Text>
              {done ? (
                <Text accessibilityRole="alert" style={{ fontWeight: '700', color }}>
                  {text.timeUp}
                </Text>
              ) : (
                <Text style={{ fontSize: 20, fontWeight: '700', fontVariant: ['tabular-nums'], color }}>{formatClock({ timer, now })}</Text>
              )}
            </Pressable>
            <Pressable accessibilityRole="button" accessibilityLabel={`${text.addMinute}: ${label}`} style={button} onPress={() => timerStore.update((state) => addMinute({ ...state, id }))}>
              <Text style={{ fontWeight: '600', color }}>{text.addMinute}</Text>
            </Pressable>
            <Pressable accessibilityRole="button" accessibilityLabel={`${text.stopTimer}: ${label}`} style={button} onPress={() => timerStore.update((state) => stopTimer({ ...state, id }))}>
              <Text style={{ fontWeight: '600', color }}>{text.stopTimer}</Text>
            </Pressable>
          </View>
        );
      })}
    </ScrollView>
  );
}
