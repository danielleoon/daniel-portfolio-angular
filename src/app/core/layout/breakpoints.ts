/**
 * Breakpoints portados de las dos librerías que usaba el proyecto Flutter:
 * `responsive_builder` (RefinedBreakpoints) y `layout` (rejilla Material).
 */
export const RefinedBreakpoints = {
  mobileSmall: 320,
  mobileNormal: 375,
  mobileLarge: 414,
  mobileExtraLarge: 480,
  tabletSmall: 600,
  tabletNormal: 768,
  tabletLarge: 850,
  desktopSmall: 950,
  desktopNormal: 1920,
  desktopLarge: 3840,
} as const;

/** Cortes de la rejilla Material usados por `responsiveSize`. */
export const LayoutBreakpoints = {
  xs: 0,
  sm: 600,
  md: 1024,
  lg: 1440,
  xl: 1920,
} as const;

export type LayoutBreakpointName = keyof typeof LayoutBreakpoints;

export const DESKTOP_PORTRAIT_BREAKPOINT = 700;
export const DESKTOP_LANDSCAPE_BREAKPOINT = 1000;
export const IPAD_PRO_BREAKPOINT = 1000;
