import { useLocalSearchParams, useRouter } from 'expo-router';
import { Check, Crown, Lock, Star } from 'phosphor-react-native';
import { Pressable, ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ProgressRing } from '@/components/primitives/ProgressRing';
import { Tag } from '@/components/primitives/Tag';
import { Text } from '@/components/primitives/Text';
import { StreakOrb } from '@/components/pompiers';
import { withAlpha } from '@/lib/color';
import { usePalette } from '@/lib/PaletteProvider';

type NodeState = 'mastered' | 'completed' | 'active' | 'locked';

type PathNode = {
  id: string;
  title: string;
  kind: 'cours' | 'qcm' | 'video' | 'scenario' | 'crown';
  state: NodeState;
};

// Vertical learning path — Duolingo-style serpentine arrangement, but
// kept visually restrained: serif headings, no cartoon mascots, the
// active node uses the same ember-orb glow as the streak indicator.
const NODES: PathNode[] = [
  { id: '01', title: 'Théorie de la combustion', kind: 'cours', state: 'mastered' },
  { id: '02', title: 'Reconnaissance offensive', kind: 'qcm', state: 'mastered' },
  { id: '03', title: 'Établissement direct', kind: 'video', state: 'completed' },
  { id: '04', title: 'Établissement avec division', kind: 'video', state: 'active' },
  { id: '05', title: 'Choix de la lance — QCM', kind: 'qcm', state: 'locked' },
  { id: '06', title: 'Pertes de charge', kind: 'cours', state: 'locked' },
  { id: '07', title: 'Cas particuliers — IGH', kind: 'video', state: 'locked' },
  { id: '08', title: 'Scénario · feu d\'appartement', kind: 'scenario', state: 'locked' },
  { id: 'crown-3', title: 'Chapitre 03 maîtrisé', kind: 'crown', state: 'locked' },
];

/**
 * Module learning path — serpentine vertical journey of nodes for a
 * given module. Each node represents a lesson or QCM. The active node
 * pulses (StreakOrb halo). Locked nodes use dim hairline outlines.
 */
export default function ModulePath() {
  const { tokens, theme } = usePalette();
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: tokens.base }} edges={['top']}>
      {/* Sticky header with chapter + streak */}
      <View
        style={{
          paddingHorizontal: 20,
          paddingVertical: 12,
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderBottomWidth: 1,
          borderBottomColor: tokens.hairline,
        }}
      >
        <Pressable onPress={() => router.back()}>
          <Text variant="caption" style={{ color: tokens.text2 }}>← {String(id)}</Text>
        </Pressable>
        <Text variant="micro" style={{ color: tokens.text3 }}>CHAPITRE 03 · 04 / 09</Text>
        <StreakOrb count={47} unitLabel="j" size={28} />
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 96 }}>
        <View style={{ paddingHorizontal: 24, paddingTop: 24 }}>
          <Text variant="micro" style={{ color: tokens.accent }}>EN COURS</Text>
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
            Établissements de lance.
          </Text>
          <View style={{ flexDirection: 'row', gap: 8, marginTop: 10 }}>
            <Tag label="9 leçons" />
            <Tag tone="accent" label="44 % acquis" />
          </View>
        </View>

        <View style={{ paddingTop: 32, alignItems: 'center', gap: 24 }}>
          {NODES.map((node, i) => (
            <PathNodeView
              key={node.id}
              node={node}
              index={i}
              onPress={() => {
                if (node.state === 'locked') return;
                if (node.kind === 'qcm') router.push('/qcm/s1');
                else if (node.kind === 'video') router.push(`/module/${id}/video/v1`);
                else if (node.kind === 'cours') router.push(`/module/${id}/cours/c1`);
                else if (node.kind === 'scenario') router.push('/scenario/s1');
              }}
              tokens={tokens}
              isLight={theme === 'light'}
            />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function PathNodeView({
  node,
  index,
  onPress,
  tokens,
  isLight,
}: {
  node: PathNode;
  index: number;
  onPress: () => void;
  tokens: ReturnType<typeof usePalette>['tokens'];
  isLight: boolean;
}) {
  // Serpentine offset — alternating left/right of center.
  const offset = (index % 4 === 0 ? 0 : index % 4 === 1 ? 64 : index % 4 === 2 ? 0 : -64);

  const nodeSize = node.kind === 'crown' ? 86 : 72;
  const isLocked = node.state === 'locked';
  const isMastered = node.state === 'mastered';
  const isActive = node.state === 'active';
  const isCompleted = node.state === 'completed';

  const ring =
    isMastered || isCompleted
      ? tokens.success
      : isActive
        ? tokens.accent
        : tokens.hairlineStrong;

  const fill =
    isMastered
      ? withAlpha(tokens.success, 0.18)
      : isActive
        ? tokens.accent
        : isCompleted
          ? withAlpha(tokens.success, 0.08)
          : tokens.surface1;

  const Icon = isLocked ? Lock : isMastered ? Crown : isCompleted ? Check : Star;
  const iconColor = isActive ? '#FFFFFF' : isMastered ? tokens.success : isCompleted ? tokens.success : tokens.text3;

  return (
    <Pressable
      onPress={onPress}
      disabled={isLocked}
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        gap: 14,
        paddingHorizontal: 20,
        transform: [{ translateX: offset }],
        opacity: isLocked ? 0.55 : 1,
      }}
    >
      <View
        style={{
          width: nodeSize,
          height: nodeSize,
          borderRadius: 999,
          borderWidth: 3,
          borderColor: ring,
          backgroundColor: fill,
          alignItems: 'center',
          justifyContent: 'center',
          // Active node halo — same shadow recipe as the StreakOrb.
          ...(isActive
            ? {
                shadowColor: tokens.accent,
                shadowOffset: { width: 0, height: 0 },
                shadowOpacity: 0.45,
                shadowRadius: 18,
                elevation: 6,
              }
            : null),
        }}
      >
        <Icon size={node.kind === 'crown' ? 38 : 30} weight={isActive ? 'fill' : 'thin'} color={iconColor} />
      </View>

      <View style={{ flex: 1 }}>
        <Text variant="micro" style={{ color: tokens.text3 }}>
          {node.kind === 'crown' ? 'PALIER' : node.kind.toUpperCase()} · {node.id}
        </Text>
        <Text
          style={{
            fontFamily: 'Geist_500Medium',
            fontSize: 14.5,
            color: isLocked ? tokens.text3 : tokens.text1,
            marginTop: 2,
          }}
          numberOfLines={2}
        >
          {node.title}
        </Text>
      </View>
    </Pressable>
  );
}
