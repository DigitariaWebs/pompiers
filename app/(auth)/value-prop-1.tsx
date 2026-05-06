import { useRouter } from 'expo-router';
import { useRef, useState } from 'react';
import {
  Dimensions,
  type NativeScrollEvent,
  type NativeSyntheticEvent,
  ScrollView,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/primitives/Button';
import { Text } from '@/components/primitives/Text';
import { Callout, Logo, PhotoStage } from '@/components/pompiers';

import { ValuePropDots } from '@/components/auth/ValuePropDots';

const { width: WINDOW_WIDTH } = Dimensions.get('window');

type Page = {
  source: number;
  callout: { label: string; top: string; left: string; lineLength: number };
  pre: string;
  italic: string;
  post: string;
  body: string;
};

const PAGES: Page[] = [
  {
    source: require('../../assets/images/onboarding1.png'),
    callout: { label: 'ARI · 6,8 L', top: '16%', left: '38%', lineLength: 30 },
    pre: 'Reste ',
    italic: 'opérationnel',
    post: ', chaque jour.',
    body: "Le métier ne pardonne pas l'oubli. Un entraînement bref entre deux interventions vaut mieux qu'une grosse séance par mois.",
  },
  {
    source: require('../../assets/images/onboarding2.png'),
    callout: { label: 'SESSION · 2:00', top: '30%', left: '36%', lineLength: 34 },
    pre: 'Tout votre métier, en ',
    italic: '2 min',
    post: ' par jour.',
    body: "Cours, vidéos, QCM — découpés pour tenir entre une vérif' VSAV et un appel. Reprenez exactement où vous vous étiez arrêté.",
  },
  {
    source: require('../../assets/images/onboarding3.png'),
    callout: { label: 'ACQUIS · 61 %', top: '22%', left: '42%', lineLength: 30 },
    pre: 'Suivez vos acquis comme ',
    italic: 'jamais',
    post: '.',
    body: 'Pour chaque module, on identifie vos zones de vigilance. Aucun classement public, aucun trophée — juste votre courbe.',
  },
];

/**
 * Screens 02 / 03 / 04 consolidated as a single horizontal pager.
 *
 * Why not 3 separate routes: a Stack only supports swipe-BACK gestures —
 * forward navigation requires a button. A horizontal ScrollView with
 * pagingEnabled gives natural pager swipe in both directions, which is
 * the standard onboarding pattern (Instagram, Signal, Linear, etc.).
 *
 * The route URL `/value-prop-1` is preserved so Splash's redirect still
 * works without changes.
 */
export default function ValueProps() {
  const router = useRouter();
  const scrollRef = useRef<ScrollView>(null);
  const [active, setActive] = useState(0);

  const onScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const i = Math.round(e.nativeEvent.contentOffset.x / WINDOW_WIDTH);
    if (i !== active && i >= 0 && i < PAGES.length) setActive(i);
  };

  const onNext = () => {
    if (active < PAGES.length - 1) {
      scrollRef.current?.scrollTo({ x: (active + 1) * WINDOW_WIDTH, animated: true });
    } else {
      router.replace('/sign-up');
    }
  };

  return (
    <View style={{ flex: 1 }}>
      <ScrollView
        ref={scrollRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={onScroll}
        scrollEventThrottle={16}
        // Bouncing on the edges feels off for a 3-page pager — disable.
        bounces={false}
        decelerationRate="fast"
      >
        {PAGES.map((page, index) => (
          <View key={index} style={{ width: WINDOW_WIDTH, height: '100%' }}>
            <PhotoStage
              source={page.source}
              blueprintOpacity={0.35}
              bottomScrim
              topScrim={0.35}
              style={{ flex: 1 }}
            >
              <View
                style={{
                  position: 'absolute',
                  top: page.callout.top as any,
                  left: page.callout.left as any,
                }}
              >
                <Callout label={page.callout.label} lineLength={page.callout.lineLength} />
              </View>
              <SafeAreaView style={{ flex: 1 }} edges={['top', 'bottom']}>
                <View
                  style={{
                    paddingHorizontal: 28,
                    paddingTop: 16,
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                  }}
                >
                  <Text variant="micro" style={{ color: 'rgba(242,242,240,0.7)' }}>
                    {String(index + 1).padStart(2, '0')} / 03
                  </Text>
                  <Text
                    variant="micro"
                    style={{ color: 'rgba(242,242,240,0.5)' }}
                    onPress={() => router.replace('/sign-up')}
                  >
                    Passer
                  </Text>
                </View>
                <View
                  style={{ marginTop: 'auto', paddingHorizontal: 28, paddingBottom: 36 }}
                >
                  <Text
                    variant="display-xl"
                    style={{ color: '#F2F2F0', fontSize: 46, lineHeight: 54 }}
                  >
                    {page.pre}
                    <Text
                      style={{
                        fontFamily: 'InstrumentSerif_400Regular_Italic',
                        color: 'rgba(242,242,240,0.55)',
                        fontSize: 46,
                        lineHeight: 54,
                      }}
                    >
                      {page.italic}
                    </Text>
                    {page.post}
                  </Text>
                  <Text
                    variant="caption"
                    style={{
                      color: 'rgba(242,242,240,0.7)',
                      marginTop: 14,
                      fontSize: 14,
                      maxWidth: 320,
                    }}
                  >
                    {page.body}
                  </Text>
                  {/* Footer is rendered absolutely *outside* the ScrollView pages
                      so the dots and CTA don't slide along with the photo. See
                      below — keeping the per-page footer empty for spacing. */}
                  <View style={{ height: 56 }} />
                </View>
              </SafeAreaView>
            </PhotoStage>
          </View>
        ))}
      </ScrollView>

      {/* Persistent header — small logo top-center, sits over every page so
          it doesn't slide along with the pager swipe. */}
      <SafeAreaView
        edges={['top']}
        style={{ position: 'absolute', left: 0, right: 0, top: 0 }}
        pointerEvents="box-none"
      >
        <View style={{ alignItems: 'center', paddingTop: 8 }} pointerEvents="none">
          <Logo width={72} />
        </View>
      </SafeAreaView>

      {/* Persistent footer — sits over every page. Dots reflect `active` and
          "Suivant" / "Commencer" advances or finishes. */}
      <SafeAreaView
        edges={['bottom']}
        style={{ position: 'absolute', left: 0, right: 0, bottom: 0 }}
        pointerEvents="box-none"
      >
        <View
          style={{
            paddingHorizontal: 28,
            paddingBottom: 16,
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
          pointerEvents="box-none"
        >
          <ValuePropDots active={active as 0 | 1 | 2} />
          <Button
            label={active === PAGES.length - 1 ? 'Commencer' : 'Suivant'}
            onPress={onNext}
          />
        </View>
      </SafeAreaView>
    </View>
  );
}
