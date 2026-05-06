import { useRouter } from 'expo-router';
import { ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/primitives/Button';
import { ProgressRing } from '@/components/primitives/ProgressRing';
import { Text } from '@/components/primitives/Text';
import { Callout, Logo, PhotoStage } from '@/components/pompiers';
import { usePalette } from '@/lib/PaletteProvider';

/** Screen 12 — Bienvenue. */
export default function Welcome() {
  const { tokens } = usePalette();
  const router = useRouter();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: tokens.base }} edges={['top', 'bottom']}>
      <ScrollView>
        <View style={{ alignItems: 'center', paddingTop: 8 }}>
          <Logo width={72} />
        </View>

        <PhotoStage
          source={require('../../assets/images/onboarding3.png')}
          bottomScrim={0.4}
          style={{
            marginHorizontal: 20,
            marginTop: 16,
            height: 160,
            borderRadius: 18,
            borderWidth: 1,
            borderColor: tokens.hairline,
            overflow: 'hidden',
          }}
        >
          <View style={{ position: 'absolute', top: '18%', left: '40%' }}>
            <Callout label="SESSION 01" lineLength={24} />
          </View>
        </PhotoStage>

        <View style={{ paddingHorizontal: 28, paddingTop: 24 }}>
          <Text variant="micro" style={{ color: tokens.accent }}>Bienvenue dans Pompiers.</Text>
          <Text variant="display-l" style={{ color: tokens.text1, marginTop: 14, fontSize: 38, lineHeight: 44 }}>
            Votre première session est{' '}
            <Text style={{ fontFamily: 'InstrumentSerif_400Regular_Italic', color: tokens.text2, fontSize: 38, lineHeight: 44 }}>
              prête.
            </Text>
          </Text>
          <Text variant="caption" style={{ color: tokens.text2, marginTop: 14, fontSize: 14, maxWidth: 280 }}>
            Quatre questions sur le secourisme. Niveau intermédiaire. On démarre court.
          </Text>
        </View>

        <View
          style={{
            marginHorizontal: 20,
            marginTop: 36,
            borderWidth: 1,
            borderColor: tokens.hairline,
            borderRadius: 20,
            backgroundColor: tokens.surface1,
            padding: 18,
            flexDirection: 'row',
            alignItems: 'center',
            gap: 16,
          }}
        >
          <View style={{ flex: 1 }}>
            <Text variant="micro" style={{ color: tokens.text3 }}>Objectif du jour</Text>
            <Text style={{ fontFamily: 'Geist_500Medium', fontSize: 16, marginTop: 6, color: tokens.text1 }}>
              Détresse respiratoire — session 1
            </Text>
            <Text variant="caption" style={{ color: tokens.text2, marginTop: 6, fontFamily: 'GeistMono_400Regular', fontSize: 11 }}>
              4 questions · ≈ 2 min
            </Text>
          </View>
          <ProgressRing value={0} size={64} showLabel={false} />
        </View>

        <View style={{ padding: 24, gap: 8 }}>
          <Button label="Démarrer" block onPress={() => router.replace('/paywall')} />
          <Button label="Plus tard" variant="ghost" block onPress={() => router.replace('/paywall')} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
