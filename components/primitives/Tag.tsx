import { type PropsWithChildren } from 'react';
import { View, type ViewStyle } from 'react-native';

import { usePalette } from '@/lib/PaletteProvider';

import { Text } from './Text';

export type TagTone = 'neutral' | 'accent' | 'warning' | 'success';

export type TagProps = PropsWithChildren<{
  tone?: TagTone;
  label: string;
  style?: ViewStyle;
}>;

/**
 * Static label chip — translates .chip / .chip.acc / .chip.warn from the HTML.
 * Use for category/state markers; for selectable lozenges use Pill instead.
 */
export function Tag({ tone = 'neutral', label, style }: TagProps) {
  const { tokens } = usePalette();
  const palette = colorsFor(tone, tokens);

  return (
    <View
      style={[
        {
          flexDirection: 'row',
          alignItems: 'center',
          gap: 6,
          paddingHorizontal: 9,
          paddingVertical: 5,
          borderRadius: 6,
          borderWidth: 1,
          borderColor: palette.border,
          backgroundColor: palette.bg,
        },
        style,
      ]}
    >
      <Text variant="micro" style={{ color: palette.fg }}>
        {label}
      </Text>
    </View>
  );
}

function colorsFor(
  tone: TagTone,
  t: ReturnType<typeof usePalette>['tokens'],
): { fg: string; bg: string; border: string } {
  switch (tone) {
    case 'accent':
      return {
        fg: t.accent,
        bg: t.accentSoft,
        border: t.accentRing,
      };
    case 'warning':
      return {
        fg: t.warning,
        bg: 'rgba(224,169,58,0.10)',
        border: 'rgba(224,169,58,0.30)',
      };
    case 'success':
      return {
        fg: t.success,
        bg: 'rgba(93,187,124,0.10)',
        border: 'rgba(93,187,124,0.30)',
      };
    default:
      return {
        fg: t.text2,
        bg: t.surface2,
        border: t.hairline,
      };
  }
}
