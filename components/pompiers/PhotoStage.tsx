import { LinearGradient } from 'expo-linear-gradient';
import { Image, type ImageProps } from 'expo-image';
import { type ReactNode } from 'react';
import { StyleSheet, View, type ViewStyle } from 'react-native';

import { BlueprintGrid } from './BlueprintGrid';

export type PhotoStageProps = {
  /** Same union as expo-image's `source` prop — accepts a uri object,
      an ImageSource, or a `require()`-returned asset id (number). */
  source: ImageProps['source'];
  /** Grid intensity. Default 0.35 — visible on dark photos, restrained. */
  blueprintOpacity?: number;
  /**
   * Bottom-up dark gradient (the HTML's "gradient de lecture en bas") so
   * white text stays readable over bright/sunny photos. Pass a number in
   * 0–1 to control opacity; pass `true` for default 0.85.
   */
  bottomScrim?: boolean | number;
  /**
   * Top-down dark gradient — used on cover hero screens (Module détail) so
   * the back-button + title strip stays readable.
   */
  topScrim?: boolean | number;
  /** Absolutely-positioned overlays (callouts, gradients, content). */
  children?: ReactNode;
  style?: ViewStyle;
};

/**
 * Composition wrapper for hero photos: full-bleed image + blueprint grid
 * overlay + slot for callouts/gradients/content. Used by:
 *  - 01 Splash
 *  - 02/03/04 Value props
 *  - 12 Welcome (small variant)
 *  - 16 Profil hero
 *  - 18 Module détail
 *  - 27 Scénario unlock
 */
export function PhotoStage({
  source,
  blueprintOpacity = 0.35,
  bottomScrim,
  topScrim,
  children,
  style,
}: PhotoStageProps) {
  const bottomOp =
    bottomScrim === true ? 0.85 : typeof bottomScrim === 'number' ? bottomScrim : 0;
  const topOp =
    topScrim === true ? 0.55 : typeof topScrim === 'number' ? topScrim : 0;

  return (
    <View style={[{ overflow: 'hidden' }, style]}>
      <Image
        source={source}
        style={StyleSheet.absoluteFill}
        contentFit="cover"
        transition={200}
      />
      <BlueprintGrid size={24} opacity={blueprintOpacity} />
      {topOp > 0 ? (
        <LinearGradient
          pointerEvents="none"
          colors={[`rgba(0,0,0,${topOp})`, 'rgba(0,0,0,0)']}
          locations={[0, 1]}
          start={{ x: 0, y: 0 }}
          end={{ x: 0, y: 1 }}
          style={[StyleSheet.absoluteFill, { bottom: '60%' }]}
        />
      ) : null}
      {bottomOp > 0 ? (
        <LinearGradient
          pointerEvents="none"
          colors={['rgba(0,0,0,0)', `rgba(0,0,0,${bottomOp})`]}
          locations={[0, 1]}
          start={{ x: 0, y: 0 }}
          end={{ x: 0, y: 1 }}
          style={[StyleSheet.absoluteFill, { top: '30%' }]}
        />
      ) : null}
      {children}
    </View>
  );
}
