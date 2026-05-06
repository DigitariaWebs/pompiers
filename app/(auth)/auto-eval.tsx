import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
  GestureResponderEvent,
  PanResponder,
  ScrollView,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/primitives/Button';
import { Text } from '@/components/primitives/Text';
import { usePalette } from '@/lib/PaletteProvider';

import { StepBar } from '@/components/auth/StepBar';

const ROWS: [string, number][] = [
  ['Secourisme', 70],
  ['Incendie', 50],
  ['Risque chimique', 30],
  ['Risque routier', 60],
  ['Sauvetage déblaiement', 40],
  ['Hydraulique', 80],
];

/** Screen 11 — Auto-évaluation rapide. */
export default function AutoEval() {
  const { tokens } = usePalette();
  const router = useRouter();
  const [values, setValues] = useState(ROWS.map(([, v]) => v));

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: tokens.base }} edges={['top', 'bottom']}>
      <ScrollView>
        <StepBar step={5} />
        <View style={{ paddingHorizontal: 20, paddingBottom: 12 }}>
          <Text variant="display-l" style={{ color: tokens.text1, fontSize: 28 }}>Où en êtes-vous ?</Text>
          <Text variant="caption" style={{ color: tokens.text2, marginTop: 8 }}>
            Glissez selon votre ressenti. C'est imprécis — on l'ajustera ensuite.
          </Text>
        </View>

        <View
          style={{
            margin: 20,
            borderWidth: 1,
            borderColor: tokens.hairline,
            borderRadius: 16,
            backgroundColor: tokens.surface1,
            paddingHorizontal: 16,
          }}
        >
          {ROWS.map(([name], i) => (
            <SliderRow
              key={name}
              name={name}
              value={values[i]}
              onChange={(v) => setValues((arr) => arr.map((x, idx) => (idx === i ? v : x)))}
              isLast={i === ROWS.length - 1}
            />
          ))}
        </View>

        <View style={{ paddingHorizontal: 20, paddingBottom: 24 }}>
          <Button label="Terminer" block onPress={() => router.push('/welcome')} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function SliderRow({
  name,
  value,
  onChange,
  isLast,
}: {
  name: string;
  value: number;
  onChange: (v: number) => void;
  isLast: boolean;
}) {
  const { tokens } = usePalette();
  const [trackWidth, setTrackWidth] = useState(0);

  const updateFrom = (e: GestureResponderEvent) => {
    if (!trackWidth) return;
    const x = e.nativeEvent.locationX;
    const v = Math.round(Math.max(0, Math.min(100, (x / trackWidth) * 100)));
    onChange(v);
  };

  const responder = PanResponder.create({
    onStartShouldSetPanResponder: () => true,
    onMoveShouldSetPanResponder: () => true,
    onPanResponderGrant: updateFrom,
    onPanResponderMove: updateFrom,
  });

  return (
    <View
      style={{
        paddingVertical: 14,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 16,
        borderBottomWidth: isLast ? 0 : 1,
        borderBottomColor: tokens.hairline,
      }}
    >
      <Text style={{ width: 130, color: tokens.text1, fontSize: 13 }}>{name}</Text>
      <View
        {...responder.panHandlers}
        onLayout={(e) => setTrackWidth(e.nativeEvent.layout.width)}
        style={{ flex: 1, height: 22, justifyContent: 'center' }}
      >
        <View style={{ height: 4, borderRadius: 2, backgroundColor: tokens.surface3 }} />
        <View
          style={{
            position: 'absolute',
            left: 0,
            height: 4,
            width: `${value}%`,
            borderRadius: 2,
            backgroundColor: tokens.accent,
          }}
        />
        <View
          style={{
            position: 'absolute',
            left: `${value}%`,
            width: 18,
            height: 18,
            marginLeft: -9,
            borderRadius: 999,
            backgroundColor: tokens.text1,
            borderWidth: 1,
            borderColor: tokens.hairlineStrong,
          }}
        />
      </View>
      <Text
        tabular
        variant="micro"
        style={{ color: tokens.text2, width: 32, textAlign: 'right' }}
      >
        {value}
      </Text>
    </View>
  );
}
