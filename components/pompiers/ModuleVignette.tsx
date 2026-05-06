import { LinearGradient } from 'expo-linear-gradient';
import { type ReactNode } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { Text } from '@/components/primitives/Text';
import { usePalette } from '@/lib/PaletteProvider';

import { BlueprintGrid } from './BlueprintGrid';

export type VignetteShortcut = 'cours' | 'qcm' | 'video';

export type ModuleVignetteProps = {
  name: string;
  /** 0–100 — also drives the shortcut highlight intensity. */
  pct: number;
  last: string;
  /** SVG illustration to render in the upper 55%. */
  illustration?: ReactNode;
  /** Which shortcut row item is the primary entry. Default 'qcm'. */
  primary?: VignetteShortcut;
  onPress?: () => void;
  onShortcutPress?: (k: VignetteShortcut) => void;
};

/**
 * Module card — SQUARE (1:1) per non-negotiable business rule.
 *
 * Layout:
 *   ┌─────────────────────┐
 *   │ illustration · 55%  │  surface-2 with blueprint grid
 *   │ ─── hairline ─────  │
 *   │ name        pct%    │
 *   │ last interaction    │
 *   ├─────────────────────┤
 *   │ COURS │ QCM │ VIDÉO │  segmented full-width — NOT pills
 *   └─────────────────────┘
 */
export function ModuleVignette({
  name,
  pct,
  last,
  illustration,
  primary = 'qcm',
  onPress,
  onShortcutPress,
}: ModuleVignetteProps) {
  const { tokens } = usePalette();

  return (
    <Pressable
      onPress={onPress}
      style={{
        aspectRatio: 1,
        backgroundColor: tokens.surface1,
        borderColor: tokens.hairline,
        borderWidth: 1,
        borderRadius: 18,
        overflow: 'hidden',
      }}
    >
      <LinearGradient
        pointerEvents="none"
        colors={[
          'rgba(255,255,255,0.045)',
          'rgba(255,255,255,0)',
        ]}
        locations={[0, 0.55]}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
        style={[StyleSheet.absoluteFill, { borderRadius: 18 }]}
      />

      {/* Illustration zone — 55% of card height */}
      <View
        style={{
          flex: 0.55,
          backgroundColor: tokens.surface2,
          borderBottomColor: tokens.hairline,
          borderBottomWidth: 1,
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
        }}
      >
        <BlueprintGrid size={16} opacity={0.5} />
        {illustration ? (
          <View style={{ width: '76%', height: '76%' }}>{illustration}</View>
        ) : null}
      </View>

      {/* Data zone */}
      <View style={{ flex: 1, paddingHorizontal: 14, paddingTop: 12 }}>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'baseline',
          }}
        >
          <Text
            style={{
              flex: 1,
              color: tokens.text1,
              fontFamily: 'Geist_500Medium',
              fontSize: 15,
              letterSpacing: -0.075,
            }}
            numberOfLines={1}
          >
            {name}
          </Text>
          <Text
            tabular
            style={{
              fontFamily: 'InstrumentSerif_400Regular',
              fontSize: 22,
              color: tokens.text1,
              marginLeft: 8,
            }}
          >
            {Math.round(pct)}%
          </Text>
        </View>
        <Text
          style={{
            fontFamily: 'GeistMono_400Regular',
            fontSize: 11,
            color: tokens.text3,
            marginTop: 'auto',
            paddingBottom: 8,
            letterSpacing: 0.44,
          }}
          numberOfLines={1}
        >
          {last}
        </Text>
      </View>

      {/* Shortcut row — segmented (NOT pills) */}
      <View
        style={{
          flexDirection: 'row',
          borderTopColor: tokens.hairline,
          borderTopWidth: 1,
        }}
      >
        {(['cours', 'qcm', 'video'] as const).map((k, i, arr) => (
          <Pressable
            key={k}
            onPress={() => onShortcutPress?.(k)}
            style={{
              flex: 1,
              paddingVertical: 10,
              alignItems: 'center',
              borderRightColor: tokens.hairline,
              borderRightWidth: i < arr.length - 1 ? 1 : 0,
            }}
          >
            <Text
              variant="micro"
              style={{
                color: k === primary ? tokens.accent : tokens.text2,
              }}
            >
              {labelFor(k)}
            </Text>
          </Pressable>
        ))}
      </View>
    </Pressable>
  );
}

function labelFor(k: VignetteShortcut) {
  switch (k) {
    case 'cours':
      return 'Cours';
    case 'qcm':
      return 'QCM';
    case 'video':
      return 'Vidéo';
  }
}
