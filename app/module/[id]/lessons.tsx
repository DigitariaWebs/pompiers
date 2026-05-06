import { useRouter } from 'expo-router';
import { ListBullets, Play, Stack as StackIcon } from 'phosphor-react-native';
import { Pressable, ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Card } from '@/components/primitives/Card';
import { ListRow } from '@/components/primitives/ListRow';
import { Tag } from '@/components/primitives/Tag';
import { Text } from '@/components/primitives/Text';
import { usePalette } from '@/lib/PaletteProvider';

const LESSONS = [
  { Icon: StackIcon, title: 'Définition et terminologie', meta: 'Cours · 3 min', state: 'Lu' as const },
  { Icon: Play, title: 'Établissement direct', meta: 'Vidéo · 2:40', state: 'Vu' as const },
  { Icon: Play, title: 'Établissement avec division', meta: 'Vidéo · 4:12', state: 'En cours' as const },
  { Icon: ListBullets, title: 'QCM — Choix de la lance', meta: '8 questions · 4 min' },
  { Icon: StackIcon, title: 'Pertes de charge appliquées', meta: 'Cours · 6 min' },
  { Icon: Play, title: 'Cas particuliers — IGH', meta: 'Vidéo · 3:18' },
];

/** Screen 19 — Liste de leçons. */
export default function Lessons() {
  const { tokens } = usePalette();
  const router = useRouter();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: tokens.base }} edges={['top', 'bottom']}>
      <ScrollView contentContainerStyle={{ paddingBottom: 32 }}>
        <View style={{ paddingHorizontal: 20, paddingTop: 8 }}>
          <Pressable onPress={() => router.back()}>
            <Text variant="caption" style={{ color: tokens.text2 }}>← Incendie urbain</Text>
          </Pressable>
        </View>
        <View style={{ paddingHorizontal: 20, paddingBottom: 12 }}>
          <Text variant="micro" style={{ color: tokens.accent }}>Chapitre 03</Text>
          <Text variant="display-l" style={{ color: tokens.text1, fontSize: 30, marginTop: 6 }}>
            Établissements de lance.
          </Text>
          <View style={{ flexDirection: 'row', gap: 8, marginTop: 10 }}>
            <Tag label="9 leçons" />
            <Tag label="≈ 24 min" />
          </View>
        </View>

        <Card padding={0} radius={14} style={{ marginHorizontal: 20 }}>
          {LESSONS.map((l, i) => (
            <ListRow
              key={l.title}
              leading={<l.Icon size={20} weight="thin" color={tokens.text2} />}
              main={l.title}
              sub={l.meta}
              divider={i < LESSONS.length - 1}
              trailing={
                l.state ? (
                  <Tag tone={l.state === 'En cours' ? 'accent' : 'success'} label={l.state} />
                ) : undefined
              }
              showChevron={!l.state}
              onPress={() => router.push('/module/incendie/cours/c1')}
            />
          ))}
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}
