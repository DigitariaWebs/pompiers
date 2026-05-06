import { createContext, type PropsWithChildren, useContext, useState } from 'react';

export type CustomTabSlot = {
  id: string;
  label: string;
  /** Phosphor icon name string — components resolve at render time. */
  icon: 'qcm' | 'tools' | 'search' | 'video' | 'streak' | 'quest' | 'medal';
  /** Route to navigate to when tapped. */
  route: string;
};

export const TAB_SLOT_OPTIONS: CustomTabSlot[] = [
  { id: 'qcm', label: 'QCM rapide', icon: 'qcm', route: '/(tabs)/qcm' },
  { id: 'tools', label: 'Outils', icon: 'tools', route: '/tools' },
  { id: 'search', label: 'Recherche', icon: 'search', route: '/search' },
  { id: 'quest', label: 'Quêtes', icon: 'quest', route: '/quest' },
  { id: 'streak', label: 'Série', icon: 'streak', route: '/streak' },
  { id: 'medal', label: 'Insignes', icon: 'medal', route: '/achievements' },
];

type Ctx = {
  slot: CustomTabSlot;
  setSlot: (s: CustomTabSlot) => void;
};

const TabBarSlotContext = createContext<Ctx | null>(null);

export function TabBarSlotProvider({ children }: PropsWithChildren) {
  const [slot, setSlot] = useState<CustomTabSlot>(TAB_SLOT_OPTIONS[0]);
  return (
    <TabBarSlotContext.Provider value={{ slot, setSlot }}>
      {children}
    </TabBarSlotContext.Provider>
  );
}

export function useTabBarSlot() {
  const ctx = useContext(TabBarSlotContext);
  if (!ctx) throw new Error('useTabBarSlot must be inside <TabBarSlotProvider>');
  return ctx;
}
