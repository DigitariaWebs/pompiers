import { useRouter } from 'expo-router';
import {
  ChartBar,
  DotsSixVertical,
  House,
  ListBullets,
  SquaresFour,
  User,
} from 'phosphor-react-native';
import { Pressable, ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Card } from '@/components/primitives/Card';
import { Text } from '@/components/primitives/Text';
import { usePalette } from '@/lib/PaletteProvider';
import {
  TAB_SLOT_OPTIONS,
  type CustomTabSlot,
  useTabBarSlot,
} from '@/lib/TabBarSlotProvider';

/** Screen 35 — Personnaliser le tab bar. */
export default function TabBarPersonalization() {
  const { tokens } = usePalette();
  const router = useRouter();
  const { slot, setSlot } = useTabBarSlot();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: tokens.base }} edges={['top', 'bottom']}>
      <ScrollView contentContainerStyle={{ paddingBottom: 32 }}>
        <View style={{ paddingHorizontal: 20, paddingTop: 8 }}>
          <Pressable onPress={() => router.back()}>
            <Text variant="caption" style={{ color: tokens.text2 }}>← Paramètres</Text>
          </Pressable>
        </View>
        <View style={{ paddingHorizontal: 20, paddingBottom: 12 }}>
          <Text variant="display-l" style={{ color: tokens.text1, fontSize: 28 }}>
            Votre 3ᵉ bouton.
          </Text>
          <Text variant="caption" style={{ color: tokens.text2, marginTop: 8, maxWidth: 320 }}>
            Le 3ᵉ emplacement de la barre est libre. Mettez-y l'écran que vous ouvrez le plus.
          </Text>
        </View>

        <SectionHeader>Barre actuelle</SectionHeader>
        <Card padding={0} radius={16} style={{ marginHorizontal: 20 }}>
          <DragRow grip Icon={House} name="Accueil" slotLabel="slot 1" />
          <DragRow grip Icon={SquaresFour} name="Explorer" slotLabel="slot 2" />
          <DragRow
            highlighted
            grip
            Icon={ListBullets}
            name={slot.label}
            sub="5 questions ciblées"
            slotLabel="slot libre"
          />
          <DragRow grip Icon={ChartBar} name="Stats" slotLabel="slot 4" />
          <DragRow grip Icon={User} name="Profil" slotLabel="slot 5" divider={false} />
        </Card>

        <SectionHeader>Suggestions pour le slot libre</SectionHeader>
        <View style={{ paddingHorizontal: 20, flexDirection: 'row', flexWrap: 'wrap', gap: 6 }}>
          {TAB_SLOT_OPTIONS.map((s) => (
            <SlotChip key={s.id} option={s} active={s.id === slot.id} onPress={() => setSlot(s)} />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function SectionHeader({ children }: { children: React.ReactNode }) {
  const { tokens } = usePalette();
  return (
    <Text variant="micro" style={{ color: tokens.text3, paddingHorizontal: 20, marginTop: 24, marginBottom: 8 }}>
      {children}
    </Text>
  );
}

function DragRow({
  Icon,
  name,
  sub,
  slotLabel,
  grip,
  highlighted,
  divider = true,
}: {
  Icon: React.ComponentType<{ size: number; color: string; weight?: 'thin' | 'regular' }>;
  name: string;
  sub?: string;
  slotLabel: string;
  grip?: boolean;
  highlighted?: boolean;
  divider?: boolean;
}) {
  const { tokens } = usePalette();
  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        gap: 14,
        paddingHorizontal: 16,
        paddingVertical: 14,
        borderBottomWidth: divider ? 1 : 0,
        borderBottomColor: tokens.hairline,
        backgroundColor: highlighted ? tokens.accentSoft : 'transparent',
      }}
    >
      {grip ? (
        <DotsSixVertical size={18} weight="thin" color={highlighted ? tokens.accent : tokens.text3} />
      ) : null}
      <View
        style={{
          width: 36,
          height: 36,
          borderRadius: 8,
          alignItems: 'center',
          justifyContent: 'center',
          borderWidth: 1,
          borderStyle: highlighted ? 'dashed' : 'solid',
          borderColor: highlighted ? tokens.accentRing : tokens.hairline,
          backgroundColor: tokens.surface2,
        }}
      >
        <Icon size={20} weight="thin" color={tokens.text1} />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={{ color: tokens.text1, fontSize: 14 }}>{name}</Text>
        {sub ? (
          <Text style={{ fontFamily: 'GeistMono_400Regular', fontSize: 10.5, color: tokens.text2, marginTop: 2 }}>
            {sub}
          </Text>
        ) : null}
      </View>
      {highlighted ? (
        <View
          style={{
            paddingHorizontal: 8,
            paddingVertical: 4,
            borderRadius: 6,
            backgroundColor: tokens.accent,
          }}
        >
          <Text variant="micro" style={{ color: '#FFF' }}>{slotLabel}</Text>
        </View>
      ) : (
        <Text variant="micro" style={{ color: tokens.text3 }}>{slotLabel}</Text>
      )}
    </View>
  );
}

function SlotChip({
  option,
  active,
  onPress,
}: {
  option: CustomTabSlot;
  active: boolean;
  onPress: () => void;
}) {
  const { tokens } = usePalette();
  return (
    <Pressable
      onPress={onPress}
      style={{
        paddingHorizontal: 9,
        paddingVertical: 5,
        borderRadius: 6,
        borderWidth: 1,
        borderColor: active ? tokens.accentRing : tokens.hairline,
        backgroundColor: active ? tokens.accentSoft : tokens.surface2,
      }}
    >
      <Text variant="micro" style={{ color: active ? tokens.accent : tokens.text2 }}>
        {option.label}
      </Text>
    </Pressable>
  );
}
