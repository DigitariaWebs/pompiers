import { useRouter } from 'expo-router';
import { Crown, Lightning, Target, Trophy } from 'phosphor-react-native';
import { ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/primitives/Button';
import { Text } from '@/components/primitives/Text';
import { StreakOrb } from '@/components/pompiers';
import { withAlpha } from '@/lib/color';
import { usePalette } from '@/lib/PaletteProvider';

/**
 * Lesson-complete celebration — Duolingo-inspired but tonally
 * appropriate for métier audience. No confetti, no mascot. The accent
 * orb halos the win, the rewards are stated as technical metrics.
 *
 * Sits between the QCM result and the next-step routing — purely a
 * "moment of weight" screen, per the brief's gamification rules.
 */
export default function Celebration() {
  const { tokens } = usePalette();
  const router = useRouter();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: tokens.base }} edges={['top', 'bottom']}>
      <ScrollView contentContainerStyle={{ flexGrow: 1, justifyContent: 'space-between', paddingBottom: 24 }}>
        <View style={{ paddingTop: 32, alignItems: 'center', paddingHorizontal: 28 }}>
          <View
            style={{
              width: 140,
              height: 140,
              borderRadius: 999,
              backgroundColor: withAlpha(tokens.accent, 0.12),
              alignItems: 'center',
              justifyContent: 'center',
              shadowColor: tokens.accent,
              shadowOffset: { width: 0, height: 0 },
              shadowOpacity: 0.45,
              shadowRadius: 32,
              elevation: 8,
            }}
          >
            <Trophy size={64} weight="fill" color={tokens.accent} />
          </View>

          <Text variant="micro" style={{ color: tokens.accent, marginTop: 28 }}>
            CHAPITRE 03 · MAÎTRISÉ
          </Text>
          <Text
            style={{
              fontFamily: 'InstrumentSerif_400Regular',
              fontSize: 42,
              lineHeight: 50,
              letterSpacing: -1.05,
              color: tokens.text1,
              textAlign: 'center',
              marginTop: 14,
            }}
          >
            Vous tenez le{' '}
            <Text style={{ fontFamily: 'InstrumentSerif_400Regular_Italic', color: tokens.text2, fontSize: 42, lineHeight: 50 }}>
              tempo
            </Text>
            .
          </Text>
          <Text
            variant="caption"
            style={{ color: tokens.text2, textAlign: 'center', marginTop: 14, maxWidth: 320, lineHeight: 20 }}
          >
            Trois jours de suite à plus de 80 % sur établissements de
            lance. La PLS reste votre angle mort — on reviendra dessus
            demain.
          </Text>
        </View>

        {/* Reward strip */}
        <View
          style={{
            paddingHorizontal: 20,
            marginTop: 32,
            flexDirection: 'row',
            gap: 8,
          }}
        >
          <Reward Icon={Lightning} label="XP" value="+45" />
          <Reward Icon={Crown} label="PALIER" value="+1" accent />
          <Reward Icon={Target} label="ACQUIS" value="+4" suffix="%" />
        </View>

        {/* Streak strip */}
        <View
          style={{
            margin: 20,
            padding: 16,
            borderRadius: 16,
            borderWidth: 1,
            borderColor: tokens.hairline,
            backgroundColor: tokens.surface1,
            flexDirection: 'row',
            alignItems: 'center',
            gap: 16,
          }}
        >
          <StreakOrb size={48} />
          <View style={{ flex: 1 }}>
            <Text variant="micro" style={{ color: tokens.text3 }}>SÉRIE</Text>
            <Text
              tabular
              style={{
                fontFamily: 'InstrumentSerif_400Regular',
                fontSize: 26,
                lineHeight: 30,
                color: tokens.text1,
                marginTop: 2,
              }}
            >
              48 jours
            </Text>
            <Text variant="caption" style={{ color: tokens.text2, marginTop: 2 }}>
              Plus que 14 pour égaler votre record (62 j).
            </Text>
          </View>
        </View>

        <View style={{ paddingHorizontal: 20, gap: 8 }}>
          <Button
            label="Chapitre suivant"
            block
            onPress={() => router.replace('/path/incendie')}
          />
          <Button
            label="Retour à l'accueil"
            variant="ghost"
            block
            onPress={() => router.replace('/(tabs)')}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function Reward({
  Icon,
  label,
  value,
  suffix,
  accent,
}: {
  Icon: React.ComponentType<{ size: number; color: string; weight?: 'thin' | 'fill' }>;
  label: string;
  value: string;
  suffix?: string;
  accent?: boolean;
}) {
  const { tokens } = usePalette();
  return (
    <View
      style={{
        flex: 1,
        padding: 14,
        borderRadius: 14,
        borderWidth: 1,
        borderColor: accent ? tokens.accentRing : tokens.hairline,
        backgroundColor: accent ? tokens.accentSoft : tokens.surface1,
        alignItems: 'center',
      }}
    >
      <Icon size={20} weight="thin" color={accent ? tokens.accent : tokens.text2} />
      <Text
        tabular
        style={{
          fontFamily: 'InstrumentSerif_400Regular',
          fontSize: 26,
          lineHeight: 30,
          color: accent ? tokens.accent : tokens.text1,
          marginTop: 6,
        }}
      >
        {value}
        {suffix ? (
          <Text style={{ fontSize: 14, fontFamily: 'GeistMono_400Regular', color: tokens.text2 }}>
            {suffix}
          </Text>
        ) : null}
      </Text>
      <Text variant="micro" style={{ color: tokens.text3, marginTop: 4 }}>
        {label}
      </Text>
    </View>
  );
}
