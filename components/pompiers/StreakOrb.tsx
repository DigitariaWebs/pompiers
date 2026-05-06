import { View } from 'react-native';
import Svg, { Circle, Defs, RadialGradient, Stop } from 'react-native-svg';

import { Text } from '@/components/primitives/Text';
import { usePalette } from '@/lib/PaletteProvider';

export type StreakOrbProps = {
  /** Diameter of the inner orb. Default 42 (HTML spec). */
  size?: number;
  /** Streak count (e.g. 47). When omitted, only the orb renders. */
  count?: number;
  /** Compact label like "j" (jours). Used inline next to the count. */
  unitLabel?: string;
  /** Renders the count below the orb instead of beside it. */
  stacked?: boolean;
  /** Outer halo glow padding around the orb. Default 8 (HTML spec). */
  haloPadding?: number;
};

/**
 * Ember orb — the home-screen streak indicator. Translates .streak / .streak .orb
 * from the HTML, preserving the radial-gradient stops verbatim:
 *   #FFCBA4 0% → accent 35% → #6B1A0A 75% → #2A0A04 100%
 *
 * Halo glow is a second SVG laid behind the orb, plus an iOS shadow ring.
 */
export function StreakOrb({
  size = 42,
  count,
  unitLabel = 'j',
  stacked,
  haloPadding = 8,
}: StreakOrbProps) {
  const { tokens } = usePalette();
  const halo = size + haloPadding * 2;

  const Orb = (
    <View
      style={{
        width: halo,
        height: halo,
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {/* Outer halo. */}
      <Svg
        width={halo}
        height={halo}
        style={{ position: 'absolute', inset: 0 }}
      >
        <Defs>
          <RadialGradient id="halo" cx="50%" cy="50%" r="50%">
            <Stop offset="0%" stopColor="#FF5B2E" stopOpacity={0.18} />
            <Stop offset="60%" stopColor="#FF5B2E" stopOpacity={0} />
          </RadialGradient>
        </Defs>
        <Circle cx={halo / 2} cy={halo / 2} r={halo / 2} fill="url(#halo)" />
      </Svg>

      {/* Orb. */}
      <View
        style={{
          width: size,
          height: size,
          borderRadius: size / 2,
          shadowColor: '#FF5B2E',
          shadowOffset: { width: 0, height: 0 },
          shadowOpacity: 0.35,
          shadowRadius: 18,
          elevation: 4,
        }}
      >
        <Svg width={size} height={size}>
          <Defs>
            <RadialGradient id="orb" cx="35%" cy="30%" r="75%">
              <Stop offset="0%" stopColor="#FFCBA4" />
              <Stop offset="35%" stopColor={tokens.accent} />
              <Stop offset="75%" stopColor="#6B1A0A" />
              <Stop offset="100%" stopColor="#2A0A04" />
            </RadialGradient>
          </Defs>
          <Circle cx={size / 2} cy={size / 2} r={size / 2} fill="url(#orb)" />
          <Circle
            cx={size / 2}
            cy={size / 2}
            r={size / 2 - 0.5}
            stroke="rgba(255,91,46,0.25)"
            strokeWidth={1}
            fill="none"
          />
        </Svg>
      </View>
    </View>
  );

  if (count === undefined) return Orb;

  return (
    <View
      style={{
        flexDirection: stacked ? 'column' : 'row',
        alignItems: 'center',
        gap: stacked ? 6 : 14,
      }}
    >
      {Orb}
      <View style={{ alignItems: stacked ? 'center' : 'flex-start' }}>
        <Text
          tabular
          variant="display-m"
          style={{ color: tokens.text1 }}
        >
          {count}
          {unitLabel ? (
            <Text
              variant="caption"
              style={{
                color: tokens.text2,
                fontFamily: 'GeistMono_400Regular',
                fontSize: 14,
                marginLeft: 6,
              }}
            >
              {unitLabel}
            </Text>
          ) : null}
        </Text>
      </View>
    </View>
  );
}
