import { BlurView } from 'expo-blur';
import { useRouter } from 'expo-router';
import { ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/primitives/Button';
import { Text } from '@/components/primitives/Text';
import { Callout, PhotoStage } from '@/components/pompiers';
import { usePalette } from '@/lib/PaletteProvider';

/** Screen 27 — Scénario réel — déblocage. */
export default function ScenarioUnlock() {
  const { tokens } = usePalette();
  const router = useRouter();

  return (
    <PhotoStage
      source={{ uri: 'https://images.unsplash.com/photo-1487754180451-c456f719a1fc?w=900&q=80' }}
      bottomScrim={0.92}
      topScrim={0.35}
      style={{ flex: 1 }}
    >
      <View style={{ position: 'absolute', top: '18%', left: '40%' }}>
        <Callout label="VSAV-12 · ARRIVÉE 04:23" lineLength={30} />
      </View>
      <View style={{ position: 'absolute', top: '38%', right: '50%' }}>
        <Callout label="F · 58 ANS · AVC" side="left" lineLength={26} />
      </View>

      <SafeAreaView style={{ flex: 1 }} edges={['top', 'bottom']}>
        <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
          <View style={{ paddingHorizontal: 24, paddingTop: 16 }}>
            <Text variant="micro" style={{ color: tokens.accent }}>
              SCÉNARIO · NIVEAU 07 · DÉBLOQUÉ
            </Text>
          </View>
          <View style={{ marginTop: 'auto', paddingHorizontal: 24, paddingBottom: 28 }}>
            <Text
              style={{
                fontFamily: 'InstrumentSerif_400Regular',
                fontSize: 44,
                lineHeight: 52,
                letterSpacing: -1.1,
                color: '#F2F2F0',
              }}
            >
              Vous êtes{' '}
              <Text style={{ fontFamily: 'InstrumentSerif_400Regular_Italic', color: 'rgba(242,242,240,0.6)', fontSize: 44, lineHeight: 52 }}>
                prêt.
              </Text>
            </Text>

            <BlurView
              intensity={20}
              tint="dark"
              style={{
                marginTop: 18,
                paddingHorizontal: 18,
                paddingVertical: 16,
                borderColor: 'rgba(255,255,255,0.12)',
                borderWidth: 1,
                backgroundColor: 'rgba(8,8,9,0.45)',
                borderRadius: 14,
                overflow: 'hidden',
              }}
            >
              <Text variant="micro" style={{ color: tokens.accent }}>
                14:32 · MARDI 06 MAI
              </Text>
              <Text
                style={{
                  fontFamily: 'InstrumentSerif_400Regular',
                  fontSize: 24,
                  lineHeight: 30,
                  letterSpacing: -0.48,
                  color: '#F2F2F0',
                  marginTop: 6,
                }}
              >
                Un VSAV arrive sur AVC.
              </Text>
              <Text style={{ fontSize: 13.5, color: 'rgba(242,242,240,0.75)', lineHeight: 20, marginTop: 8 }}>
                Femme, 58 ans. Aphasie soudaine, hémiplégie droite. Le binôme te demande la conduite à
                tenir avant le SMUR.
              </Text>
            </BlurView>

            <Text variant="micro" style={{ color: 'rgba(242,242,240,0.55)', marginTop: 14 }}>
              ~ 6 DÉCISIONS · ≈ 4 MIN
            </Text>

            <View style={{ marginTop: 18, gap: 8 }}>
              <Button label="Démarrer la situation" block onPress={() => router.back()} />
              <Button label="Plus tard" variant="ghost" block onPress={() => router.back()} />
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    </PhotoStage>
  );
}
