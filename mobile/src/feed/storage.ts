import { Directory, File, Paths } from 'expo-file-system';

import type { AppFeed } from '@shared/feed';

import bundled from '@assets/recipes.json';

import { getPhotoName } from './getPhotoName';
import { validateFeed } from './validate';

export interface SavedFeed {
  feed: AppFeed;
  etag: string | null;
}

const feedFile = () => new File(Paths.document, 'recipes.json');
const photoFolder = () => new Directory(Paths.document, 'photos');

// the recipes and their tag are one file, so they cannot disagree
export function loadFeed(): SavedFeed {
  try {
    const file = feedFile();
    if (file.exists) {
      const saved = JSON.parse(file.textSync()) as { feed: unknown; etag: string | null };
      const feed = validateFeed(saved.feed);
      if (feed) {
        return { feed, etag: saved.etag };
      }
    }
  } catch {
    // an unreadable file is replaced by the next download
  }
  return { feed: bundled as unknown as AppFeed, etag: null };
}

// written beside the old file and then moved over it, so half a file never replaces good recipes
export function saveFeed({ feed, etag }: SavedFeed): void {
  const next = new File(Paths.document, 'recipes.next.json');
  next.writeSync(JSON.stringify({ feed, etag }));
  next.moveSync(feedFile(), { overwrite: true });
}

export function getSavedPhoto(url: string): string | null {
  const file = new File(photoFolder(), getPhotoName(url));
  return file.exists ? file.uri : null;
}

export async function syncPhotos(feed: AppFeed): Promise<void> {
  const folder = photoFolder();
  folder.create({ idempotent: true, intermediates: true });
  const wanted = new Map(feed.recipes.flatMap(({ photo }) => (photo ? [[getPhotoName(photo.url), photo.url] as const] : [])));

  for (const [name, url] of wanted) {
    const file = new File(folder, name);
    if (file.exists) {
      continue;
    }
    const part = new File(Paths.cache, `${name}.part`);
    try {
      await File.downloadFileAsync(url, part, { idempotent: true });
      part.moveSync(file);
    } catch {
      // tried again at the next check
    }
  }

  for (const item of folder.list()) {
    if (!wanted.has(item.name)) {
      item.delete();
    }
  }
}
