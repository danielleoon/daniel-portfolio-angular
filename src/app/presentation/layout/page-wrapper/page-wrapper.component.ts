import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  OnInit,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { Router } from '@angular/router';
import { Durations } from '../../../core/utils/animation';
import { PageTransitionStore } from '../../state/page-transition.store';
import { LoadingSliderComponent } from '../../shared/components/loading-slider/loading-slider.component';
import { AppDrawerComponent } from '../app-drawer/app-drawer.component';
import { NavBarComponent } from '../nav-bar/nav-bar.component';

/**
 * Port de `PageWrapper`: el armazón común de todas las páginas.
 *
 * Reproduce las dos transiciones del original — el barrido que cubre la pantalla
 * al salir de una página y el que la descubre al entrar — además del navbar y
 * el drawer móvil.
 */
@Component({
  selector: 'app-page-wrapper',
  imports: [NavBarComponent, AppDrawerComponent, LoadingSliderComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="content">
      <ng-content />
    </div>

    <app-nav-bar
      [selectedRoute]="selectedRoute()"
      [selectedRouteTitle]="selectedPageName()"
      [hasSideTitle]="hasSideTitle()"
      [play]="navBarPlay()"
      [titleColor]="navBarTitleColor()"
      [selectedTitleColor]="navBarSelectedTitleColor()"
      [appLogoColor]="appLogoColor()"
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
  readonly navBarTitleColor = input('#757575');
  readonly navBarSelectedTitleColor = input('#2e2e2e');
  readonly appLogoColor = input('#2e2e2e');

  /** Se emite cuando la animación de entrada termina y la página puede animarse. */
  readonly loadingDone = output<void>();

  protected readonly drawerOpen = signal(false);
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
