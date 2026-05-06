import { useRouter } from 'expo-router';
import { Check, Warning } from 'phosphor-react-native';
import { Pressable, ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/primitives/Button';
import { Card } from '@/components/primitives/Card';
import { ListRow } from '@/components/primitives/ListRow';
import { Tag } from '@/components/primitives/Tag';
import { Text } from '@/components/primitives/Text';
import { usePalette } from '@/lib/PaletteProvider';

/** Screen 24 — Résultat de session. */
export default function QcmResult() {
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
          <Pressable onPress={() => router.replace('/(tabs)')}>
            <Text variant="caption" style={{ color: tokens.text2 }}>← Accueil</Text>
          </Pressable>
          <Check size={20} weight="thin" color={tokens.text1} />
        </View>

        <View style={{ paddingHorizontal: 20, paddingTop: 4 }}>
          <Text variant="micro" style={{ color: tokens.text2 }}>Session terminée · 2 min 14</Text>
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
            Vous savez beaucoup, sauf{' '}
            <Text style={{ fontFamily: 'InstrumentSerif_400Regular_Italic', color: tokens.text2, fontSize: 30, lineHeight: 36 }}>
              deux choses.
            </Text>
          </Text>
        </View>

        <View
          style={{
            paddingHorizontal: 20,
            paddingTop: 32,
            alignItems: 'center',
          }}
        >
          <Text
            tabular
            style={{
              fontFamily: 'InstrumentSerif_400Regular',
              fontSize: 96,
              lineHeight: 112,
              letterSpacing: -3,
              color: tokens.text1,
              paddingTop: 8,
            }}
          >
            12
            <Text style={{ fontSize: 28, color: tokens.text2 }}>/14</Text>
          </Text>
          <Text variant="caption" style={{ color: tokens.text2, marginTop: 4 }}>
            Bonnes réponses · 86 %
          </Text>
        </View>

        <View
          style={{
            paddingHorizontal: 20,
            paddingTop: 24,
            flexDirection: 'row',
            gap: 8,
          }}
        >
          <ResultStat k="Série" v="+1" unit="j" />
          <ResultStat k="Acquis" v="+2" unit="%" />
          <ResultStat k="Niveau" v="07" />
        </View>

        <Text variant="micro" style={{ color: tokens.text3, paddingHorizontal: 20, marginTop: 24, marginBottom: 8 }}>
          Points faibles
        </Text>
        <Card padding={0} radius={14} style={{ marginHorizontal: 20 }}>
          <ListRow
            leading={<Warning size={18} weight="thin" color={tokens.accent} />}
            main="Détresse respiratoire — choc"
            trailing={<Tag tone="warning" label="À revoir" />}
            showChevron={false}
          />
          <ListRow
            leading={<Warning size={18} weight="thin" color={tokens.accent} />}
            main="PLS — patient enceinte"
            trailing={<Tag tone="warning" label="À revoir" />}
            showChevron={false}
            divider={false}
          />
        </Card>

        <View style={{ padding: 24, gap: 8 }}>
          <Button label="Demain — 4 questions ciblées" block onPress={() => router.replace('/(tabs)')} />
          <Button
            label="Terminer pour aujourd'hui"
            variant="ghost"
            block
            onPress={() => router.replace('/(tabs)')}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function ResultStat({ k, v, unit }: { k: string; v: string; unit?: string }) {
  const { tokens } = usePalette();
  return (
    <Card style={{ flex: 1, alignItems: 'center', paddingVertical: 12 }}>
      <Text variant="micro" style={{ color: tokens.text3 }}>{k}</Text>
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
        {unit ? (
          <Text style={{ fontSize: 12, color: tokens.text2, fontFamily: 'GeistMono_400Regular', marginLeft: 2 }}>
            {unit}
          </Text>
        ) : null}
      </Text>
    </Card>
  );
}
