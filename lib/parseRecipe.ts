export interface StepTimer {
  // tells timers apart when one step has several
  label?: string;
  minutes: number;
}

export interface Step {
  lead?: string;
  text: string;
  tip?: string;
  timers?: StepTimer[];
}

export type Section =
  | { heading: string; kind: 'checklist'; items: string[] }
  | { heading: string; kind: 'steps'; steps: Step[] }
  | { heading: string; kind: 'table'; columns: string[]; rows: string[][] };

export interface RecipeSource {
  name: string;
  url: string;
}

export interface Recipe {
  title: string;
  // where the dish came from, when it is not my own
  source?: RecipeSource;
  sections: Section[];
}

const LIST_ITEM = /^- (.+)$/;
const NUMBERED_ITEM = /^\d+\. (.+)$/;
const TABLE_ROW = /^\|(.+)\|$/;
const TABLE_DIVIDER = /^\|[\s|:-]+\|$/;
const LANGUAGE_LINK = /\]\([^)]+\.(en|zh)\.md\)/;
const SOURCE = /^(?:Adapted from|改編自) \[([^\]]+)\]\((https:\/\/[^\s)]+)\)$/;
const BOLD_LEAD = /^\*\*(.+?)\*\*\s*(.*)$/;
// an italic run at the end of a step, e.g. `_Keep it at a simmer._`, so it also reads well on GitHub
const TIP = /\s+_([^_]+)_$/;
// a comment at the very end of a step, e.g. `<!-- timer: Legs 30, Whole chicken 60 -->`, in minutes; GitHub does not show it
const TIMERS = /\s*<!-- timer: (.+) -->$/;
const TIMER = /^(?:(.+) )?([1-9]\d*)$/;

function capture(line: string, pattern: RegExp, heading: string): string {
  const match = line.match(pattern);
  if (!match) {
    throw new Error(`Unexpected line in section "${heading}": ${line}`);
  }
  return match[1];
}

function parseTimer(source: string): StepTimer {
  const match = source.trim().match(TIMER);
  if (!match) {
    throw new Error(`Unexpected timer: ${source}`);
  }
  const [, label, minutes] = match;
  return label ? { label, minutes: Number(minutes) } : { minutes: Number(minutes) };
}

// the bold lead of a step names it, without its closing punctuation
export const getStepName = ({ lead }: Step) => lead?.replace(/[.。:：]$/, '');

function parseStep(line: string): Step {
  const timers = line.match(TIMERS)?.[1].split(',').map(parseTimer);
  const content = line.replace(TIMERS, '');
  if (content.includes('<!--')) {
    throw new Error(`Unexpected comment in step: ${line}`);
  }
  const tip = content.match(TIP)?.[1];
  const body = content.replace(TIP, '');
  const match = body.match(BOLD_LEAD);
  const step = match ? { lead: match[1], text: match[2] } : { text: body };
  return { ...step, ...(tip ? { tip } : {}), ...(timers ? { timers } : {}) };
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

  let source: RecipeSource | undefined;
  const groups: { heading: string; lines: string[] }[] = [];
  for (const line of rest) {
    const current = groups.at(-1);
    const credit = current ? null : line.match(SOURCE);
    if (line.startsWith('## ')) {
      groups.push({ heading: line.slice(3), lines: [] });
    } else if (current) {
      current.lines.push(line);
    } else if (credit) {
      source = { name: credit[1], url: credit[2] };
    } else if (!LANGUAGE_LINK.test(line)) {
      throw new Error(`Unexpected line before the first section: ${line}`);
    }
  }

  return {
    title: titleLine.slice(2),
    ...(source ? { source } : {}),
    sections: groups.map((group) => parseSection(group.heading, group.lines)),
  };
}
