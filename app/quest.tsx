import { useRouter } from 'expo-router';
import {
  Check,
  Clock,
  Flame,
  ListBullets,
  Play,
  Target,
} from 'phosphor-react-native';
import { Pressable, ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Card } from '@/components/primitives/Card';
import { Text } from '@/components/primitives/Text';
import { StreakOrb } from '@/components/pompiers';
import { withAlpha } from '@/lib/color';
import { usePalette } from '@/lib/PaletteProvider';

type QuestState = 'done' | 'active' | 'pending';
type Quest = {
  id: string;
  title: string;
  reward: string;
  Icon: React.ComponentType<{ size: number; color: string; weight?: 'thin' | 'fill' }>;
  state: QuestState;
  progress: { done: number; total: number };
};

const QUESTS: Quest[] = [
  {
    id: 'q1',
    title: 'Faire une session de QCM',
    reward: '+15 XP',
    Icon: ListBullets,
    state: 'done',
    progress: { done: 1, total: 1 },
  },
  {
    id: 'q2',
    title: 'Visionner une démonstration vidéo',
    reward: '+10 XP',
    Icon: Play,
    state: 'active',
    progress: { done: 0, total: 1 },
  },
  {
    id: 'q3',
    title: 'Maîtriser 3 zones de vigilance',
    reward: '+30 XP',
    Icon: Target,
    state: 'pending',
    progress: { done: 1, total: 3 },
  },
  {
    id: 'q4',
    title: 'Tenir 7 jours consécutifs',
    reward: '+50 XP · Insigne',
    Icon: Flame,
    state: 'active',
    progress: { done: 5, total: 7 },
  },
];

/**
 * Quêtes du jour — Duolingo-inspired daily challenges, but tonally
 * appropriate for the métier audience (no mascots, restrained type,
 * progress in mono numerals). Doesn't replace the AVOIDS-classement
 * rule — these are private goals, never leaderboarded.
 */
export default function Quest() {
  const { tokens } = usePalette();
  const router = useRouter();
  const totalXp = QUESTS.reduce(
    (sum, q) => sum + (q.state === 'done' ? parseInt(q.reward.match(/\d+/)?.[0] ?? '0', 10) : 0),
    0,
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: tokens.base }} edges={['top', 'bottom']}>
      <ScrollView contentContainerStyle={{ paddingBottom: 32 }}>
        <View style={{ paddingHorizontal: 20, paddingTop: 8 }}>
          <Pressable onPress={() => router.back()}>
            <Text variant="caption" style={{ color: tokens.text2 }}>← Accueil</Text>
          </Pressable>
        </View>

        <View
          style={{
            paddingHorizontal: 20,
            paddingTop: 4,
            flexDirection: 'row',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
          }}
        >
          <View>
            <Text variant="micro" style={{ color: tokens.accent }}>
              QUÊTES · MARDI 06 MAI
            </Text>
            <Text
              style={{
                fontFamily: 'InstrumentSerif_400Regular',
                fontSize: 32,
                lineHeight: 38,
                letterSpacing: -0.64,
                color: tokens.text1,
                marginTop: 6,
              }}
            >
              Quatre objectifs.
            </Text>
          </View>
          <StreakOrb count={47} unitLabel="j" size={32} />
        </View>

        {/* XP banner */}
        <View
          style={{
            margin: 20,
            padding: 16,
            borderRadius: 16,
            borderWidth: 1,
            borderColor: tokens.hairline,
            backgroundColor: withAlpha(tokens.accent, 0.06),
            flexDirection: 'row',
            alignItems: 'center',
            gap: 16,
          }}
        >
          <View
            style={{
              width: 56,
              height: 56,
              borderRadius: 999,
              backgroundColor: withAlpha(tokens.accent, 0.18),
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Text
              tabular
              style={{
                fontFamily: 'InstrumentSerif_400Regular',
                fontSize: 22,
                color: tokens.accent,
              }}
            >
              {totalXp}
            </Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text variant="micro" style={{ color: tokens.text3 }}>XP DU JOUR</Text>
            <Text style={{ fontFamily: 'Geist_500Medium', fontSize: 14.5, color: tokens.text1, marginTop: 2 }}>
              {QUESTS.filter((q) => q.state === 'done').length} sur {QUESTS.length} quêtes terminées
            </Text>
            <Text variant="caption" style={{ color: tokens.text2, marginTop: 2 }}>
              Renouvelées chaque matin à 06:00.
            </Text>
          </View>
          <Clock size={20} weight="thin" color={tokens.text3} />
        </View>

        <View style={{ paddingHorizontal: 20, gap: 8 }}>
          {QUESTS.map((q) => (
            <QuestRow key={q.id} quest={q} tokens={tokens} />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function QuestRow({
  quest,
  tokens,
}: {
  quest: Quest;
  tokens: ReturnType<typeof usePalette>['tokens'];
}) {
  const isDone = quest.state === 'done';
  const pct = (quest.progress.done / quest.progress.total) * 100;
  return (
    <Card
      style={{
        paddingHorizontal: 16,
        paddingVertical: 14,
        opacity: isDone ? 0.6 : 1,
      }}
    >
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
        <View
          style={{
            width: 40,
            height: 40,
            borderRadius: 10,
            backgroundColor: isDone ? withAlpha(tokens.success, 0.18) : tokens.surface3,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {isDone ? (
            <Check size={22} weight="bold" color={tokens.success} />
          ) : (
            <quest.Icon size={20} weight="thin" color={tokens.text2} />
          )}
        </View>
        <View style={{ flex: 1, minWidth: 0 }}>
          <Text
            style={{
              fontFamily: 'Geist_500Medium',
              fontSize: 14.5,
              color: tokens.text1,
              textDecorationLine: isDone ? 'line-through' : 'none',
            }}
            numberOfLines={2}
          >
            {quest.title}
          </Text>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 4 }}>
            <Text variant="micro" style={{ color: tokens.accent }}>{quest.reward}</Text>
            <Text variant="micro" style={{ color: tokens.text3 }}>·</Text>
            <Text tabular variant="micro" style={{ color: tokens.text3 }}>
              {quest.progress.done} / {quest.progress.total}
            </Text>
          </View>
        </View>
      </View>
      {/* Progress bar */}
      <View
        style={{
          marginTop: 10,
          height: 6,
          borderRadius: 3,
          backgroundColor: tokens.surface3,
          overflow: 'hidden',
        }}
      >
        <View
          style={{
            width: `${pct}%`,
            height: 6,
            backgroundColor: isDone ? tokens.success : tokens.accent,
          }}
        />
      </View>
    </Card>
  );
}
