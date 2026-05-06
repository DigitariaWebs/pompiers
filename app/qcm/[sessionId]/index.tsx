import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/primitives/Button';
import { Text } from '@/components/primitives/Text';
import { QcmOption } from '@/components/pompiers';
import { usePalette } from '@/lib/PaletteProvider';

const OPTIONS: { letter: string; label: string }[] = [
  { letter: 'A', label: 'Réaliser une RCP 30 / 2 immédiatement.' },
  { letter: 'B', label: 'Mettre en PLS et surveiller la respiration.' },
  { letter: 'C', label: 'Allonger sur le dos et libérer les voies aériennes.' },
  { letter: 'D', label: "Administrer de l'oxygène en haut débit." },
];

/** Screen 22 — QCM question. */
export default function QcmQuestion() {
  const { tokens } = usePalette();
  const router = useRouter();
  const [picked, setPicked] = useState<string | null>('B');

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
            {' / 04 · '}
            <Text tabular variant="micro" style={{ color: tokens.accent }}>00:43</Text>
          </Text>
        </View>

        {/* Progress */}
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
              state={picked === o.letter ? 'selected' : 'default'}
              onPress={() => setPicked(o.letter)}
            />
          ))}
        </View>

        <View style={{ paddingHorizontal: 20, paddingTop: 24 }}>
          <Button label="Valider" block onPress={() => router.push('/qcm/s1/correct')} />
          <Pressable
            onPress={() => router.push('/qcm/s1/correct')}
            style={{ alignItems: 'center', marginTop: 12 }}
          >
            <Text variant="micro" style={{ color: tokens.text3 }}>passer la question</Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
