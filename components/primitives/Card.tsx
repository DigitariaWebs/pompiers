import { LinearGradient } from 'expo-linear-gradient';
import { type PropsWithChildren } from 'react';
import { StyleSheet, View, type ViewProps, type ViewStyle } from 'react-native';

import { usePalette } from '@/lib/PaletteProvider';

export type CardSurface = 'surface-1' | 'surface-2' | 'surface-3';

export type CardProps = PropsWithChildren<
  Omit<ViewProps, 'style'> & {
    surface?: CardSurface;
    /** Apply the neo multi-layer shadow + edge highlights. Auto-on when palette === 'neo'. */
    neo?: boolean;
    radius?: number;
    padding?: number | { x?: number; y?: number };
    style?: ViewStyle;
  }
>;

/**
 * Card — base + neo variants.
 *
 * Translates .card from the HTML:
 *  - surface bg + 1px hairline + 18px radius + padding 18×20
 *  - ::before card-light gradient overlay (white-to-transparent vertical fade)
 *  - var(--card-shadow): for `neo` only, a multi-layer inset that we approximate
 *    with absolutely-positioned top/bottom hairlines (RN can't render inset shadows).
 *  - outer 1px drop shadow under neo cards.
 */
export function Card({
  children,
  surface = 'surface-1',
  neo,
  radius = 18,
  padding,
  style,
  ...rest
}: CardProps) {
  const { palette, theme, tokens } = usePalette();
  const useNeo = neo ?? palette === 'neo';

  const bg =
    surface === 'surface-3'
      ? tokens.surface3
      : surface === 'surface-2'
        ? tokens.surface2
        : tokens.surface1;

  const padX = typeof padding === 'number' ? padding : (padding?.x ?? 20);
  const padY = typeof padding === 'number' ? padding : (padding?.y ?? 18);

  // The card-light gradient — white at top fading to transparent.
  // Stops differ between palettes; neo carries a stronger highlight.
  const lightStops = useNeo
    ? theme === 'dark'
      ? ['rgba(255,255,255,0.045)', 'rgba(255,255,255,0)']
      : ['rgba(255,255,255,0.6)', 'rgba(255,255,255,0)']
    : theme === 'dark'
      ? ['rgba(255,255,255,0.018)', 'rgba(255,255,255,0)']
      : ['rgba(255,255,255,0.6)', 'rgba(255,255,255,0)'];
  const lightStop = useNeo ? 0.55 : 0.6;

  const neoShadow: ViewStyle | null = useNeo
    ? theme === 'dark'
      ? {
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 1 },
          shadowOpacity: 0.55,
          shadowRadius: 2,
          elevation: 2,
        }
      : {
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 1 },
          shadowOpacity: 0.05,
          shadowRadius: 2,
          elevation: 1,
        }
    : null;

  return (
    <View
      {...rest}
      style={[
        {
          backgroundColor: bg,
          borderColor: tokens.hairline,
          borderWidth: 1,
          borderRadius: radius,
          paddingHorizontal: padX,
          paddingVertical: padY,
          overflow: 'hidden',
          position: 'relative',
        },
        neoShadow,
        style,
      ]}
    >
      <LinearGradient
        pointerEvents="none"
        colors={lightStops as [string, string]}
        locations={[0, lightStop]}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
        style={[StyleSheet.absoluteFill, { borderRadius: radius }]}
      />
      {/* Neo edge highlights — top white, bottom black hairlines (inset shadow approx). */}
      {useNeo ? (
        <>
          <View
            pointerEvents="none"
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              top: 0,
              height: 1,
              backgroundColor:
                theme === 'dark'
                  ? 'rgba(255,255,255,0.05)'
                  : 'rgba(255,255,255,0.7)',
            }}
          />
          <View
            pointerEvents="none"
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              bottom: 0,
              height: 1,
              backgroundColor:
                theme === 'dark'
                  ? 'rgba(0,0,0,0.45)'
                  : 'rgba(0,0,0,0.06)',
            }}
          />
        </>
      ) : null}

      <View style={{ position: 'relative' }}>{children}</View>
    </View>
  );
}
