/**
 * Type scale — extracted from _input/Pompiers.html (.t-* utilities + section/large-title).
 * Sizes are in px and used directly as React Native fontSize values (RN treats them as DIPs).
 *
 * Tabular figures everywhere numbers appear — apply `fontVariant: ['tabular-nums']`
 * to the <Text> wrapping any numeric content.
 */

export const fontFamily = {
  display: 'InstrumentSerif_400Regular',
  displayItalic: 'InstrumentSerif_400Regular_Italic',
  sans: 'Geist_400Regular',
  sansMedium: 'Geist_500Medium',
  sansSemibold: 'Geist_600SemiBold',
  sansLight: 'Geist_300Light',
  mono: 'GeistMono_400Regular',
  monoMedium: 'GeistMono_500Medium',
} as const;

export type TypeToken = {
  fontFamily: string;
  fontSize: number;
  lineHeight: number; // px (= fontSize × line-height multiplier from HTML)
  letterSpacing: number; // RN expects a px value (not em). Convert from em on the fly.
  textTransform?: 'uppercase' | 'lowercase' | 'capitalize' | 'none';
};

const em = (size: number, ratio: number) => size * ratio;

export const type: Record<string, TypeToken> = {
  // Instrument Serif — display
  'display-xl': {
    fontFamily: fontFamily.display,
    fontSize: 44,
    lineHeight: 44, // 1.0
    letterSpacing: em(44, -0.025),
  },
  'display-l': {
    fontFamily: fontFamily.display,
    fontSize: 32,
    lineHeight: 32 * 1.05,
    letterSpacing: em(32, -0.02),
  },
  'display-m': {
    fontFamily: fontFamily.display,
    fontSize: 26,
    lineHeight: 26 * 1.1,
    letterSpacing: em(26, -0.015),
  },
  // Geist — sans
  'heading-l': {
    fontFamily: fontFamily.sansMedium,
    fontSize: 22,
    lineHeight: 22 * 1.2,
    letterSpacing: em(22, -0.01),
  },
  'heading-m': {
    fontFamily: fontFamily.sansMedium,
    fontSize: 18,
    lineHeight: 18 * 1.3,
    letterSpacing: 0,
  },
  'body-l': {
    fontFamily: fontFamily.sans,
    fontSize: 17,
    lineHeight: 17 * 1.5,
    letterSpacing: 0,
  },
  body: {
    fontFamily: fontFamily.sans,
    fontSize: 15.5,
    lineHeight: 15.5 * 1.5,
    letterSpacing: 0,
  },
  caption: {
    fontFamily: fontFamily.sans,
    fontSize: 13,
    lineHeight: 13 * 1.4,
    letterSpacing: 0,
  },
  // Geist Mono — micro labels
  micro: {
    fontFamily: fontFamily.monoMedium,
    fontSize: 11.5,
    lineHeight: 11.5 * 1.3,
    letterSpacing: em(11.5, 0.06),
    textTransform: 'uppercase',
  },
};
