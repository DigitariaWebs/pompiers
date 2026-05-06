import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/primitives/Button';
import { Input } from '@/components/primitives/Input';
import { Text } from '@/components/primitives/Text';
import { usePalette } from '@/lib/PaletteProvider';

/** Forgot password — email reset link request. */
export default function ForgotPassword() {
  const { tokens } = usePalette();
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: tokens.base }} edges={['top', 'bottom']}>
      <ScrollView contentContainerStyle={{ paddingBottom: 32 }}>
        <View style={{ paddingHorizontal: 20, paddingTop: 8 }}>
          <Pressable onPress={() => router.back()}>
            <Text variant="caption" style={{ color: tokens.text2 }}>← Connexion</Text>
          </Pressable>
        </View>

        <View style={{ paddingHorizontal: 20, paddingTop: 16, paddingBottom: 8 }}>
          <Text variant="display-l" style={{ color: tokens.text1 }}>
            Mot de passe{' '}
            <Text style={{ fontFamily: 'InstrumentSerif_400Regular_Italic', color: tokens.text2, fontSize: 32 }}>
              oublié ?
            </Text>
          </Text>
          <Text variant="caption" style={{ color: tokens.text2, marginTop: 8, maxWidth: 360 }}>
            Entrez votre e-mail pour recevoir un lien de réinitialisation.
          </Text>
        </View>

        {!sent ? (
          <View style={{ paddingHorizontal: 20, marginTop: 16, gap: 12 }}>
            <Input
              label="E-mail professionnel"
              placeholder="prenom.nom@sdis.fr"
              value={email}
              onChangeText={setEmail}
              autoCapitalize="none"
              keyboardType="email-address"
              autoComplete="email"
            />
            <View style={{ marginTop: 8 }}>
              <Button
                label="Envoyer le lien"
                block
                disabled={!email.includes('@')}
                onPress={() => setSent(true)}
              />
            </View>
          </View>
        ) : (
          <View
            style={{
              margin: 20,
              padding: 18,
              borderRadius: 16,
              borderWidth: 1,
              borderColor: tokens.accentRing,
              backgroundColor: tokens.accentSoft,
            }}
          >
            <Text variant="micro" style={{ color: tokens.accent }}>LIEN ENVOYÉ</Text>
            <Text variant="body" style={{ color: tokens.text1, marginTop: 8 }}>
              Si un compte est associé à <Text style={{ fontFamily: 'Geist_500Medium' }}>{email}</Text>,
              vous recevrez un e-mail de réinitialisation dans les minutes qui viennent.
            </Text>
            <View style={{ marginTop: 16 }}>
              <Button label="Retour à la connexion" variant="ghost" block onPress={() => router.replace('/login')} />
            </View>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
