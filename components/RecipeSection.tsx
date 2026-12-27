import type { Section } from '@/shared/parseRecipe';

function SectionBody({ section }: { section: Section }) {
  switch (section.kind) {
    case 'checklist':
      return (
        <ul className="grid gap-x-8 sm:grid-cols-2 lg:grid-cols-1">
          {section.items.map((item) => (
            <li key={item} className="border-b border-line last:border-b-0">
              <label className="flex cursor-pointer items-center gap-3 py-3 has-checked:text-muted has-checked:line-through">
                <input type="checkbox" className="size-5 shrink-0 accent-accent" />
                <span>{item}</span>
              </label>
            </li>
          ))}
        </ul>
      );
    case 'steps':
      return (
        <ol className="space-y-4">
          {section.steps.map(({ lead, text, tip }, index) => (
            <li key={index} className="flex gap-4 rounded-2xl border border-line bg-card p-4 leading-relaxed sm:p-5">
              <span aria-hidden="true" className="flex size-8 shrink-0 items-center justify-center rounded-full bg-accent text-sm font-bold text-bg">
                {index + 1}
              </span>
              <div>
                <p>
                  {lead ? <strong>{lead}</strong> : null} {text}
                </p>
                {tip ? <p className="mt-2 text-sm text-muted">{tip}</p> : null}
              </div>
            </li>
          ))}
        </ol>
      );
    case 'table':
      return (
        <div
          tabIndex={0}
          role="region"
          aria-label={section.heading}
          className="overflow-x-auto rounded-2xl border border-line bg-card px-4"
        >
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead>
              <tr>
                {section.columns.map((column) => (
                  <th key={column} scope="col" className="py-3 pr-4 text-muted">
                    {column}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {section.rows.map((row) => (
                <tr key={row[0]}>
                  {row.map((cell, index) => (
                    <td key={index} className="border-t border-line py-3 pr-4 align-top">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
  }
}

export function RecipeSection({ section }: { section: Section }) {
  return (
    <section className="mt-8">
      <h2 className="mb-4 pt-1 font-display text-2xl font-bold">{section.heading}</h2>
      <SectionBody section={section} />
    </section>
  );
}
