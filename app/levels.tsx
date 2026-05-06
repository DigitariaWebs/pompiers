import { useRouter } from 'expo-router';
import { Pressable, ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ProgressRing } from '@/components/primitives/ProgressRing';
import { Text } from '@/components/primitives/Text';
import { usePalette } from '@/lib/PaletteProvider';

const MODULES: { name: string; pct: number; isAcc: boolean }[] = [
  { name: 'Secourisme', pct: 78, isAcc: true },
  { name: 'Incendie urbain', pct: 64, isAcc: true },
  { name: 'Risque routier', pct: 52, isAcc: false },
  { name: 'Hydraulique', pct: 41, isAcc: false },
  { name: 'Sauvetage', pct: 35, isAcc: false },
  { name: 'Risque chimique', pct: 28, isAcc: false },
  { name: 'Feux de forêt', pct: 19, isAcc: false },
  { name: 'NRBC', pct: 12, isAcc: false },
];

/** Screen 26 — Niveaux & progression. */
export default function Levels() {
  const { tokens } = usePalette();
  const router = useRouter();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: tokens.base }} edges={['top', 'bottom']}>
      <ScrollView contentContainerStyle={{ paddingBottom: 32 }}>
        <View style={{ paddingHorizontal: 20, paddingTop: 8 }}>
          <Pressable onPress={() => router.back()}>
            <Text variant="caption" style={{ color: tokens.text2 }}>← Profil</Text>
          </Pressable>
        </View>

        <View style={{ paddingHorizontal: 20, paddingTop: 12, alignItems: 'center', gap: 12 }}>
          <Text variant="micro" style={{ color: tokens.accent }}>Pompier complet</Text>
          <ProgressRing value={61} size={220} />
          <Text variant="heading-l" style={{ color: tokens.text1 }}>
            Niveau 07 — confirmé
          </Text>
          <Text variant="caption" style={{ color: tokens.text2, textAlign: 'center', maxWidth: 320 }}>
            Encore 39 % à parcourir avant le palier suivant. À votre rythme actuel, ≈ 6 semaines.
          </Text>
        </View>

        <Text variant="micro" style={{ color: tokens.text3, paddingHorizontal: 20, marginTop: 24, marginBottom: 8 }}>
          Modules
        </Text>

        <View style={{ paddingHorizontal: 20, gap: 10 }}>
          {MODULES.map((m) => (
            <View key={m.name}>
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: 4,
                }}
              >
                <Text style={{ color: tokens.text1, fontSize: 13.5 }}>{m.name}</Text>
                <Text tabular variant="micro" style={{ color: tokens.text2 }}>
                  {m.pct} %
                </Text>
              </View>
              <View
                style={{
                  height: 8,
                  borderRadius: 4,
                  backgroundColor: tokens.surface3,
                  overflow: 'hidden',
                }}
              >
                <View
                  style={{
                    width: `${m.pct}%`,
                    height: 8,
                    backgroundColor: tokens.accent,
                  }}
                />
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
