# Onboarding image generation prompts

Three hero photographs for the onboarding flow — Screens 02, 03 and 04
(`value-prop-1.tsx`, `value-prop-2.tsx`, `value-prop-3.tsx`).

These replace the placeholder Unsplash URLs currently in the screens. Each
image must:

- Be **portrait, 9:19.5 (iPhone full-bleed)** at minimum 1170 × 2532 px.
- Read clearly with a **dark gradient covering the bottom 60 %** (legibility
  scrim — already applied by `PhotoStage`'s `bottomScrim` prop), so the
  bottom of the photo can be quite bright; the *top half* is what carries
  the visual.
- Hold a **single accent point** in the upper third of the frame where the
  callout chip lands (bottom-right corner of the chip is the dot).
- Match the case-study tone — French métier, BSPP-grade professionalism,
  available light, restrained processing. **No HDR. No clarity slider. No
  stock-photo gloss. No people smiling at the camera.**

Visual reference for the overall aesthetic: working Paris BSPP / SDIS
93 firefighters in service, photographed by a documentary photographer
(think Christophe Petit-Tesson or Ed Alcock at *Le Monde*), not a brand
campaign.

Aspect-ratio token for prompt builders: `--ar 9:19` (Midjourney) or
`size: 1024x1792` (DALL·E 3) or `aspect_ratio: 9:19` for Imagen / Flux /
SDXL portrait.

---

## Image 01 — Screen 02 · "Reste opérationnel, chaque jour"

**Concept.** Macro / medium-close on a French firefighter's ARI
(Appareil Respiratoire Isolant — SCBA breathing apparatus) just before
deployment. The 6.8 L composite cylinder occupies the upper third where
the callout `ARI · 6,8 L` will sit. Quiet, contemplative readiness — not
action.

### Prompt

```
Documentary photograph, portrait orientation 9:19.5, of a French sapeur-
pompier's ARI breathing apparatus mounted on a wooden bench inside a
working CSP (centre de secours principal). Tight composition: 6.8-litre
composite air cylinder vertical in the upper-left third of the frame,
black mask coiled beside it, regulator and harness straps in the lower
two-thirds. Faded indigo turnout coat (veste de feu) blurred in the
background. Hard available light from a single high window — long shadows,
deep blacks, no fill. Color palette: matte charcoal, faded indigo, warm
gunmetal, single accent of the cylinder valve in red. Slightly
desaturated, fine 35mm film grain. Shot on Leica M with a 50mm Summilux
at f/2.8. The bottom third of the frame is dark — empty bench surface
in shadow, suitable for white type overlay. No people, no flames, no
motion blur, no smoke. Métier aesthetic — Atelier Quinconce, BSPP-grade,
documentary not commercial.

--ar 9:19 --style raw --no people, faces, smile, fire, flames, smoke, HDR,
oversaturation, glossy stock photo, lens flare, composite render, drone
shot, watermark, text
```

**Where the callout sits.** Top-right at ~16 % from top, ~38 % from left.
The cylinder valve should be approximately at the dot's position, with
the line extending right.

---

## Image 02 — Screen 03 · "Tout votre métier, en 2 min par jour"

**Concept.** Macro of a mechanical chronograph face — a working
captain's wristwatch, not a luxury piece. The 2:00 mark is prominent, the
sub-dial reads "session". Time as material, not as ornament. The HTML
caption was literal: *« Macro de chronographe, blueprint dense. Le temps
comme matière. »*

### Prompt

```
Documentary macro photograph, portrait orientation 9:19.5, of a vintage
mechanical chronograph wristwatch on a worn brushed-steel surface. Sub-
dial at the 9 o'clock position visible, second hand frozen at the 12,
crown and pushers on the right side of the case. Brushed-steel bezel,
matte black dial, white indices and hands with patina, a single red
chronograph hand. Composition: watch face fills the upper half of the
frame, the 2:00 / 14:00 marker positioned at roughly one-third from the
top. Lower half: out-of-focus brushed steel surface fading to deep black,
intentionally underexposed for legibility of overlay text. Lighting:
single hard top-light, no fill, deep specular highlights along the bezel
edges. Color palette: matte black dial, gunmetal grey case, brass-tinted
indices, the one red chronograph hand the only chromatic accent. Slight
35mm film grain. Shot on Hasselblad H6D with a 120mm macro at f/4. No
luxury watch markings, no Rolex / Omega branding, utilitarian
chronograph in the style of a Sinn 156 or Tutima Military.

--ar 9:19 --style raw --no luxury, gold, diamond, branding, watermark,
text, lens flare, HDR, oversaturation, oversharpen, composite render,
desktop, computer, smartphone, smartwatch, digital display
```

**Where the callout sits.** Top-right at ~30 % from top, ~36 % from left.
The 2:00 indice on the dial should be approximately at the dot's position.

---

## Image 03 — Screen 04 · "Suivez vos acquis comme jamais"

**Concept.** A night training scene — a French firefighter intervention
at night, photographed quietly. Not action, not heroism. The HTML caption
was *« Manœuvre de nuit. La courbe est à vous, pas un classement
public. »* — the photograph mirrors that tone.

### Prompt

```
Documentary photograph, portrait orientation 9:19.5, of a French sapeur-
pompier (BSPP / SDIS service uniform — dark navy turnout coat with
yellow / silver retroreflective bands) walking away from camera through
a wet courtyard at night. The figure is small in frame, occupying maybe
a fifth of the height, positioned in the upper-right third. Background:
brick fire-station wall on the left, cobblestones reflecting puddled
water, the rear of a red FPT (fourgon-pompe-tonne) just visible at the
left edge. Available light only — sodium-vapour lamp from above casting
warm orange highlights on wet stone, cool blue ambient from a vehicle
emergency-strobe somewhere off-frame. Heavy atmosphere, faint mist. The
bottom 60 % of the frame is dark cobblestone in shadow, intentionally
underexposed for white type overlay. Color palette: deep navy, sodium
orange highlight on rim of helmet, BSPP gold accent on helmet crest,
desaturated wet-stone grey. Shot on Leica SL2 with a 35mm Summilux at
f/1.4, ISO 3200, shallow depth of field with the figure slightly soft.
Mood: quiet competence, end of garde, "night training" — long service,
not heroism. Real working pro, no posing.

--ar 9:19 --style raw --no fire, flames, smoke, action shot, hero pose,
American firefighter uniform, NFPA gear, motion blur, lens flare, HDR,
neon, oversaturation, smile, face visible, watermark, text
```

**Where the callout sits.** Top-right at ~22 % from top, ~42 % from left.
The figure's helmet should be approximately at the dot's position.

---

## Wiring

Once you have the three images:

1. Drop them into `assets/onboarding/` as `value-prop-1.jpg`,
   `value-prop-2.jpg`, `value-prop-3.jpg` — JPEG quality 85, sRGB,
   no metadata.
2. Replace each `source={{ uri: 'https://images.unsplash.com/...' }}` in
   the corresponding screen with `source={require('@/assets/onboarding/value-prop-N.jpg')}`.
3. The `bottomScrim` prop on `PhotoStage` already handles legibility, so
   no further darkening is needed.

## Notes for prompt iteration

If the first generation comes back too "Hollywood firefighter" (helmets
oversized, action poses, flames), the negative prompt block usually
fixes it on the second pass. The biggest tell of a stock-photo gone wrong
is **a person looking at camera** — keep `face visible, smile, posing`
in the negative list throughout.

If the chronograph image keeps coming back as a Rolex Submariner,
explicitly steer with **« in the style of a Sinn 156, Tutima Military,
or Damasko DK10 »** — these are the actual utilitarian chronographs a
French capitaine would own.

For the night training image, the BSPP retroreflective banding is
specific (yellow + silver, not the American single-stripe yellow).
Adding **« European turnout coat with double yellow + silver
reflective bands »** locks the silhouette.
