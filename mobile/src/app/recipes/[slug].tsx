import { router, useFocusEffect, useLocalSearchParams } from 'expo-router';
import { useCallback, useRef, useState } from 'react';
import { ScrollView, Text, View } from 'react-native';
import type { NativeScrollEvent, NativeSyntheticEvent, ScrollViewInstance } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { formatMinutes } from '@shared/i18n';

import { useFeed } from '@/feed/FeedProvider';
import { getActiveSection } from '@/recipes/getActiveSection';
import { getIngredientCount, getSteps } from '@/recipes/getSteps';
import { readProgress } from '@/recipes/progress';
import { BackButton } from '@/ui/BackButton';
import { DishImage } from '@/ui/DishImage';
import { useLanguage } from '@/ui/language';
import { PillButton } from '@/ui/PillButton';
import { RecipeSection } from '@/ui/RecipeSection';
import { SectionBar } from '@/ui/SectionBar';
import { useTheme } from '@/ui/theme';

export default function RecipeScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const { lang, text } = useLanguage();
  const { feed } = useFeed();
  const { slug } = useLocalSearchParams<{ slug: string }>();
  const [step, setStep] = useState(0);
  const recipe = feed.recipes.find((candidate) => candidate.slug === slug);
  const content = recipe?.content[lang];
  const stepCount = content ? getSteps(content).length : 0;
  const [active, setActive] = useState(0);
  const [isStuck, setStuck] = useState(false);
  const scroll = useRef<ScrollViewInstance>(null);
  const tops = useRef<number[]>([]);
  const barHeight = useRef(0);
  // a name that was tapped stays marked until the page is dragged again
  const isJumping = useRef(false);

  // the step moves while cooking, so it is read again on the way back
  useFocusEffect(useCallback(() => setStep(readProgress({ slug, stepCount })), [slug, stepCount]));

  // a dish taken off the site while its page was open
  if (!recipe || !content) {
    return <PillButton label={text.back} onPress={() => router.back()} style={{ margin: 16 }} />;
  }

  const jumpTo = (index: number) => {
    isJumping.current = true;
    setActive(index);
    scroll.current?.scrollTo({ y: (tops.current[index] ?? 0) - barHeight.current });
  };

  const onScroll = ({ nativeEvent }: NativeSyntheticEvent<NativeScrollEvent>) => {
    const { contentOffset, contentSize, layoutMeasurement } = nativeEvent;
    // the bar sits just above the first section
    setStuck(contentOffset.y >= (tops.current[0] ?? 0) - barHeight.current - 1);
    if (!isJumping.current) {
      const isAtEnd = contentOffset.y + layoutMeasurement.height >= contentSize.height - 1;
      setActive(getActiveSection({ tops: tops.current, offset: contentOffset.y + barHeight.current, isAtEnd }));
    }
  };

  return (
    <View style={{ flex: 1 }}>
      {/* the section bar is the second child, and stays at the top once it gets there */}
      <ScrollView
        ref={scroll}
        stickyHeaderIndices={[1]}
        onScroll={onScroll}
        onScrollBeginDrag={() => (isJumping.current = false)}
        scrollEventThrottle={32}
        contentContainerStyle={{ paddingBottom: 24 }}
      >
        <View style={{ paddingBottom: 10 }}>
          <BackButton style={{ margin: 12 }} />
          <DishImage recipe={recipe} />
          <View style={{ paddingHorizontal: 16 }}>
            <Text style={{ marginTop: 16, fontWeight: '600', color: theme.accent }}>{feed.categories.find(({ id }) => id === recipe.category)?.name[lang]}</Text>
            <Text accessibilityRole="header" style={{ marginTop: 4, fontSize: 30, fontWeight: '700', color: theme.ink }}>
              {content.title}
            </Text>
            <Text style={{ marginTop: 10, color: theme.muted }}>
              {getIngredientCount(content)} {text.ingredientUnit} · {stepCount} {text.stepUnit}
            </Text>
            <Text style={{ marginTop: 2, color: theme.muted }}>
              {text.prepTime} {formatMinutes({ minutes: recipe.prepMinutes, lang })} · {text.cookTime} {formatMinutes({ minutes: recipe.cookMinutes, lang })}
            </Text>
          </View>
        </View>
        <SectionBar isStuck={isStuck} titles={content.sections.map(({ heading }) => heading)} active={active} onSelect={jumpTo} onHeight={(height) => (barHeight.current = height)} />
        {content.sections.map((section, index) => (
          <View key={`${lang}:${section.heading}`} onLayout={({ nativeEvent }) => (tops.current[index] = nativeEvent.layout.y)}>
            <RecipeSection slug={slug} section={section} />
          </View>
        ))}
      </ScrollView>
      {stepCount > 0 ? (
        <View style={{ paddingHorizontal: 16, paddingTop: 10, paddingBottom: insets.bottom + 10, borderTopWidth: 1, borderColor: theme.line }}>
          <PillButton
            isPrimary
            label={step > 0 ? `${text.continueCooking} ${step + 1}` : text.startCooking}
            onPress={() => router.push({ pathname: '/cook/[slug]', params: { slug } })}
          />
        </View>
      ) : null}
    </View>
  );
}
