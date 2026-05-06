import { useRouter } from 'expo-router';
import { Pressable, ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Tag } from '@/components/primitives/Tag';
import { Text } from '@/components/primitives/Text';
import { AiSearchField } from '@/components/pompiers';
import { usePalette } from '@/lib/PaletteProvider';

const SOURCES: { src: string; ttl: string; ext: string }[] = [
  {
    src: 'Cours · Secourisme · §05',
    ttl: "Reconnaissance d'un AVC en pré-hospitalier",
    ext: "… le test FAST permet d'identifier 80 % des AVC. Chez la femme jeune, la sémiologie peut être plus discrète…",
  },
  {
    src: 'Vidéo · 3:42',
    ttl: 'AVC chez le sujet jeune — démonstration',
    ext: 'CHU Lille · 2024 · transcript indexé',
  },
  {
    src: 'QCM · Secourisme · niveau 06',
    ttl: "8 questions sur la reconnaissance d'AVC",
    ext: 'Score moyen : 72 %',
  },
];

/** Screen 32 — Recherche IA — résultats. */
export default function SearchResults() {
  const { tokens } = usePalette();
  const router = useRouter();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: tokens.base }} edges={['top', 'bottom']}>
      <ScrollView contentContainerStyle={{ paddingBottom: 32 }}>
        <View style={{ paddingHorizontal: 20, paddingTop: 8 }}>
          <Pressable onPress={() => router.back()}>
            <Text variant="caption" style={{ color: tokens.text2 }}>← Recherche</Text>
          </Pressable>
        </View>
        <View style={{ paddingHorizontal: 20, paddingTop: 8 }}>
          <AiSearchField defaultValue="symptômes AVC chez la femme jeune" />
        </View>

        <View
          style={{
            margin: 20,
            padding: 18,
            borderRadius: 16,
            borderWidth: 1,
            borderColor: tokens.hairline,
            backgroundColor: tokens.surface1,
          }}
        >
          <Text variant="micro" style={{ color: tokens.accent }}>Synthèse</Text>
          <Text style={{ color: tokens.text1, fontSize: 14.5, lineHeight: 22, marginTop: 8 }}>
            Chez la femme &lt; 45 ans, l'AVC se manifeste plus souvent par des céphalées soudaines, des
            troubles visuels et une asymétrie faciale subtile que par l'hémiplégie classique.{' '}
            <Text style={{ fontFamily: 'Geist_600SemiBold' }}>FAST</Text> reste le test de tri :{' '}
            <Text tabular style={{ fontFamily: 'GeistMono_400Regular' }}>F</Text>ace,{' '}
            <Text tabular style={{ fontFamily: 'GeistMono_400Regular' }}>A</Text>rms,{' '}
            <Text tabular style={{ fontFamily: 'GeistMono_400Regular' }}>S</Text>peech,{' '}
            <Text tabular style={{ fontFamily: 'GeistMono_400Regular' }}>T</Text>ime.
          </Text>
          <View style={{ flexDirection: 'row', gap: 6, flexWrap: 'wrap', marginTop: 12 }}>
            <Tag tone="accent" label="3 sources" />
            <Tag label="Mis à jour 03/2026" />
          </View>
        </View>

        <Text variant="micro" style={{ color: tokens.text3, paddingHorizontal: 20, marginTop: 8, marginBottom: 8 }}>
          Sources
        </Text>

        <View style={{ paddingHorizontal: 20, gap: 8 }}>
          {SOURCES.map((s) => (
            <View
              key={s.ttl}
              style={{
                padding: 14,
                borderRadius: 14,
                borderWidth: 1,
                borderColor: tokens.hairline,
                backgroundColor: tokens.surface1,
              }}
            >
              <Text variant="micro" style={{ color: tokens.text3 }}>{s.src}</Text>
              <Text style={{ color: tokens.text1, fontSize: 14.5, marginTop: 4, fontFamily: 'Geist_500Medium' }}>
                {s.ttl}
              </Text>
              <Text variant="caption" style={{ color: tokens.text2, marginTop: 6 }}>{s.ext}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
