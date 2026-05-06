import { useRouter } from 'expo-router';
import {
  Crown,
  Drop,
  Fire,
  Flame,
  Lock,
  Medal,
  ShieldCheck,
  Star,
  Target,
  Trophy,
} from 'phosphor-react-native';
import { Pressable, ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Tag } from '@/components/primitives/Tag';
import { Text } from '@/components/primitives/Text';
import { withAlpha } from '@/lib/color';
import { usePalette } from '@/lib/PaletteProvider';

type Badge = {
  id: string;
  title: string;
  desc: string;
  Icon: React.ComponentType<{ size: number; color: string; weight?: 'thin' | 'fill' }>;
  earned: boolean;
  progress?: { done: number; total: number };
};

const BADGES: Badge[] = [
  { id: 'b1', title: 'Première garde', desc: 'Compléter votre première session.', Icon: Star, earned: true },
  { id: 'b2', title: '7 jours de suite', desc: 'Tenir une série de 7 jours.', Icon: Flame, earned: true },
  { id: 'b3', title: '30 jours de suite', desc: 'Tenir une série de 30 jours.', Icon: Fire, earned: true },
  { id: 'b4', title: 'Pompier confirmé', desc: 'Atteindre le niveau 7.', Icon: ShieldCheck, earned: true },
  { id: 'b5', title: 'Hydraulicien', desc: 'Maîtriser le module Hydraulique à 80 %.', Icon: Drop, earned: false, progress: { done: 41, total: 80 } },
  { id: 'b6', title: 'Secouriste expert', desc: 'Maîtriser Secourisme à 90 %.', Icon: Medal, earned: false, progress: { done: 78, total: 90 } },
  { id: 'b7', title: 'Pompier complet', desc: 'Atteindre 100 % d\'acquis.', Icon: Crown, earned: false, progress: { done: 61, total: 100 } },
  { id: 'b8', title: '6 scénarios débloqués', desc: 'Compléter le palier scénario.', Icon: Target, earned: false, progress: { done: 1, total: 6 } },
  { id: 'b9', title: 'Centenaire', desc: 'Tenir une série de 100 jours.', Icon: Trophy, earned: false, progress: { done: 47, total: 100 } },
];

/**
 * Insignes — private achievement collection. Per the brief these are
 * NEVER comparable / leaderboarded; they reflect personal milestones
 * only. Tonally restrained — military-ribbon territory, not arcade
 * trophies.
 */
export default function Achievements() {
  const { tokens } = usePalette();
  const router = useRouter();

  const earned = BADGES.filter((b) => b.earned).length;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: tokens.base }} edges={['top', 'bottom']}>
      <ScrollView contentContainerStyle={{ paddingBottom: 32 }}>
        <View style={{ paddingHorizontal: 20, paddingTop: 8 }}>
          <Pressable onPress={() => router.back()}>
            <Text variant="caption" style={{ color: tokens.text2 }}>← Profil</Text>
          </Pressable>
        </View>

        <View style={{ paddingHorizontal: 20, paddingTop: 4 }}>
          <Text variant="micro" style={{ color: tokens.accent }}>
            INSIGNES · {earned} / {BADGES.length}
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
            Vos jalons.
          </Text>
          <Text variant="caption" style={{ color: tokens.text2, marginTop: 8, maxWidth: 360 }}>
            Privés par défaut. Aucun classement, aucun partage automatique.
          </Text>
        </View>

        <View
          style={{
            paddingHorizontal: 20,
            paddingTop: 20,
            flexDirection: 'row',
            flexWrap: 'wrap',
            gap: 10,
          }}
        >
          {BADGES.map((b) => (
            <BadgeTile key={b.id} badge={b} />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function BadgeTile({ badge }: { badge: Badge }) {
  const { tokens } = usePalette();
  const isEarned = badge.earned;
  const Icon = isEarned ? badge.Icon : Lock;
  const pct = badge.progress ? (badge.progress.done / badge.progress.total) * 100 : 0;

  return (
    <View
      style={{
        width: '47%',
        flexGrow: 1,
        padding: 14,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: isEarned ? tokens.accentRing : tokens.hairline,
        backgroundColor: isEarned ? tokens.accentSoft : tokens.surface1,
        opacity: isEarned ? 1 : 0.85,
        alignItems: 'center',
      }}
    >
      <View
        style={{
          width: 56,
          height: 56,
          borderRadius: 999,
          borderWidth: 2,
          borderColor: isEarned ? tokens.accent : tokens.hairlineStrong,
          backgroundColor: isEarned ? withAlpha(tokens.accent, 0.18) : tokens.surface2,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Icon size={26} weight={isEarned ? 'fill' : 'thin'} color={isEarned ? tokens.accent : tokens.text3} />
      </View>
      <Text
        style={{
          fontFamily: 'Geist_500Medium',
          fontSize: 14,
          color: isEarned ? tokens.text1 : tokens.text2,
          marginTop: 10,
          textAlign: 'center',
        }}
        numberOfLines={2}
      >
        {badge.title}
      </Text>
      <Text
        variant="caption"
        style={{ color: tokens.text3, marginTop: 4, textAlign: 'center', fontSize: 11.5 }}
        numberOfLines={2}
      >
        {badge.desc}
      </Text>
      {!isEarned && badge.progress ? (
        <>
          <View
            style={{
              marginTop: 10,
              width: '100%',
              height: 4,
              borderRadius: 2,
              backgroundColor: tokens.surface3,
              overflow: 'hidden',
            }}
          >
            <View style={{ width: `${pct}%`, height: 4, backgroundColor: tokens.accent }} />
          </View>
          <Text tabular variant="micro" style={{ color: tokens.text3, marginTop: 6 }}>
            {badge.progress.done} / {badge.progress.total}
          </Text>
        </>
      ) : null}
      {isEarned ? <Tag tone="accent" label="Obtenu" style={{ marginTop: 10 }} /> : null}
    </View>
  );
}
