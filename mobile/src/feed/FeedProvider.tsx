import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import type { PropsWithChildren } from 'react';
import { AppState } from 'react-native';

import type { AppFeed } from '@shared/feed';

import { checkForRecipes } from './checkForRecipes';
import type { Check } from './checkForRecipes';
import { loadFeed, saveFeed, syncPhotos } from './storage';

const CHECK_AGAIN_AFTER = 60 * 60 * 1000;

interface FeedContextValue {
  feed: AppFeed;
  // goes up when pictures arrive, so screens look for them again
  photoRevision: number;
  refresh: () => Promise<Check['status']>;
}

const FeedContext = createContext<FeedContextValue | null>(null);

export function FeedProvider({ children }: PropsWithChildren) {
  // read once, before the first screen, so nothing waits for the network
  const [saved, setSaved] = useState(loadFeed);
  const [photoRevision, setPhotoRevision] = useState(0);
  const latest = useRef(saved);
  const checkedAt = useRef(0);
  const running = useRef<Promise<Check['status']> | null>(null);

  const refresh = useCallback(() => {
    running.current ??= (async () => {
      checkedAt.current = Date.now();
      const check = await checkForRecipes({ etag: latest.current.etag });
      if (check.status === 'updated') {
        latest.current = { feed: check.feed, etag: check.etag };
        saveFeed(latest.current);
        setSaved(latest.current);
      }
      if (check.status !== 'offline') {
        await syncPhotos(latest.current.feed);
        setPhotoRevision((value) => value + 1);
      }
      return check.status;
    })().finally(() => {
      running.current = null;
    });
    return running.current;
  }, []);

  useEffect(() => {
    void refresh();
    const subscription = AppState.addEventListener('change', (state) => {
      if (state === 'active' && Date.now() - checkedAt.current >= CHECK_AGAIN_AFTER) {
        void refresh();
      }
    });
    return () => subscription.remove();
  }, [refresh]);

  return <FeedContext value={{ feed: saved.feed, photoRevision, refresh }}>{children}</FeedContext>;
}

export function useFeed(): FeedContextValue {
  const value = useContext(FeedContext);
  if (!value) {
    throw new Error('useFeed needs a FeedProvider');
  }
  return value;
}
