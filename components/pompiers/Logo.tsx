import { Image } from 'expo-image';
import { View, type ViewStyle } from 'react-native';

export type LogoProps = {
  /** Logo width in px. Height auto-derives from the asset's 1:1 frame. */
  width?: number;
  style?: ViewStyle;
};

/**
 * "tenue." wordmark with the ember-orb period — same visual through-line
 * as `StreakOrb`. Sourced from `assets/images/logo.png`.
 *
 *   <Logo width={220} />   → splash hero
 *   <Logo width={80}  />   → top-center mark on auth screens
 */
export function Logo({ width = 80, style }: LogoProps) {
  return (
    <View style={[{ alignSelf: 'center' }, style]}>
      <Image
        source={require('../../assets/images/logo.png')}
        style={{ width, aspectRatio: 1 }}
        contentFit="contain"
      />
    </View>
  );
}
