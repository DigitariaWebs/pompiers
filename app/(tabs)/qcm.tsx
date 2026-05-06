import { useRouter } from 'expo-router';
import { Clock } from 'phosphor-react-native';
import { ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/primitives/Button';
import { Card } from '@/components/primitives/Card';
import { Tag } from '@/components/primitives/Tag';
import { Text } from '@/components/primitives/Text';
import { TabBar } from '@/components/pompiers';
import { usePalette } from '@/lib/PaletteProvider';

const TARGETS = [
  { name: 'Détresse respiratoire', meta: '2 questions · zone faible', score: 62, tone: 'warning' as const },
  { name: 'Pertes de charge', meta: '2 questions · zone faible', score: 58, tone: 'warning' as const },
  { name: 'Reconnaissance offensive', meta: '1 question · révision', score: 81, tone: 'success' as const },
];

/** Screen 15 — QCM rapide. */
export default function QcmTab() {
  const { tokens } = usePalette();
  const router = useRouter();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: tokens.base }} edges={['top']}>
      <ScrollView contentContainerStyle={{ paddingBottom: 110 }}>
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
          <Text variant="heading-m" style={{ color: tokens.text1 }}>QCM rapide</Text>
          <Clock size={18} weight="thin" color={tokens.text2} />
        </View>

        <View style={{ paddingHorizontal: 20, paddingBottom: 16 }}>
          <Text variant="display-l" style={{ color: tokens.text1, fontSize: 30 }}>
            5 questions{' '}
            <Text style={{ fontFamily: 'InstrumentSerif_400Regular_Italic', color: tokens.text2, fontSize: 30 }}>
              ciblées.
            </Text>
          </Text>
          <Text variant="caption" style={{ color: tokens.text2, marginTop: 8, maxWidth: 320 }}>
            Sélectionnées sur vos points faibles des 7 derniers jours.
          </Text>
        </View>

        <View style={{ paddingHorizontal: 20, gap: 8 }}>
          {TARGETS.map((t) => (
            <Card key={t.name} style={{ paddingHorizontal: 16, paddingVertical: 14 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                <View style={{ flex: 1 }}>
                  <Text style={{ fontFamily: 'Geist_500Medium', fontSize: 14.5, color: tokens.text1 }}>{t.name}</Text>
                  <Text style={{ fontFamily: 'GeistMono_400Regular', fontSize: 11, color: tokens.text2, marginTop: 4 }}>
                    {t.meta}
                  </Text>
                </View>
                <Tag tone={t.tone} label={`${t.score} %`} />
              </View>
            </Card>
          ))}
        </View>

        <View style={{ padding: 24 }}>
          <Button label="Démarrer · 5 questions" block onPress={() => router.push('/qcm/s1')} />
          <Text variant="micro" style={{ color: tokens.text3, textAlign: 'center', marginTop: 12 }}>
            temps estimé · 02:30
          </Text>
        </View>
      </ScrollView>

      <TabBar active="custom" />
    </SafeAreaView>
  );
}
