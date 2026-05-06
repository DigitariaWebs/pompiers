import { forwardRef, useState } from 'react';
import { TextInput, type TextInputProps, View } from 'react-native';

import { usePalette } from '@/lib/PaletteProvider';
import { type as typeTokens } from '@/tokens/type';

import { Text } from './Text';

export type InputProps = Omit<TextInputProps, 'style'> & {
  label?: string;
  help?: string;
};

/**
 * Single-line input — translates the HTML's .input + .field group.
 *
 * The TextInput is the box itself (56 px tall, 12 px radius, hairline
 * border, surface-2 fill). Wrapping it in another View made the hit-area
 * smaller than the visible field on iOS and broke vertical centering on
 * Android — neither pattern is needed since we don't currently render
 * inline leading / trailing slots inside the field.
 */
export const Input = forwardRef<TextInput, InputProps>(function Input(
  { label, help, onFocus, onBlur, ...rest },
  ref,
) {
  const { tokens } = usePalette();
  const [focused, setFocused] = useState(false);

  return (
    <View style={{ gap: 6 }}>
      {label ? (
        <Text variant="caption" style={{ color: tokens.text2 }}>
          {label}
        </Text>
      ) : null}

      <TextInput
        ref={ref}
        placeholderTextColor={tokens.text3}
        selectionColor={tokens.accent}
        {...rest}
        onFocus={(e) => {
          setFocused(true);
          onFocus?.(e);
        }}
        onBlur={(e) => {
          setFocused(false);
          onBlur?.(e);
        }}
        style={{
          height: 56,
          width: '100%',
          borderRadius: 12,
          borderWidth: 1,
          borderColor: focused ? tokens.accent : tokens.hairline,
          backgroundColor: tokens.surface2,
          paddingHorizontal: 16,
          fontFamily: typeTokens['body-l'].fontFamily,
          fontSize: typeTokens['body-l'].fontSize,
          color: tokens.text1,
          // Accent ring on focus — RN approximation of the HTML's
          // `box-shadow: 0 0 0 4px var(--accent-ring)`.
          ...(focused
            ? {
                shadowColor: tokens.accent,
                shadowOffset: { width: 0, height: 0 },
                shadowOpacity: 0.5,
                shadowRadius: 4,
                elevation: 2,
              }
            : null),
        }}
      />

      {help ? (
        <Text variant="caption" style={{ color: tokens.text3 }}>
          {help}
        </Text>
      ) : null}
    </View>
  );
});
