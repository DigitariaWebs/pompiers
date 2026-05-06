import { useRouter } from 'expo-router';
import { MagnifyingGlass } from 'phosphor-react-native';
import { useState } from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Segmented } from '@/components/primitives/Segmented';
import { Text } from '@/components/primitives/Text';
import { ModuleVignette, TabBar } from '@/components/pompiers';
import { ModuleIllustration } from '@/components/illustrations/ModuleIllustration';
import { usePalette } from '@/lib/PaletteProvider';

const MODULES: { name: string; pct: number; last: string }[] = [
  { name: 'Secourisme', pct: 78, last: 'Hier · 12 / 14' },
  { name: 'Incendie urbain', pct: 64, last: 'Il y a 3 j · 8 / 12' },
  { name: 'Risque routier', pct: 52, last: 'Il y a 4 j · 9 / 14' },
  { name: 'Hydraulique', pct: 41, last: 'Il y a 5 j · 6 / 12' },
  { name: 'Risque chimique', pct: 28, last: 'Il y a 1 sem.' },
  { name: 'Sauvetage déblaiement', pct: 35, last: 'Il y a 1 sem.' },
  { name: 'Feux de forêt', pct: 19, last: 'Il y a 2 sem.' },
  { name: 'NRBC', pct: 12, last: 'Non commencé' },
];

/** Screen 14 — Explorer (module grid). */
export default function Explorer() {
  const { tokens } = usePalette();
  const router = useRouter();
  const [filter, setFilter] = useState<'all' | 'review' | 'mastered' | 'followed'>('all');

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
          <Text variant="heading-m" style={{ color: tokens.text1 }}>Explorer</Text>
          <Pressable
            onPress={() => router.push('/search')}
            style={{
              width: 36,
              height: 36,
              borderRadius: 999,
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: tokens.surface2,
              borderColor: tokens.hairline,
              borderWidth: 1,
            }}
          >
            <MagnifyingGlass size={18} weight="thin" color={tokens.text1} />
          </Pressable>
        </View>

        <View style={{ paddingHorizontal: 20, paddingBottom: 12 }}>
          <Segmented
            value={filter}
            onChange={setFilter}
            options={[
              { value: 'all', label: 'Tous' },
              { value: 'review', label: 'À revoir' },
              { value: 'mastered', label: 'Acquis' },
              { value: 'followed', label: 'Suivis' },
            ]}
          />
        </View>

        <View
          style={{
            paddingHorizontal: 20,
            flexDirection: 'row',
            flexWrap: 'wrap',
            gap: 12,
          }}
        >
          {MODULES.map((m) => (
            <View key={m.name} style={{ width: '48%' }}>
              <ModuleVignette
                name={m.name}
                pct={m.pct}
                last={m.last}
                illustration={<ModuleIllustration name={m.name} />}
                primary="qcm"
                onPress={() => router.push(`/module/${slug(m.name)}`)}
                onShortcutPress={(k) =>
                  router.push(
                    k === 'qcm'
                      ? '/qcm/s1'
                      : k === 'video'
                        ? `/module/${slug(m.name)}/video/v1`
                        : `/module/${slug(m.name)}/cours/c1`,
                  )
                }
              />
            </View>
          ))}
        </View>
      </ScrollView>

      <TabBar active="explorer" />
    </SafeAreaView>
  );
}

function slug(s: string) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
}
