

export const palette = {
  abyss: '#071724', 
  deep: '#102A3D', 
  shelf: '#16364D',
  edge: '#24506A', 
  snow: '#F4F8FB', 
  mist: '#8FA8B9', 
  amber: '#FF8618', 
  lagoon: '#2D9DEC', 
  reef: '#37C391', 
  coral: '#EF5350', 
  ember: '#3A280E', 
} as const;

export const ink = {
  background: palette.abyss,
  surface: palette.deep,
  surfaceRaised: palette.shelf,
  hairline: palette.edge,
  primary: palette.snow,
  secondary: palette.mist,
  accent: palette.amber,
  info: palette.lagoon,
  success: palette.reef,
  danger: palette.coral,
  warmSurface: palette.ember,
} as const;

export const gap = {xxs: 4, xs: 6, sm: 10, md: 16, lg: 22, xl: 30, xxl: 40} as const;
export const corner = {sm: 10, md: 16, lg: 22, round: 999} as const;

export const glow = {
  shadowColor: ink.accent,
  shadowOpacity: 0.28,
  shadowRadius: 10,
  shadowOffset: {width: 0, height: 5},
  elevation: 6,
} as const;

export const typeScale = {
  display: 28,
  title: 24,
  heading: 20,
  body: 15,
  caption: 12,
} as const;
