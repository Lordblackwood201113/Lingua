/**
 * Lingua design-system colors.
 *
 * Use these hex values when a NativeWind class is not an option:
 *   - native props like StatusBar barStyle / backgroundColor
 *   - shadow colors in StyleSheet
 *   - SVG / canvas / Skia fills
 *   - dynamic styles passed to native APIs
 *
 * For regular styling, prefer the matching NativeWind class
 * (e.g. `bg-lingua-purple`, `text-text-primary`).
 */
export const colors = {
  // Primary
  linguaPurple: "#6C4EF5",
  linguaDeepPurple: "#5B3BF6",
  linguaBlue: "#4D8BFF",
  linguaGreen: "#21C16B",

  // Semantic
  success: "#21C16B",
  warning: "#FFC800",
  streak: "#FF8A00",
  error: "#FF4D4F",
  info: "#4D8BFF",

  // Neutrals
  textPrimary: "#0D132B",
  textSecondary: "#6B7280",
  border: "#E5E7EB",
  surface: "#F6F7FB",
  background: "#FFFFFF",
} as const;

export type ColorToken = keyof typeof colors;
