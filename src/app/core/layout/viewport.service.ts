import { DOCUMENT } from '@angular/common';
import { DestroyRef, Injectable, computed, inject, signal } from '@angular/core';
import {
  DESKTOP_LANDSCAPE_BREAKPOINT,
  DESKTOP_PORTRAIT_BREAKPOINT,
  IPAD_PRO_BREAKPOINT,
  LayoutBreakpointName,
  RefinedBreakpoints,
} from './breakpoints';

/** Valores por breakpoint, con el mismo fallback que `responsiveSize` en Dart. */
export interface ResponsiveValue<T> {
  xs: T;
  sm?: T;
  md?: T;
  lg: T;
  xl?: T;
}

/**
 * Port de `core/layout/adaptive.dart`.
 *
 * El diseño original calcula tamaños como fracciones del viewport, no con media
 * queries, así que replicamos ese cálculo con signals para conservar las
 * proporciones exactas del original.
 */
@Injectable({ providedIn: 'root' })
export class ViewportService {
  private readonly document = inject(DOCUMENT);
  private readonly destroyRef = inject(DestroyRef);

  private readonly size = signal(this.readSize());

  readonly width = computed(() => this.size().width);
  readonly height = computed(() => this.size().height);

  /** ≤ 600px: teléfono. */
  readonly isMobile = computed(() => this.width() <= RefinedBreakpoints.tabletSmall);
  /** ≤ 768px: teléfono o tablet en vertical; el navbar pasa a modo drawer. */
  readonly isMobileOrTablet = computed(
    () => this.width() <= RefinedBreakpoints.tabletNormal,
  );
  readonly isDesktop = computed(() => {
    const width = this.width();
    const isLandscape = width >= this.height();
    return isLandscape
      ? width > DESKTOP_LANDSCAPE_BREAKPOINT
      : width > DESKTOP_PORTRAIT_BREAKPOINT;
  });
  readonly isSmallDesktop = computed(
    () => this.isDesktop() && this.width() < DESKTOP_LANDSCAPE_BREAKPOINT,
  );
  readonly isSmallDesktopOrIpadPro = computed(
    () =>
      this.isSmallDesktop() ||
      (this.width() > IPAD_PRO_BREAKPOINT && this.width() < 1170),
  );

  /** Breakpoint activo de la rejilla Material. */
  readonly breakpoint = computed<LayoutBreakpointName>(() => {
    const width = this.width();
    if (width >= 1920) return 'xl';
    if (width >= 1440) return 'lg';
    if (width >= 1024) return 'md';
    if (width >= 600) return 'sm';
    return 'xs';
  });

  constructor() {
    const view = this.document.defaultView;
    if (!view) {
      return;
    }

    const onResize = () => this.size.set(this.readSize());
    view.addEventListener('resize', onResize, { passive: true });
    view.addEventListener('orientationchange', onResize, { passive: true });
    this.destroyRef.onDestroy(() => {
      view.removeEventListener('resize', onResize);
      view.removeEventListener('orientationchange', onResize);
    });
  }

  /** `assignWidth(context, fraction)`. */
  assignWidth(fraction: number, additions = 0, subs = 0): number {
    return (this.width() - subs + additions) * fraction;
  }

  /** `assignHeight(context, fraction)`. */
  assignHeight(fraction: number, additions = 0, subs = 0): number {
    return (this.height() - subs + additions) * fraction;
  }

  /**
   * `responsiveSize(context, xs, lg, sm:, md:, xl:)`: resuelve el valor del
   * breakpoint activo aplicando los mismos fallbacks que la versión Dart.
   */
  responsive<T>(value: ResponsiveValue<T>): T {
    const { xs, lg } = value;
    const md = value.md ?? lg;
    const sm = value.sm ?? value.md ?? xs;
    const xl = value.xl ?? lg;

    switch (this.breakpoint()) {
      case 'xl':
        return xl;
      case 'lg':
        return lg;
      case 'md':
        return md;
      case 'sm':
        return sm;
      default:
        return xs;
    }
  }

  /** Padding lateral estándar de las páginas. */
  get sidePadding(): number {
    const fluid = this.assignWidth(0.05);
    return this.responsive({ xs: 30, lg: fluid, md: fluid });
  }

  private readSize(): { width: number; height: number } {
    const view = this.document.defaultView;
    return {
      width: view?.innerWidth ?? 1440,
      height: view?.innerHeight ?? 900,
    };
  }
}
