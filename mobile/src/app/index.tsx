import { Image } from 'expo-image';
import { router } from 'expo-router';
import { useState } from 'react';
import { FlatList, Pressable, RefreshControl, ScrollView, Text, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { filterCards } from '@shared/filterCards';
import { formatMinutes } from '@shared/i18n';

import gear from '@assets/gear.png';
import logo from '@assets/logo.png';

import { useFeed } from '@/feed/FeedProvider';
import { Chip } from '@/ui/Chip';
import { DishImage } from '@/ui/DishImage';
import { useLanguage } from '@/ui/language';
import { useTheme } from '@/ui/theme';

export default function RecipeList() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const { lang, text } = useLanguage();
  const { feed, refresh } = useFeed();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<string | null>(null);
  const [picked, setPicked] = useState<string[]>([]);
  const [isPickerOpen, setPickerOpen] = useState(false);
  const [isRefreshing, setRefreshing] = useState(false);
  const [isOffline, setOffline] = useState(false);

  const visible = filterCards({ cards: feed.recipes, query, category, picked });
  const toggle = (id: string) => setPicked((current) => (current.includes(id) ? current.filter((value) => value !== id) : [...current, id]));

  const onRefresh = async () => {
    setRefreshing(true);
    const status = await refresh();
    setOffline(status === 'offline');
    setRefreshing(false);
  };

  const header = (
    <View style={{ gap: 14, marginBottom: 16 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingTop: 12 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
          <Image source={logo} tintColor={theme.accent} style={{ width: 22, height: 22 }} />
          <Text accessibilityRole="header" style={{ fontSize: 16, fontWeight: '700', color: theme.ink }}>
            {text.siteTitle}
          </Text>
        </View>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={text.settings}
          onPress={() => router.push('/settings')}
          style={{ width: 44, height: 44, borderRadius: 22, borderWidth: 1, alignItems: 'center', justifyContent: 'center', borderColor: theme.line, backgroundColor: theme.card }}
        >
          <Image source={gear} tintColor={theme.ink} style={{ width: 22, height: 22 }} />
        </Pressable>
      </View>
      {isOffline ? <Text style={{ color: theme.accent }}>{text.noConnection}</Text> : null}
      <TextInput
        value={query}
        onChangeText={setQuery}
        accessibilityLabel={text.searchLabel}
        placeholder={text.searchPlaceholder}
        placeholderTextColor={theme.muted}
        autoCorrect={false}
        clearButtonMode="while-editing"
        style={{ borderWidth: 1, borderRadius: 999, paddingHorizontal: 20, paddingVertical: 14, fontSize: 16, borderColor: theme.line, backgroundColor: theme.card, color: theme.ink }}
      />
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }}>
        <Chip label={text.all} isOn={category === null} onPress={() => setCategory(null)} />
        {feed.categories.map(({ id, name }) => (
          <Chip key={id} label={name[lang]} isOn={category === id} onPress={() => setCategory(id)} />
        ))}
      </ScrollView>
      <View style={{ borderWidth: 1, borderRadius: 20, padding: 14, gap: 10, borderColor: theme.line, backgroundColor: theme.card }}>
        <Pressable accessibilityRole="button" accessibilityState={{ expanded: isPickerOpen }} onPress={() => setPickerOpen(!isPickerOpen)}>
          <Text style={{ fontSize: 17, fontWeight: '700', color: theme.ink }}>
            {text.pickerTitle} {picked.length > 0 ? `(${picked.length}) ` : ''}
            {isPickerOpen ? '▴' : '▾'}
          </Text>
        </Pressable>
        {isPickerOpen ? (
          <>
            <Text style={{ color: theme.muted }}>{text.pickerHint}</Text>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
              {feed.ingredients.map(({ id, emoji, name }) => (
                <Chip key={id} label={`${emoji} ${name[lang]}`} isOn={picked.includes(id)} onPress={() => toggle(id)} />
              ))}
              {picked.length > 0 ? <Chip label={text.clear} isOn={false} onPress={() => setPicked([])} /> : null}
            </View>
          </>
        ) : null}
      </View>
    </View>
  );

  return (
    <FlatList
      data={visible}
      keyExtractor={({ slug }) => slug}
      numColumns={2}
      columnWrapperStyle={{ gap: 12 }}
      contentContainerStyle={{ gap: 12, paddingHorizontal: 16, paddingBottom: insets.bottom + 16 }}
      keyboardShouldPersistTaps="handled"
      keyboardDismissMode="on-drag"
      refreshControl={<RefreshControl refreshing={isRefreshing} onRefresh={onRefresh} tintColor={theme.accent} />}
      ListHeaderComponent={header}
      ListEmptyComponent={<Text style={{ color: theme.muted }}>{text.noResults}</Text>}
      renderItem={({ item }) => (
        // half the width, so a last dish on its own does not stretch across
        <Pressable
          accessibilityRole="button"
          onPress={() => router.push({ pathname: '/recipes/[slug]', params: { slug: item.slug } })}
          style={{ width: '48.4%', borderWidth: 1, borderRadius: 20, overflow: 'hidden', borderColor: theme.line, backgroundColor: theme.card }}
        >
          <DishImage recipe={item} />
          <View style={{ padding: 10, gap: 4 }}>
            <Text style={{ fontSize: 16, fontWeight: '700', color: theme.ink }}>{item.content[lang].title}</Text>
            <Text style={{ fontSize: 12, color: theme.muted }}>{formatMinutes({ minutes: item.prepMinutes + item.cookMinutes, lang })}</Text>
          </View>
        </Pressable>
      )}
    />
  );
}
