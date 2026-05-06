import { useRouter } from 'expo-router';
import { Pressable, View } from 'react-native';

import { Text } from '@/components/primitives/Text';
import { usePalette } from '@/lib/PaletteProvider';

/** Onboarding header — Retour + step indicator (e.g. "Étape 1 / 5"). */
export function StepBar({ step, total = 5 }: { step: number; total?: number }) {
  const { tokens } = usePalette();
  const router = useRouter();
  return (
    <View
      style={{
        paddingHorizontal: 20,
        paddingTop: 8,
        paddingBottom: 8,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}
    >
      <Pressable onPress={() => router.back()}>
        <Text variant="caption" style={{ color: tokens.text2 }}>← Retour</Text>
      </Pressable>
      <Text variant="micro" style={{ color: tokens.text3 }}>
        Étape {step} / {total}
      </Text>
    </View>
  );
}
