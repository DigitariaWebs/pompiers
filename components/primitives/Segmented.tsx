import { Pressable, View } from 'react-native';

import { usePalette } from '@/lib/PaletteProvider';

import { Text } from './Text';

export type SegmentedOption<T extends string> = {
  value: T;
  label: string;
};

export type SegmentedProps<T extends string> = {
  value: T;
  options: SegmentedOption<T>[];
  onChange: (value: T) => void;
};

/**
 * Segmented control — translates .seg from the HTML.
 * Outer surface-2 4px-padded shell with hairline border + 12px radius;
 * each button 40px tall, 14px-medium font, the active one promoted to surface-3.
 */
export function Segmented<T extends string>({
  value,
  options,
  onChange,
}: SegmentedProps<T>) {
  const { tokens } = usePalette();

  return (
    <View
      style={{
        flexDirection: 'row',
        backgroundColor: tokens.surface2,
        borderColor: tokens.hairline,
        borderWidth: 1,
        borderRadius: 12,
        padding: 4,
        gap: 2,
        alignSelf: 'flex-start',
      }}
    >
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <Pressable
            key={opt.value}
            onPress={() => onChange(opt.value)}
            style={{
              height: 40,
              paddingHorizontal: 14,
              borderRadius: 9,
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: active ? tokens.surface3 : 'transparent',
            }}
          >
            <Text
              style={{
                color: active ? tokens.text1 : tokens.text2,
                fontFamily: 'Geist_500Medium',
                fontSize: 14,
              }}
            >
              {opt.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}
