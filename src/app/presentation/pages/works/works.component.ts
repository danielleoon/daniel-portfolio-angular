import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  computed,
  inject,
  signal,
} from '@angular/core';
import { Router } from '@angular/router';
import { AppRoute, LocalizedText, Project } from '../../../domain/entities';
import { GetAllProjectsUseCase } from '../../../domain/usecases';
import { ViewportService } from '../../../core/layout/viewport.service';
import { prefersReducedMotion } from '../../../core/utils/motion';
import { LanguageStore } from '../../state/language.store';
import { PageMetricsService } from '../../state/page-metrics.service';
import { PageTransitionStore } from '../../state/page-transition.store';
import { PageWrapperComponent } from '../../layout/page-wrapper/page-wrapper.component';
import { AnimatedFooterComponent } from '../../layout/animated-footer/animated-footer.component';
import { PageHeaderComponent } from '../../shared/components/page-header/page-header.component';
import { SpotlightDirective } from '../../shared/directives/pointer-effects.directive';
import { RevealOnScrollDirective } from '../../shared/directives/reveal-on-scroll.directive';

type WorkFilter = 'all' | 'mobile' | 'web' | 'industry' | 'ai';
type CardSize = 'feature' | 'half';

const has = (value: string | undefined, ...words: string[]) =>
  words.some((word) => (value ?? '').toLowerCase().includes(word));

/** Filtros del catálogo: se deducen de la plataforma, la categoría y el stack. */
const FILTERS: readonly {
  id: WorkFilter;
  label: LocalizedText;
  match: (project: Project) => boolean;
}[] = [
  { id: 'all', label: { en: 'All', es: 'Todos' }, match: () => true },
  // Solo cuenta como móvil lo que se instala en un teléfono: Flutter Web no.
  { id: 'mobile', label: { en: 'Mobile', es: 'Móvil' }, match: (p) => has(p.platform, 'ios', 'android') },
  { id: 'web', label: { en: 'Web', es: 'Web' }, match: (p) => has(p.platform, 'web') },
  { id: 'industry', label: { en: 'Industry', es: 'Industria' }, match: (p) => has(p.routeId, 'bosch', 'leance') },
  {
    id: 'ai',
    label: { en: 'AI', es: 'IA' },
    match: (p) => has(p.technologyUsed, 'openai', 'anthropic', 'gemini') || /\b(ia|ai)\b/i.test(p.category),
  },
];

const T = {
  eyebrow: { en: 'Selected work', es: 'Trabajo seleccionado' },
  title: {
    en: 'From the factory floor to the app stores.',
    es: 'De la planta industrial a las tiendas de apps.',
  },
  lead: {
    en: 'Products I designed and built end to end, plus the industrial systems where it all started. Filter by type or click any technology.',
    es: 'Productos que diseñé y construí de punta a punta, y los sistemas industriales donde empezó todo. Filtra por tipo o haz clic en cualquier tecnología.',
  },
  here: { en: 'in this portfolio', es: 'en este portafolio' },
  own: { en: 'own projects built', es: 'proyectos propios construidos' },
  maintained: { en: 'systems I maintain', es: 'sistemas en mantenimiento' },
  shipped: { en: 'in production or on the stores', es: 'en producción o en tiendas' },
  search: { en: 'Search project or technology', es: 'Buscar proyecto o tecnología' },
  clear: { en: 'Clear filters', es: 'Quitar filtros' },
  empty: { en: 'Nothing matches that search.', es: 'Nada coincide con esa búsqueda.' },
  open: { en: 'View project', es: 'Ver proyecto' },
  live: { en: 'In production', es: 'En producción' },
  play: { en: 'On Google Play', es: 'En Google Play' },
  building: { en: 'In development', es: 'En desarrollo' },
  results: { en: 'projects', es: 'proyectos' },
} satisfies Record<string, LocalizedText>;

/**
 * Catálogo completo como galería: portadas siempre visibles, tarjetas de
 * tamaños alternados, filtros por tipo, búsqueda y filtro por tecnología.
 */
@Component({
  selector: 'app-works',
  imports: [
    PageWrapperComponent,
    AnimatedFooterComponent,
    PageHeaderComponent,
    SpotlightDirective,
    RevealOnScrollDirective,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './works.component.html',
  styleUrl: './works.component.scss',
})
export class WorksComponent {
  protected readonly route = AppRoute.works;
  protected readonly viewport = inject(ViewportService);
  protected readonly metrics = inject(PageMetricsService);
  protected readonly i18n = inject(LanguageStore);

  private readonly router = inject(Router);
  private readonly cdr = inject(ChangeDetectorRef);
  private readonly transitions = inject(PageTransitionStore);
  private readonly getAllProjects = inject(GetAllProjectsUseCase);

  protected readonly entered = signal(false);
  protected readonly filter = signal<WorkFilter>('all');
  protected readonly query = signal('');
  protected readonly tech = signal<string | null>(null);

  private readonly allProjects = computed<readonly Project[]>(() =>
    this.getAllProjects.execute(this.i18n.language()),
  );

  protected readonly filters = computed(() =>
    FILTERS.map((item) => ({
      id: item.id,
      label: item.label[this.i18n.language()],
      count: this.allProjects().filter(item.match).length,
    })).filter((item) => item.count > 0),
  );

  protected readonly projects = computed<readonly Project[]>(() => {
    const active = FILTERS.find((item) => item.id === this.filter()) ?? FILTERS[0];
    const query = normalize(this.query());
    const tech = this.tech();
    return this.allProjects().filter(
      (project) =>
        active.match(project) &&
        (!tech || this.stack(project).includes(tech)) &&
        (!query ||
          normalize(
            [project.title, project.category, project.platform, project.technologyUsed, project.portfolioDescription].join(' '),
          ).includes(query)),
    );
  });

  protected readonly isFiltered = computed(
    () => this.filter() !== 'all' || !!this.tech() || this.query().trim() !== '',
  );

  protected readonly stats = computed(() => {
    const all = this.allProjects();
    return {
      here: all.length,
      shipped: all.filter((p) => p.isLive || p.isOnPlayStore).length,
    };
  });

  /**
   * Ritmo de la cuadrícula: una destacada a lo ancho y luego dos a la mitad.
   * Si al final sobra una sola, se vuelve destacada para no dejar un hueco.
   */
  protected size(index: number, total: number): CardSize {
    if (index % 3 === 0) return 'feature';
    if (index === total - 1 && index % 3 === 1) return 'feature';
    return 'half';
  }

  protected stack(project: Project): string[] {
    return (project.technologyUsed ?? '')
      .split('·')
      .map((item) => item.trim())
      .filter(Boolean);
  }

  protected status(project: Project): { label: string; tone: 'live' | 'store' | 'dev' } | null {
    if (!project.hasBeenReleased) return { label: this.t('building'), tone: 'dev' };
    if (project.isLive) return { label: this.t('live'), tone: 'live' };
    if (project.isOnPlayStore) return { label: this.t('play'), tone: 'store' };
    return null;
  }

  protected number(index: number): string {
    return String(index + 1).padStart(2, '0');
  }

  protected t(key: keyof typeof T): string {
    return T[key][this.i18n.language()];
  }

  protected setFilter(id: WorkFilter): void {
    this.animate(() => this.filter.set(id));
  }

  protected toggleTech(tech: string, event: Event): void {
    event.stopPropagation();
    this.animate(() => this.tech.set(this.tech() === tech ? null : tech));
  }

  protected onSearch(event: Event): void {
    this.query.set((event.target as HTMLInputElement).value);
  }

  protected clear(): void {
    this.animate(() => {
      this.filter.set('all');
      this.tech.set(null);
      this.query.set('');
    });
  }

  protected openProject(project: Project): void {
    this.transitions.markNavigated();
    void this.router.navigateByUrl(`${AppRoute.projectDetail}/${project.routeId}`);
  }

  protected goToContact(): void {
    this.transitions.markNavigated();
    void this.router.navigateByUrl(AppRoute.contact);
  }

  /**
   * Las tarjetas se reacomodan con la View Transitions API: cada una conserva
   * su nombre, así que el navegador anima de su posición vieja a la nueva.
   * Sin soporte (o con movimiento reducido) el cambio es inmediato.
   */
  private animate(change: () => void): void {
    const doc = document as Document & { startViewTransition?: (cb: () => void) => unknown };
    if (!doc.startViewTransition || prefersReducedMotion()) {
      change();
      return;
    }
    doc.startViewTransition(() => {
      change();
      this.cdr.detectChanges();
    });
  }
}

function normalize(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .trim();
}
