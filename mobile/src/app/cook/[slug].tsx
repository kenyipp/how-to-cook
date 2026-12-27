import { useKeepAwake } from 'expo-keep-awake';
import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { PanResponder, ScrollView, Text, useWindowDimensions, View } from 'react-native';
import type { ScrollViewInstance } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { getSwipe } from '@shared/getSwipe';
import { formatMinutes } from '@shared/i18n';
import { getStepName } from '@shared/parseRecipe';
import { formatClock, startTimer } from '@shared/timers';

import { useFeed } from '@/feed/FeedProvider';
import { getSteps } from '@/recipes/getSteps';
import { readProgress, saveProgress } from '@/recipes/progress';
import { timerStore, useTimers } from '@/timers/store';
import { useLanguage } from '@/ui/language';
import { PillButton } from '@/ui/PillButton';
import { RecipeSection } from '@/ui/RecipeSection';
import { useTheme } from '@/ui/theme';

export default function CookScreen() {
  useKeepAwake();
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const { lang, text } = useLanguage();
  const { feed } = useFeed();
  const { slug } = useLocalSearchParams<{ slug: string }>();
  // taken once, so recipes arriving while cooking do not move the steps
  const [recipe] = useState(() => feed.recipes.find((candidate) => candidate.slug === slug));
  const content = recipe?.content[lang];
  const steps = content ? getSteps(content) : [];
  const [step, setStep] = useState(() => readProgress({ slug, stepCount: steps.length }));
  const [showIngredients, setShowIngredients] = useState(false);
  const { timers, now } = useTimers();
  const scroll = useRef<ScrollViewInstance>(null);

  useEffect(() => scroll.current?.scrollTo({ y: 0, animated: false }), [step, showIngredients]);

  const goTo = (next: number) => {
    if (next >= 0 && next < steps.length) {
      setStep(next);
      saveProgress({ slug, step: next });
    }
  };

  // the responder is made once, so it calls through a ref that always holds the current step
  const swipe = useRef<(direction: 'next' | 'previous') => void>(() => {});
  swipe.current = (direction) => {
    if (!showIngredients) {
      goTo(direction === 'next' ? step + 1 : step - 1);
    }
  };
  const [pan] = useState(() =>
    PanResponder.create({
      // only a sideways drag, so scrolling stays with the list
      onMoveShouldSetPanResponder: (_, { dx, dy, numberActiveTouches }) => numberActiveTouches === 1 && Math.abs(dx) > 12 && Math.abs(dx) > Math.abs(dy) * 2,
      onPanResponderRelease: (_, { x0, y0, dx, dy }) => {
        const direction = getSwipe({ from: { x: x0, y: y0 }, to: { x: x0 + dx, y: y0 + dy }, width });
        if (direction) {
          swipe.current(direction);
        }
      },
    }),
  );

  const current = steps[step];
  if (!content || !current) {
    return <PillButton label={text.close} onPress={() => router.back()} style={{ margin: 16 }} />;
  }

  const isLast = step === steps.length - 1;
  const finish = () => {
    goTo(0);
    router.back();
  };

  return (
    <View style={{ flex: 1 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 16, paddingVertical: 10 }}>
        <Text numberOfLines={1} style={{ flex: 1, fontWeight: '600', color: theme.ink }}>
          {content.title}
        </Text>
        <Text style={{ color: theme.muted, fontVariant: ['tabular-nums'] }}>
          {step + 1} / {steps.length}
        </Text>
        <PillButton label="✕" onPress={() => router.back()} style={{ minHeight: 44, width: 44, paddingHorizontal: 0 }} />
      </View>

      <View style={{ flex: 1 }} {...pan.panHandlers}>
        <ScrollView ref={scroll} contentContainerStyle={{ paddingBottom: 32 }}>
          {showIngredients ? (
            content.sections.filter((section) => section.kind !== 'steps').map((section) => <RecipeSection key={`${lang}:${section.heading}`} slug={slug} section={section} />)
          ) : (
            <View style={{ paddingHorizontal: 20, paddingTop: 12, gap: 16 }}>
              {current.lead ? <Text style={{ fontSize: 30, fontWeight: '700', color: theme.ink }}>{current.lead}</Text> : null}
              <Text style={{ fontSize: 24, lineHeight: 36, color: theme.ink }}>{current.text}</Text>
              {current.tip ? (
                <Text style={{ fontSize: 17, lineHeight: 25, borderWidth: 1, borderRadius: 16, padding: 14, borderColor: theme.line, backgroundColor: theme.card, color: theme.muted }}>{current.tip}</Text>
              ) : null}
              {current.timers?.map(({ label, minutes }, index) => {
                const id = `${slug}:${step}:${index}`;
                const timer = timers.find((candidate) => candidate.id === id);
                const name = label ?? getStepName(current) ?? `${step + 1}`;
                return (
                  <PillButton
                    key={id}
                    isPrimary={!timer}
                    disabled={Boolean(timer)}
                    label={`⏱ ${label ? `${label}: ` : ''}${timer ? formatClock({ timer, now }) : `${text.startTimer} ${formatMinutes({ minutes, lang })}`}`}
                    onPress={() => timerStore.update((state) => startTimer({ ...state, id, label: `${content.title} · ${name}`, minutes }))}
                  />
                );
              })}
              {timers.length > 0 ? <Text style={{ color: theme.muted }}>{text.keepAppOpen}</Text> : null}
            </View>
          )}
        </ScrollView>
      </View>

      <View style={{ flexDirection: 'row', gap: 10, paddingHorizontal: 16, paddingTop: 10, paddingBottom: insets.bottom + 10, borderTopWidth: 1, borderColor: theme.line }}>
        <PillButton style={{ flex: 1 }} label={text.previous} disabled={showIngredients || step === 0} onPress={() => goTo(step - 1)} />
        <PillButton style={{ flex: 1 }} label={showIngredients ? text.backToStep : text.ingredients} onPress={() => setShowIngredients(!showIngredients)} />
        <PillButton style={{ flex: 1 }} isPrimary label={isLast ? text.finish : text.next} disabled={showIngredients} onPress={() => (isLast ? finish() : goTo(step + 1))} />
      </View>
    </View>
  );
}
