import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import { CookMode } from '@/components/CookMode';
import { DishImage } from '@/components/DishImage';
import { JsonLd } from '@/components/JsonLd';
import { RecipeSection } from '@/components/RecipeSection';
import { CATALOG } from '@/lib/catalog';
import { formatMinutes, isLang, UI } from '@/lib/i18n';
import { getCounts, getPhoto, getRecipe, getRecipePath } from '@/lib/recipes';
import { getPageMetadata, getRecipeDescription, getRecipeJsonLd } from '@/lib/seo';

interface RecipePageProps {
  params: Promise<{ lang: string; slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return CATALOG.map(({ slug }) => ({ slug }));
}

async function resolve(params: RecipePageProps['params']) {
  const { lang, slug } = await params;
  const entry = CATALOG.find((candidate) => candidate.slug === slug);
  if (!isLang(lang) || !entry) {
    notFound();
  }
  return { lang, entry, recipe: getRecipe({ entry, lang }) };
}

export async function generateMetadata({ params }: RecipePageProps): Promise<Metadata> {
  const { lang, entry, recipe } = await resolve(params);
  const title = `${recipe.title}${UI[lang].recipeTitleSuffix}`;
  const photo = getPhoto(entry);

  return {
    title,
    ...getPageMetadata({
      lang,
      slug: entry.slug,
      title,
      description: getRecipeDescription({ entry, recipe, lang }),
      image: photo ? { photo, alt: recipe.title } : null,
    }),
  };
}

export default async function RecipePage({ params }: RecipePageProps) {
  const { lang, entry, recipe } = await resolve(params);
  const text = UI[lang];
  const photo = getPhoto(entry);
  const { ingredientCount, stepCount } = getCounts(recipe);
  const ingredients = recipe.sections.filter((section) => section.kind === 'checklist');
  const method = recipe.sections.filter((section) => section.kind !== 'checklist');

  return (
    <article>
      <JsonLd data={getRecipeJsonLd({ entry, lang, recipe, photo })} />
      <Link href={`/${lang}`} className="inline-block py-3 text-accent hover:underline">
        <span aria-hidden="true">← </span>
        {text.back}
      </Link>

      <header data-category={entry.category} className="tinted mt-2 overflow-hidden rounded-3xl">
        {photo ? <DishImage photo={photo} alt={recipe.title} aiLabel={text.aiPhotoLabel} wide emoji={entry.emoji} sizes="(min-width: 1024px) 1024px, 100vw" priority /> : null}
        <div className="flex flex-col items-center gap-5 px-5 py-8 text-center sm:flex-row sm:gap-8 sm:px-10 sm:text-left">
          {photo ? null : (
            <span aria-hidden="true" className="plate size-32 shrink-0 text-6xl">
              {entry.emoji}
            </span>
          )}
          <div>
            <p className="text-sm font-semibold tracking-wide text-accent">{text.categories[entry.category]}</p>
            <h1 className="mt-2 font-display text-3xl font-bold text-balance sm:text-5xl">{recipe.title}</h1>
            <p className="mt-3 text-sm text-muted">
              {ingredientCount} {text.ingredientUnit} · {stepCount} {text.stepUnit}
            </p>
            <p className="mt-1 text-sm text-muted">
              {text.prepTime} {formatMinutes({ minutes: entry.prepMinutes, lang })} · {text.cookTime}{' '}
              {formatMinutes({ minutes: entry.cookMinutes, lang })}
            </p>
            {recipe.source ? (
              <p className="mt-1 text-sm text-muted">
                {text.adaptedFrom}{' '}
                <a href={recipe.source.url} className="underline">
                  {recipe.source.name}
                </a>
              </p>
            ) : null}
            <CookMode slug={entry.slug} lang={lang} recipe={recipe} />
          </div>
        </div>
      </header>

      <div className="lg:grid lg:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] lg:items-start lg:gap-10">
        <div className="mt-8 rounded-3xl border border-line bg-card px-5 pb-5">
          {ingredients.map((section) => (
            <RecipeSection key={section.heading} section={section} />
          ))}
        </div>
        <div>
          {method.map((section) => (
            <RecipeSection key={section.heading} section={section} />
          ))}
        </div>
      </div>

      <a
        href={`https://github.com/kenyipp/how-to-cook/blob/main/${getRecipePath({ entry, lang })}`}
        className="mt-12 inline-block text-sm text-muted underline"
      >
        {text.viewSource}
      </a>
    </article>
  );
}
