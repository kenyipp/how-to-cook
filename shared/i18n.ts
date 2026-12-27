export const LANGS = ['en', 'zh'] as const;
export type Lang = (typeof LANGS)[number];

export const CATEGORIES = ['soups', 'poultry', 'beef', 'lamb', 'pork', 'seafood', 'eggs'] as const;
export type Category = (typeof CATEGORIES)[number];

export const CUISINES = {
  korean: { en: 'Korean', zh: '韓國菜' },
  chinese: { en: 'Chinese', zh: '中菜' },
  cantonese: { en: 'Cantonese', zh: '粵菜' },
  hongKong: { en: 'Hong Kong', zh: '港式' },
  thai: { en: 'Thai', zh: '泰國菜' },
};
export type Cuisine = keyof typeof CUISINES;

export interface UiText {
  htmlLang: string;
  siteTitle: string;
  // the longer texts shown by search engines
  homeTitle: string;
  homeDescription: string;
  recipeTitleSuffix: string;
  tagline: string;
  searchLabel: string;
  searchPlaceholder: string;
  all: string;
  noResults: string;
  back: string;
  viewSource: string;
  guideNote: string;
  inspiredBy: string;
  switchLabel: string;
  ingredientUnit: string;
  stepUnit: string;
  prepTime: string;
  cookTime: string;
  hourUnit: string;
  minuteUnit: string;
  pickerTitle: string;
  pickerHint: string;
  clear: string;
  uses: string;
  aiPhotoLabel: string;
  startCooking: string;
  continueCooking: string;
  close: string;
  previous: string;
  next: string;
  finish: string;
  ingredients: string;
  backToStep: string;
  startTimer: string;
  addMinute: string;
  stopTimer: string;
  timeUp: string;
  screenMaySleep: string;
  // used by the mobile app
  noConnection: string;
  keepAppOpen: string;
  settings: string;
  language: string;
  appearance: string;
  matchPhone: string;
  light: string;
  dark: string;
  version: string;
  categories: Record<Category, string>;
}

export const UI: Record<Lang, UiText> = {
  en: {
    htmlLang: 'en',
    siteTitle: 'How to Cook',
    homeTitle: 'How to Cook: Home Cooking Recipes',
    homeDescription: 'Home cooking recipes in English and Chinese, with step-by-step method and tips: soups, chicken, beef, lamb, pork, seafood and eggs.',
    recipeTitleSuffix: ' Recipe',
    tagline: 'My own home cooking, in English and Chinese.',
    searchLabel: 'Search recipes',
    searchPlaceholder: 'Dish or ingredient',
    all: 'All',
    noResults: 'No recipes match. Try another word or category.',
    back: 'All recipes',
    viewSource: 'View on GitHub',
    guideNote: 'Times and heat are a guide. Adjust them to your stove and the size of your ingredients.',
    inspiredBy: 'Inspired by',
    switchLabel: '中文',
    ingredientUnit: 'ingredients',
    stepUnit: 'steps',
    prepTime: 'Prep about',
    cookTime: 'Cook about',
    hourUnit: 'hr',
    minuteUnit: 'min',
    pickerTitle: 'What have you got?',
    pickerHint: 'Pick ingredients. Dishes that use more of them come first.',
    clear: 'Clear',
    uses: 'Uses',
    aiPhotoLabel: 'AI illustration',
    startCooking: 'Start cooking',
    continueCooking: 'Continue from step',
    close: 'Close',
    previous: 'Back',
    next: 'Next',
    finish: 'Finish',
    ingredients: 'Ingredients',
    backToStep: 'Back to step',
    startTimer: 'Start',
    addMinute: '+1 min',
    stopTimer: 'Stop',
    timeUp: 'Time is up. Check the food before you go on.',
    screenMaySleep: 'This browser cannot keep the screen on, so it may turn off.',
    noConnection: 'No connection',
    keepAppOpen: 'Keep the app open to hear the timer.',
    settings: 'Settings',
    language: 'Language',
    appearance: 'Appearance',
    matchPhone: 'Match phone',
    light: 'Light',
    dark: 'Dark',
    version: 'Version',
    categories: { soups: 'Soup', poultry: 'Chicken', beef: 'Beef', lamb: 'Lamb', pork: 'Pork', seafood: 'Seafood', eggs: 'Eggs' },
  },
  zh: {
    htmlLang: 'zh-Hant-HK',
    siteTitle: '巧煮意',
    homeTitle: '巧煮意：家常菜做法',
    homeDescription: '中英文家常菜食譜，附詳細步驟和提示：湯、雞、牛肉、羊肉、豬肉、海鮮和蛋。',
    recipeTitleSuffix: '做法',
    tagline: '我自己的家常菜，中英文版本。',
    searchLabel: '搜尋食譜',
    searchPlaceholder: '菜名或材料',
    all: '全部',
    noResults: '找不到食譜，試試其他字眼或分類。',
    back: '所有食譜',
    viewSource: '在 GitHub 查看',
    guideNote: '時間和火候只供參考，請按爐具和食材大小調整。',
    inspiredBy: '靈感來自',
    switchLabel: 'English',
    ingredientUnit: '項材料',
    stepUnit: '個步驟',
    prepTime: '準備約',
    cookTime: '烹調約',
    hourUnit: '小時',
    minuteUnit: '分鐘',
    pickerTitle: '家裡有甚麼？',
    pickerHint: '揀材料，用得越多的菜式排越前。',
    clear: '清除',
    uses: '用到',
    aiPhotoLabel: 'AI 示意圖',
    startCooking: '開始煮',
    continueCooking: '繼續步驟',
    close: '關閉',
    previous: '上一步',
    next: '下一步',
    finish: '完成',
    ingredients: '材料',
    backToStep: '返回步驟',
    startTimer: '開始',
    addMinute: '+1 分鐘',
    stopTimer: '停止',
    timeUp: '時間到，請先檢查熟度再繼續。',
    screenMaySleep: '這個瀏覽器不能保持螢幕長開，螢幕可能會自動關上。',
    noConnection: '沒有網絡連線',
    keepAppOpen: '請保持程式開啟，才聽到計時器響聲。',
    settings: '設定',
    language: '語言',
    appearance: '外觀',
    matchPhone: '跟隨手機',
    light: '淺色',
    dark: '深色',
    version: '版本',
    categories: { soups: '湯', poultry: '雞肉', beef: '牛肉', lamb: '羊肉', pork: '豬肉', seafood: '海鮮', eggs: '蛋' },
  },
};

export function isLang(value: string): value is Lang {
  return (LANGS as readonly string[]).includes(value);
}

export function formatMinutes({ minutes, lang }: { minutes: number; lang: Lang }): string {
  const { hourUnit, minuteUnit } = UI[lang];
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  return [hours > 0 ? `${hours} ${hourUnit}` : null, rest > 0 ? `${rest} ${minuteUnit}` : null].filter(Boolean).join(' ');
}
