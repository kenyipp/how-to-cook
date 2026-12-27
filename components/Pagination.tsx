import { UI } from '@/lib/i18n';
import type { Lang } from '@/lib/i18n';

interface PaginationProps {
  lang: Lang;
  page: number;
  pageCount: number;
  onChange: (page: number) => void;
}

const BUTTON =
  'min-w-11 cursor-pointer rounded-full border border-line bg-card px-4 py-2 text-sm disabled:cursor-default disabled:opacity-40 aria-[current=page]:border-accent aria-[current=page]:bg-accent aria-[current=page]:text-bg';

export function Pagination({ lang, page, pageCount, onChange }: PaginationProps) {
  const text = UI[lang];

  return pageCount > 1 ? (
    <nav aria-label={text.pagination} className="mt-10 flex flex-wrap justify-center gap-2">
      <button type="button" aria-label={text.previousPage} disabled={page === 1} onClick={() => onChange(page - 1)} className={BUTTON}>
        ‹
      </button>
      {Array.from({ length: pageCount }, (_, index) => index + 1).map((value) => (
        <button
          key={value}
          type="button"
          aria-current={value === page ? 'page' : undefined}
          onClick={() => onChange(value)}
          className={BUTTON}
        >
          {value}
        </button>
      ))}
      <button type="button" aria-label={text.nextPage} disabled={page === pageCount} onClick={() => onChange(page + 1)} className={BUTTON}>
        ›
      </button>
    </nav>
  ) : null;
}
