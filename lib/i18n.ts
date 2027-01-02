export const LANGS = ['en', 'zh'] as const;
export type Lang = (typeof LANGS)[number];

export const CATEGORIES = ['soups', 'poultry', 'beef', 'lamb', 'pork', 'seafood', 'eggs', 'drinks'] as const;
export type Category = (typeof CATEGORIES)[number];

export const CUISINES = {
  korean: { en: 'Korean', zh: '韓國菜' },
  chinese: { en: 'Chinese', zh: '中菜' },
  cantonese: { en: 'Cantonese', zh: '粵菜' },
  hongKong: { en: 'Hong Kong', zh: '港式' },
  thai: { en: 'Thai', zh: '泰國菜' },
  french: { en: 'French', zh: '法國菜' },
  cuban: { en: 'Cuban', zh: '古巴菜' },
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
  pagination: string;
  previousPage: string;
  nextPage: string;
  back: string;
  viewSource: string;
  guideNote: string;
  inspiredBy: string;
  settings: string;
  // each language is listed in its own words
  languageName: string;
  languageLabel: string;
  themeLabel: string;
  themeSystem: string;
  themeLight: string;
  themeDark: string;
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
  install: string;
  installOffer: string;
  installIos: string;
  categories: Record<Category, string>;
}

export const UI: Record<Lang, UiText> = {
  en: {
    htmlLang: 'en',
    siteTitle: 'How to Cook',
    homeTitle: 'How to Cook: Home Cooking Recipes',
    homeDescription: 'Home cooking recipes in English and Chinese, with step-by-step method and tips: soups, chicken, beef, lamb, pork, seafood, eggs and drinks.',
    recipeTitleSuffix: ' Recipe',
    tagline: 'My own home cooking, in English and Chinese.',
    searchLabel: 'Search recipes',
    searchPlaceholder: 'Dish or ingredient',
    all: 'All',
    noResults: 'No recipes match. Try another word or category.',
    pagination: 'Pages',
    previousPage: 'Previous page',
    nextPage: 'Next page',
    back: 'All recipes',
    viewSource: 'View on GitHub',
    guideNote: 'Times and heat are a guide. Adjust them to your stove and the size of your ingredients.',
    inspiredBy: 'Inspired by',
    settings: 'Settings',
    languageName: 'English',
    languageLabel: 'Language',
    themeLabel: 'Appearance',
    themeSystem: 'Same as device',
    themeLight: 'Light',
    themeDark: 'Dark',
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
    install: 'Install',
    installOffer: 'Add the recipes to your home screen. They work without a connection too.',
    installIos: 'To keep the recipes on your phone, tap Share, then Add to Home Screen. They work without a connection too.',
    categories: { soups: 'Soup', poultry: 'Chicken', beef: 'Beef', lamb: 'Lamb', pork: 'Pork', seafood: 'Seafood', eggs: 'Eggs', drinks: 'Drinks' },
  },
  zh: {
    htmlLang: 'zh-Hant-HK',
    siteTitle: '巧煮意',
    homeTitle: '巧煮意：家常菜做法',
    homeDescription: '中英文家常菜食譜，附詳細步驟和提示：湯、雞、牛肉、羊肉、豬肉、海鮮、蛋和飲品。',
    recipeTitleSuffix: '做法',
    tagline: '我自己的家常菜，中英文版本。',
    searchLabel: '搜尋食譜',
    searchPlaceholder: '菜名或材料',
    all: '全部',
    noResults: '找不到食譜，試試其他字眼或分類。',
    pagination: '分頁',
    previousPage: '上一頁',
    nextPage: '下一頁',
    back: '所有食譜',
    viewSource: '在 GitHub 查看',
    guideNote: '時間和火候只供參考，請按爐具和食材大小調整。',
    inspiredBy: '靈感來自',
    settings: '設定',
    languageName: '中文',
    languageLabel: '語言',
    themeLabel: '外觀',
    themeSystem: '跟隨裝置',
    themeLight: '淺色',
    themeDark: '深色',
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
    install: '安裝',
    installOffer: '將食譜加到主畫面，沒有網絡也可以看。',
    installIos: '按「分享」，再按「加入主畫面」，沒有網絡也可以看食譜。',
    categories: { soups: '湯', poultry: '雞肉', beef: '牛肉', lamb: '羊肉', pork: '豬肉', seafood: '海鮮', eggs: '蛋', drinks: '飲品' },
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
