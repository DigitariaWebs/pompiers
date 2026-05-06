import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/primitives/Button';
import { Text } from '@/components/primitives/Text';
import { usePalette } from '@/lib/PaletteProvider';

import { StepBar } from '@/components/auth/StepBar';

const OPTIONS = [
  { id: 'maintien', title: 'Maintien des acquis', desc: 'Garder une connaissance opérationnelle au quotidien.' },
  { id: 'examen', title: 'Préparation examen interne', desc: "Sergent, adjudant, ou concours d'officier." },
  { id: 'reprise', title: 'Reprise après arrêt', desc: 'Retour de blessure, longue maladie, congé parental.' },
  { id: 'autre', title: 'Autre', desc: 'Curiosité, instructeur, formation continue.' },
];

/** Screen 09 — Objectif principal. */
export default function Objectif() {
  const { tokens } = usePalette();
  const router = useRouter();
  const [selected, setSelected] = useState('maintien');

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: tokens.base }} edges={['top', 'bottom']}>
      <ScrollView>
        <StepBar step={3} />
        <View style={{ paddingHorizontal: 20, paddingBottom: 16 }}>
          <Text variant="display-l" style={{ color: tokens.text1, fontSize: 30 }}>Pourquoi êtes-vous là ?</Text>
        </View>
        <View style={{ paddingHorizontal: 20, gap: 8 }}>
          {OPTIONS.map((o) => {
            const on = o.id === selected;
            return (
              <Pressable
                key={o.id}
                onPress={() => setSelected(o.id)}
                style={{
                  padding: 14,
                  borderRadius: 14,
                  borderWidth: 1,
                  borderColor: on ? tokens.accent : tokens.hairline,
                  backgroundColor: on ? tokens.accentSoft : tokens.surface1,
                }}
              >
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Text style={{ fontFamily: 'Geist_500Medium', fontSize: 15, color: tokens.text1 }}>{o.title}</Text>
                  <View
                    style={{
                      width: 18,
                      height: 18,
                      borderRadius: 999,
                      borderWidth: 1.5,
                      borderColor: on ? tokens.accent : tokens.hairlineStrong,
                      backgroundColor: on ? tokens.accent : 'transparent',
                    }}
                  />
                </View>
                <Text variant="caption" style={{ color: tokens.text2, marginTop: 4 }}>{o.desc}</Text>
              </Pressable>
            );
          })}
        </View>
        <View style={{ padding: 24 }}>
          <Button label="Continuer" block onPress={() => router.push('/preferences')} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
