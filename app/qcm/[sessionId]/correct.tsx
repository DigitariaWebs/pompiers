import { useRouter } from 'expo-router';
import { Pressable, ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/primitives/Button';
import { Text } from '@/components/primitives/Text';
import { QcmOption } from '@/components/pompiers';
import { withAlpha } from '@/lib/color';
import { usePalette } from '@/lib/PaletteProvider';

const OPTIONS: { letter: string; label: string; correct?: boolean }[] = [
  { letter: 'A', label: 'Réaliser une RCP 30 / 2 immédiatement.' },
  { letter: 'B', label: 'Mettre en PLS et surveiller la respiration.', correct: true },
  { letter: 'C', label: 'Allonger sur le dos et libérer les voies aériennes.' },
  { letter: 'D', label: "Administrer de l'oxygène en haut débit." },
];

/** Screen 23 — QCM bonne réponse. */
export default function QcmCorrect() {
  const { tokens } = usePalette();
  const router = useRouter();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: tokens.base }} edges={['top', 'bottom']}>
      <ScrollView contentContainerStyle={{ paddingBottom: 32 }}>
        <View
          style={{
            paddingHorizontal: 20,
            paddingTop: 8,
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <Pressable onPress={() => router.back()}>
            <Text variant="caption" style={{ color: tokens.text2 }}>← Quitter</Text>
          </Pressable>
          <Text variant="micro" style={{ color: tokens.text3 }}>
            <Text tabular variant="micro" style={{ color: tokens.text3 }}>02</Text>
            {' / 04'}
          </Text>
        </View>

        <View style={{ height: 2, backgroundColor: tokens.hairline, marginTop: 12 }}>
          <View style={{ width: '50%', height: 2, backgroundColor: tokens.accent }} />
        </View>

        <View style={{ paddingHorizontal: 20, paddingTop: 18, paddingBottom: 14 }}>
          <Text
            style={{
              fontFamily: 'InstrumentSerif_400Regular',
              fontSize: 24,
              lineHeight: 28,
              letterSpacing: -0.36,
              color: tokens.text1,
            }}
          >
            Devant un patient inconscient qui respire normalement, quelle est la bonne action ?
          </Text>
        </View>

        <View style={{ paddingHorizontal: 20, gap: 8 }}>
          {OPTIONS.map((o) => (
            <QcmOption
              key={o.letter}
              letter={o.letter}
              label={o.label}
              state={o.correct ? 'correct' : 'default'}
              disabled={!o.correct}
            />
          ))}
        </View>

        <View
          style={{
            margin: 20,
            borderLeftWidth: 2,
            borderLeftColor: tokens.success,
            paddingLeft: 14,
            paddingRight: 14,
            paddingVertical: 10,
            backgroundColor: withAlpha(tokens.success, 0.08),
            borderRadius: 8,
          }}
        >
          <Text variant="micro" style={{ color: tokens.success }}>Bonne réponse</Text>
          <Text variant="body" style={{ color: tokens.text1, marginTop: 6 }}>
            La PLS prévient l'inhalation en cas de vomissement. La RCP est réservée à l'arrêt
            cardio-respiratoire — donc en l'absence de respiration normale après bilan.
          </Text>
        </View>

        <View style={{ paddingHorizontal: 20 }}>
          <Button label="Question suivante" block onPress={() => router.replace('/qcm/s1/result')} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
