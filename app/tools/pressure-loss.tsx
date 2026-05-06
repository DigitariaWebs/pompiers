import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Circle, Line, Path } from 'react-native-svg';

import { Input } from '@/components/primitives/Input';
import { Segmented } from '@/components/primitives/Segmented';
import { Text } from '@/components/primitives/Text';
import { TabBar } from '@/components/pompiers';
import { withAlpha } from '@/lib/color';
import { usePalette } from '@/lib/PaletteProvider';

/** Screen 30 — Pertes de charge. */
export default function PressureLoss() {
  const { tokens } = usePalette();
  const router = useRouter();
  const [diameter, setDiameter] = useState<'45' | '70' | '110'>('70');
  const [flow, setFlow] = useState('1 000');
  const [length, setLength] = useState('120');

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: tokens.base }} edges={['top']}>
      <ScrollView contentContainerStyle={{ paddingBottom: 110 }}>
        <View style={{ paddingHorizontal: 20, paddingTop: 8 }}>
          <Pressable onPress={() => router.back()}>
            <Text variant="caption" style={{ color: tokens.text2 }}>← Outils</Text>
          </Pressable>
        </View>

        <View style={{ paddingHorizontal: 20, paddingBottom: 12 }}>
          <Text variant="display-l" style={{ color: tokens.text1, fontSize: 30 }}>Pertes de charge.</Text>
        </View>

        <View style={{ paddingHorizontal: 20, gap: 14 }}>
          <View style={{ gap: 6 }}>
            <Text variant="caption" style={{ color: tokens.text2 }}>Diamètre</Text>
            <Segmented
              value={diameter}
              onChange={setDiameter}
              options={[
                { value: '45', label: '45' },
                { value: '70', label: '70' },
                { value: '110', label: '110' },
              ]}
            />
          </View>
          <Input label="Débit" value={flow} onChangeText={setFlow} help="L/min" keyboardType="numeric" />
          <Input label="Longueur" value={length} onChangeText={setLength} help="m" keyboardType="numeric" />
        </View>

        <View
          style={{
            margin: 20,
            padding: 18,
            borderRadius: 16,
            borderWidth: 1,
            borderColor: tokens.hairline,
            backgroundColor: tokens.surface1,
          }}
        >
          <Text variant="micro" style={{ color: tokens.text3 }}>Perte totale</Text>
          <Text
            tabular
            style={{
              fontFamily: 'InstrumentSerif_400Regular',
              fontSize: 56,
              lineHeight: 66,
              letterSpacing: -1.6,
              color: tokens.text1,
              marginTop: 4,
            }}
          >
            1,2
            <Text style={{ fontSize: 18, color: tokens.text2, fontFamily: 'GeistMono_400Regular', marginLeft: 8 }}>
              bar
            </Text>
          </Text>

          <Svg viewBox="0 0 320 60" preserveAspectRatio="none" width="100%" height={60} style={{ marginTop: 12 }}>
            <Path
              d="M 0 50 L 60 44 L 120 36 L 180 28 L 240 20 L 320 12"
              stroke={tokens.accent}
              strokeWidth={2}
              fill="none"
            />
            <Path
              d="M 0 50 L 60 44 L 120 36 L 180 28 L 240 20 L 320 12 L 320 60 L 0 60 Z"
              fill={withAlpha(tokens.accent, 0.12)}
            />
            <Line x1={180} y1={0} x2={180} y2={60} stroke={tokens.text3} strokeDasharray="2 3" opacity={0.5} />
            <Circle cx={180} cy={28} r={3} fill={tokens.accent} />
          </Svg>
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              marginTop: 8,
            }}
          >
            {['0 m', '50 m', '100 m', '150 m', '200 m'].map((l) => (
              <Text key={l} variant="micro" style={{ color: tokens.text3 }}>{l}</Text>
            ))}
          </View>
        </View>
      </ScrollView>

      <TabBar active="explorer" />
    </SafeAreaView>
  );
}
