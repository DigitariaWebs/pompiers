import Svg, { Circle, Line, Path, Rect } from 'react-native-svg';

import { usePalette } from '@/lib/PaletteProvider';

export type ModuleName =
  | 'Secourisme'
  | 'Secourisme — Détresse respiratoire'
  | 'Incendie'
  | 'Incendie urbain'
  | 'Risque routier'
  | 'Hydraulique'
  | 'Risque chimique'
  | 'Sauvetage'
  | 'Sauvetage déblaiement'
  | 'Feux de forêt'
  | 'NRBC';

export type ModuleIllustrationProps = {
  name: ModuleName | string;
  /** Stroke colour. Defaults to text-2 — accent stripe added inside. */
  size?: number;
};

/**
 * Geometric placeholder illustrations for module covers and vignettes.
 *
 * NOTE — DEVIATION: the brief specs bespoke technical illustrations
 * (helmet F1, ARI cross-section, lance/division, raccord 65, hazmat suit, etc.).
 * This component renders simplified geometric icons instead — a structural
 * placeholder pending an illustration sprint with the designer.
 */
export function ModuleIllustration({ name }: ModuleIllustrationProps) {
  const { tokens } = usePalette();

  const stroke = tokens.text2;
  const accent = tokens.accent;

  switch (name) {
    case 'Secourisme':
    case 'Secourisme — Détresse respiratoire':
      return (
        <Svg viewBox="0 0 100 100" width="100%" height="100%">
          <Rect x="38" y="20" width="24" height="60" stroke={stroke} strokeWidth="1.6" fill="none" />
          <Rect x="20" y="38" width="60" height="24" stroke={accent} strokeWidth="1.6" fill="none" />
          <Circle cx="50" cy="50" r="3" fill={accent} />
        </Svg>
      );

    case 'Incendie':
    case 'Incendie urbain':
      return (
        <Svg viewBox="0 0 100 100" width="100%" height="100%">
          <Path
            d="M50 14 C42 30 32 38 32 56 C32 74 40 86 50 86 C60 86 68 74 68 56 C68 44 62 38 56 30 C56 38 52 44 50 50 C48 44 46 36 50 14 Z"
            stroke={stroke}
            strokeWidth="1.6"
            fill="none"
          />
          <Path d="M50 50 C46 56 44 62 46 70 C48 76 52 76 54 70 C56 64 54 58 50 50 Z" stroke={accent} strokeWidth="1.4" fill="none" />
        </Svg>
      );

    case 'Risque routier':
      return (
        <Svg viewBox="0 0 100 100" width="100%" height="100%">
          <Path
            d="M16 60 L24 44 L76 44 L84 60 L84 72 L74 72 L74 76 L60 76 L60 72 L40 72 L40 76 L26 76 L26 72 L16 72 Z"
            stroke={stroke}
            strokeWidth="1.6"
            fill="none"
          />
          <Circle cx="32" cy="68" r="6" stroke={stroke} strokeWidth="1.5" fill="none" />
          <Circle cx="68" cy="68" r="6" stroke={stroke} strokeWidth="1.5" fill="none" />
          <Line x1="22" y1="84" x2="78" y2="84" stroke={accent} strokeWidth="1.5" strokeDasharray="3 3" />
        </Svg>
      );

    case 'Hydraulique':
      return (
        <Svg viewBox="0 0 100 100" width="100%" height="100%">
          <Path
            d="M14 50 C22 50 22 40 30 40 C38 40 38 60 46 60 C54 60 54 50 62 50 L74 50"
            stroke={stroke}
            strokeWidth="1.8"
            fill="none"
            strokeLinecap="round"
          />
          <Rect x="74" y="42" width="14" height="16" stroke={accent} strokeWidth="1.6" fill="none" />
          <Line x1="88" y1="50" x2="92" y2="50" stroke={accent} strokeWidth="2" />
        </Svg>
      );

    case 'Risque chimique':
      return (
        <Svg viewBox="0 0 100 100" width="100%" height="100%">
          <Path d="M50 18 L84 78 L16 78 Z" stroke={stroke} strokeWidth="1.6" fill="none" />
          <Path d="M40 44 C40 56 60 56 60 44" stroke={accent} strokeWidth="1.6" fill="none" />
          <Line x1="50" y1="44" x2="50" y2="60" stroke={accent} strokeWidth="1.6" />
          <Circle cx="50" cy="68" r="2" fill={accent} />
        </Svg>
      );

    case 'Sauvetage':
    case 'Sauvetage déblaiement':
      return (
        <Svg viewBox="0 0 100 100" width="100%" height="100%">
          <Path d="M22 78 L50 22 L78 78 Z" stroke={stroke} strokeWidth="1.6" fill="none" />
          <Path d="M30 78 L70 78 L62 56 L38 56 Z" stroke={accent} strokeWidth="1.4" fill="none" />
          <Line x1="50" y1="22" x2="50" y2="56" stroke={stroke} strokeWidth="1" strokeDasharray="2 3" />
        </Svg>
      );

    case 'Feux de forêt':
      return (
        <Svg viewBox="0 0 100 100" width="100%" height="100%">
          <Path d="M28 78 L40 78 L34 64 L42 64 L36 50 L44 50 L34 36 L46 36 L34 22" stroke={stroke} strokeWidth="1.5" fill="none" />
          <Path d="M62 78 L74 78 L68 64 L76 64 L70 50 L78 50 L68 36 L80 36 L68 22" stroke={stroke} strokeWidth="1.5" fill="none" />
          <Path d="M50 84 C46 80 44 76 46 72 C48 70 52 70 54 72 C56 76 54 80 50 84 Z" fill={accent} />
        </Svg>
      );

    case 'NRBC':
      return (
        <Svg viewBox="0 0 100 100" width="100%" height="100%">
          <Circle cx="50" cy="50" r="32" stroke={stroke} strokeWidth="1.6" fill="none" />
          <Circle cx="50" cy="50" r="6" fill={accent} />
          <Path d="M50 18 L60 38 L40 38 Z" fill={stroke} />
          <Path d="M22 64 L42 64 L32 80 Z" fill={stroke} />
          <Path d="M58 64 L78 64 L68 80 Z" fill={stroke} />
        </Svg>
      );

    default:
      return (
        <Svg viewBox="0 0 100 100" width="100%" height="100%">
          <Rect x="20" y="20" width="60" height="60" stroke={stroke} strokeWidth="1.4" fill="none" />
          <Line x1="20" y1="20" x2="80" y2="80" stroke={stroke} strokeWidth="1" />
          <Line x1="80" y1="20" x2="20" y2="80" stroke={stroke} strokeWidth="1" />
        </Svg>
      );
  }
}
