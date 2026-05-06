import { useRouter } from 'expo-router';
import { ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Card } from '@/components/primitives/Card';
import { ListRow } from '@/components/primitives/ListRow';
import { Text } from '@/components/primitives/Text';
import { TabBar } from '@/components/pompiers';
import { usePalette } from '@/lib/PaletteProvider';

/** Screen 28 — Outils. */
export default function Tools() {
  const { tokens } = usePalette();
  const router = useRouter();

  const Lead = ({ ch }: { ch: string }) => (
    <View
      style={{
        width: 28,
        height: 28,
        borderRadius: 8,
        backgroundColor: tokens.surface3,
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Text variant="micro" style={{ color: tokens.text2 }}>{ch}</Text>
    </View>
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: tokens.base }} edges={['top']}>
      <ScrollView contentContainerStyle={{ paddingBottom: 110 }}>
        <View style={{ paddingHorizontal: 20, paddingTop: 8 }}>
          <Text variant="heading-m" style={{ color: tokens.text1 }}>Outils</Text>
        </View>

        <Section>Hydraulique</Section>
        <Card padding={0} radius={14} style={{ marginHorizontal: 20 }}>
          <ListRow
            leading={<Lead ch="L" />}
            main="Autonomie en eau"
            sub="Réservoir / lance / débit"
            onPress={() => router.push('/tools/water-autonomy')}
          />
          <ListRow
            leading={<Lead ch="P" />}
            main="Pertes de charge"
            sub="Tuyau, débit, longueur"
            onPress={() => router.push('/tools/pressure-loss')}
          />
          <ListRow
            leading={<Lead ch="R" />}
            main="Pression de refoulement"
            sub="Pompe → lance"
            divider={false}
          />
        </Card>

        <Section>ARI &amp; respiration</Section>
        <Card padding={0} radius={14} style={{ marginHorizontal: 20 }}>
          <ListRow leading={<Lead ch="A" />} main="Autonomie ARI" sub="6,8 L / 9 L · effort" />
          <ListRow
            leading={<Lead ch="B" />}
            main="Bilan d'air engagé"
            sub="Binôme · point de retour"
            divider={false}
          />
        </Card>

        <Section>Secourisme</Section>
        <Card padding={0} radius={14} style={{ marginHorizontal: 20 }}>
          <ListRow leading={<Lead ch="G" />} main="Score de Glasgow" />
          <ListRow leading={<Lead ch="B" />} main="Surface brûlée — règle des 9" divider={false} />
        </Card>
      </ScrollView>

      <TabBar active="explorer" />
    </SafeAreaView>
  );
}

function Section({ children }: { children: React.ReactNode }) {
  const { tokens } = usePalette();
  return (
    <Text variant="micro" style={{ color: tokens.text3, paddingHorizontal: 20, marginTop: 24, marginBottom: 8 }}>
      {children}
    </Text>
  );
}
