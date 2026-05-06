import { StyleSheet, View } from 'react-native';
import Svg, { Defs, Pattern, Path, Rect } from 'react-native-svg';

import { usePalette } from '@/lib/PaletteProvider';

export type BlueprintGridProps = {
  /** Grid cell size in px. Default 16 (matches the HTML's vignette grid). */
  size?: number;
  opacity?: number;
};

/**
 * SVG grid pattern at 4-6% opacity — translates the .blueprint /
 * .v-bp linear-gradients used as background-image in the HTML.
 * Renders behind photo-stage hero images and inside vignette illustrations.
 */
export function BlueprintGrid({ size = 16, opacity = 0.5 }: BlueprintGridProps) {
  const { tokens } = usePalette();
  return (
    <View pointerEvents="none" style={[StyleSheet.absoluteFill, { opacity }]}>
      <Svg width="100%" height="100%">
        <Defs>
          <Pattern
            id="bp-grid"
            x="0"
            y="0"
            width={size}
            height={size}
            patternUnits="userSpaceOnUse"
          >
            <Path
              d={`M ${size} 0 L 0 0 0 ${size}`}
              stroke={tokens.hairline}
              strokeWidth={1}
              fill="none"
            />
          </Pattern>
        </Defs>
        <Rect width="100%" height="100%" fill="url(#bp-grid)" />
      </Svg>
    </View>
  );
}
