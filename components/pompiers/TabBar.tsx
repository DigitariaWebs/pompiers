import { BlurView } from 'expo-blur';
import { useRouter } from 'expo-router';
import {
  ChartBar,
  House,
  ListBullets,
  MagnifyingGlass,
  Medal,
  SquaresFour,
  Target,
  Toolbox,
  TrendUp,
  User,
  VideoCamera,
} from 'phosphor-react-native';
import { type ComponentType } from 'react';
import { Pressable, View } from 'react-native';

import { Text } from '@/components/primitives/Text';
import { usePalette } from '@/lib/PaletteProvider';
import {
  type CustomTabSlot,
  useTabBarSlot,
} from '@/lib/TabBarSlotProvider';

export type TabId = 'home' | 'explorer' | 'custom' | 'stats' | 'profile' | string;

export type TabBarProps = {
  active: TabId;
};

const FIXED_TABS: {
  id: Exclude<TabId, 'custom'>;
  label: string;
  Icon: ComponentType<{ size: number; color: string; weight?: 'thin' | 'regular' }>;
  route: string;
}[] = [
  { id: 'home', label: 'Accueil', Icon: House, route: '/(tabs)' },
  { id: 'explorer', label: 'Explorer', Icon: SquaresFour, route: '/(tabs)/explorer' },
  { id: 'stats', label: 'Stats', Icon: ChartBar, route: '/(tabs)/stats' },
  { id: 'profile', label: 'Profil', Icon: User, route: '/(tabs)/profil' },
];

const SLOT_ICONS: Record<CustomTabSlot['icon'], ComponentType<{ size: number; color: string; weight?: 'thin' | 'regular' }>> = {
  qcm: ListBullets,
  tools: Toolbox,
  search: MagnifyingGlass,
  video: VideoCamera,
  streak: TrendUp,
  quest: Target,
  medal: Medal,
};

/**
 * Five-slot tab bar. Slot 3 is user-customizable per business rule.
 * Active tab tints the icon with --accent and promotes the label to text-1.
 */
export function TabBar({ active }: TabBarProps) {
  const { tokens } = usePalette();
  const { slot } = useTabBarSlot();
  const router = useRouter();
  const SlotIcon = SLOT_ICONS[slot.icon] ?? ListBullets;

  return (
    <BlurView
      tint="dark"
      intensity={40}
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 0,
        height: 86,
        borderTopWidth: 1,
        borderTopColor: tokens.hairline,
        flexDirection: 'row',
        alignItems: 'flex-start',
        paddingTop: 10,
        paddingHorizontal: 6,
        paddingBottom: 18,
        backgroundColor:
          tokens.base.startsWith('#0') || tokens.base.startsWith('#1')
            ? 'rgba(14,14,16,0.78)'
            : 'rgba(255,255,255,0.78)',
      }}
    >
      <Tab
        active={active === 'home'}
        label="Accueil"
        Icon={House}
        tokens={tokens}
        onPress={() => router.push('/(tabs)')}
      />
      <Tab
        active={active === 'explorer'}
        label="Explorer"
        Icon={SquaresFour}
        tokens={tokens}
        onPress={() => router.push('/(tabs)/explorer')}
      />
      <Tab
        active={active === 'custom' || active === slot.id}
        label={slot.label}
        Icon={SlotIcon}
        tokens={tokens}
        custom
        onPress={() => router.push(slot.route as any)}
      />
      <Tab
        active={active === 'stats'}
        label="Stats"
        Icon={ChartBar}
        tokens={tokens}
        onPress={() => router.push('/(tabs)/stats')}
      />
      <Tab
        active={active === 'profile'}
        label="Profil"
        Icon={User}
        tokens={tokens}
        onPress={() => router.push('/(tabs)/profil')}
      />
    </BlurView>
  );
}

function Tab({
  active,
  label,
  Icon,
  tokens,
  custom,
  onPress,
}: {
  active: boolean;
  label: string;
  Icon: ComponentType<{ size: number; color: string; weight?: 'thin' | 'regular' }>;
  tokens: ReturnType<typeof usePalette>['tokens'];
  custom?: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={{
        flex: 1,
        alignItems: 'center',
        gap: 4,
      }}
    >
      <Icon
        size={22}
        weight="thin"
        color={active ? tokens.accent : tokens.text3}
      />
      <Text
        style={{
          color: active ? tokens.text1 : tokens.text3,
          fontFamily: 'Geist_500Medium',
          fontSize: 11,
        }}
      >
        {label}
      </Text>
      {custom ? (
        <View
          style={{
            width: 4,
            height: 4,
            borderRadius: 999,
            backgroundColor: tokens.accent,
            marginTop: 4,
          }}
        />
      ) : null}
    </Pressable>
  );
}
