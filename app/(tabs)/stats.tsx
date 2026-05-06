import { useState } from 'react';
import { ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Circle, Line, Path, Rect } from 'react-native-svg';

import { Card } from '@/components/primitives/Card';
import { Segmented } from '@/components/primitives/Segmented';
import { Text } from '@/components/primitives/Text';
import { TabBar } from '@/components/pompiers';
import { withAlpha } from '@/lib/color';
import { usePalette } from '@/lib/PaletteProvider';

const RADAR_VALUES = [78, 64, 52, 41, 28, 35, 19, 12];
const RADAR_LABELS = [
  'SECOURISME 78',
  'INCENDIE 64',
  'ROUTIER 52',
  'HYDRAU. 41',
  'SAUVETAGE 35',
  'CHIMIQUE 28',
  'FORÊT 19',
  'NRBC 12',
];
const WEEK_BARS = [42, 55, 38, 62, 48, 30, 58, 68, 52, 40, 70, 38];

/** Screen 33 — Statistiques globales (also serves as the Stats tab). */
export default function StatsTab() {
  const { tokens } = usePalette();
  const [range, setRange] = useState<'7' | '30' | 'an'>('7');

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: tokens.base }} edges={['top']}>
      <ScrollView contentContainerStyle={{ paddingBottom: 110 }}>
        <View
          style={{
            paddingHorizontal: 20,
            paddingTop: 8,
            paddingBottom: 4,
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <Text variant="heading-m" style={{ color: tokens.text1 }}>Statistiques</Text>
          <Segmented
            value={range}
            onChange={setRange}
            options={[
              { value: '7', label: '7 j' },
              { value: '30', label: '30 j' },
              { value: 'an', label: 'An' },
            ]}
          />
        </View>

        <View style={{ paddingHorizontal: 20, paddingTop: 4 }}>
          <Text variant="display-m" style={{ color: tokens.text1 }}>Cette semaine</Text>
        </View>

        <View style={{ flexDirection: 'row', gap: 8, paddingHorizontal: 20, paddingTop: 12 }}>
          <MetricCard k="Sessions" v="9" />
          <MetricCard k="Bonnes rép." v="82" unit="%" />
          <MetricCard k="Temps" v="38" unit="m" />
        </View>

        <Text variant="micro" style={{ color: tokens.text3, paddingHorizontal: 20, marginTop: 24, marginBottom: 8 }}>
          Performance par module
        </Text>
        <View style={{ marginHorizontal: 20, borderWidth: 1, borderColor: tokens.hairline, borderRadius: 16, backgroundColor: tokens.surface1, padding: 12 }}>
          <View style={{ aspectRatio: 1 }}>
            <Spider values={RADAR_VALUES} />
          </View>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginTop: 12 }}>
            {RADAR_LABELS.map((l) => (
              <Text key={l} variant="micro" style={{ color: tokens.text2, width: '50%', marginVertical: 2 }}>
                {l}
              </Text>
            ))}
          </View>
        </View>

        <Text variant="micro" style={{ color: tokens.text3, paddingHorizontal: 20, marginTop: 24, marginBottom: 8 }}>
          Régularité (12 sem.)
        </Text>
        <View style={{ marginHorizontal: 20, borderWidth: 1, borderColor: tokens.hairline, borderRadius: 16, backgroundColor: tokens.surface1, padding: 14 }}>
          <Svg viewBox="0 0 320 80" preserveAspectRatio="none" width="100%" height={80}>
            {WEEK_BARS.map((v, i) => (
              <Rect
                key={i}
                x={i * 26 + 8}
                y={80 - v}
                width={14}
                height={v}
                rx={2}
                fill={i === 10 ? tokens.accent : tokens.text2}
                opacity={i === 10 ? 1 : 0.5}
              />
            ))}
          </Svg>
        </View>
      </ScrollView>

      <TabBar active="stats" />
    </SafeAreaView>
  );
}

function MetricCard({ k, v, unit }: { k: string; v: string; unit?: string }) {
  const { tokens } = usePalette();
  return (
    <Card style={{ flex: 1, paddingHorizontal: 12, paddingVertical: 12 }}>
      <Text variant="micro" style={{ color: tokens.text3 }}>{k}</Text>
      <Text tabular style={{ fontFamily: 'InstrumentSerif_400Regular', fontSize: 26, color: tokens.text1, marginTop: 6 }}>
        {v}
        {unit ? (
          <Text style={{ fontSize: 12, color: tokens.text2, fontFamily: 'GeistMono_400Regular', marginLeft: 2 }}>
            {unit}
          </Text>
        ) : null}
      </Text>
    </Card>
  );
}

/** Spider/radar polygon. Math copied verbatim from screens.js spider(values). */
function Spider({ values }: { values: number[] }) {
  const { tokens } = usePalette();
  const cx = 120;
  const cy = 120;
  const pts = values.map((v, i) => {
    const a = (Math.PI * 2 * i) / values.length - Math.PI / 2;
    const r = 80 * (v / 100);
    return [cx + Math.cos(a) * r, cy + Math.sin(a) * r];
  });
  const ringPts = (rad: number) =>
    values.map((_, i) => {
      const a = (Math.PI * 2 * i) / values.length - Math.PI / 2;
      return [cx + Math.cos(a) * rad, cy + Math.sin(a) * rad];
    });
  const ringPath = (rad: number) =>
    ringPts(rad)
      .map((p, i) => (i ? 'L' : 'M') + p[0] + ' ' + p[1])
      .join(' ') + ' Z';
  const dataPath =
    pts.map((p, i) => (i ? 'L' : 'M') + p[0] + ' ' + p[1]).join(' ') + ' Z';

  return (
    <Svg viewBox="0 0 240 240" width="100%" height="100%">
      {[20, 40, 60, 80].map((r) => (
        <Path key={r} d={ringPath(r)} fill="none" stroke={tokens.hairline} strokeWidth={1} />
      ))}
      {ringPts(80).map(([x, y], i) => (
        <Line key={i} x1={cx} y1={cy} x2={x} y2={y} stroke={tokens.hairline} strokeWidth={1} />
      ))}
      <Path
        d={dataPath}
        fill={withAlpha(tokens.accent, 0.18)}
        stroke={tokens.accent}
        strokeWidth={1.5}
      />
      {pts.map(([x, y], i) => (
        <Circle key={i} cx={x} cy={y} r={2.5} fill={tokens.accent} />
      ))}
    </Svg>
  );
}
