import { useRouter } from 'expo-router';
import { At, CreditCard } from 'phosphor-react-native';
import { Pressable, ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/primitives/Button';
import { Card } from '@/components/primitives/Card';
import { ListRow } from '@/components/primitives/ListRow';
import { Text } from '@/components/primitives/Text';
import { usePalette } from '@/lib/PaletteProvider';

const INVOICES = [
  ['Avril 2026', 'Payée le 24/04'],
  ['Mars 2026', 'Payée le 24/03'],
  ['Février 2026', 'Payée le 24/02'],
  ['Janvier 2026', 'Payée le 24/01'],
];

/** Screen 36 — Abonnement. */
export default function Subscription() {
  const { tokens } = usePalette();
  const router = useRouter();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: tokens.base }} edges={['top', 'bottom']}>
      <ScrollView contentContainerStyle={{ paddingBottom: 32 }}>
        <View style={{ paddingHorizontal: 20, paddingTop: 8 }}>
          <Pressable onPress={() => router.back()}>
            <Text variant="caption" style={{ color: tokens.text2 }}>← Paramètres</Text>
          </Pressable>
        </View>

        <View style={{ paddingHorizontal: 20, paddingTop: 4 }}>
          <Text variant="micro" style={{ color: tokens.accent }}>Pompiers Pro</Text>
          <Text
            tabular
            style={{
              fontFamily: 'InstrumentSerif_400Regular',
              fontSize: 48,
              lineHeight: 56,
              letterSpacing: -1.4,
              color: tokens.text1,
              marginTop: 8,
            }}
          >
            5,00 €
            <Text style={{ fontSize: 18, color: tokens.text2, fontFamily: 'GeistMono_400Regular', marginLeft: 8 }}>
              / mois
            </Text>
          </Text>
          <Text variant="caption" style={{ color: tokens.text2, marginTop: 10, maxWidth: 320 }}>
            Renouvellement le 24 mai 2026. Sans engagement, résiliable à tout moment depuis cet écran.
          </Text>
        </View>

        <Card padding={0} radius={16} style={{ marginHorizontal: 20, marginTop: 16 }}>
          <ListRow
            leading={<CreditCard size={20} weight="thin" color={tokens.text2} />}
            main="Visa · finissant en 4291"
          />
          <ListRow
            leading={<At size={20} weight="thin" color={tokens.text2} />}
            main="Reçus envoyés à"
            trailingLabel="m.vasseur@…"
            divider={false}
          />
        </Card>

        <Text variant="micro" style={{ color: tokens.text3, paddingHorizontal: 20, marginTop: 24, marginBottom: 8 }}>
          Factures
        </Text>
        <Card padding={0} radius={16} style={{ marginHorizontal: 20 }}>
          {INVOICES.map(([label, paid], i, arr) => (
            <View
              key={label}
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
                paddingHorizontal: 16,
                paddingVertical: 14,
                borderBottomWidth: i === arr.length - 1 ? 0 : 1,
                borderBottomColor: tokens.hairline,
              }}
            >
              <View>
                <Text style={{ color: tokens.text1, fontSize: 14 }}>{label}</Text>
                <Text variant="caption" style={{ color: tokens.text3, marginTop: 2 }}>{paid}</Text>
              </View>
              <Text tabular style={{ color: tokens.text1, fontFamily: 'GeistMono_400Regular' }}>5,00 €</Text>
            </View>
          ))}
        </Card>

        <View style={{ padding: 24, gap: 8 }}>
          <Button label="Mettre en pause" variant="secondary" block onPress={() => {}} />
          <Button label="Annuler l'abonnement" variant="danger" block onPress={() => {}} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
