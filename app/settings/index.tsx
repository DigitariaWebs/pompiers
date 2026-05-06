import { useRouter } from 'expo-router';
import {
  At,
  Bell,
  CreditCard,
  Globe,
  Lock,
  Moon,
  Question,
  SquaresFour,
  Sun,
  SunDim,
  User,
} from 'phosphor-react-native';
import { ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/primitives/Button';
import { Card } from '@/components/primitives/Card';
import { ListRow } from '@/components/primitives/ListRow';
import { Tag } from '@/components/primitives/Tag';
import { Text } from '@/components/primitives/Text';
import { type AppearanceMode, usePalette } from '@/lib/PaletteProvider';

const APPEARANCE_LABEL: Record<AppearanceMode, string> = {
  system: 'Système',
  dark: 'Sombre',
  light: 'Clair',
};

const APPEARANCE_NEXT: Record<AppearanceMode, AppearanceMode> = {
  system: 'dark',
  dark: 'light',
  light: 'system',
};

/** Screen 17 — Paramètres. */
export default function Settings() {
  const { tokens, appearance, setAppearance, theme } = usePalette();
  const router = useRouter();

  const ApparenceIcon = appearance === 'system' ? SunDim : appearance === 'dark' ? Moon : Sun;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: tokens.base }} edges={['top', 'bottom']}>
      <ScrollView contentContainerStyle={{ paddingBottom: 32 }}>
        <View style={{ paddingHorizontal: 20, paddingTop: 8, paddingBottom: 4 }}>
          <Text variant="heading-m" style={{ color: tokens.text1 }}>Paramètres</Text>
        </View>

        <Section>Compte</Section>
        <Card padding={0} radius={14} style={{ marginHorizontal: 20 }}>
          <ListRow leading={<User size={20} weight="thin" color={tokens.text2} />} main="m.vasseur@sdis93.fr" />
          <ListRow leading={<Lock size={20} weight="thin" color={tokens.text2} />} main="Mot de passe" divider={false} />
        </Card>

        <Section>Application</Section>
        <Card padding={0} radius={14} style={{ marginHorizontal: 20 }}>
          <ListRow leading={<Bell size={20} weight="thin" color={tokens.text2} />} main="Notifications" trailingLabel="Quotidiennes · 19:00" />
          <ListRow leading={<Globe size={20} weight="thin" color={tokens.text2} />} main="Langue" trailingLabel="Français" />
          <ListRow
            leading={<ApparenceIcon size={20} weight="thin" color={tokens.text2} />}
            main="Apparence"
            sub={appearance === 'system' ? `Suit le système (actuellement ${theme === 'dark' ? 'sombre' : 'clair'})` : undefined}
            trailingLabel={APPEARANCE_LABEL[appearance]}
            onPress={() => setAppearance(APPEARANCE_NEXT[appearance])}
          />
          <ListRow
            leading={<SquaresFour size={20} weight="thin" color={tokens.text2} />}
            main="Personnaliser le tab bar"
            divider={false}
            onPress={() => router.push('/settings/tab-bar')}
          />
        </Card>

        <Section>Abonnement</Section>
        <Card padding={0} radius={14} style={{ marginHorizontal: 20 }}>
          <ListRow
            leading={<Text variant="micro" style={{ color: tokens.accent }}>€</Text>}
            main="Pompiers Pro · 5,00 € / mois"
            trailing={<Tag tone="accent" label="Actif" />}
            showChevron={false}
            onPress={() => router.push('/settings/subscription')}
          />
          <ListRow leading={<CreditCard size={20} weight="thin" color={tokens.text2} />} main="Factures" divider={false} />
        </Card>

        <Section>Aide</Section>
        <Card padding={0} radius={14} style={{ marginHorizontal: 20 }}>
          <ListRow leading={<Question size={20} weight="thin" color={tokens.text2} />} main="Centre d'aide" />
          <ListRow leading={<At size={20} weight="thin" color={tokens.text2} />} main="Contacter Prépapro18" divider={false} />
        </Card>

        <View style={{ padding: 24, paddingBottom: 32 }}>
          <Button label="Se déconnecter" variant="danger" block onPress={() => router.replace('/login')} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function Section({ children }: { children: React.ReactNode }) {
  const { tokens } = usePalette();
  return (
    <Text variant="micro" style={{ color: tokens.text3, paddingHorizontal: 20, marginTop: 24, marginBottom: 8 }}>
      {children}
    </Text>
  );
}
