export interface Step {
  lead?: string;
  text: string;
  tip?: string;
}

export type Section =
  | { heading: string; kind: 'checklist'; items: string[] }
  | { heading: string; kind: 'steps'; steps: Step[] }
  | { heading: string; kind: 'table'; columns: string[]; rows: string[][] };

export interface Recipe {
  title: string;
  sections: Section[];
}

const LIST_ITEM = /^- (.+)$/;
const NUMBERED_ITEM = /^\d+\. (.+)$/;
const TABLE_ROW = /^\|(.+)\|$/;
const TABLE_DIVIDER = /^\|[\s|:-]+\|$/;
const LANGUAGE_LINK = /\]\([^)]+\.(en|zh)\.md\)/;
const BOLD_LEAD = /^\*\*(.+?)\*\*\s*(.*)$/;
// an italic run at the end of a step, e.g. `_Keep it at a simmer._`, so it also reads well on GitHub
const TIP = /\s+_([^_]+)_$/;

function capture(line: string, pattern: RegExp, heading: string): string {
  const match = line.match(pattern);
  if (!match) {
    throw new Error(`Unexpected line in section "${heading}": ${line}`);
  }
  return match[1];
}

function parseStep(content: string): Step {
  const tip = content.match(TIP)?.[1];
  const body = content.replace(TIP, '');
  const match = body.match(BOLD_LEAD);
  const step = match ? { lead: match[1], text: match[2] } : { text: body };
  return tip ? { ...step, tip } : step;
}

function parseSection(heading: string, lines: string[]): Section {
  const [first] = lines;
  if (!first) {
    throw new Error(`Section "${heading}" is empty`);
  }

  if (LIST_ITEM.test(first)) {
    return { heading, kind: 'checklist', items: lines.map((line) => capture(line, LIST_ITEM, heading)) };
  }

  if (NUMBERED_ITEM.test(first)) {
    return {
      heading,
      kind: 'steps',
      steps: lines.map((line) => parseStep(capture(line, NUMBERED_ITEM, heading))),
    };
  }

  const cellsOf = (line: string) => capture(line, TABLE_ROW, heading).split('|').map((cell) => cell.trim());
  const columns = cellsOf(first);
  const [, divider, ...body] = lines;
  if (!divider || !TABLE_DIVIDER.test(divider)) {
    throw new Error(`Table in section "${heading}" has no divider row`);
  }

  const rows = body.map((line) => {
    const cells = cellsOf(line);
    if (cells.length !== columns.length) {
      throw new Error(`Wrong number of cells in section "${heading}": ${line}`);
    }
    return cells;
  });

  return { heading, kind: 'table', columns, rows };
}

export function parseRecipe(markdown: string): Recipe {
  const lines = markdown
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line !== '');

  const [titleLine, ...rest] = lines;
  if (!titleLine?.startsWith('# ')) {
    throw new Error('Recipe must start with a "# " title');
  }

  const groups: { heading: string; lines: string[] }[] = [];
  for (const line of rest) {
    const current = groups.at(-1);
    if (line.startsWith('## ')) {
      groups.push({ heading: line.slice(3), lines: [] });
    } else if (current) {
      current.lines.push(line);
    } else if (!LANGUAGE_LINK.test(line)) {
      throw new Error(`Unexpected line before the first section: ${line}`);
    }
  }

  return {
    title: titleLine.slice(2),
    sections: groups.map((group) => parseSection(group.heading, group.lines)),
  };
}
