'use client';

import Link from 'next/link';
import { Suspense, useRef } from 'react';

import { DishImage } from '@/components/DishImage';
import { Pagination } from '@/components/Pagination';
import { filterCards } from '@/lib/filterCards';
import { CATEGORIES, UI } from '@/lib/i18n';
import type { Category, Lang } from '@/lib/i18n';
import { INGREDIENTS } from '@/lib/ingredients';
import type { IngredientId } from '@/lib/ingredients';
import { paginate } from '@/lib/paginate';
import type { RecipeCard } from '@/lib/recipes';
import { AddressWatcher, useBrowseState } from '@/lib/useBrowseState';
import { usePageSize } from '@/lib/usePageSize';

interface RecipeBrowserProps {
  cards: RecipeCard[];
  lang: Lang;
}

export function RecipeBrowser({ cards, lang }: RecipeBrowserProps) {
  const { state, setFilters, setPage } = useBrowseState();
  const { query, category, picked } = state;
  const list = useRef<HTMLUListElement>(null);
  const size = usePageSize();

  const text = UI[lang];
  const visible = filterCards({ cards, query, category, picked });
  const { items, page, pageCount } = paginate({ items: visible, page: state.page, size });
  const toggle = (id: IngredientId) =>
    setFilters({ picked: picked.includes(id) ? picked.filter((value) => value !== id) : [...picked, id] });
  const openPage = (next: number) => {
    setPage(next);
    list.current?.scrollIntoView({ block: 'start' });
  };
  const options: { value: Category | null; label: string }[] = [
    { value: null, label: text.all },
    ...CATEGORIES.map((value) => ({ value, label: text.categories[value] })),
  ];

  return (
    <>
      <Suspense fallback={null}>
        <AddressWatcher />
      </Suspense>
      <input
        type="search"
        value={query}
        onChange={(event) => setFilters({ query: event.target.value })}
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
            onClick={() => setFilters({ category: value })}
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
            <button type="button" onClick={() => setFilters({ picked: [] })} className="cursor-pointer text-sm text-accent underline">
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

      <ul ref={list} className="mt-8 grid scroll-mt-6 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((card) => (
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

      <Pagination lang={lang} page={page} pageCount={pageCount} onChange={openPage} />
    </>
  );
}
