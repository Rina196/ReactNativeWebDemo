export const colors = {
  bg: '#0D0F14',
  surface: '#161921',
  surface2: '#1E222D',
  border: '#2A2F3D',
  accent: '#5B8DEF',
  accentSoft: 'rgba(91,141,239,0.12)',
  purple: '#7C3AED',
  purpleSoft: 'rgba(124,58,237,0.12)',
  green: '#22C55E',
  greenSoft: 'rgba(34,197,94,0.12)',
  red: '#EF4444',
  redSoft: 'rgba(239,68,68,0.12)',
  amber: '#F59E0B',
  amberSoft: 'rgba(245,158,11,0.12)',
  text: '#F0F4FF',
  muted: '#8B93A8',
  dimmed: '#4A5168',
};

export const spacing = {
  xs: 4, sm: 8, md: 12, lg: 16, xl: 20, xxl: 28,
};

export const radius = {
  sm: 8, md: 12, lg: 16, xl: 24, full: 999,
};

export const typography = {
  h1: { fontSize: 28, fontWeight: '700', letterSpacing: -0.8, color: colors.text },
  h2: { fontSize: 22, fontWeight: '700', letterSpacing: -0.5, color: colors.text },
  h3: { fontSize: 17, fontWeight: '600', letterSpacing: -0.3, color: colors.text },
  body: { fontSize: 14, fontWeight: '400', color: colors.muted, lineHeight: 20 },
  label: { fontSize: 11, fontWeight: '600', letterSpacing: 0.8, textTransform: 'uppercase', color: colors.muted },
  mono: { fontFamily: 'Courier New', fontWeight: '600', color: colors.text },
};
