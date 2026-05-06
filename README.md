# Pompiers — Expo + RN translation of the case study

Production-ready scaffold of the 36-screen `Pompiers.html` design study, ported 1:1
to Expo Router + NativeWind v4 + Reanimated 4. The retained palette is
**néomorphisme modernisé (`neo`)** in dark mode; switchable at runtime via the
storybook screen for client A/B.

## Run

```bash
cd pompiers
npm install
npx expo start --ios       # or --android, --web
```

Visual entry: the splash redirects through the auth flow into the tab bar. The
`/storybook` route (no link from the main UI) renders every primitive and bespoke
component in every state, plus a palette/theme switcher.

## Scripts

| Script | What |
|---|---|
| `npm run start` | Expo dev server |
| `npm run ios` / `npm run android` | Open simulator + dev server |
| `npx tsc --noEmit` | TypeScript strict check (must pass) |
| `npx expo export --platform ios` | Production iOS bundle (smoke test) |
| `npm run lint` | ESLint via `eslint-config-expo` |

## The 36 screens

| # | Screen | Route |
|---|---|---|
| 01 | Lancement | `/splash` |
| 02 | Reste opérationnel | `/value-prop-1` |
| 03 | Deux minutes par jour | `/value-prop-2` |
| 04 | Suivez vos acquis | `/value-prop-3` |
| 05 | Création de compte | `/sign-up` |
| 06 | Connexion | `/login` |
| 07 | Identité | `/identity` |
| 08 | Affectation | `/affectation` |
| 09 | Objectif principal | `/objectif` |
| 10 | Préférences pédagogiques | `/preferences` |
| 11 | Auto-évaluation rapide | `/auto-eval` |
| 12 | Bienvenue | `/welcome` |
| 13 | Accueil | `/(tabs)` |
| 14 | Explorer | `/(tabs)/explorer` |
| 15 | QCM rapide | `/(tabs)/qcm` |
| 16 | Profil | `/(tabs)/profil` |
| 17 | Paramètres | `/settings` |
| 18 | Module — Incendie | `/module/[id]` |
| 19 | Liste de leçons | `/module/[id]/lessons` |
| 20 | Cours / fiche | `/module/[id]/cours/[lessonId]` |
| 21 | Lecteur vidéo | `/module/[id]/video/[videoId]` |
| 22 | QCM — question | `/qcm/[sessionId]` |
| 23 | QCM — bonne réponse | `/qcm/[sessionId]/correct` |
| 24 | Résultat de session | `/qcm/[sessionId]/result` |
| 25 | Série — détail | `/streak` |
| 26 | Niveaux & progression | `/levels` |
| 27 | Scénario — déblocage | `/scenario/[id]` |
| 28 | Outils — liste | `/tools` |
| 29 | Autonomie en eau | `/tools/water-autonomy` |
| 30 | Pertes de charge | `/tools/pressure-loss` |
| 31 | Recherche IA — initiale | `/search` |
| 32 | Recherche IA — résultats | `/search/results` |
| 33 | Statistiques globales | `/(tabs)/stats` |
| 34 | Stats — module | `/stats/[moduleId]` |
| 35 | Personnaliser le tab bar | `/settings/tab-bar` |
| 36 | Abonnement | `/settings/subscription` |

## Design tokens — HTML → Tailwind

CSS variables come straight from the palette blocks at the head of
`Pompiers.html`. The active set is exposed at runtime via `PaletteProvider`
(NativeWind v4's `vars()` helper).

| HTML variable | Tailwind class | TS getter |
|---|---|---|
| `--base` | `bg-base` | `tokens.base` |
| `--surface-1` / `-2` / `-3` | `bg-surface-1` … | `tokens.surface1` … |
| `--hairline`, `--hairline-strong` | `border-hairline`, `border-hairline-strong` | `tokens.hairline*` |
| `--text-1` / `-2` / `-3` | `text-text-1` … | `tokens.text1` … |
| `--accent`, `--accent-soft`, `--accent-ring` | `bg-accent`, `bg-accent-soft`, `border-accent-ring` | `tokens.accent*` |
| `--success` / `--warning` / `--danger` / `--signal` | `text-success` … | `tokens.success` … |

Type scale tokens (`tokens/type.ts`) match the HTML's `.t-*` utilities verbatim
(font, size, line-height, em-converted letter spacing). Spacing scale
(`tokens/spacing.ts`) is `4 / 8 / 12 / 16 / 20 / 24 / 32 / 48 / 64` mapped to
`s-1 … s-16`. Radii are `8 / 12 / 14 / 16 / 18 / 20 / 999` mapped to
`r-sm … r-2xl, r-full`.

## Project structure

```
app/                    Expo Router file-based routes
  (auth)/               Onboarding (12 screens) + splash redirect
  (tabs)/               Home / Explorer / QCM / Stats / Profil
  module/[id]/          Module detail · lessons · cours · video
  qcm/[sessionId]/      Question · correct · result
  scenario/[id]
  tools/, search/, stats/[moduleId], settings/, streak, levels
components/
  primitives/           Text, Button, Input, Card, ListRow, Segmented, Pill, Tag, ProgressRing
  pompiers/             ModuleVignette, StreakOrb, QcmOption, AiSearchField, TabBar, Callout, BlueprintGrid, PhotoStage
  illustrations/        ModuleIllustration (one component, switches by name)
hooks/                  useAppFonts, useColorScheme
lib/                    PaletteProvider, TabBarSlotProvider, color helpers
tokens/                 palettes, type, spacing
```

## Deviations from the spec

These are the places the RN translation diverges from `Pompiers.html`. Each is
deliberate, not a regression — flagged so you can decide whether to bring them
back to 1:1 in a follow-up pass.

1. **Expo SDK 55 / React 19.2 / RN 0.83** — matches the spec.
2. **Reanimated 4.2.1** (spec asked for v3). SDK 55 ships v4 with
   `react-native-worklets/plugin`; the Feb-2026 NativeWind incompat the spec
   anticipated has since been resolved upstream (proven by clean bundle).
3. **`mix-blend-mode: overlay`** on the Button glass highlight has no RN
   equivalent — using a straight blend with the same gradient stops.
4. **`box-shadow inset` (multi-layer néomorphisme)** can't be rendered in RN.
   Cards/Buttons fake the inner ring with two 1-px absolute Views at top
   (white ~5%) and bottom (black ~45%), plus an outer drop shadow.
5. **Photo-stage backgrounds** use the Unsplash URLs from `screens.js` directly
   via `expo-image`. Production would self-host or license. Backdrop-blur on
   callout chips uses `expo-blur` — exact on iOS, approximate on Android.
6. **Bespoke technical illustrations** (helmet F1 exploded view, ARI
   cross-section, chronograph face, lance/division, raccord 65, hazmat suit,
   defibrillator, scenario unlock map) are placeholdered by
   `ModuleIllustration` — simplified geometric SVGs that read distinctly per
   module but are not 1:1 redraws. Treat as a design-with-illustrator sprint.
7. **Tab-bar drag-and-drop** (Screen 35) is rendered statically; the slot 3
   selection is wired via `TabBarSlotProvider`, but the actual drag interaction
   is a follow-up (would need `react-native-draggable-flatlist` or
   `reanimated`-backed gesture handlers).
8. **Spider/radar SVG** (Screen 33) ports the math from `screens.js` verbatim
   and renders correctly. The 12-week regularity bars are static fixtures.
9. **`expo-router` typed routes** were disabled (`experiments.typedRoutes:
   false`) because all 36 routes resolve at build time but `tsc` can't see the
   generated map. Re-enabling means `Href`-typing every navigation call.
10. **AsyncStorage persistence** is not wired for `TabBarSlotProvider` — slot
    selection resets on app reload. Drop in `@react-native-async-storage` and
    a `useEffect` to persist when needed.
11. **Slider in auto-eval (Screen 11)** is implemented from scratch with
    `PanResponder` rather than `@react-native-community/slider`. Functional but
    rougher than the native control would be.
12. **Animations**: ProgressRing has a 240ms ease-out cubic mount fill (per
    spec). StreakOrb uses static glow + shadow rather than a pulse — fine for
    first cut. QCM state-drop is the default React state transition. None of
    the spec's "no bouncy springs" rules are violated.

## Hard product rules honoured

- Module vignette is **square (1:1)** with a full-width Cours / QCM / Vidéo
  segmented row at the bottom (NOT pills).
- Tab bar has 5 slots; slot 3 is user-customizable through
  `TabBarSlotProvider` and Screen 35.
- Streak indicator is the 42-px ember orb with radial gradient + halo.
- AI search field is iOS-Mail-style with an `IA` trailing tag — not a chat UI.
- Dark mode primary, light mode mandatory but secondary.
- Subscription = €5/mois with a frictionless cancel button on Screen 36.
- Push notifications use standard permissions only (no surcharge système).
- Phosphor `thin` weight throughout. No `Ionicons`/`MaterialIcons`/etc.
- No third-party UI library — only NativeWind + custom primitives.

## Persona / voice

The implementation honours Capitaine Marin Vasseur (42, CSP Aubervilliers,
SDIS 93). All copy is verbatim French from `Pompiers.html` / `screens.js`. No
diminutives, no condescension, no "Bravo !", no confetti.
