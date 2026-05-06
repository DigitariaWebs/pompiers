import { Stack } from 'expo-router';

/**
 * Auth / onboarding layout — horizontal slide between value-props with
 * the iOS-native back-swipe gesture enabled. Reads as a pager.
 */
export default function AuthLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
        animationDuration: 280,
        gestureEnabled: true,
        contentStyle: { backgroundColor: 'transparent' },
      }}
    >
      {/* Splash redirect — fade-in only; no slide gesture. */}
      <Stack.Screen name="splash" options={{ animation: 'fade', gestureEnabled: false }} />
    </Stack>
  );
}
