import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/primitives/Button';
import { Text } from '@/components/primitives/Text';
import { usePalette } from '@/lib/PaletteProvider';

import { StepBar } from '@/components/auth/StepBar';

const OPTIONS = [
  { id: 'qcm', title: 'QCM', desc: 'Tester ses connaissances, voir ses erreurs.' },
  { id: 'video', title: 'Vidéos', desc: "Démonstrations gestuelles, retours d'intervention." },
  { id: 'cours', title: 'Cours écrits', desc: 'Lecture posée, schémas, points-clés.' },
  { id: 'scenario', title: 'Scénarios réels', desc: 'Mises en situation, prise de décision.' },
];

/** Screen 10 — Préférences pédagogiques (multi-select). */
export default function Preferences() {
  const { tokens } = usePalette();
  const router = useRouter();
  const [picked, setPicked] = useState<Set<string>>(new Set(['qcm', 'video', 'scenario']));

  const toggle = (id: string) => {
    setPicked((s) => {
      const next = new Set(s);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: tokens.base }} edges={['top', 'bottom']}>
      <ScrollView>
        <StepBar step={4} />
        <View style={{ paddingHorizontal: 20, paddingBottom: 16 }}>
          <Text variant="display-l" style={{ color: tokens.text1, fontSize: 30 }}>
            Comment apprenez-vous le mieux ?
          </Text>
          <Text variant="caption" style={{ color: tokens.text2, marginTop: 8 }}>
            Choisissez tout ce qui s'applique.
          </Text>
        </View>
        <View style={{ paddingHorizontal: 20, gap: 8 }}>
          {OPTIONS.map((o) => {
            const on = picked.has(o.id);
            return (
              <Pressable
                key={o.id}
                onPress={() => toggle(o.id)}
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
                      borderRadius: 4,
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
          <Button label="Continuer" block onPress={() => router.push('/auto-eval')} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
