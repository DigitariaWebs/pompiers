import { MagnifyingGlass } from 'phosphor-react-native';
import { forwardRef } from 'react';
import { TextInput, type TextInputProps, View } from 'react-native';

import { Text } from '@/components/primitives/Text';
import { usePalette } from '@/lib/PaletteProvider';
import { type as typeTokens } from '@/tokens/type';

export type AiSearchFieldProps = Omit<TextInputProps, 'style'> & {
  /** Trailing tag label. Default "IA". */
  tag?: string;
};

/**
 * Native-feeling search field with a trailing "IA" tag — translates
 * .ai-search / .ai-field from the HTML. NOT a chatbot bolt-on.
 *  - 48px tall, hairline border, surface-2 bg, 12px radius
 *  - Phosphor magnifying glass thin
 *  - mono uppercase tag inset on the right
 */
export const AiSearchField = forwardRef<TextInput, AiSearchFieldProps>(
  function AiSearchField({ tag = 'IA', placeholder, ...rest }, ref) {
    const { tokens } = usePalette();
    return (
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          gap: 10,
          height: 48,
          backgroundColor: tokens.surface2,
          borderColor: tokens.hairline,
          borderWidth: 1,
          borderRadius: 12,
          paddingLeft: 14,
          paddingRight: 12,
        }}
      >
        <MagnifyingGlass size={18} weight="thin" color={tokens.text3} />
        <TextInput
          ref={ref}
          placeholder={placeholder ?? 'Posez votre question — métier'}
          placeholderTextColor={tokens.text3}
          {...rest}
          style={{
            flex: 1,
            color: tokens.text1,
            fontFamily: typeTokens.body.fontFamily,
            fontSize: typeTokens.body.fontSize,
            paddingVertical: 0,
            includeFontPadding: false,
          }}
        />
        <View
          style={{
            paddingHorizontal: 8,
            paddingVertical: 4,
            borderRadius: 6,
            backgroundColor: tokens.surface3,
            borderColor: tokens.hairline,
            borderWidth: 1,
          }}
        >
          <Text
            variant="micro"
            style={{ color: tokens.text2, fontSize: 10.5 }}
          >
            {tag}
          </Text>
        </View>
      </View>
    );
  },
);
