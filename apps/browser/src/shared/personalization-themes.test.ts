import { describe, expect, it } from 'vitest';
import {
  DEFAULT_PERSONALIZATION_THEME,
  MODERN_PERSONALIZATION_THEME_COUNT,
  PERSONALIZATION_THEMES,
  getPersonalizationTheme,
  isY2kTheme,
} from './personalization-themes';
import { personalizationThemeIds } from './karton-contracts/ui/shared-types';
import { Y2K_THEMES } from './y2k-themes';

describe('personalization themes', () => {
  it('exposes exactly one entry per schema id', () => {
    const ids = PERSONALIZATION_THEMES.map((theme) => theme.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(new Set(ids)).toEqual(new Set(personalizationThemeIds));
  });

  it('keeps Default as the first theme', () => {
    expect(DEFAULT_PERSONALIZATION_THEME.id).toBe('default');
    expect(PERSONALIZATION_THEMES[0]?.id).toBe('default');
  });

  it('ships the nine Y2K skins after the modern themes', () => {
    const y2kThemes = PERSONALIZATION_THEMES.filter(isY2kTheme);
    expect(y2kThemes).toHaveLength(9);
    expect(Y2K_THEMES).toHaveLength(9);
    expect(
      PERSONALIZATION_THEMES.slice(MODERN_PERSONALIZATION_THEME_COUNT),
    ).toEqual(y2kThemes);
    for (const theme of y2kThemes) {
      expect(theme.y2k?.tagline.length).toBeGreaterThan(0);
      expect(theme.y2k?.swatch).toMatch(/^#[0-9a-f]{6}$/i);
      for (const preview of [
        theme.y2k?.preview.light,
        theme.y2k?.preview.dark,
      ]) {
        expect(preview?.paper).toMatch(/^#/);
        expect(preview?.accent).toMatch(/^#/);
        expect(preview?.titlebar.length).toBeGreaterThan(0);
      }
    }
  });

  it('falls back to the default theme for unknown ids', () => {
    expect(getPersonalizationTheme('not-a-theme' as never)).toBe(
      DEFAULT_PERSONALIZATION_THEME,
    );
    expect(getPersonalizationTheme('qqfarm').y2k?.name).toBe('QQ农场');
  });
});
