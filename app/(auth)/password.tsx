import { useRouter } from 'expo-router';
import { Pressable, ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState } from 'react';

import { Button } from '@/components/primitives/Button';
import { Input } from '@/components/primitives/Input';
import { Text } from '@/components/primitives/Text';
import { usePalette } from '@/lib/PaletteProvider';

/**
 * Screen 05.b — Mot de passe.
 *
 * Step 2 of 2 of the email signup. Sits between `/sign-up` (email + phone)
 * and `/identity` so credentials are set after we have a contact channel.
 */
export default function Password() {
  const { tokens } = usePalette();
  const router = useRouter();
  const [password, setPassword] = useState('');
  const tooShort = password.length > 0 && password.length < 8;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: tokens.base }} edges={['top', 'bottom']}>
      <ScrollView contentContainerStyle={{ paddingBottom: 32 }}>
        <View style={{ paddingHorizontal: 20, paddingTop: 8 }}>
          <Pressable onPress={() => router.back()}>
            <Text variant="caption" style={{ color: tokens.text2 }}>← Retour</Text>
          </Pressable>
        </View>

        <View style={{ paddingHorizontal: 20, paddingTop: 16, paddingBottom: 8 }}>
          <Text variant="display-l" style={{ color: tokens.text1 }}>
            Choisissez un{' '}
            <Text style={{ fontFamily: 'InstrumentSerif_400Regular_Italic', color: tokens.text2, fontSize: 32 }}>
              mot de passe.
            </Text>
          </Text>
          <Text variant="caption" style={{ color: tokens.text2, marginTop: 8 }}>
            Au moins 8 caractères. Évitez votre matricule.
          </Text>
        </View>

        <View style={{ paddingHorizontal: 20, marginTop: 16, gap: 12 }}>
          <Input
            label="Mot de passe"
            placeholder="Au moins 8 caractères"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            autoComplete="new-password"
            help={tooShort ? 'Encore quelques caractères.' : undefined}
          />
          <View style={{ marginTop: 8 }}>
            <Button
              label="Continuer"
              block
              disabled={password.length < 8}
              onPress={() => router.push('/identity')}
            />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
