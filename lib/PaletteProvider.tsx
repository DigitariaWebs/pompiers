import { vars } from 'nativewind';
import {
  createContext,
  type PropsWithChildren,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { Appearance, useColorScheme, View } from 'react-native';

import {
  DEFAULT_PALETTE,
  palettes,
  type PaletteName,
  type PaletteTokens,
  type ThemeName,
} from '@/tokens/palettes';

/**
 * Override modes for the Apparence setting:
 *   - 'system' (default) → tracks the OS color scheme
 *   - 'dark' / 'light'    → forced regardless of OS
 */
export type AppearanceMode = 'system' | ThemeName;

type PaletteContextValue = {
  palette: PaletteName;
  theme: ThemeName;
  appearance: AppearanceMode;
  tokens: PaletteTokens;
  setPalette: (p: PaletteName) => void;
  setAppearance: (m: AppearanceMode) => void;
};

const PaletteContext = createContext<PaletteContextValue | null>(null);

function tokensToVars(tokens: PaletteTokens) {
  return vars({
    '--base': tokens.base,
    '--surface-1': tokens.surface1,
    '--surface-2': tokens.surface2,
    '--surface-3': tokens.surface3,
    '--hairline': tokens.hairline,
    '--hairline-strong': tokens.hairlineStrong,
    '--text-1': tokens.text1,
    '--text-2': tokens.text2,
    '--text-3': tokens.text3,
    '--accent': tokens.accent,
    '--accent-soft': tokens.accentSoft,
    '--accent-ring': tokens.accentRing,
    '--signal': tokens.signal,
    '--success': tokens.success,
    '--warning': tokens.warning,
    '--danger': tokens.danger,
  });
}

export function PaletteProvider({ children }: PropsWithChildren) {
  const [palette, setPalette] = useState<PaletteName>(DEFAULT_PALETTE);
  const [appearance, setAppearance] = useState<AppearanceMode>('system');

  // OS color scheme via React Native's hook + native subscription so the app
  // reacts live when the user toggles the system theme from Control Center.
  const systemScheme = useColorScheme();
  const [systemTheme, setSystemTheme] = useState<ThemeName>(systemScheme === 'light' ? 'light' : 'dark');
  useEffect(() => {
    setSystemTheme(systemScheme === 'light' ? 'light' : 'dark');
  }, [systemScheme]);
  useEffect(() => {
    const sub = Appearance.addChangeListener(({ colorScheme }) => {
      setSystemTheme(colorScheme === 'light' ? 'light' : 'dark');
    });
    return () => sub.remove();
  }, []);

  const theme: ThemeName = appearance === 'system' ? systemTheme : appearance;
  const tokens = palettes[palette][theme];
  const styleVars = useMemo(() => tokensToVars(tokens), [tokens]);

  const value = useMemo<PaletteContextValue>(
    () => ({ palette, theme, appearance, tokens, setPalette, setAppearance }),
    [palette, theme, appearance, tokens],
  );

  return (
    <PaletteContext.Provider value={value}>
      <View style={[{ flex: 1, backgroundColor: tokens.base }, styleVars]}>
        {children}
      </View>
    </PaletteContext.Provider>
  );
}

export function usePalette() {
  const ctx = useContext(PaletteContext);
  if (!ctx) {
    throw new Error('usePalette must be used inside <PaletteProvider>');
  }
  return ctx;
}

/**
 * Convenience helper retained for the storybook / debug screens that
 * historically called `setTheme(...)`. Forces an override.
 */
export function useThemeOverride() {
  const { setAppearance } = usePalette();
  return (t: ThemeName) => setAppearance(t);
}
