import { useRouter } from 'expo-router';
import { ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Card } from '@/components/primitives/Card';
import { Pill } from '@/components/primitives/Pill';
import { ProgressRing } from '@/components/primitives/ProgressRing';
import { Text } from '@/components/primitives/Text';
import {
  AiSearchField,
  ModuleVignette,
  StreakOrb,
  TabBar,
} from '@/components/pompiers';
import { ModuleIllustration } from '@/components/illustrations/ModuleIllustration';
import { usePalette } from '@/lib/PaletteProvider';

/** Screen 13 — Accueil. */
export default function Home() {
  const { tokens } = usePalette();
  const router = useRouter();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: tokens.base }} edges={['top']}>
      <ScrollView contentContainerStyle={{ paddingBottom: 110 }}>
        {/* Greet */}
        <View
          style={{
            paddingHorizontal: 20,
            paddingTop: 8,
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <View>
            <Text variant="micro" style={{ color: tokens.text3 }}>
              Mardi · 06 mai · garde 24/72
            </Text>
            <Text
              variant="display-m"
              style={{ color: tokens.text1, marginTop: 6 }}
            >
              Bonsoir, Capitaine Vasseur.
            </Text>
          </View>
          <StreakOrb count={47} unitLabel="j" size={36} />
        </View>

        {/* Hero session card */}
        <Card style={{ marginHorizontal: 20, marginTop: 14 }} padding={{ x: 18, y: 18 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 16 }}>
            <View style={{ flex: 1 }}>
              <Text style={{ color: tokens.text2, fontFamily: 'InstrumentSerif_400Regular_Italic', fontSize: 22 }}>
                Aujourd'hui —{' '}
                <Text style={{ color: tokens.text1, fontFamily: 'InstrumentSerif_400Regular', fontSize: 22 }}>
                  Œdème aigu du poumon.
                </Text>
              </Text>
              <Text variant="caption" style={{ color: tokens.text2, marginTop: 8 }}>
                Deux minutes. Quatre questions. Vous avez raté 2 items la dernière fois.
              </Text>
            </View>
            <ProgressRing value={72} size={84} />
          </View>
          <View style={{ flexDirection: 'row', gap: 8, marginTop: 14, flexWrap: 'wrap' }}>
            <Pill label="Cours · 4 min" />
            <Pill label="QCM · 4 q" tone="accent" />
            <Pill label="Vidéo · 1:40" />
          </View>
        </Card>

        {/* Stats strip */}
        <View
          style={{
            paddingHorizontal: 20,
            marginTop: 20,
            flexDirection: 'row',
            gap: 8,
          }}
        >
          <StatCell k="Série" v="47" unit="j" t="Record perso : 62 j" />
          <StatCell k="Acquis" v="61" unit="%" t="Pompier complet" />
          <StatCell k="Cette sem." v="38" unit="m" t="Objectif : 70 m" />
        </View>

        {/* Section header */}
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'baseline',
            paddingHorizontal: 20,
            marginTop: 28,
            marginBottom: 12,
          }}
        >
          <Text variant="heading-m" style={{ color: tokens.text1 }}>À revoir cette semaine</Text>
          <Text variant="caption" style={{ color: tokens.text2 }} onPress={() => router.push('/(tabs)/explorer')}>
            Tout voir
          </Text>
        </View>

        <View style={{ paddingHorizontal: 20 }}>
          <ModuleVignette
            name="Secourisme — Détresse respiratoire"
            pct={42}
            last="Dernière session il y a 3 j · 7/12 bonnes réponses"
            illustration={<ModuleIllustration name="Secourisme — Détresse respiratoire" />}
            primary="qcm"
            onPress={() => router.push('/module/secourisme')}
            onShortcutPress={(k) =>
              router.push(
                k === 'qcm'
                  ? '/qcm/s1'
                  : k === 'video'
                    ? '/module/secourisme/video/v1'
                    : '/module/secourisme/cours/c1',
              )
            }
          />
        </View>

        <View style={{ paddingHorizontal: 20, marginTop: 20 }}>
          <AiSearchField placeholder="Posez une question — ex. autonomie en eau" />
        </View>
      </ScrollView>

      <TabBar active="home" />
    </SafeAreaView>
  );
}

function StatCell({
  k,
  v,
  unit,
  t,
}: {
  k: string;
  v: string;
  unit: string;
  t: string;
}) {
  const { tokens } = usePalette();
  return (
    <Card style={{ flex: 1, paddingHorizontal: 12, paddingVertical: 12 }}>
      <Text variant="micro" style={{ color: tokens.text3 }}>{k}</Text>
      <Text
        tabular
        variant="display-m"
        style={{ color: tokens.text1, marginTop: 4 }}
      >
        {v}
        <Text style={{ color: tokens.text2, fontFamily: 'GeistMono_400Regular', fontSize: 14, marginLeft: 6 }}>
          {unit}
        </Text>
      </Text>
      <Text variant="caption" style={{ color: tokens.text2, marginTop: 4, fontSize: 11 }}>
        {t}
      </Text>
    </Card>
  );
}
