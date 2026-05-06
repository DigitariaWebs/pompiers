import { useLocalSearchParams, useRouter } from 'expo-router';
import { Plus } from 'phosphor-react-native';
import { Pressable, ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Card } from '@/components/primitives/Card';
import { ProgressRing } from '@/components/primitives/ProgressRing';
import { Tag } from '@/components/primitives/Tag';
import { Text } from '@/components/primitives/Text';
import { Callout, PhotoStage } from '@/components/pompiers';
import { usePalette } from '@/lib/PaletteProvider';

const CHAPTERS = [
  ['01', 'Théorie de la combustion', 'Acquis'],
  ['02', 'Reconnaissance offensive', 'Acquis'],
  ['03', 'Établissements de lance', 'En cours'],
  ['04', 'Ventilation opérationnelle', 'À voir'],
  ['05', 'Feux particuliers', 'À voir'],
  ['06', 'Sauvetage en milieu enfumé', 'À voir'],
  ['07', 'Phénomènes thermiques', 'À voir'],
] as const;

/** Screen 18 — Module détail (Incendie urbain). */
export default function ModuleDetail() {
  const { tokens } = usePalette();
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: tokens.base }} edges={['bottom']}>
      <ScrollView>
        <PhotoStage
          source={{ uri: 'https://images.unsplash.com/photo-1473773508845-188df298d2d1?w=900&q=80' }}
          bottomScrim
          topScrim={0.45}
          style={{ height: 280 }}
        >
          <View style={{ position: 'absolute', top: '28%', left: '40%' }}>
            <Callout label="FPT · 1000 L/MIN" lineLength={30} />
          </View>
          <SafeAreaView edges={['top']} style={{ position: 'absolute', left: 0, right: 0, top: 0, padding: 14 }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <Pressable onPress={() => router.back()}>
                <Text variant="caption" style={{ color: '#F2F2F0' }}>← Explorer</Text>
              </Pressable>
              <View
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 999,
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: 'rgba(8,8,9,0.45)',
                  borderColor: 'rgba(255,255,255,0.18)',
                  borderWidth: 1,
                }}
              >
                <Plus size={18} weight="thin" color="#F2F2F0" />
              </View>
            </View>
          </SafeAreaView>
          <View style={{ position: 'absolute', left: 0, right: 0, bottom: 18, paddingHorizontal: 20 }}>
            <Text variant="micro" style={{ color: tokens.accent }}>MODULE 02 / 08</Text>
            <Text style={{ fontFamily: 'InstrumentSerif_400Regular', fontSize: 34, lineHeight: 40, color: '#F2F2F0', marginTop: 6 }}>
              Incendie urbain.
            </Text>
            <View style={{ flexDirection: 'row', gap: 8, marginTop: 10 }}>
              <View
                style={{
                  paddingHorizontal: 9,
                  paddingVertical: 5,
                  borderRadius: 6,
                  borderWidth: 1,
                  borderColor: 'rgba(255,255,255,0.18)',
                  backgroundColor: 'rgba(8,8,9,0.5)',
                }}
              >
                <Text variant="micro" style={{ color: '#F2F2F0' }}>
                  Niveau <Text style={{ color: '#F2F2F0' }}>07</Text>
                </Text>
              </View>
              <Tag tone="warning" label="Zone à revoir" />
            </View>
          </View>
        </PhotoStage>

        <Card style={{ marginHorizontal: 20, marginTop: 8 }} padding={{ x: 16, y: 14 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 16 }}>
            <View style={{ flex: 1 }}>
              <Text variant="micro" style={{ color: tokens.text3 }}>Progression</Text>
              <Text
                tabular
                style={{ fontFamily: 'InstrumentSerif_400Regular', fontSize: 32, lineHeight: 32, color: tokens.text1, marginTop: 6 }}
              >
                64
                <Text style={{ fontSize: 14, color: tokens.text2, fontFamily: 'GeistMono_400Regular', marginLeft: 2 }}>%</Text>
              </Text>
            </View>
            <ProgressRing value={64} size={56} />
          </View>
        </Card>

        <View
          style={{
            paddingHorizontal: 20,
            marginTop: 12,
            flexDirection: 'row',
            gap: 8,
          }}
        >
          <ShortcutTile k="Cours" v="7" meta="≈ 28 min" onPress={() => router.push(`/module/${id}/lessons`)} />
          <ShortcutTile
            k="QCM"
            v="42 q"
            meta="≈ 12 min"
            primary
            onPress={() => router.push('/qcm/s1')}
          />
          <ShortcutTile k="Vidéo" v="5" meta="≈ 18 min" onPress={() => router.push(`/module/${id}/video/v1`)} />
        </View>

        <Text variant="micro" style={{ color: tokens.text3, paddingHorizontal: 20, marginTop: 24, marginBottom: 8 }}>
          Chapitres
        </Text>

        <Card padding={0} radius={14} style={{ marginHorizontal: 20, marginBottom: 24 }}>
          {CHAPTERS.map(([num, title, state], i, arr) => {
            const stateColor =
              state === 'En cours' ? tokens.accent : state === 'Acquis' ? tokens.text2 : tokens.text3;
            return (
              <Pressable
                key={num}
                onPress={() => router.push(`/module/${id}/lessons`)}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 14,
                  paddingHorizontal: 16,
                  paddingVertical: 14,
                  borderBottomWidth: i === arr.length - 1 ? 0 : 1,
                  borderBottomColor: tokens.hairline,
                }}
              >
                <Text tabular variant="micro" style={{ color: tokens.text3, width: 24 }}>
                  {num}
                </Text>
                <Text style={{ flex: 1, color: tokens.text1, fontSize: 14.5 }}>{title}</Text>
                <Text variant="caption" style={{ color: stateColor }}>
                  {state}
                </Text>
              </Pressable>
            );
          })}
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}

function ShortcutTile({
  k,
  v,
  meta,
  primary,
  onPress,
}: {
  k: string;
  v: string;
  meta: string;
  primary?: boolean;
  onPress: () => void;
}) {
  const { tokens } = usePalette();
  return (
    <Pressable
      onPress={onPress}
      style={{
        flex: 1,
        borderRadius: 14,
        borderWidth: 1,
        borderColor: primary ? tokens.accentRing : tokens.hairline,
        backgroundColor: primary ? tokens.accentSoft : tokens.surface1,
        paddingHorizontal: 12,
        paddingVertical: 14,
      }}
    >
      <Text variant="micro" style={{ color: primary ? tokens.accent : tokens.text3 }}>{k}</Text>
      <Text
        tabular
        style={{
          fontFamily: 'InstrumentSerif_400Regular',
          fontSize: 24,
          color: tokens.text1,
          marginTop: 4,
        }}
      >
        {v}
      </Text>
      <Text variant="micro" style={{ color: tokens.text3, marginTop: 4 }}>{meta}</Text>
    </Pressable>
  );
}
