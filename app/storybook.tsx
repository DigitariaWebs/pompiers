import { Bell, Gear, House } from 'phosphor-react-native';
import { useState } from 'react';
import { ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import {
  Button,
  Card,
  Input,
  ListRow,
  Pill,
  ProgressRing,
  Segmented,
  Tag,
  Text,
} from '@/components/primitives';
import { usePalette } from '@/lib/PaletteProvider';

/**
 * Phase 2 storybook — every primitive in every state.
 * Compare side-by-side with the component-library section of _input/Pompiers.html
 * under data-palette="neo" data-theme="dark".
 */
export default function PrimitivesStorybook() {
  const { tokens, palette, appearance, setPalette, setAppearance } = usePalette();
  const [seg, setSeg] = useState<'cours' | 'qcm' | 'video'>('qcm');

  return (
    <SafeAreaView
      style={{ flex: 1, backgroundColor: tokens.base }}
      edges={['top', 'bottom']}
    >
      <ScrollView
        contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 48 }}
      >
        <Text variant="micro" style={{ color: tokens.text3, marginTop: 24 }}>
          Phase 02 — Primitives
        </Text>
        <Text variant="display-l" style={{ color: tokens.text1, marginTop: 6 }}>
          Bibliothèque
        </Text>

        {/* NativeWind smoke test — every element here uses className only.
            If they render in their token colors, NativeWind is wired correctly.
            If they render transparent/unstyled, the pipeline is broken. */}
        <Section label="NativeWind sanity (className only)" tokens={tokens}>
          <Text variant="caption" style={{ color: tokens.text3, marginBottom: 10 }}>
            Surface ramp — each cell pulls a token via className.
          </Text>
          <View className="flex-row gap-2">
            <View className="h-10 flex-1 rounded-r-md bg-base border border-hairline" />
            <View className="h-10 flex-1 rounded-r-md bg-surface-1 border border-hairline" />
            <View className="h-10 flex-1 rounded-r-md bg-surface-2 border border-hairline" />
            <View className="h-10 flex-1 rounded-r-md bg-surface-3 border border-hairline" />
          </View>
          <View className="mt-2 flex-row gap-2">
            <View className="h-10 flex-1 rounded-r-md bg-accent" />
            <View className="h-10 flex-1 rounded-r-md bg-success" />
            <View className="h-10 flex-1 rounded-r-md bg-warning" />
            <View className="h-10 flex-1 rounded-r-md bg-danger" />
          </View>
          <Text className="mt-3 text-text-1">text-text-1 via className</Text>
          <Text className="mt-1 text-text-2">text-text-2 via className</Text>
          <Text className="mt-1 text-text-3">text-text-3 via className</Text>
          <Text className="mt-1 text-accent">text-accent via className</Text>
        </Section>

        {/* Palette / theme switcher — proves PaletteProvider works at runtime. */}
        <Section label="Palette · Thème" tokens={tokens}>
          <View style={{ flexDirection: 'row', gap: 12, flexWrap: 'wrap' }}>
            <Segmented
              value={palette}
              onChange={setPalette}
              options={[
                { value: 'braise', label: 'Braise' },
                { value: 'oxygene', label: 'Oxygène' },
                { value: 'neo', label: 'Néo' },
              ]}
            />
            <Segmented
              value={appearance}
              onChange={setAppearance}
              options={[
                { value: 'system', label: 'Système' },
                { value: 'dark', label: 'Sombre' },
                { value: 'light', label: 'Clair' },
              ]}
            />
          </View>
        </Section>

        {/* Type scale */}
        <Section label="Type" tokens={tokens}>
          <Text variant="display-xl" style={{ color: tokens.text1 }}>
            Display XL · 44
          </Text>
          <Text variant="display-l" style={{ color: tokens.text1, marginTop: 8 }}>
            Display L · 32
          </Text>
          <Text variant="display-m" style={{ color: tokens.text1, marginTop: 8 }}>
            Display M · 26
          </Text>
          <Text variant="heading-l" style={{ color: tokens.text1, marginTop: 12 }}>
            Heading L · 22
          </Text>
          <Text variant="heading-m" style={{ color: tokens.text1, marginTop: 6 }}>
            Heading M · 18
          </Text>
          <Text variant="body-l" style={{ color: tokens.text1, marginTop: 6 }}>
            Body L · 17 — Maintien des acquis en sessions de deux minutes.
          </Text>
          <Text variant="body" style={{ color: tokens.text2, marginTop: 6 }}>
            Body · 15.5 — Stéphane était parti sur du néomorphisme.
          </Text>
          <Text variant="caption" style={{ color: tokens.text2, marginTop: 6 }}>
            Caption · 13
          </Text>
          <Text variant="micro" style={{ color: tokens.text3, marginTop: 6 }}>
            Micro · 11.5
          </Text>
          <Text
            variant="display-l"
            tabular
            style={{ color: tokens.text1, marginTop: 12 }}
          >
            0123456789
          </Text>
          <Text variant="caption" style={{ color: tokens.text3 }}>
            Tabular figures
          </Text>
        </Section>

        {/* Buttons */}
        <Section label="Buttons" tokens={tokens}>
          <View style={{ gap: 10 }}>
            <Button label="Primary · 56" block onPress={() => {}} />
            <Button label="Secondary · 56" variant="secondary" block onPress={() => {}} />
            <Button label="Ghost · 56" variant="ghost" block onPress={() => {}} />
            <Button label="Danger · 56" variant="danger" block onPress={() => {}} />
            <View style={{ flexDirection: 'row', gap: 10, flexWrap: 'wrap' }}>
              <Button label="Sm" size="sm" onPress={() => {}} />
              <Button label="Sm Sec" size="sm" variant="secondary" onPress={() => {}} />
              <Button label="Disabled" disabled onPress={() => {}} />
            </View>
          </View>
        </Section>

        {/* Inputs */}
        <Section label="Input" tokens={tokens}>
          <Input
            label="Email"
            placeholder="capitaine.vasseur@sdis93.fr"
            help="Identifiant SDIS"
            keyboardType="email-address"
            autoCapitalize="none"
          />
          <View style={{ height: 12 }} />
          <Input placeholder="Recherche…" />
        </Section>

        {/* Cards */}
        <Section label="Card · base + neo" tokens={tokens}>
          <Card>
            <Text variant="micro" style={{ color: tokens.accent }}>
              Aujourd'hui
            </Text>
            <Text
              variant="heading-m"
              style={{ color: tokens.text1, marginTop: 6 }}
            >
              Œdème aigu du poumon
            </Text>
            <Text
              variant="caption"
              style={{ color: tokens.text2, marginTop: 4 }}
            >
              Deux minutes. Quatre questions.
            </Text>
          </Card>
          <View style={{ height: 12 }} />
          <Card surface="surface-2">
            <Text variant="body" style={{ color: tokens.text1 }}>
              Surface 2
            </Text>
          </Card>
        </Section>

        {/* List rows */}
        <Section label="List rows" tokens={tokens} flush>
          <Card padding={0} radius={14}>
            <ListRow
              leading={<House size={22} weight="thin" color={tokens.text2} />}
              main="Notifications"
              sub="Pendant la garde uniquement"
              trailingLabel="Activé"
            />
            <ListRow
              leading={<Bell size={22} weight="thin" color={tokens.text2} />}
              main="Rappels quotidiens"
              sub="20:30 — pause active"
              trailingLabel="20:30"
            />
            <ListRow
              leading={<Gear size={22} weight="thin" color={tokens.text2} />}
              main="Personnalisation barre"
              divider={false}
            />
          </Card>
        </Section>

        {/* Segmented + Pills + Tags */}
        <Section label="Segmented · Pills · Tags" tokens={tokens}>
          <Segmented
            value={seg}
            onChange={setSeg}
            options={[
              { value: 'cours', label: 'Cours' },
              { value: 'qcm', label: 'QCM' },
              { value: 'video', label: 'Vidéo' },
            ]}
          />
          <View style={{ height: 16 }} />
          <View
            style={{ flexDirection: 'row', gap: 8, flexWrap: 'wrap' }}
          >
            <Pill label="Cours · 4 min" />
            <Pill label="QCM · 4 q" tone="accent" />
            <Pill label="Vidéo · 1:40" />
          </View>
          <View style={{ height: 16 }} />
          <View
            style={{ flexDirection: 'row', gap: 8, flexWrap: 'wrap' }}
          >
            <Tag label="Secourisme" />
            <Tag label="Acquis" tone="success" />
            <Tag label="À revoir" tone="warning" />
            <Tag label="Retenu" tone="accent" />
          </View>
        </Section>

        {/* Progress rings */}
        <Section label="Progress ring · 3 sizes" tokens={tokens}>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              gap: 24,
            }}
          >
            <ProgressRing value={47} size={40} showLabel={false} />
            <ProgressRing value={61} size={56} />
            <ProgressRing value={72} size={84} />
          </View>
        </Section>
      </ScrollView>
    </SafeAreaView>
  );
}

function Section({
  label,
  tokens,
  flush,
  children,
}: {
  label: string;
  tokens: ReturnType<typeof usePalette>['tokens'];
  flush?: boolean;
  children: React.ReactNode;
}) {
  return (
    <View style={{ marginTop: 32 }}>
      <Text
        variant="micro"
        style={{ color: tokens.text3, marginBottom: 12 }}
      >
        {label}
      </Text>
      <View style={flush ? undefined : { paddingTop: 4 }}>{children}</View>
    </View>
  );
}
