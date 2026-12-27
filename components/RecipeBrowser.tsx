'use client';

import Link from 'next/link';
import { useState } from 'react';

import { DishImage } from '@/components/DishImage';
import { filterCards } from '@/shared/filterCards';
import { CATEGORIES, UI } from '@/shared/i18n';
import type { Category, Lang } from '@/shared/i18n';
import { INGREDIENTS } from '@/lib/ingredients';
import type { IngredientId } from '@/lib/ingredients';
import type { RecipeCard } from '@/lib/recipes';

interface RecipeBrowserProps {
  cards: RecipeCard[];
  lang: Lang;
}

export function RecipeBrowser({ cards, lang }: RecipeBrowserProps) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<Category | null>(null);

  const [picked, setPicked] = useState<IngredientId[]>([]);

  const text = UI[lang];
  const visible = filterCards({ cards, query, category, picked });
  const toggle = (id: IngredientId) =>
    setPicked((current) => (current.includes(id) ? current.filter((value) => value !== id) : [...current, id]));
  const options: { value: Category | null; label: string }[] = [
    { value: null, label: text.all },
    ...CATEGORIES.map((value) => ({ value, label: text.categories[value] })),
  ];

  return (
    <>
      <input
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        aria-label={text.searchLabel}
        placeholder={text.searchPlaceholder}
        className="w-full rounded-full border border-line bg-card px-6 py-4 text-base shadow-[0_8px_24px_var(--shadow)] placeholder:text-muted"
      />

      <div className="mt-5 flex flex-wrap justify-center gap-2">
        {options.map(({ value, label }) => (
          <button
            key={label}
            type="button"
            aria-pressed={category === value}
            onClick={() => setCategory(value)}
            className="cursor-pointer rounded-full border border-line bg-card px-4 py-2 text-sm aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:text-bg"
          >
            {label}
          </button>
        ))}
      </div>

      <section aria-labelledby="picker-title" className="mt-6 rounded-3xl border border-line bg-card p-5">
        <div className="flex items-baseline justify-between gap-4">
          <h2 id="picker-title" className="font-display text-xl font-bold">
            {text.pickerTitle}
          </h2>
          {picked.length > 0 ? (
            <button type="button" onClick={() => setPicked([])} className="cursor-pointer text-sm text-accent underline">
              {text.clear}
            </button>
          ) : null}
        </div>
        <p className="mt-1 text-sm text-muted">{text.pickerHint}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {INGREDIENTS.map(({ id, emoji, name }) => (
            <button
              key={id}
              type="button"
              aria-pressed={picked.includes(id)}
              onClick={() => toggle(id)}
              className="cursor-pointer rounded-full border border-line bg-bg px-4 py-2 text-sm aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:text-bg"
            >
              <span aria-hidden="true">{emoji} </span>
              {name[lang]}
            </button>
          ))}
        </div>
      </section>

      <p role="status" className="mt-8 text-muted empty:hidden">
        {visible.length === 0 ? text.noResults : null}
      </p>

      <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((card) => (
          <li key={card.slug}>
            <Link
              href={`/${lang}/recipes/${card.slug}`}
              className="group block h-full overflow-hidden rounded-3xl border border-line bg-card transition duration-300 hover:shadow-[0_16px_40px_var(--shadow)] motion-safe:hover:-translate-y-1"
            >
              <DishImage
                photo={card.photo}
                aiLabel={text.aiPhotoLabel}
                emoji={card.emoji}
                category={card.category}
                sizes="(min-width: 1024px) 320px, (min-width: 640px) 50vw, 100vw"
              />
              <div className="p-5">
                <p className="text-xs font-semibold tracking-wide text-accent">{text.categories[card.category]}</p>
                <h2 className="mt-2 font-display text-xl font-bold text-balance">{card.title}</h2>
                <p className="mt-2 text-sm text-muted">
                  {card.ingredientCount} {text.ingredientUnit} · {card.stepCount} {text.stepUnit}
                </p>
                {picked.length > 0 ? (
                  <p className="mt-2 text-sm font-semibold text-accent">
                    {text.uses}{' '}
                    {INGREDIENTS.filter(({ id }) => picked.includes(id) && card.ingredients.includes(id))
                      .map(({ name }) => name[lang])
                      .join(lang === 'zh' ? '、' : ', ')}
                  </p>
                ) : null}
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
