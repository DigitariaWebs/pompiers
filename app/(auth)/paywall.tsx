import { useRouter } from 'expo-router';
import { Check, Lock, X } from 'phosphor-react-native';
import { useState } from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/primitives/Button';
import { Tag } from '@/components/primitives/Tag';
import { Text } from '@/components/primitives/Text';
import { Logo } from '@/components/pompiers';
import { withAlpha } from '@/lib/color';
import { usePalette } from '@/lib/PaletteProvider';

type Plan = 'monthly' | 'yearly';

const FEATURES = [
  '36 modules opérationnels mis à jour mensuellement',
  'QCM ciblés sur vos zones de vigilance',
  'Outils métier — calculs hydrauliques, ARI, secourisme',
  'Recherche IA dans toute la base de cours',
  'Vidéos de démonstration en CNFP',
  'Suivi statistique privé — aucun classement public',
];

/**
 * Paywall — sits between onboarding and the tabs (or appears on a
 * locked feature mid-app). Two-plan toggle (mensuel / annuel), monthly
 * default per the client meeting (5 €/mois).
 */
export default function Paywall() {
  const { tokens } = usePalette();
  const router = useRouter();
  const [plan, setPlan] = useState<Plan>('monthly');

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: tokens.base }} edges={['top', 'bottom']}>
      <ScrollView contentContainerStyle={{ paddingBottom: 24 }}>
        <View style={{ paddingHorizontal: 20, paddingTop: 8, alignItems: 'flex-end' }}>
          <Pressable onPress={() => router.replace('/(tabs)')} hitSlop={12}>
            <X size={22} weight="thin" color={tokens.text2} />
          </Pressable>
        </View>

        <View style={{ alignItems: 'center', marginTop: 8 }}>
          <Logo width={84} />
        </View>

        <View style={{ paddingHorizontal: 28, paddingTop: 24 }}>
          <Text variant="micro" style={{ color: tokens.accent, textAlign: 'center' }}>
            POMPIERS PRO · ESSAI 7 JOURS
          </Text>
          <Text
            style={{
              fontFamily: 'InstrumentSerif_400Regular',
              fontSize: 36,
              lineHeight: 42,
              letterSpacing: -0.72,
              color: tokens.text1,
              textAlign: 'center',
              marginTop: 14,
            }}
          >
            Tout l'app, sans{' '}
            <Text style={{ fontFamily: 'InstrumentSerif_400Regular_Italic', color: tokens.text2, fontSize: 36, lineHeight: 42 }}>
              limite
            </Text>
            .
          </Text>
          <Text variant="caption" style={{ color: tokens.text2, textAlign: 'center', marginTop: 12, lineHeight: 20 }}>
            Sept jours offerts. Résiliation en un tap depuis l'app.
            Aucun engagement, aucun frais caché.
          </Text>
        </View>

        {/* Plan toggle */}
        <View style={{ paddingHorizontal: 20, marginTop: 24, gap: 10 }}>
          <PlanCard
            active={plan === 'yearly'}
            onPress={() => setPlan('yearly')}
            title="Annuel"
            price="48,00 €"
            period="/ an"
            sub="Soit 4,00 € / mois — économisez 20 %"
            badge="Meilleur prix"
          />
          <PlanCard
            active={plan === 'monthly'}
            onPress={() => setPlan('monthly')}
            title="Mensuel"
            price="5,00 €"
            period="/ mois"
            sub="Sans engagement, résiliable à tout moment."
          />
        </View>

        {/* Features */}
        <View
          style={{
            marginHorizontal: 20,
            marginTop: 20,
            padding: 18,
            borderRadius: 16,
            borderWidth: 1,
            borderColor: tokens.hairline,
            backgroundColor: tokens.surface1,
            gap: 10,
          }}
        >
          {FEATURES.map((f) => (
            <View key={f} style={{ flexDirection: 'row', gap: 10, alignItems: 'flex-start' }}>
              <View
                style={{
                  width: 18,
                  height: 18,
                  borderRadius: 999,
                  backgroundColor: withAlpha(tokens.accent, 0.18),
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginTop: 2,
                }}
              >
                <Check size={12} weight="bold" color={tokens.accent} />
              </View>
              <Text
                variant="body"
                style={{ flex: 1, color: tokens.text1, fontSize: 14.5, lineHeight: 20 }}
              >
                {f}
              </Text>
            </View>
          ))}
        </View>

        <View style={{ padding: 20, gap: 8 }}>
          <Button
            label="Commencer l'essai gratuit"
            block
            onPress={() => router.replace('/(tabs)')}
          />
          <Button
            label="Plus tard"
            variant="ghost"
            block
            onPress={() => router.replace('/(tabs)')}
            leading={<Lock size={14} weight="thin" color={tokens.text2} />}
          />
        </View>

        <Text
          variant="micro"
          style={{ color: tokens.text3, textAlign: 'center', paddingHorizontal: 32, lineHeight: 16 }}
        >
          Le prélèvement débute à la fin de la période d'essai.
          Conditions et politique de remboursement disponibles dans
          Paramètres → Abonnement.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

function PlanCard({
  active,
  onPress,
  title,
  price,
  period,
  sub,
  badge,
}: {
  active: boolean;
  onPress: () => void;
  title: string;
  price: string;
  period: string;
  sub: string;
  badge?: string;
}) {
  const { tokens } = usePalette();
  return (
    <Pressable
      onPress={onPress}
      style={{
        borderRadius: 16,
        borderWidth: 1.5,
        borderColor: active ? tokens.accent : tokens.hairline,
        backgroundColor: active ? tokens.accentSoft : tokens.surface1,
        padding: 16,
      }}
    >
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
        <View
          style={{
            width: 20,
            height: 20,
            borderRadius: 999,
            borderWidth: 2,
            borderColor: active ? tokens.accent : tokens.hairlineStrong,
            backgroundColor: active ? tokens.accent : 'transparent',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {active ? <Check size={12} weight="bold" color="#FFF" /> : null}
        </View>
        <Text style={{ fontFamily: 'Geist_500Medium', fontSize: 16, color: tokens.text1, flex: 1 }}>
          {title}
        </Text>
        {badge ? <Tag tone="accent" label={badge} /> : null}
      </View>
      <View style={{ flexDirection: 'row', alignItems: 'baseline', marginTop: 10, gap: 4 }}>
        <Text
          tabular
          style={{ fontFamily: 'InstrumentSerif_400Regular', fontSize: 32, lineHeight: 38, color: tokens.text1 }}
        >
          {price}
        </Text>
        <Text style={{ fontFamily: 'GeistMono_400Regular', fontSize: 14, color: tokens.text2 }}>
          {period}
        </Text>
      </View>
      <Text variant="caption" style={{ color: tokens.text2, marginTop: 4 }}>
        {sub}
      </Text>
    </Pressable>
  );
}
