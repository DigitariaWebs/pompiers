import { useRouter } from 'expo-router';
import { Bookmark } from 'phosphor-react-native';
import { Pressable, ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/primitives/Button';
import { Text } from '@/components/primitives/Text';
import { usePalette } from '@/lib/PaletteProvider';

/** Screen 20 — Cours / fiche. */
export default function CoursFiche() {
  const { tokens } = usePalette();
  const router = useRouter();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: tokens.base }} edges={['top', 'bottom']}>
      <ScrollView contentContainerStyle={{ paddingBottom: 32 }}>
        <View
          style={{
            paddingHorizontal: 20,
            paddingTop: 8,
            paddingBottom: 4,
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <Pressable onPress={() => router.back()}>
            <Text variant="caption" style={{ color: tokens.text2 }}>← Chapitre</Text>
          </Pressable>
          <Bookmark size={20} weight="thin" color={tokens.text1} />
        </View>

        <View style={{ paddingHorizontal: 20, paddingTop: 12 }}>
          <Text variant="micro" style={{ color: tokens.text3 }}>Cours · 6 min · §03 / 05</Text>
          <Text
            style={{
              fontFamily: 'InstrumentSerif_400Regular',
              fontSize: 30,
              lineHeight: 36,
              letterSpacing: -0.6,
              color: tokens.text1,
              marginTop: 6,
            }}
          >
            Pertes de charge appliquées.
          </Text>
          <Text variant="caption" style={{ color: tokens.text2, marginTop: 4 }}>
            Module Incendie · Établissements de lance
          </Text>
        </View>

        <View style={{ paddingHorizontal: 20, marginTop: 18, gap: 14 }}>
          <Text variant="body-l" style={{ color: tokens.text1 }}>
            Toute conduite d'eau provoque une perte de pression entre la pompe et la lance. Cette perte
            dépend de trois facteurs :{' '}
            <Text style={{ fontFamily: 'Geist_600SemiBold' }}>
              le débit, la longueur du tuyau, et son diamètre
            </Text>
            .
          </Text>
          <Text variant="body-l" style={{ color: tokens.text1 }}>
            Pour un tuyau de 70 mm parcouru par 1000 L/min, on estime la perte à environ{' '}
            <Text tabular style={{ fontFamily: 'GeistMono_400Regular' }}>0,2 bar / 20 m</Text>. Au-delà de
            200 m, l'établissement direct devient incertain ; on bascule sur une division.
          </Text>

          <View
            style={{
              borderLeftWidth: 2,
              borderLeftColor: tokens.accent,
              paddingLeft: 14,
              paddingVertical: 8,
              backgroundColor: tokens.accentSoft,
              borderRadius: 8,
              paddingRight: 14,
            }}
          >
            <Text variant="micro" style={{ color: tokens.accent }}>À retenir</Text>
            <Text variant="body" style={{ color: tokens.text1, marginTop: 6 }}>
              0,2 bar / 20 m sur 70 mm à 1000 L/min. Au-delà de 200 m de développé, on divise.
            </Text>
          </View>

          <Text variant="body-l" style={{ color: tokens.text1 }}>
            En pratique, le chef d'agrès demande systématiquement la longueur estimée à son binôme avant
            l'établissement, puis ajuste la pression de refoulement à la pompe.
          </Text>
        </View>

        <View style={{ paddingHorizontal: 20, marginTop: 24, flexDirection: 'row', gap: 8 }}>
          <View style={{ flex: 1 }}>
            <Button label="Précédent" variant="secondary" block onPress={() => router.back()} />
          </View>
          <View style={{ flex: 1 }}>
            <Button label="Suivant" block onPress={() => router.back()} />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
