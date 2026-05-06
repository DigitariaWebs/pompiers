import { View } from 'react-native';

import { usePalette } from '@/lib/PaletteProvider';

import { Text } from '@/components/primitives/Text';

export type CalloutSide = 'left' | 'right';

export type CalloutProps = {
  /** Uppercase label (e.g. "CASQUE F1 · 1,45 KG"). */
  label: string;
  /** Direction the connector line extends from the dot. Default 'right'. */
  side?: CalloutSide;
  /** Connector length in px. */
  lineLength?: number;
  /**
   * Translucent dark backdrop pill behind the dot/line/label so the callout
   * survives over bright photos. Default `true` — turn off only when the
   * callout sits on its own dark surface.
   */
  tint?: boolean;
};

/**
 * Technical-spec callout used over hero photos — translates .callout from the HTML.
 * Layout: red dot · 1px line · uppercase mono label, on an optional dark pill.
 */
export function Callout({
  label,
  side = 'right',
  lineLength = 30,
  tint = true,
}: CalloutProps) {
  const { tokens } = usePalette();

  return (
    <View
      style={{
        flexDirection: side === 'right' ? 'row' : 'row-reverse',
        alignItems: 'center',
        gap: 6,
        paddingHorizontal: tint ? 8 : 0,
        paddingVertical: tint ? 4 : 0,
        backgroundColor: tint ? 'rgba(8,8,9,0.45)' : 'transparent',
        borderColor: tint ? 'rgba(255,255,255,0.12)' : 'transparent',
        borderWidth: tint ? 1 : 0,
        borderRadius: tint ? 999 : 0,
        alignSelf: 'flex-start',
      }}
    >
      <View
        style={{
          width: 4,
          height: 4,
          borderRadius: 999,
          backgroundColor: tokens.accent,
        }}
      />
      <View
        style={{
          width: lineLength,
          height: 1,
          backgroundColor: tint ? 'rgba(242,242,240,0.45)' : tokens.hairlineStrong,
        }}
      />
      <Text
        variant="micro"
        style={{ color: tint ? 'rgba(242,242,240,0.92)' : tokens.text2 }}
      >
        {label}
      </Text>
    </View>
  );
}
