import { useColorScheme } from 'react-native';

// applies the saved choice before the first screen is drawn
import './appearance';

// the website's colours, from app/globals.css
const light = {
  bg: '#faf7f2',
  card: '#ffffff',
  ink: '#231f1a',
  muted: '#6b6257',
  line: '#e6dfd4',
  accent: '#a63d1a',
  tints: { soups: '#f6e3b4', poultry: '#f9d9bd', beef: '#f2cbc4', lamb: '#e3d3e6', pork: '#dbe8c4', seafood: '#c9e4e4', eggs: '#ffd9a8' } as Record<string, string>,
};

const dark: typeof light = {
  bg: '#17140f',
  card: '#211d17',
  ink: '#f3ede3',
  muted: '#b0a696',
  line: '#38322a',
  accent: '#f08a5d',
  tints: { soups: '#4a3c17', poultry: '#4d3020', beef: '#4a2421', lamb: '#3d2b42', pork: '#2f3d1f', seafood: '#1d3f42', eggs: '#52351a' },
};

export type Theme = typeof light;

export const useTheme = (): Theme => (useColorScheme() === 'dark' ? dark : light);
