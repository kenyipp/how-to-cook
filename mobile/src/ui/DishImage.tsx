import { Image } from 'expo-image';
import { useEffect, useState } from 'react';
import { Text, View } from 'react-native';

import type { FeedRecipe } from '@shared/feed';

import { useFeed } from '@/feed/FeedProvider';
import { getSavedPhoto } from '@/feed/storage';

import { useLanguage } from './language';
import { useTheme } from './theme';

export function DishImage({ recipe }: { recipe: FeedRecipe }) {
  const theme = useTheme();
  const { text } = useLanguage();
  const { photoRevision } = useFeed();
  const [hasFailed, setFailed] = useState(false);
  const url = recipe.photo?.url;
  const source = url ? (getSavedPhoto(url) ?? url) : null;

  // a picture that could not load is tried again when more arrive
  useEffect(() => setFailed(false), [source, photoRevision]);

  return (
    <View style={{ aspectRatio: 4 / 3, alignItems: 'center', justifyContent: 'center', backgroundColor: theme.tints[recipe.category] ?? theme.line }}>
      {source && !hasFailed ? (
        <>
          <Image source={source} onError={() => setFailed(true)} style={{ position: 'absolute', width: '100%', height: '100%' }} contentFit="cover" />
          {recipe.photo?.isAi ? (
            <Text style={{ position: 'absolute', right: 8, bottom: 8, overflow: 'hidden', borderRadius: 10, paddingHorizontal: 8, paddingVertical: 3, fontSize: 11, color: '#ffffff', backgroundColor: 'rgba(0,0,0,0.6)' }}>
              {text.aiPhotoLabel}
            </Text>
          ) : null}
        </>
      ) : (
        <Text style={{ fontSize: 56 }}>{recipe.emoji}</Text>
      )}
    </View>
  );
}
