import type { PersonalizationThemeId } from './karton-contracts/ui/shared-types';
import { Y2K_THEMES, type Y2kThemeDefinition } from './y2k-themes';

export type PersonalizationTheme = {
  id: PersonalizationThemeId;
  name: string;
  description: string;
  baseHue: number;
  baseChromaScale: number;
  primaryHue: number;
  primaryChromaScale: number;
  /**
   * Present for the nine Y2K Agent Themes skins. These render an extra retro
   * chrome layer (profile card, tagline, textured surfaces) on top of the
   * regular token swap; the full palette lives in
   * `shared/tailwind/y2k-theme-tokens.css`.
   */
  y2k?: Y2kThemeDefinition;
};

const MODERN_PERSONALIZATION_THEMES: PersonalizationTheme[] = [
  {
    id: 'default',
    name: 'Default',
    description: 'Stagewise purple with warm neutrals.',
    baseHue: 85,
    baseChromaScale: 1,
    primaryHue: 265,
    primaryChromaScale: 1,
  },
  {
    id: 'fire',
    name: 'Fire',
    description: 'Warm neutral surfaces with vivid orange accents.',
    baseHue: 85,
    baseChromaScale: 10,
    primaryHue: 25,
    primaryChromaScale: 0.75,
  },
  {
    id: 'forest',
    name: 'Forest',
    description: 'Warm forest surfaces with green primary accents.',
    baseHue: 95,
    baseChromaScale: 6,
    primaryHue: 150,
    primaryChromaScale: 0.7,
  },
  {
    id: 'bubblegum',
    name: 'Bubblegum',
    description: 'Playful blue-tinted surfaces with pink accents.',
    baseHue: 260,
    baseChromaScale: 16.875,
    primaryHue: 0,
    primaryChromaScale: 0.8,
  },
  {
    id: 'titanium',
    name: 'Titanium',
    description: 'Warm titanium surfaces with minimal olive accents.',
    baseHue: 110,
    baseChromaScale: 1.5,
    primaryHue: 110,
    primaryChromaScale: 0.045,
  },
];

/**
 * Rough HSL hue of the theme's swatch. Y2K themes override the semantic
 * tokens, but components still derive some shades from `--H-primary`; giving
 * them the skin's hue keeps those derived accents in family instead of gray.
 */
function swatchHue(hex: string): number {
  const r = Number.parseInt(hex.slice(1, 3), 16) / 255;
  const g = Number.parseInt(hex.slice(3, 5), 16) / 255;
  const b = Number.parseInt(hex.slice(5, 7), 16) / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const delta = max - min;
  if (delta === 0) return 0;
  let hue: number;
  if (max === r) hue = ((g - b) / delta) % 6;
  else if (max === g) hue = (b - r) / delta + 2;
  else hue = (r - g) / delta + 4;
  return Math.round(hue * 60 + 360) % 360;
}

const Y2K_PERSONALIZATION_THEMES: PersonalizationTheme[] = Y2K_THEMES.map(
  (theme) => ({
    id: theme.id as PersonalizationThemeId,
    name: theme.name,
    description: theme.description,
    // Y2K themes override the semantic tokens directly, so only the primary
    // hue is kept in play for components that derive their own shades.
    baseHue: 85,
    baseChromaScale: 0,
    primaryHue: swatchHue(theme.swatch),
    primaryChromaScale: 0.85,
    y2k: theme,
  }),
);

export const PERSONALIZATION_THEMES: PersonalizationTheme[] = [
  ...MODERN_PERSONALIZATION_THEMES,
  ...Y2K_PERSONALIZATION_THEMES,
];

export const MODERN_PERSONALIZATION_THEME_COUNT =
  MODERN_PERSONALIZATION_THEMES.length;

export const DEFAULT_PERSONALIZATION_THEME =
  PERSONALIZATION_THEMES[0] as PersonalizationTheme;

export function getPersonalizationTheme(
  themeId: PersonalizationThemeId,
): PersonalizationTheme {
  return (
    PERSONALIZATION_THEMES.find((theme) => theme.id === themeId) ??
    DEFAULT_PERSONALIZATION_THEME
  );
}

export function isY2kTheme(theme: PersonalizationTheme): boolean {
  return theme.y2k !== undefined;
}
