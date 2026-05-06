import { forwardRef } from 'react';
import {
  Text as RNText,
  type TextProps as RNTextProps,
  type TextStyle,
} from 'react-native';

import { type as typeTokens, type TypeToken } from '@/tokens/type';

export type TypeVariant = keyof typeof typeTokens;

export type TextProps = RNTextProps & {
  variant?: TypeVariant;
  /** Apply tabular-nums on the underlying Text. Default true for numeric content variants. */
  tabular?: boolean;
};

/**
 * Typed wrapper over RN.Text.
 * - `variant` selects a token from tokens/type.ts.
 * - `tabular` opts into `fontVariant: ['tabular-nums']`.
 * - `style` and `className` continue to work for overrides / colors.
 */
export const Text = forwardRef<RNText, TextProps>(function Text(
  { variant = 'body', tabular, style, ...rest },
  ref,
) {
  const token: TypeToken = typeTokens[variant];
  const tokenStyle: TextStyle = {
    fontFamily: token.fontFamily,
    fontSize: token.fontSize,
    lineHeight: token.lineHeight,
    letterSpacing: token.letterSpacing,
    ...(token.textTransform ? { textTransform: token.textTransform } : null),
    ...(tabular ? { fontVariant: ['tabular-nums'] } : null),
  };

  return <RNText ref={ref} {...rest} style={[tokenStyle, style]} />;
});
