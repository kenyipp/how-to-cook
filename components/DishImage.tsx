import Image from 'next/image';

import type { Category } from '@/shared/i18n';
import type { Photo } from '@/lib/recipes';

interface DishImageProps {
  photo: Photo | null;
  aiLabel: string;
  // the recipe page uses a wider frame so the ingredients stay on the first screen
  wide?: boolean;
  emoji: string;
  // left empty where the dish name is already written next to the picture
  alt?: string;
  sizes: string;
  category?: Category;
  priority?: boolean;
}

export function DishImage({ photo, aiLabel, wide = false, emoji, sizes, category, priority = false, alt = '' }: DishImageProps) {
  const shape = wide ? 'aspect-[4/3] sm:aspect-[21/9]' : 'aspect-[4/3]';

  return (
    <div data-category={category} className={`tinted relative flex ${shape} items-center justify-center overflow-hidden`}>
      {photo ? (
        <>
          <Image src={photo.src} alt={alt} fill sizes={sizes} preload={priority} className="object-cover" />
          {photo.isAi ? (
            <span className="absolute right-3 bottom-3 rounded-full bg-black/60 px-3 py-1 text-xs text-white">{aiLabel}</span>
          ) : null}
        </>
      ) : (
        <span
          aria-hidden="true"
          className="plate size-32 text-6xl transition-transform duration-300 motion-safe:group-hover:scale-110"
        >
          {emoji}
        </span>
      )}
    </div>
  );
}
