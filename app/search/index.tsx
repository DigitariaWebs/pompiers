import { useRouter } from 'expo-router';
import { ArrowsClockwise, X } from 'phosphor-react-native';
import { Pressable, ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Card } from '@/components/primitives/Card';
import { ListRow } from '@/components/primitives/ListRow';
import { Text } from '@/components/primitives/Text';
import { AiSearchField, TabBar } from '@/components/pompiers';
import { usePalette } from '@/lib/PaletteProvider';

const SUGGESTIONS = [
  'Crise cardiaque',
  'Désincarcération',
  'Pertes de charge sur 70m',
  'Bébé inconscient',
  'Feu de cuisine',
  'Refus de soin',
  'PLS femme enceinte',
];

const RECENTS = [
  ['Autonomie ARI à effort modéré', 'il y a 2 j'],
  ['Symptômes AVC ischémique vs hémorragique', 'il y a 4 j'],
  ['Procédure de désincarcération latérale', 'il y a 1 sem.'],
];

/** Screen 31 — Recherche IA — initiale. */
export default function SearchIndex() {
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
          <Text variant="heading-m" style={{ color: tokens.text1 }}>Recherche</Text>
          <Pressable onPress={() => router.back()}>
            <X size={20} weight="thin" color={tokens.text1} />
          </Pressable>
        </View>

        <View style={{ paddingHorizontal: 20, paddingTop: 8, paddingBottom: 16 }}>
          <AiSearchField
            placeholder="Posez votre question — métier"
            onSubmitEditing={() => router.push('/search/results')}
          />
        </View>

        <Text variant="micro" style={{ color: tokens.text3, paddingHorizontal: 20, marginBottom: 8 }}>
          Suggestions populaires
        </Text>
        <View style={{ paddingHorizontal: 20, flexDirection: 'row', flexWrap: 'wrap', gap: 6 }}>
          {SUGGESTIONS.map((s) => (
            <Pressable
              key={s}
              onPress={() => router.push('/search/results')}
              style={{
                paddingHorizontal: 9,
                paddingVertical: 5,
                borderRadius: 6,
                borderWidth: 1,
                borderColor: tokens.hairline,
                backgroundColor: tokens.surface2,
              }}
            >
              <Text variant="micro" style={{ color: tokens.text2 }}>{s}</Text>
            </Pressable>
          ))}
        </View>

        <Text variant="micro" style={{ color: tokens.text3, paddingHorizontal: 20, marginTop: 24, marginBottom: 8 }}>
          Récentes
        </Text>
        <Card padding={0} radius={14} style={{ marginHorizontal: 20 }}>
          {RECENTS.map(([q, when], i) => (
            <ListRow
              key={q}
              leading={<ArrowsClockwise size={18} weight="thin" color={tokens.text2} />}
              main={q}
              trailingLabel={when}
              showChevron={false}
              divider={i < RECENTS.length - 1}
              onPress={() => router.push('/search/results')}
            />
          ))}
        </Card>
      </ScrollView>

      <TabBar active="explorer" />
    </SafeAreaView>
  );
}
