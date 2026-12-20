/**
 * IvanTechPocket theme.
 *
 * Phase 1 uses React Native StyleSheet with this shared theme instead of
 * NativeWind: fewer moving parts in CI while the skeleton is validated.
 * The tokens mirror the ivantechcoach.com identity (dark navy + teal accent)
 * so a later NativeWind migration is a mechanical mapping, not a redesign.
 */
export const theme = {
  colors: {
    background: '#0B1220',
    surface: '#131E33',
    surfaceMuted: '#1B2A45',
    text: '#F4F7FB',
    textMuted: '#B9C6DA',
    accent: '#2DD4BF',
    accentText: '#06231F',
    warning: '#FBBF24',
    border: '#2A3B5C',
  },
  spacing: { xs: 6, sm: 10, md: 16, lg: 24, xl: 32 },
  radius: { sm: 10, md: 16, lg: 22 },
  fontSize: { body: 17, small: 15, title: 30, heading: 21 },
  /** Minimum touch target height — accessibility first, large buttons. */
  touchTarget: 56,
} as const;
