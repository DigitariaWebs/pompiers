import { useRouter } from 'expo-router';
import { useState } from 'react';
import { ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/primitives/Button';
import { Input } from '@/components/primitives/Input';
import { Segmented } from '@/components/primitives/Segmented';
import { Text } from '@/components/primitives/Text';
import { usePalette } from '@/lib/PaletteProvider';

import { StepBar } from '@/components/auth/StepBar';

/** Screen 08 — Affectation. */
export default function Affectation() {
  const { tokens } = usePalette();
  const router = useRouter();
  const [dept, setDept] = useState('93 — Seine-Saint-Denis');
  const [csp, setCsp] = useState('CSP Aubervilliers');
  const [regime, setRegime] = useState<'24/72' | '12h' | 'Mixte'>('24/72');

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: tokens.base }} edges={['top', 'bottom']}>
      <ScrollView>
        <StepBar step={2} />
        <View style={{ paddingHorizontal: 20, paddingBottom: 16 }}>
          <Text variant="display-l" style={{ color: tokens.text1, fontSize: 30 }}>Votre affectation.</Text>
          <Text variant="caption" style={{ color: tokens.text2, marginTop: 8, maxWidth: 320 }}>
            Pour adapter les ressources locales — protocoles, partenaires hospitaliers.
          </Text>
        </View>
        <View style={{ paddingHorizontal: 20, gap: 16 }}>
          <Input label="Département" value={dept} onChangeText={setDept} />
          <Input label="Centre de secours" value={csp} onChangeText={setCsp} />
          <View style={{ gap: 6 }}>
            <Text variant="caption" style={{ color: tokens.text2 }}>Régime</Text>
            <Segmented
              value={regime}
              onChange={setRegime}
              options={[
                { value: '24/72', label: '24/72' },
                { value: '12h', label: '12 h' },
                { value: 'Mixte', label: 'Mixte' },
              ]}
            />
          </View>
        </View>
        <View style={{ padding: 24 }}>
          <Button label="Continuer" block onPress={() => router.push('/objectif')} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
