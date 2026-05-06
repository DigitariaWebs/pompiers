import { useRouter } from 'expo-router';
import { Pressable, ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Text } from '@/components/primitives/Text';
import { StreakOrb } from '@/components/pompiers';
import { usePalette } from '@/lib/PaletteProvider';

/** Screen 25 — Série / streak detail. */
export default function StreakDetail() {
  const { tokens } = usePalette();
  const router = useRouter();
  const days = Array.from({ length: 28 });

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: tokens.base }} edges={['top', 'bottom']}>
      <ScrollView contentContainerStyle={{ paddingBottom: 32 }}>
        <View style={{ paddingHorizontal: 20, paddingTop: 8 }}>
          <Pressable onPress={() => router.back()}>
            <Text variant="caption" style={{ color: tokens.text2 }}>← Profil</Text>
          </Pressable>
        </View>

        <View
          style={{
            paddingHorizontal: 20,
            paddingTop: 4,
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
          }}
        >
          <View>
            <Text variant="micro" style={{ color: tokens.accent }}>Série en cours</Text>
            <Text
              tabular
              style={{
                fontFamily: 'InstrumentSerif_400Regular',
                fontSize: 64,
                lineHeight: 76,
                letterSpacing: -2.6,
                color: tokens.text1,
                marginTop: 6,
              }}
            >
              47
              <Text
                style={{
                  fontSize: 24,
                  color: tokens.text2,
                  fontFamily: 'GeistMono_400Regular',
                  marginLeft: 8,
                  letterSpacing: 0,
                }}
              >
                jours
              </Text>
            </Text>
          </View>
          <StreakOrb size={42} count={1} unitLabel="ce soir" />
        </View>

        <Text variant="caption" style={{ color: tokens.text2, paddingHorizontal: 20, paddingTop: 12, maxWidth: 360 }}>
          Vous n'avez raté que <Text style={{ color: tokens.text1 }}>2 jours</Text> sur les 60 derniers.
          Record perso : 62 jours.
        </Text>

        <Text variant="micro" style={{ color: tokens.text3, paddingHorizontal: 20, marginTop: 24, marginBottom: 8 }}>
          28 derniers jours
        </Text>
        <View
          style={{
            paddingHorizontal: 20,
            flexDirection: 'row',
            flexWrap: 'wrap',
            gap: 6,
          }}
        >
          {days.map((_, i) => {
            const missed = [3, 5, 11, 17, 22].includes(i);
            const partial = i === 24;
            const fill = missed
              ? tokens.surface2
              : partial
                ? tokens.accentSoft
                : tokens.accent;
            return (
              <View
                key={i}
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: 6,
                  backgroundColor: fill,
                  borderColor: missed ? tokens.hairline : tokens.accentRing,
                  borderWidth: 1,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {i % 7 === 0 ? (
                  <Text tabular variant="micro" style={{ color: missed ? tokens.text3 : '#FFF', fontSize: 9 }}>
                    {String(i + 1).padStart(2, '0')}
                  </Text>
                ) : null}
              </View>
            );
          })}
        </View>

        <View
          style={{
            margin: 20,
            marginTop: 24,
            padding: 16,
            borderWidth: 1,
            borderColor: tokens.hairline,
            borderRadius: 16,
            backgroundColor: tokens.surface1,
          }}
        >
          <Text variant="micro" style={{ color: tokens.text3 }}>Plus longue série</Text>
          <View style={{ flexDirection: 'row', alignItems: 'baseline', gap: 12, marginTop: 6 }}>
            <Text tabular style={{ fontFamily: 'InstrumentSerif_400Regular', fontSize: 34, color: tokens.text1 }}>
              62
            </Text>
            <Text style={{ fontFamily: 'GeistMono_400Regular', fontSize: 12, color: tokens.text2 }}>
              jours · 12 fév – 14 avr
            </Text>
          </View>
        </View>

        <Text
          variant="micro"
          style={{
            color: tokens.text3,
            textAlign: 'center',
            paddingHorizontal: 20,
            paddingBottom: 24,
          }}
        >
          une session de 2 min suffit à maintenir la série
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}
