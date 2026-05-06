import { Pressable, View } from 'react-native';

import { Text } from '@/components/primitives/Text';
import { withAlpha } from '@/lib/color';
import { usePalette } from '@/lib/PaletteProvider';

export type QcmState = 'default' | 'selected' | 'correct' | 'wrong';

export type QcmOptionProps = {
  /** Single uppercase letter — A / B / C / D. */
  letter: string;
  label: string;
  state?: QcmState;
  disabled?: boolean;
  onPress?: () => void;
};

/**
 * QCM choice row — translates .qcm-opt and its is-selected/is-correct/is-wrong
 * variants. Min-height 64, hairline border, 14px radius, mono key bubble.
 */
export function QcmOption({
  letter,
  label,
  state = 'default',
  disabled,
  onPress,
}: QcmOptionProps) {
  const { tokens } = usePalette();
  const visuals = visualsFor(state, tokens);

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled || state !== 'default'}
      style={({ pressed }) => [
        {
          flexDirection: 'row',
          alignItems: 'center',
          gap: 14,
          minHeight: 64,
          paddingHorizontal: 16,
          paddingVertical: 14,
          backgroundColor: visuals.bg,
          borderColor: visuals.border,
          borderWidth: 1,
          borderRadius: 14,
          opacity: disabled ? 0.45 : pressed ? 0.85 : 1,
        },
      ]}
    >
      <View
        style={{
          width: 30,
          height: 30,
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius: 8,
          backgroundColor: visuals.keyBg,
        }}
      >
        <Text
          style={{
            fontFamily: 'GeistMono_500Medium',
            fontSize: 13,
            color: visuals.keyFg,
          }}
        >
          {letter}
        </Text>
      </View>
      <Text
        variant="body-l"
        style={{ color: tokens.text1, flex: 1, fontSize: 16 }}
      >
        {label}
      </Text>
    </Pressable>
  );
}

function visualsFor(state: QcmState, t: ReturnType<typeof usePalette>['tokens']) {
  switch (state) {
    case 'selected':
      return {
        bg: t.accentSoft,
        border: t.accent,
        keyBg: t.accent,
        keyFg: '#FFFFFF',
      };
    case 'correct':
      return {
        bg: withAlpha(t.success, 0.12),
        border: t.success,
        keyBg: t.success,
        keyFg: '#FFFFFF',
      };
    case 'wrong':
      return {
        bg: withAlpha(t.danger, 0.1),
        border: t.danger,
        keyBg: t.danger,
        keyFg: '#FFFFFF',
      };
    default:
      return {
        bg: t.surface1,
        border: t.hairline,
        keyBg: t.surface3,
        keyFg: t.text2,
      };
  }
}
