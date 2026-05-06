/**
 * Spacing + radius scale — taken from the spec (also matches the HTML padding/gap values).
 */

export const spacing = {
  's-1': 4,
  's-2': 8,
  's-3': 12,
  's-4': 16,
  's-5': 20,
  's-6': 24,
  's-8': 32,
  's-12': 48,
  's-16': 64,
} as const;

export const radius = {
  'r-sm': 8,
  'r-md': 12,
  'r-card': 14,
  'r-lg': 16,
  'r-xl': 18,
  'r-2xl': 20,
  'r-full': 999,
} as const;
