import { CaretRight } from 'phosphor-react-native';
import { type ReactNode } from 'react';
import { Pressable, type PressableProps, View } from 'react-native';

import { usePalette } from '@/lib/PaletteProvider';

import { Text } from './Text';

export type ListRowProps = Omit<PressableProps, 'children' | 'style'> & {
  leading?: ReactNode;
  main: string;
  sub?: string;
  trailing?: ReactNode;
  /** Trailing label rendered to the left of the chevron. */
  trailingLabel?: string;
  showChevron?: boolean;
  divider?: boolean;
};

/**
 * Settings / list row — translates .lr from the HTML.
 *  - 24 / 1fr / auto column layout
 *  - 60 px min-height, 18×20 padding
 *  - hairline divider unless `divider={false}`
 *  - phosphor caret-right at trail (Thin weight per spec)
 *
 * Style is a static object (not a `({pressed}) => [...]` function): the
 * function-form on Pressable was breaking layout in production — the
 * `flexDirection: 'row'` was getting silently dropped, stacking children
 * vertically. Per the NativeWind v4 troubleshooting docs, conditional /
 * function styles are an anti-pattern. Press feedback is now handled by
 * `android_ripple` (Android) and is a no-op on iOS, which is fine for
 * a list row.
 */
export function ListRow({
  leading,
  main,
  sub,
  trailing,
  trailingLabel,
  showChevron = true,
  divider = true,
  ...rest
}: ListRowProps) {
  const { tokens } = usePalette();

  return (
    <Pressable
      {...rest}
      android_ripple={{ color: 'rgba(255,255,255,0.06)' }}
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        gap: 14,
        paddingHorizontal: 20,
        paddingVertical: 18,
        minHeight: 60,
        borderBottomWidth: divider ? 1 : 0,
        borderBottomColor: tokens.hairline,
      }}
    >
      {leading ? (
        <View style={{ width: 24, alignItems: 'center', justifyContent: 'center' }}>
          {leading}
        </View>
      ) : null}

      {/* `minWidth: 0` is the documented RN pattern that lets long text
          wrap inside a flex:1 row child instead of overflowing and
          shoving the trailing element off-screen. */}
      <View style={{ flex: 1, minWidth: 0 }}>
        <Text variant="body" style={{ color: tokens.text1 }}>
          {main}
        </Text>
        {sub ? (
          <Text variant="caption" style={{ color: tokens.text2, marginTop: 2 }}>
            {sub}
          </Text>
        ) : null}
      </View>

      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
        {trailing}
        {trailingLabel ? (
          <Text variant="caption" style={{ color: tokens.text3 }}>
            {trailingLabel}
          </Text>
        ) : null}
        {showChevron ? (
          <CaretRight size={14} weight="thin" color={tokens.text3} />
        ) : null}
      </View>
    </Pressable>
  );
}
