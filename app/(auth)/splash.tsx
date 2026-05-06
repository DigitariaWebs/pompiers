import { useRouter } from 'expo-router';
import { useEffect } from 'react';
import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Text } from '@/components/primitives/Text';
import { Logo } from '@/components/pompiers';
import { usePalette } from '@/lib/PaletteProvider';

/**
 * Screen 01 — Splash.
 *
 * Logo-only minimal splash on the base surface. Auto-redirects into the
 * onboarding pager after 1500 ms (or sooner if tapped).
 */
export default function Splash() {
  const { tokens } = usePalette();
  const router = useRouter();

  useEffect(() => {
    const t = setTimeout(() => router.replace('/value-prop-1'), 1500);
    return () => clearTimeout(t);
  }, [router]);

  return (
    <SafeAreaView
      style={{ flex: 1, backgroundColor: tokens.base }}
      edges={['top', 'bottom']}
    >
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <Logo width={220} />
        <Text
          variant="micro"
          style={{ color: tokens.text3, marginTop: 24, letterSpacing: 1 }}
        >
          PRÉPAPRO18 · V1.0
        </Text>
      </View>
    </SafeAreaView>
  );
}
