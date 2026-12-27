import { useEffect, useRef } from 'react';
import { ScrollView, View } from 'react-native';
import type { ScrollViewInstance } from 'react-native';

import { BackButton } from './BackButton';
import { Chip } from './Chip';
import { useTheme } from './theme';

interface SectionBarProps {
  // the page's own back button has scrolled away once the bar is stuck
  isStuck: boolean;
  titles: string[];
  active: number;
  onSelect: (index: number) => void;
  onHeight: (height: number) => void;
}

export function SectionBar({ isStuck, titles, active, onSelect, onHeight }: SectionBarProps) {
  const theme = useTheme();
  const scroll = useRef<ScrollViewInstance>(null);
  const lefts = useRef<number[]>([]);

  // keeps the marked name in sight
  useEffect(() => scroll.current?.scrollTo({ x: Math.max((lefts.current[active] ?? 0) - 48, 0) }), [active]);

  return (
    <View onLayout={({ nativeEvent }) => onHeight(nativeEvent.layout.height)} style={{ flexDirection: 'row', alignItems: 'center', borderBottomWidth: 1, borderColor: theme.line, backgroundColor: theme.bg, minHeight: 65 }}>
      {isStuck ? <BackButton style={{ alignSelf: 'center', marginLeft: 12 }} /> : null}
      <ScrollView style={{ flex: 1 }} ref={scroll} horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8, paddingHorizontal: isStuck ? 8 : 16, paddingVertical: 10, alignItems: 'center' }}>
        {titles.map((title, index) => (
          <View key={title} onLayout={({ nativeEvent }) => (lefts.current[index] = nativeEvent.layout.x)}>
            <Chip label={title} isOn={index === active} onPress={() => onSelect(index)} />
          </View>
        ))}
      </ScrollView>
    </View>
  );
}
