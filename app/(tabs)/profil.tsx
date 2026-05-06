import { useRouter } from 'expo-router';
import {
  CaretRight,
  Check,
  Crown,
  Flame,
  GearSix,
  Medal,
  Play,
  Stack as StackIcon,
  TrendUp,
} from 'phosphor-react-native';
import { ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Pressable as P } from 'react-native';

import { Card } from '@/components/primitives/Card';
import { ListRow } from '@/components/primitives/ListRow';
import { Text } from '@/components/primitives/Text';
import { PhotoStage, TabBar } from '@/components/pompiers';
import { usePalette } from '@/lib/PaletteProvider';

/** Screen 16 — Profil. */
export default function Profil() {
  const { tokens } = usePalette();
  const router = useRouter();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: tokens.base }} edges={['top']}>
      <ScrollView contentContainerStyle={{ paddingBottom: 110 }}>
        <View
          style={{
            paddingHorizontal: 20,
            paddingTop: 8,
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <Text variant="heading-m" style={{ color: tokens.text1 }}>Profil</Text>
          <P onPress={() => router.push('/settings')}>
            <GearSix size={20} weight="thin" color={tokens.text1} />
          </P>
        </View>

        <PhotoStage
          source={{ uri: 'https://images.unsplash.com/photo-1542884748-2b87b36c6b90?w=900&q=80' }}
          bottomScrim
          style={{
            marginTop: 8,
            marginHorizontal: 20,
            height: 170,
            borderRadius: 18,
            borderWidth: 1,
            borderColor: tokens.hairline,
          }}
        >
          <View style={{ position: 'absolute', left: 0, right: 0, bottom: 0, padding: 18 }}>
            <Text style={{ fontFamily: 'InstrumentSerif_400Regular', fontSize: 26, color: '#F2F2F0' }}>
              Capitaine M. Vasseur
            </Text>
            <Text variant="micro" style={{ color: 'rgba(242,242,240,0.7)', marginTop: 6 }}>
              GRADE — CAPITAINE · CSP AUBERVILLIERS · 09 ANS
            </Text>
          </View>
        </PhotoStage>

        <View style={{ paddingHorizontal: 20, marginTop: 12, flexDirection: 'row', gap: 8 }}>
          <ProfilStat k="Série" v="47" unit="j" />
          <ProfilStat k="Niveau" v="07" />
          <ProfilStat k="Acquis" v="61" unit="%" />
        </View>

        <SectionHeader>Progression</SectionHeader>
        <Card padding={0} radius={14} style={{ marginHorizontal: 20 }}>
          <ListRow
            leading={<Flame size={20} weight="thin" color={tokens.text2} />}
            main="Série"
            sub="47 jours · record perso 62 j"
            onPress={() => router.push('/streak')}
          />
          <ListRow
            leading={<TrendUp size={20} weight="thin" color={tokens.text2} />}
            main="Niveaux & progression"
            sub="Niveau 07 · 61 % d'acquis"
            onPress={() => router.push('/levels')}
          />
          <ListRow
            leading={<Medal size={20} weight="thin" color={tokens.text2} />}
            main="Insignes"
            sub="4 obtenus sur 9"
            divider={false}
            onPress={() => router.push('/achievements')}
          />
        </Card>

        <SectionHeader>Activité récente</SectionHeader>
        <Card padding={0} radius={14} style={{ marginHorizontal: 20 }}>
          <ListRow
            leading={<Check size={20} weight="thin" color={tokens.text2} />}
            main="Session — Détresse respiratoire"
            trailingLabel="12/14"
            showChevron={false}
          />
          <ListRow
            leading={<Play size={20} weight="thin" color={tokens.text2} />}
            main="Vidéo — Reconnaissance offensive"
            trailingLabel="2:14"
            showChevron={false}
          />
          <ListRow
            leading={<StackIcon size={20} weight="thin" color={tokens.text2} />}
            main="Cours — Calcul d'autonomie"
            trailingLabel="Lu"
            showChevron={false}
            divider={false}
          />
        </Card>

        <SectionHeader>Certifications</SectionHeader>
        <Card padding={0} radius={14} style={{ marginHorizontal: 20 }}>
          <ListRow
            leading={<Text variant="micro" style={{ color: tokens.text2 }}>PSE2</Text>}
            main="Premiers Secours en Équipe"
            trailingLabel="2024"
            showChevron={false}
          />
          <ListRow
            leading={<Text variant="micro" style={{ color: tokens.text2 }}>FAE</Text>}
            main="Formation Adaptation à l'Emploi"
            trailingLabel="2023"
            showChevron={false}
            divider={false}
          />
        </Card>
      </ScrollView>

      <TabBar active="profile" />
    </SafeAreaView>
  );
}

function SectionHeader({ children }: { children: React.ReactNode }) {
  const { tokens } = usePalette();
  return (
    <Text variant="micro" style={{ color: tokens.text3, paddingHorizontal: 20, marginTop: 24, marginBottom: 8 }}>
      {children}
    </Text>
  );
}

function ProfilStat({ k, v, unit }: { k: string; v: string; unit?: string }) {
  const { tokens } = usePalette();
  return (
    <Card style={{ flex: 1, alignItems: 'center', paddingVertical: 14 }}>
      <Text variant="micro" style={{ color: tokens.text3 }}>{k}</Text>
      <Text tabular style={{ fontFamily: 'InstrumentSerif_400Regular', fontSize: 30, color: tokens.text1, marginTop: 8 }}>
        {v}
        {unit ? (
          <Text style={{ fontSize: 14, color: tokens.text2, fontFamily: 'GeistMono_400Regular', marginLeft: 4 }}>
            {unit}
          </Text>
        ) : null}
      </Text>
    </Card>
  );
}
