import { useRouter } from 'expo-router';
import { Warning } from 'phosphor-react-native';
import { Pressable, ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/primitives/Button';
import { Card } from '@/components/primitives/Card';
import { ListRow } from '@/components/primitives/ListRow';
import { Tag } from '@/components/primitives/Tag';
import { Text } from '@/components/primitives/Text';
import { usePalette } from '@/lib/PaletteProvider';

const VIGILANCE = [
  { ttl: 'Détresse respiratoire — choc', meta: 'Raté 3 fois sur 5 · dernière le 04/05', score: '62 %' },
  { ttl: 'PLS — femme enceinte', meta: 'Raté 2 fois sur 4 · dernière le 02/05', score: '58 %' },
  { ttl: 'Hémorragie externe — garrot', meta: 'Raté 1 fois sur 3 · dernière le 30/04', score: '71 %' },
];

/** Screen 34 — Stats — module. */
export default function ModuleStats() {
  const { tokens } = usePalette();
  const router = useRouter();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: tokens.base }} edges={['top', 'bottom']}>
      <ScrollView contentContainerStyle={{ paddingBottom: 32 }}>
        <View style={{ paddingHorizontal: 20, paddingTop: 8 }}>
          <Pressable onPress={() => router.back()}>
            <Text variant="caption" style={{ color: tokens.text2 }}>← Statistiques</Text>
          </Pressable>
        </View>
        <View style={{ paddingHorizontal: 20, paddingTop: 4 }}>
          <Text variant="micro" style={{ color: tokens.accent }}>Module · Secourisme</Text>
          <Text variant="display-l" style={{ color: tokens.text1, fontSize: 30, marginTop: 6 }}>
            78 % d'acquis.
          </Text>
          <Text variant="caption" style={{ color: tokens.text2, marginTop: 6 }}>
            +6 points ces 30 jours · 47 questions répondues
          </Text>
        </View>

        <View
          style={{
            paddingHorizontal: 20,
            paddingTop: 12,
            flexDirection: 'row',
            gap: 8,
          }}
        >
          <ScoreCard k="Acquis solides" v="14" />
          <ScoreCard k="À revoir" v="3" accent />
        </View>

        <Text variant="micro" style={{ color: tokens.text3, paddingHorizontal: 20, marginTop: 24, marginBottom: 8 }}>
          Zones de vigilance
        </Text>

        <Card padding={0} radius={14} style={{ marginHorizontal: 20 }}>
          {VIGILANCE.map((v, i) => (
            <ListRow
              key={v.ttl}
              leading={<Warning size={18} weight="thin" color={tokens.accent} />}
              main={v.ttl}
              sub={v.meta}
              trailing={<Tag tone="warning" label={v.score} />}
              showChevron={false}
              divider={i < VIGILANCE.length - 1}
            />
          ))}
        </Card>

        <View style={{ padding: 24 }}>
          <Button label="Réviser ces 3 points · 5 min" block onPress={() => router.push('/qcm/s1')} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function ScoreCard({ k, v, accent }: { k: string; v: string; accent?: boolean }) {
  const { tokens } = usePalette();
  return (
    <Card style={{ flex: 1, paddingHorizontal: 12, paddingVertical: 12 }}>
      <Text variant="micro" style={{ color: tokens.text3 }}>{k}</Text>
      <Text
        tabular
        style={{
          fontFamily: 'InstrumentSerif_400Regular',
          fontSize: 24,
          color: accent ? tokens.accent : tokens.text1,
          marginTop: 6,
        }}
      >
        {v}
      </Text>
    </Card>
  );
}
