import { useRouter } from 'expo-router';
import { useState } from 'react';
import { ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/primitives/Button';
import { Input } from '@/components/primitives/Input';
import { Text } from '@/components/primitives/Text';
import { usePalette } from '@/lib/PaletteProvider';

/** Screen 06 — Connexion. */
export default function Login() {
  const { tokens } = usePalette();
  const router = useRouter();
  const [email, setEmail] = useState('m.vasseur@sdis93.fr');
  const [password, setPassword] = useState('••••••••••');

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: tokens.base }} edges={['top', 'bottom']}>
      <ScrollView contentContainerStyle={{ paddingBottom: 32 }}>
        <View style={{ paddingHorizontal: 20, paddingTop: 24, paddingBottom: 8 }}>
          <Text variant="display-l" style={{ color: tokens.text1 }}>Bon retour.</Text>
          <Text variant="caption" style={{ color: tokens.text2, marginTop: 8 }}>
            47 jours sans interruption — on continue ?
          </Text>
        </View>

        <View style={{ paddingHorizontal: 20, marginTop: 16, gap: 12 }}>
          <Input label="E-mail" value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" />
          <View>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 }}>
              <Text variant="caption" style={{ color: tokens.text2 }}>Mot de passe</Text>
              <Text
                variant="caption"
                style={{ color: tokens.text2 }}
                onPress={() => router.push('/forgot-password')}
              >
                Oublié ?
              </Text>
            </View>
            <Input value={password} onChangeText={setPassword} secureTextEntry />
          </View>
          <View style={{ marginTop: 8 }}>
            <Button label="Se connecter" block onPress={() => router.replace('/(tabs)')} />
          </View>
        </View>

        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, marginHorizontal: 20, marginVertical: 24 }}>
          <View style={{ flex: 1, height: 1, backgroundColor: tokens.hairline }} />
          <Text variant="micro" style={{ color: tokens.text3 }}>ou</Text>
          <View style={{ flex: 1, height: 1, backgroundColor: tokens.hairline }} />
        </View>

        <View style={{ flexDirection: 'row', gap: 8, paddingHorizontal: 20 }}>
          <View style={{ flex: 1 }}>
            <Button label="Apple" variant="secondary" block onPress={() => router.replace('/(tabs)')} />
          </View>
          <View style={{ flex: 1 }}>
            <Button label="Google" variant="secondary" block onPress={() => router.replace('/(tabs)')} />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
