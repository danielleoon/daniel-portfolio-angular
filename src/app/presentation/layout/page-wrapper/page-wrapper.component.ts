import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  OnInit,
  computed,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { Router } from '@angular/router';
import { Durations } from '../../../core/utils/animation';
import { PageTransitionStore } from '../../state/page-transition.store';
import { ThemeStore } from '../../state/theme.store';
import { LoadingSliderComponent } from '../../shared/components/loading-slider/loading-slider.component';
import { AppDrawerComponent } from '../app-drawer/app-drawer.component';
import { NavBarComponent } from '../nav-bar/nav-bar.component';
import { DotFieldComponent } from '../../shared/interactive/dot-field.component';

/**
 * Port de `PageWrapper`: el armazón común de todas las páginas.
 *
 * Reproduce las dos transiciones del original — el barrido que cubre la pantalla
 * al salir de una página y el que la descubre al entrar — además del navbar y
 * el drawer móvil.
 */
@Component({
  selector: 'app-page-wrapper',
  imports: [NavBarComponent, AppDrawerComponent, LoadingSliderComponent, DotFieldComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (ambient()) {
      <app-dot-field class="ambient" [gap]="38" [radius]="190" />
    }
    <div class="content">
      <ng-content />
    </div>

    <app-nav-bar
      [selectedRoute]="selectedRoute()"
      [selectedRouteTitle]="selectedPageName()"
      [hasSideTitle]="hasSideTitle()"
      [play]="navBarPlay()"
      [titleColor]="navColors().title"
      [selectedTitleColor]="navColors().selected"
      [appLogoColor]="navColors().logo"
      (navigate)="goTo($event)"
      (menuTap)="drawerOpen.set(true)"
    />

    <app-drawer
      [open]="drawerOpen()"
      [selectedRoute]="selectedRoute()"
      (closed)="drawerOpen.set(false)"
      (navigate)="goToFromDrawer($event)"
    />

    <app-loading-slider [play]="exiting()" [forward]="true" />

    @if (hasUnveilAnimation()) {
      <app-loading-slider [play]="true" [forward]="false" />
    } @else {
      <ng-content select="[loadingAnimation]" />
    }
  `,
  styleUrl: './page-wrapper.component.scss',
})
export class PageWrapperComponent implements OnInit {
  readonly selectedRoute = input.required<string>();
  readonly selectedPageName = input('');
  readonly hasSideTitle = input(true);
  /** `false` solo en la primera carga de la Home, que trae su propia animación. */
  readonly hasUnveilAnimation = input(true);
  readonly navBarTitleColor = input('var(--c-grey-600)');
  readonly navBarSelectedTitleColor = input('var(--c-letter)');
  readonly appLogoColor = input('var(--c-letter)');
  /** Malla de puntos fija detrás de la página, la misma estética del hero en todas las vistas. */
  readonly ambient = input(true);

  /** Se emite cuando la animación de entrada termina y la página puede animarse. */
  readonly loadingDone = output<void>();

  protected readonly drawerOpen = signal(false);

  private readonly theme = inject(ThemeStore);

  /**
   * Colores de la barra. Los proyectos traen los suyos (pensados para fondo
   * claro); en tema oscuro esos tonos se pierden, así que se usan los neutros
   * del tema, que siempre contrastan.
   */
  protected readonly navColors = computed(() =>
    this.theme.isDark()
      ? { title: 'var(--c-grey-600)', selected: 'var(--c-letter)', logo: 'var(--c-letter)' }
      : { title: this.navBarTitleColor(), selected: this.navBarSelectedTitleColor(), logo: this.appLogoColor() },
  );
  protected readonly exiting = signal(false);
  protected readonly navBarPlay = signal(false);

  private readonly router = inject(Router);
  private readonly transitions = inject(PageTransitionStore);
  private readonly destroyRef = inject(DestroyRef);
  private readonly timers = new Set<ReturnType<typeof setTimeout>>();

  constructor() {
    this.destroyRef.onDestroy(() => {
      this.timers.forEach((timer) => clearTimeout(timer));
      this.timers.clear();
    });
  }

  ngOnInit(): void {
    if (this.hasUnveilAnimation()) {
      this.after(Durations.pageSlider, () => this.finishEntrance());
    }
  }

  /** La llama la animación de bienvenida de la Home cuando termina. */
  finishEntrance(): void {
    this.navBarPlay.set(true);
    this.loadingDone.emit();
  }

  protected goTo(route: string): void {
    if (route === this.selectedRoute() || this.exiting()) {
      return;
    }

    this.exiting.set(true);
    this.after(Durations.pageSlider, () => {
      this.transitions.markNavigated();
      void this.router.navigateByUrl(route);
    });
  }

  protected goToFromDrawer(route: string): void {
    this.drawerOpen.set(false);
    this.goTo(route);
  }

  private after(delay: number, action: () => void): void {
    const timer = setTimeout(() => {
      this.timers.delete(timer);
      action();
    }, delay);
    this.timers.add(timer);
  }
}
