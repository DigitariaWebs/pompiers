import { Stack } from 'expo-router';

/**
 * Tabs layout — uses a Stack with a custom TabBar rendered inside each screen
 * (the design's tab bar is bespoke; using Expo Router's react-navigation Tabs
 * would force us to fight a default tab bar we'd just hide).
 */
export default function TabsLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        animation: 'fade',
        contentStyle: { backgroundColor: 'transparent' },
      }}
    />
  );
}
