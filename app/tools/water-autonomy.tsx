import { useRouter } from 'expo-router';
import { Clock } from 'phosphor-react-native';
import { useMemo, useState } from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Input } from '@/components/primitives/Input';
import { Segmented } from '@/components/primitives/Segmented';
import { Tag } from '@/components/primitives/Tag';
import { Text } from '@/components/primitives/Text';
import { TabBar } from '@/components/pompiers';
import { usePalette } from '@/lib/PaletteProvider';

/** Screen 29 — Autonomie en eau. */
export default function WaterAutonomy() {
  const { tokens } = usePalette();
  const router = useRouter();
  const [reservoir, setReservoir] = useState('3 000');
  const [lance, setLance] = useState<'250' | '500' | '1000'>('500');
  const [pressure, setPressure] = useState('6');

  const minutes = useMemo(() => {
    const litres = Number(reservoir.replace(/\s/g, '')) || 0;
    const flow = Number(lance) || 1;
    const m = Math.max(0, Math.round(litres / flow));
    return `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
  }, [reservoir, lance]);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: tokens.base }} edges={['top']}>
      <ScrollView contentContainerStyle={{ paddingBottom: 110 }}>
        <View
          style={{
            paddingHorizontal: 20,
            paddingTop: 8,
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <Pressable onPress={() => router.back()}>
            <Text variant="caption" style={{ color: tokens.text2 }}>← Outils</Text>
          </Pressable>
          <Clock size={18} weight="thin" color={tokens.text2} />
        </View>

        <View style={{ paddingHorizontal: 20, paddingTop: 4, paddingBottom: 12 }}>
          <Text variant="display-l" style={{ color: tokens.text1, fontSize: 30 }}>Autonomie en eau.</Text>
          <Text variant="caption" style={{ color: tokens.text2, marginTop: 8 }}>
            CCF / VSR / FPT — selon la lance utilisée.
          </Text>
        </View>

        <View style={{ paddingHorizontal: 20, gap: 14 }}>
          <Input
            label="Réservoir"
            value={reservoir}
            onChangeText={setReservoir}
            keyboardType="numeric"
            help="Litres"
          />
          <View style={{ gap: 6 }}>
            <Text variant="caption" style={{ color: tokens.text2 }}>Lance</Text>
            <Segmented
              value={lance}
              onChange={setLance}
              options={[
                { value: '250', label: '250 L/min' },
                { value: '500', label: '500 L/min' },
                { value: '1000', label: '1000 L/min' },
              ]}
            />
          </View>
          <Input
            label="Pression utile"
            value={pressure}
            onChangeText={setPressure}
            keyboardType="numeric"
            help="bar"
          />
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
          <Text variant="micro" style={{ color: tokens.text3 }}>Autonomie estimée</Text>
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
            {minutes}
            <Text style={{ fontSize: 18, color: tokens.text2, fontFamily: 'GeistMono_400Regular', marginLeft: 8 }}>
              min
            </Text>
          </Text>
          <View
            style={{
              marginTop: 14,
              borderTopWidth: 1,
              borderTopColor: tokens.hairline,
              paddingTop: 12,
            }}
          >
            <Tag label="Recommandation : prévoir une RIA à 4:30" />
          </View>
        </View>

        <Text
          variant="micro"
          style={{ color: tokens.text3, paddingHorizontal: 20, paddingBottom: 24 }}
        >
          indicatif — basé sur GDO 2.B.4 / SDIS 93 · à confronter avec la situation réelle
        </Text>
      </ScrollView>

      <TabBar active="explorer" />
    </SafeAreaView>
  );
}
