import { vars } from 'nativewind';
import {
  createContext,
  type PropsWithChildren,
  useContext,
  useMemo,
  useState,
} from 'react';
import { View } from 'react-native';

import {
  DEFAULT_PALETTE,
  DEFAULT_THEME,
  palettes,
  type PaletteName,
  type PaletteTokens,
  type ThemeName,
} from '@/tokens/palettes';

type PaletteContextValue = {
  palette: PaletteName;
  theme: ThemeName;
  tokens: PaletteTokens;
  setPalette: (p: PaletteName) => void;
  setTheme: (t: ThemeName) => void;
};

const PaletteContext = createContext<PaletteContextValue | null>(null);

// Map our token camelCase keys to the CSS variable names exposed in tailwind.config.js.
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
  const [theme, setTheme] = useState<ThemeName>(DEFAULT_THEME);

  const tokens = palettes[palette][theme];
  const styleVars = useMemo(() => tokensToVars(tokens), [tokens]);

  const value = useMemo<PaletteContextValue>(
    () => ({ palette, theme, tokens, setPalette, setTheme }),
    [palette, theme, tokens],
  );

  return (
    <PaletteContext.Provider value={value}>
      <View style={[{ flex: 1 }, styleVars]}>{children}</View>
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
