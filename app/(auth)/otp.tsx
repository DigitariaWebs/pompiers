import { useRouter } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import {
  Pressable,
  ScrollView,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/primitives/Button';
import { Text } from '@/components/primitives/Text';
import { usePalette } from '@/lib/PaletteProvider';

const LENGTH = 6;

/**
 * Screen 05.b — Code de vérification.
 *
 * 6-digit OTP step on the phone signup path. A single hidden TextInput
 * captures keystrokes, while six visual boxes mirror its value — this is
 * the iOS-native pattern used by Messages, Authy, etc., and keeps SMS
 * autofill working (which doesn't fire on multi-input boxes).
 */
export default function Otp() {
  const { tokens } = usePalette();
  const router = useRouter();
  const inputRef = useRef<TextInput>(null);
  const [code, setCode] = useState('');

  // Autofocus the hidden input on mount so the keyboard pops up
  // immediately and SMS autofill is offered.
  useEffect(() => {
    const t = setTimeout(() => inputRef.current?.focus(), 200);
    return () => clearTimeout(t);
  }, []);

  // Auto-advance to /identity when the user types the final digit.
  useEffect(() => {
    if (code.length === LENGTH) {
      const t = setTimeout(() => router.push('/identity'), 250);
      return () => clearTimeout(t);
    }
  }, [code, router]);

  const onChange = (next: string) => {
    const digits = next.replace(/[^0-9]/g, '').slice(0, LENGTH);
    setCode(digits);
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: tokens.base }} edges={['top', 'bottom']}>
      <ScrollView contentContainerStyle={{ paddingBottom: 32 }} keyboardShouldPersistTaps="handled">
        <View style={{ paddingHorizontal: 20, paddingTop: 8 }}>
          <Pressable onPress={() => router.back()}>
            <Text variant="caption" style={{ color: tokens.text2 }}>← Retour</Text>
          </Pressable>
        </View>

        <View style={{ paddingHorizontal: 20, paddingTop: 16, paddingBottom: 8 }}>
          <Text variant="display-l" style={{ color: tokens.text1 }}>
            Entrez le{' '}
            <Text style={{ fontFamily: 'InstrumentSerif_400Regular_Italic', color: tokens.text2, fontSize: 32 }}>
              code
            </Text>
            .
          </Text>
          <Text variant="caption" style={{ color: tokens.text2, marginTop: 8 }}>
            Six chiffres reçus par SMS au numéro précédent.
          </Text>
        </View>

        {/* Six visual boxes — tap any of them and the hidden input grabs focus. */}
        <Pressable
          onPress={() => inputRef.current?.focus()}
          style={{ paddingHorizontal: 20, marginTop: 24, flexDirection: 'row', gap: 8 }}
        >
          {Array.from({ length: LENGTH }).map((_, i) => {
            const filled = i < code.length;
            const isCursor = i === code.length;
            return (
              <View
                key={i}
                style={{
                  flex: 1,
                  height: 64,
                  borderRadius: 12,
                  borderWidth: 1,
                  borderColor: isCursor ? tokens.accent : tokens.hairline,
                  backgroundColor: tokens.surface2,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Text
                  tabular
                  style={{
                    fontFamily: 'InstrumentSerif_400Regular',
                    fontSize: 30,
                    lineHeight: 34,
                    color: tokens.text1,
                  }}
                >
                  {filled ? code[i] : ''}
                </Text>
              </View>
            );
          })}
        </Pressable>

        {/* Hidden input — drives the boxes above. autoComplete=one-time-code
            unlocks iOS SMS-suggestion above the keyboard. */}
        <TextInput
          ref={inputRef}
          value={code}
          onChangeText={onChange}
          keyboardType="number-pad"
          textContentType="oneTimeCode"
          autoComplete="one-time-code"
          maxLength={LENGTH}
          style={{
            position: 'absolute',
            left: -9999,
            width: 1,
            height: 1,
            opacity: 0,
          }}
        />

        <View style={{ paddingHorizontal: 20, marginTop: 24 }}>
          <Button
            label="Vérifier"
            block
            disabled={code.length < LENGTH}
            onPress={() => router.push('/identity')}
          />
        </View>

        <Pressable
          onPress={() => setCode('')}
          style={{ marginTop: 16, alignItems: 'center' }}
        >
          <Text variant="caption" style={{ color: tokens.text2 }}>
            Renvoyer le code
          </Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}
