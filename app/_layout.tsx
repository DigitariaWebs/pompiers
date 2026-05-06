import '@/global.css';

import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { verifyInstallation } from 'nativewind';
import { useEffect } from 'react';
import { StatusBar } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { useAppFonts } from '@/hooks/useAppFonts';
import { PaletteProvider } from '@/lib/PaletteProvider';
import { TabBarSlotProvider } from '@/lib/TabBarSlotProvider';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  // NativeWind v4 sanity check — throws at startup if jsxImportSource isn't
  // 'nativewind', or if Tailwind data / preset detection fails. Per the
  // official troubleshooting docs, this is the canonical way to verify the
  // toolchain end-to-end. Logs "NativeWind verifyInstallation() found no
  // errors" on success.
  verifyInstallation();

  const [loaded] = useAppFonts();

  useEffect(() => {
    if (loaded) SplashScreen.hideAsync();
  }, [loaded]);

  if (!loaded) return null;

  return (
    <SafeAreaProvider>
      <PaletteProvider>
        <TabBarSlotProvider>
          <StatusBar barStyle="light-content" />
          <Stack
            screenOptions={{
              headerShown: false,
              contentStyle: { backgroundColor: 'transparent' },
            }}
          />
        </TabBarSlotProvider>
      </PaletteProvider>
    </SafeAreaProvider>
  );
}
