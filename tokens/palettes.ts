/**
 * Design tokens — extracted verbatim from _input/Pompiers.html (palette CSS blocks).
 * Three palettes × two themes. The retained direction is `neo` dark.
 *
 * If a value here doesn't match the HTML, the HTML is the source of truth.
 */

export type PaletteName = 'braise' | 'oxygene' | 'neo';
export type ThemeName = 'dark' | 'light';

export type PaletteTokens = {
  base: string;
  surface1: string;
  surface2: string;
  surface3: string;
  hairline: string;
  hairlineStrong: string;
  text1: string;
  text2: string;
  text3: string;
  accent: string;
  accentSoft: string;
  accentRing: string;
  signal: string;
  success: string;
  warning: string;
  danger: string;
  cardLight: string; // gradient (CSS string — translated by consumer)
  cardShadow: string; // multi-layer (translated by consumer)
};

export const palettes: Record<PaletteName, Record<ThemeName, PaletteTokens>> = {
  braise: {
    dark: {
      base: '#08080A',
      surface1: '#121215',
      surface2: '#191920',
      surface3: '#22222B',
      hairline: 'rgba(242,242,240,0.10)',
      hairlineStrong: 'rgba(242,242,240,0.18)',
      text1: '#F2F2F0',
      text2: '#9C9CA2',
      text3: '#5E5E66',
      accent: '#E4032E',
      accentSoft: 'rgba(228,3,46,0.10)',
      accentRing: 'rgba(228,3,46,0.24)',
      signal: '#F5D300',
      success: '#5DBB7C',
      warning: '#E0A93A',
      danger: '#E4032E',
      cardLight:
        'linear-gradient(180deg, rgba(255,255,255,0.018) 0%, transparent 60%)',
      cardShadow: 'none',
    },
    light: {
      base: '#F4F3EE',
      surface1: '#FBFAF6',
      surface2: '#FFFFFF',
      surface3: '#FFFFFF',
      hairline: 'rgba(8,8,10,0.09)',
      hairlineStrong: 'rgba(8,8,10,0.16)',
      text1: '#16161A',
      text2: '#55555C',
      text3: '#8B8B92',
      accent: '#C8001E',
      accentSoft: 'rgba(200,0,30,0.08)',
      accentRing: 'rgba(200,0,30,0.22)',
      signal: '#E6C200',
      success: '#2E8F4F',
      warning: '#B27E12',
      danger: '#C8001E',
      cardLight:
        'linear-gradient(180deg, rgba(255,255,255,0.6) 0%, transparent 60%)',
      cardShadow: 'none',
    },
  },
  oxygene: {
    dark: {
      base: '#060912',
      surface1: '#0E1422',
      surface2: '#161E2F',
      surface3: '#1F293D',
      hairline: 'rgba(220,234,255,0.10)',
      hairlineStrong: 'rgba(220,234,255,0.20)',
      text1: '#ECF1FA',
      text2: '#8DA0BD',
      text3: '#57647C',
      accent: '#4DD2E5',
      accentSoft: 'rgba(77,210,229,0.10)',
      accentRing: 'rgba(77,210,229,0.22)',
      signal: '#F5D300',
      success: '#5DBB7C',
      warning: '#E0A93A',
      danger: '#E5564B',
      cardLight:
        'linear-gradient(180deg, rgba(255,255,255,0.022) 0%, transparent 60%)',
      cardShadow: 'none',
    },
    light: {
      base: '#EEF2F8',
      surface1: '#FFFFFF',
      surface2: '#FFFFFF',
      surface3: '#FFFFFF',
      hairline: 'rgba(15,30,55,0.10)',
      hairlineStrong: 'rgba(15,30,55,0.18)',
      text1: '#0F1A2E',
      text2: '#4A5772',
      text3: '#84909F',
      accent: '#1098AE',
      accentSoft: 'rgba(16,152,174,0.08)',
      accentRing: 'rgba(16,152,174,0.22)',
      signal: '#E6C200',
      success: '#2E8F4F',
      warning: '#B27E12',
      danger: '#C0382E',
      cardLight:
        'linear-gradient(180deg, rgba(255,255,255,0.6) 0%, transparent 60%)',
      cardShadow: 'none',
    },
  },
  // Néomorphisme modernisé — retained direction (sous validation client).
  neo: {
    dark: {
      base: '#0E0E10',
      surface1: '#15151A',
      surface2: '#1B1B22',
      surface3: '#22232B',
      hairline: 'rgba(242,242,240,0.06)',
      hairlineStrong: 'rgba(242,242,240,0.12)',
      text1: '#F2F2F0',
      text2: '#9C9CA2',
      text3: '#5E5E66',
      accent: '#E4032E',
      accentSoft: 'rgba(228,3,46,0.10)',
      accentRing: 'rgba(228,3,46,0.24)',
      signal: '#F5D300',
      success: '#5DBB7C',
      warning: '#E0A93A',
      danger: '#E4032E',
      cardLight:
        'linear-gradient(180deg, rgba(255,255,255,0.045) 0%, rgba(255,255,255,0) 55%)',
      cardShadow:
        'inset 0 1px 0 rgba(255,255,255,0.05), inset 0 -1px 0 rgba(0,0,0,0.45), 0 1px 2px rgba(0,0,0,0.55)',
    },
    light: {
      base: '#ECEAE3',
      surface1: '#F4F2EB',
      surface2: '#F8F6EE',
      surface3: '#FBF9F2',
      hairline: 'rgba(8,8,10,0.07)',
      hairlineStrong: 'rgba(8,8,10,0.14)',
      text1: '#1A1A1F',
      text2: '#56565E',
      text3: '#8E8E96',
      accent: '#C8001E',
      accentSoft: 'rgba(200,0,30,0.08)',
      accentRing: 'rgba(200,0,30,0.22)',
      signal: '#E6C200',
      success: '#2E8F4F',
      warning: '#B27E12',
      danger: '#C8001E',
      cardLight:
        'linear-gradient(180deg, rgba(255,255,255,0.6) 0%, rgba(255,255,255,0) 55%)',
      cardShadow:
        'inset 0 1px 0 rgba(255,255,255,0.7), inset 0 -1px 0 rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.05)',
    },
  },
};

export const DEFAULT_PALETTE: PaletteName = 'neo';
export const DEFAULT_THEME: ThemeName = 'dark';
