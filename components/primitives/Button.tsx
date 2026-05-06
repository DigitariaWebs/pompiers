import { LinearGradient } from 'expo-linear-gradient';
import { forwardRef, type ReactNode } from 'react';
import {
  Pressable,
  type PressableProps,
  StyleSheet,
  View,
  type ViewStyle,
} from 'react-native';

import { mix, withAlpha } from '@/lib/color';
import { usePalette } from '@/lib/PaletteProvider';

import { Text } from './Text';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';
export type ButtonSize = 'md' | 'sm';

export type ButtonProps = Omit<PressableProps, 'children' | 'style'> & {
  label: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  block?: boolean;
  leading?: ReactNode;
  trailing?: ReactNode;
  disabled?: boolean;
};

/**
 * Pill button — 56 px (md) or 44 px (sm). Translates the HTML's .btn family.
 *
 *  - primary / danger: vertical color gradient FROM lighter accent (8% white) at
 *    top → accent at 55% → darker accent (12% black) at bottom. This matches
 *    `[data-palette="neo"] .btn--primary` in the HTML and gives the pill its
 *    "glass marble" depth without needing CSS mix-blend-mode.
 *  - secondary / ghost: surface fills with hairline border.
 *  - inner-ring 1-px outline → translucent white border tracking the radius.
 *  - active state → 1-px Y translate via Pressable's pressed state.
 */
export const Button = forwardRef<View, ButtonProps>(function Button(
  {
    label,
    variant = 'primary',
    size = 'md',
    block,
    leading,
    trailing,
    disabled,
    ...rest
  },
  ref,
) {
  const { tokens } = usePalette();

  const gradient = gradientFor(variant, tokens);
  const fill = solidFillFor(variant, tokens);
  const border = borderFor(variant, tokens);
  const textColor = textFor(variant, tokens);
  const glow = glowFor(variant, tokens);
  // Slightly shorter than the HTML's 56 — reads better in the iOS viewport
  // where the rest of the type scale is also denser than the case-study
  // browser rendering.
  const height = size === 'md' ? 50 : 40;
  // The HTML spec is `padding: 0 26px`, but in RN the apparent breathing
  // room between the text glyphs and the rounded cap reads tighter than the
  // browser at the same numeric value. Bumping to 32/22 to visually match
  // the reference (Lancer la session / Plus tard / Annuler).
  const paddingX = size === 'md' ? 32 : 22;
  // Minimum width so short labels ("Suivant", "Annuler") don't render as
  // cramped lozenges — mirrors how the reference treats short labels.
  const minWidth = size === 'md' ? 132 : 96;

  // Every layer carries `borderRadius: height / 2` explicitly. On iOS, child
  // CALayers don't always inherit the parent's cornerRadius even with
  // overflow:'hidden' — applying the radius on every layer is the reliable
  // cross-platform recipe.
  const radius = height / 2;

  // Architecture: outer View carries the shadow/glow ONLY; the Pressable inside
  // carries the rounded shape, fill, border, content, and clipping.
  //
  // Why split: combining `overflow: 'hidden'` with `elevation` (Android) or
  // with an always-applied `transform` (iOS) creates a hardware compositing
  // layer that doesn't respect the parent's cornerRadius — the LinearGradient
  // children paint as sharp rectangles even though we set borderRadius on
  // every layer. Decoupling shadow from clip is the documented fix.
  return (
    <View style={[glow ?? undefined, block ? styles.block : undefined]}>
      <Pressable
        ref={ref}
        accessibilityRole="button"
        accessibilityState={{ disabled }}
        disabled={disabled}
        // Static, fully-declared style object — per the NativeWind v4
        // troubleshooting docs, conditionally-applied styles cause merge
        // issues. The previous press-state transform via Pressable's
        // function-form style was an instance of that anti-pattern.
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 8,
          borderRadius: radius,
          borderWidth: 1,
          height,
          minWidth: block ? undefined : minWidth,
          paddingHorizontal: paddingX,
          backgroundColor: fill,
          borderColor: border,
          opacity: disabled ? 0.35 : 1,
        }}
        android_ripple={{
          color: 'rgba(255,255,255,0.12)',
          borderless: false,
        }}
        {...rest}
      >
        {/* Vertical color gradient — only for primary/danger. Each layer carries
            its own borderRadius so we don't need overflow:'hidden' to clip. */}
        {gradient ? (
          <LinearGradient
            pointerEvents="none"
            colors={gradient}
            locations={[0, 0.55, 1]}
            start={{ x: 0, y: 0 }}
            end={{ x: 0, y: 1 }}
            style={[StyleSheet.absoluteFillObject, { borderRadius: radius }]}
          />
        ) : null}

        {/* Glass curve — translates the HTML's `.btn::before` gradient
            (rgba(255,255,255,.22) → .06 → 0 over 0–60%). Alphas are boosted
            because RN can't render the HTML's `mix-blend-mode: overlay` —
            with straight blending these stops produce a comparable sheen. */}
        <LinearGradient
          pointerEvents="none"
          colors={[
            'rgba(255,255,255,0.45)',
            'rgba(255,255,255,0.18)',
            'rgba(255,255,255,0.04)',
            'rgba(255,255,255,0)',
          ]}
          locations={[0, 0.22, 0.45, 0.7]}
          start={{ x: 0, y: 0 }}
          end={{ x: 0, y: 1 }}
          style={[StyleSheet.absoluteFillObject, { borderRadius: radius }]}
        />

        {leading}
        {/* HTML spec: `font: 500 17px var(--sans); letter-spacing: -0.005em`. */}
        <Text
          style={{
            fontFamily: 'Geist_500Medium',
            fontSize: size === 'md' ? 17 : 14,
            lineHeight: size === 'md' ? 17 : 14,
            letterSpacing: -0.085,
            color: textColor,
          }}
        >
          {label}
        </Text>
        {trailing}
      </Pressable>
    </View>
  );
});

/**
 * Three-stop accent gradient for primary/danger — lighter top, accent middle,
 * darker bottom. The HTML uses `color-mix(in srgb, var(--accent) 92%, white 8%)`
 * etc.; we recompose with the local mix() helper.
 */
function gradientFor(
  variant: ButtonVariant,
  t: ReturnType<typeof usePalette>['tokens'],
): readonly [string, string, string] | null {
  if (variant === 'primary') {
    return [mix(t.accent, 'white', 0.08), t.accent, mix(t.accent, 'black', 0.12)];
  }
  if (variant === 'danger') {
    return [mix(t.danger, 'white', 0.08), t.danger, mix(t.danger, 'black', 0.12)];
  }
  return null;
}

function solidFillFor(
  variant: ButtonVariant,
  t: ReturnType<typeof usePalette>['tokens'],
): string {
  switch (variant) {
    case 'primary':
      return t.accent; // covered by gradient
    case 'danger':
      return t.danger; // covered by gradient
    case 'secondary':
      return t.surface2;
    case 'ghost':
      return withAlpha(t.surface1, 0.35);
  }
}

function borderFor(
  variant: ButtonVariant,
  t: ReturnType<typeof usePalette>['tokens'],
): string {
  switch (variant) {
    case 'secondary':
      return t.hairlineStrong;
    case 'ghost':
      return t.hairline;
    // primary / danger: translucent white outline tracking the rounded radius.
    default:
      return 'rgba(255,255,255,0.18)';
  }
}

function textFor(
  variant: ButtonVariant,
  t: ReturnType<typeof usePalette>['tokens'],
): string {
  if (variant === 'primary' || variant === 'danger') return '#FFFFFF';
  return t.text1;
}

function glowFor(
  variant: ButtonVariant,
  t: ReturnType<typeof usePalette>['tokens'],
): ViewStyle | null {
  // Restrained accent halo — softer than the original spec so the pill reads
  // as a clean glass marble rather than a glowing button.
  if (variant === 'primary') {
    return {
      shadowColor: t.accent,
      shadowOffset: { width: 0, height: 6 },
      shadowOpacity: 0.32,
      shadowRadius: 14,
      elevation: 4,
    };
  }
  if (variant === 'danger') {
    return {
      shadowColor: t.danger,
      shadowOffset: { width: 0, height: 6 },
      shadowOpacity: 0.32,
      shadowRadius: 14,
      elevation: 4,
    };
  }
  if (variant === 'secondary') {
    return {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 3 },
      shadowOpacity: 0.25,
      shadowRadius: 10,
      elevation: 2,
    };
  }
  return null;
}

const styles = StyleSheet.create({
  block: { width: '100%' },
});
