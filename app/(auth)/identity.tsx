import { useRouter } from 'expo-router';
import { useState } from 'react';
import { ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/primitives/Button';
import { Input } from '@/components/primitives/Input';
import { Text } from '@/components/primitives/Text';
import { usePalette } from '@/lib/PaletteProvider';

import { StepBar } from '@/components/auth/StepBar';

/** Screen 07 — Identité. */
export default function Identity() {
  const { tokens } = usePalette();
  const router = useRouter();
  const [first, setFirst] = useState('Marin');
  const [last, setLast] = useState('Vasseur');
  const [grade, setGrade] = useState('Capitaine');

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: tokens.base }} edges={['top', 'bottom']}>
      <ScrollView>
        <StepBar step={1} />
        <View style={{ paddingHorizontal: 20, paddingBottom: 16 }}>
          <Text variant="display-l" style={{ color: tokens.text1, fontSize: 30 }}>Présentez-vous.</Text>
        </View>
        <View style={{ paddingHorizontal: 20, gap: 16 }}>
          <Input label="Prénom" value={first} onChangeText={setFirst} />
          <Input label="Nom" value={last} onChangeText={setLast} />
          <Input label="Grade" value={grade} onChangeText={setGrade} />
        </View>
        <View style={{ padding: 24 }}>
          <Button label="Continuer" block onPress={() => router.push('/affectation')} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
