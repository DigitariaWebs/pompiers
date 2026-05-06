import { type PropsWithChildren } from 'react';
import { Pressable, type PressableProps, View } from 'react-native';

import { usePalette } from '@/lib/PaletteProvider';

import { Text } from './Text';

export type PillTone = 'neutral' | 'accent';

export type PillProps = PropsWithChildren<
  Omit<PressableProps, 'children' | 'style'> & {
    tone?: PillTone;
    selected?: boolean;
    label: string;
  }
>;

/**
 * Compact stateful chip — used for module shortcut hints (`Cours · 4 min`, `QCM · 4 q`)
 * and similar inline lozenges. Static visual = .chip in the HTML; selected/accent state
 * mirrors .chip.acc.
 */
export function Pill({ tone = 'neutral', selected, label, ...rest }: PillProps) {
  const { tokens } = usePalette();
  const isAccent = tone === 'accent' || selected;

  const Body = (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        paddingHorizontal: 9,
        paddingVertical: 5,
        borderRadius: 6,
        borderWidth: 1,
        borderColor: isAccent ? tokens.accentRing : tokens.hairline,
        backgroundColor: isAccent ? tokens.accentSoft : tokens.surface2,
      }}
    >
      <Text
        variant="micro"
        style={{ color: isAccent ? tokens.accent : tokens.text2 }}
      >
        {label}
      </Text>
    </View>
  );

  if (!rest.onPress) return Body;
  return <Pressable {...rest}>{Body}</Pressable>;
}
