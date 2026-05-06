import Svg, { Circle } from 'react-native-svg';
import { useEffect, useRef, useState } from 'react';
import { View } from 'react-native';

import { usePalette } from '@/lib/PaletteProvider';

import { Text } from './Text';

export type ProgressRingProps = {
  /** Percentage 0–100. */
  value: number;
  /** Outer diameter in px. The HTML uses 56 / 84 as common sizes. */
  size?: number;
  /** Show the percentage label inside. Default true. */
  showLabel?: boolean;
  /** Disable the 240ms mount-fill animation. Default false. */
  noAnimation?: boolean;
};

/**
 * Circular progress — translates the .ring SVG + screens.js `ring(pct, d)` math.
 *  - track stroke = hairline-strong
 *  - fill stroke = accent, round caps
 *  - stroke width: d>=80 → 5 ; d>=60 → 4 ; else 3
 *  - rotated -90° so the fill starts at 12 o'clock
 */
export function ProgressRing({
  value,
  size = 56,
  showLabel = true,
  noAnimation,
}: ProgressRingProps) {
  const { tokens } = usePalette();
  const stroke = size >= 80 ? 5 : size >= 60 ? 4 : 3;
  const r = (size - stroke * 2) / 2;
  const c = 2 * Math.PI * r;
  const cx = size / 2;
  const cy = size / 2;

  // 240ms ease-out mount fill — JS rAF loop, no Reanimated worklets needed.
  const [animValue, setAnimValue] = useState(noAnimation ? value : 0);
  const startedAt = useRef<number | null>(null);
  useEffect(() => {
    if (noAnimation) {
      setAnimValue(value);
      return;
    }
    let raf = 0;
    const tick = (now: number) => {
      if (startedAt.current === null) startedAt.current = now;
      const t = Math.min(1, (now - startedAt.current) / 240);
      const eased = 1 - Math.pow(1 - t, 3); // ease-out cubic
      setAnimValue(value * eased);
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value, noAnimation]);

  const offset = c * (1 - Math.max(0, Math.min(100, animValue)) / 100);

  return (
    <View
      style={{
        width: size,
        height: size,
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Svg
        width={size}
        height={size}
        style={{ transform: [{ rotate: '-90deg' }], position: 'absolute' }}
      >
        <Circle
          cx={cx}
          cy={cy}
          r={r}
          stroke={tokens.hairlineStrong}
          strokeWidth={stroke}
          fill="none"
        />
        <Circle
          cx={cx}
          cy={cy}
          r={r}
          stroke={tokens.accent}
          strokeWidth={stroke}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={`${c.toFixed(2)} ${c.toFixed(2)}`}
          strokeDashoffset={offset.toFixed(2)}
        />
      </Svg>
      {showLabel ? (
        <Text
          tabular
          variant={size >= 80 ? 'heading-l' : size >= 60 ? 'heading-m' : 'caption'}
          style={{ color: tokens.text1 }}
        >
          {Math.round(animValue)}
          {size >= 80 ? (
            <Text
              variant="caption"
              style={{ color: tokens.text2, fontSize: size >= 80 ? 12 : 9 }}
            >
              %
            </Text>
          ) : null}
        </Text>
      ) : null}
    </View>
  );
}
