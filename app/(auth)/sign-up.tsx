import { useRouter } from 'expo-router';
import { AppleLogo, EnvelopeSimple, GoogleLogo, Phone } from 'phosphor-react-native';
import { useState } from 'react';
import { ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/primitives/Button';
import { Input } from '@/components/primitives/Input';
import { Text } from '@/components/primitives/Text';
import { usePalette } from '@/lib/PaletteProvider';

type Mode = 'email' | 'phone';

/**
 * Screen 05 — Création de compte.
 *
 * Two-mode signup:
 *  - `email`: email field is primary, Continuer → /password → /identity.
 *    SSO row underneath: Apple / Google / Téléphone (tapping Téléphone
 *    swaps to phone mode).
 *  - `phone`: phone field is primary, Continuer → /otp → /identity.
 *    SSO row underneath: Apple / Google / E-mail (tapping E-mail swaps
 *    back to email mode).
 *
 * The third SSO slot toggles between Téléphone and E-mail based on the
 * current mode — that's the "switch" behavior.
 */
export default function SignUp() {
  const { tokens } = usePalette();
  const router = useRouter();
  const [mode, setMode] = useState<Mode>('email');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');

  const onPrimary = () => {
    if (mode === 'email') router.push('/password');
    else router.push('/otp');
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: tokens.base }} edges={['top', 'bottom']}>
      <ScrollView contentContainerStyle={{ paddingBottom: 32 }}>
        <View style={{ paddingHorizontal: 20, paddingTop: 24, paddingBottom: 8 }}>
          <Text variant="display-l" style={{ color: tokens.text1 }}>
            Créez votre{' '}
            <Text style={{ fontFamily: 'InstrumentSerif_400Regular_Italic', color: tokens.text2, fontSize: 32 }}>
              compte.
            </Text>
          </Text>
          <Text variant="caption" style={{ color: tokens.text2, marginTop: 8 }}>
            Réservé aux sapeurs-pompiers professionnels en activité.
          </Text>
        </View>

        {/* Primary input — swaps based on mode. */}
        <View style={{ paddingHorizontal: 20, marginTop: 16, gap: 12 }}>
          {mode === 'email' ? (
            <Input
              key="email"
              label="E-mail professionnel"
              placeholder="prenom.nom@sdis.fr"
              value={email}
              onChangeText={setEmail}
              autoCapitalize="none"
              keyboardType="email-address"
              autoComplete="email"
            />
          ) : (
            <Input
              key="phone"
              label="Téléphone professionnel"
              placeholder="+33 6 12 34 56 78"
              value={phone}
              onChangeText={setPhone}
              keyboardType="phone-pad"
              autoComplete="tel"
            />
          )}
          <View style={{ marginTop: 8 }}>
            <Button label="Continuer" block onPress={onPrimary} />
          </View>
        </View>

        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, marginHorizontal: 20, marginVertical: 24 }}>
          <View style={{ flex: 1, height: 1, backgroundColor: tokens.hairline }} />
          <Text variant="micro" style={{ color: tokens.text3 }}>ou</Text>
          <View style={{ flex: 1, height: 1, backgroundColor: tokens.hairline }} />
        </View>

        {/* SSO row — third slot toggles between Téléphone (when mode=email)
            and E-mail (when mode=phone). Tapping it switches the primary
            input above instead of routing away. Apple / Google always
            short-circuit to /identity. */}
        <View style={{ flexDirection: 'row', gap: 8, paddingHorizontal: 20 }}>
          <View style={{ flex: 1 }}>
            <Button
              label="Apple"
              size="sm"
              variant="secondary"
              block
              leading={<AppleLogo size={16} weight="fill" color={tokens.text1} />}
              onPress={() => router.push('/identity')}
            />
          </View>
          <View style={{ flex: 1 }}>
            <Button
              label="Google"
              size="sm"
              variant="secondary"
              block
              leading={<GoogleLogo size={16} weight="fill" color={tokens.text1} />}
              onPress={() => router.push('/identity')}
            />
          </View>
          <View style={{ flex: 1 }}>
            {mode === 'email' ? (
              <Button
                key="sso-phone"
                label="Téléphone"
                size="sm"
                variant="secondary"
                block
                leading={<Phone size={16} weight="fill" color={tokens.text1} />}
                onPress={() => setMode('phone')}
              />
            ) : (
              <Button
                key="sso-email"
                label="E-mail"
                size="sm"
                variant="secondary"
                block
                leading={<EnvelopeSimple size={16} weight="fill" color={tokens.text1} />}
                onPress={() => setMode('email')}
              />
            )}
          </View>
        </View>

        <Text style={{ textAlign: 'center', color: tokens.text2, fontSize: 12.5, marginTop: 24, paddingHorizontal: 20 }}>
          Déjà inscrit ?{' '}
          <Text style={{ color: tokens.text1 }} onPress={() => router.push('/login')}>
            Connectez-vous
          </Text>
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}
