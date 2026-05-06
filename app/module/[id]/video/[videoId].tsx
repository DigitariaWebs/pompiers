import { useRouter } from 'expo-router';
import { List, Play } from 'phosphor-react-native';
import { Pressable, ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Card } from '@/components/primitives/Card';
import { Text } from '@/components/primitives/Text';
import { withAlpha } from '@/lib/color';
import { usePalette } from '@/lib/PaletteProvider';

const CHAPTERS: { t: string; n: string; d: string; on: boolean }[] = [
  { t: '00:00', n: 'Mise en place du dévidoir', d: '42 s', on: true },
  { t: '00:42', n: "Choix de l'emplacement de la division", d: '58 s', on: true },
  { t: '01:40', n: 'Établissement de la lance — binôme', d: '1:14', on: true },
  { t: '02:54', n: 'Erreurs fréquentes', d: '48 s', on: false },
  { t: '03:42', n: 'Synthèse', d: '30 s', on: false },
];

/** Screen 21 — Lecteur vidéo. */
export default function VideoPlayer() {
  const { tokens } = usePalette();
  const router = useRouter();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: tokens.base }} edges={['top', 'bottom']}>
      <ScrollView contentContainerStyle={{ paddingBottom: 32 }}>
        <View
          style={{
            paddingHorizontal: 20,
            paddingTop: 8,
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <Pressable onPress={() => router.back()}>
            <Text variant="caption" style={{ color: tokens.text2 }}>← Chapitre</Text>
          </Pressable>
          <List size={20} weight="thin" color={tokens.text1} />
        </View>

        {/* Video stage placeholder */}
        <View
          style={{
            marginTop: 12,
            marginHorizontal: 20,
            aspectRatio: 16 / 9,
            borderRadius: 14,
            overflow: 'hidden',
            backgroundColor: '#0A0A0C',
            borderWidth: 1,
            borderColor: tokens.hairline,
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <View
            style={{
              width: 56,
              height: 56,
              borderRadius: 999,
              backgroundColor: 'rgba(255,255,255,0.12)',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Play size={22} weight="thin" color="#F2F2F0" />
          </View>
          <View
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              bottom: 0,
              height: 3,
              backgroundColor: 'rgba(255,255,255,0.10)',
            }}
          >
            <View style={{ height: 3, width: '40%', backgroundColor: tokens.accent }} />
          </View>
          <View
            style={{
              position: 'absolute',
              top: 12,
              left: 14,
              paddingHorizontal: 8,
              paddingVertical: 4,
              borderRadius: 6,
              backgroundColor: 'rgba(0,0,0,0.4)',
            }}
          >
            <Text variant="micro" style={{ color: '#F2F2F0' }}>EN COURS · 1:42</Text>
          </View>
        </View>

        <View style={{ paddingHorizontal: 20, paddingTop: 14 }}>
          <Text variant="heading-m" style={{ color: tokens.text1 }}>Établissement avec division</Text>
          <Text variant="micro" style={{ color: tokens.text2, marginTop: 4 }}>
            Démonstration en CNFP · 4:12
          </Text>
        </View>

        <Card padding={0} radius={12} style={{ marginHorizontal: 20, marginTop: 14 }}>
          {CHAPTERS.map((c, i) => (
            <View
              key={c.t}
              style={{
                flexDirection: 'row',
                gap: 10,
                paddingHorizontal: 14,
                paddingVertical: 10,
                borderBottomWidth: i === CHAPTERS.length - 1 ? 0 : 1,
                borderBottomColor: tokens.hairline,
                backgroundColor: c.on && i === 2 ? withAlpha(tokens.accent, 0.08) : 'transparent',
              }}
            >
              <Text
                style={{
                  fontFamily: 'GeistMono_400Regular',
                  fontSize: 11,
                  color: tokens.text3,
                  width: 50,
                }}
              >
                {c.t}
              </Text>
              <Text style={{ flex: 1, color: c.on ? tokens.text1 : tokens.text2, fontSize: 13 }}>
                {c.n}
              </Text>
              <Text style={{ fontFamily: 'GeistMono_400Regular', fontSize: 11, color: tokens.text3 }}>
                {c.d}
              </Text>
            </View>
          ))}
        </Card>

        <View
          style={{
            marginTop: 16,
            marginHorizontal: 20,
            paddingTop: 12,
            borderTopWidth: 1,
            borderTopColor: tokens.hairline,
            flexDirection: 'row',
            justifyContent: 'space-between',
          }}
        >
          <Text variant="micro" style={{ color: tokens.text3 }}>Transcription</Text>
          <Text variant="caption" style={{ color: tokens.text2 }}>Afficher ›</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
