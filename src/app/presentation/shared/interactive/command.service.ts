import { Injectable, computed, inject } from '@angular/core';
import { Router } from '@angular/router';
import { AppRoute, LocalizedText } from '../../../domain/entities';
import { DownloadResumeUseCase, GetAllProjectsUseCase } from '../../../domain/usecases';
import { ContactInfo } from '../../../data/datasources/local/ui-text.datasource';
import { openExternalLink } from '../../../core/utils/external-link';
import { LanguageStore } from '../../state/language.store';
import { ThemeStore } from '../../state/theme.store';
import { OverlayStore } from '../../state/overlay.store';
import { PageTransitionStore } from '../../state/page-transition.store';

export type CommandGroup = 'pages' | 'projects' | 'actions';

export interface Command {
  readonly id: string;
  readonly group: CommandGroup;
  readonly title: string;
  readonly hint: string;
  /** Palabras extra para la búsqueda (stack, categoría…). */
  readonly keywords: string;
  readonly run: () => void | Promise<unknown>;
}

const T = {
  home: { en: 'Home', es: 'Inicio' },
  about: { en: 'About me', es: 'Sobre mí' },
  works: { en: 'All projects', es: 'Todos los proyectos' },
  experience: { en: 'Experience', es: 'Experiencia' },
  contact: { en: 'Contact', es: 'Contacto' },
  go: { en: 'Go to page', es: 'Ir a la página' },
  cv: { en: 'Download CV (PDF)', es: 'Descargar CV (PDF)' },
  cvHint: { en: 'ATS-friendly résumé', es: 'CV listo para ATS' },
  email: { en: 'Copy email address', es: 'Copiar correo' },
  linkedin: { en: 'Open LinkedIn', es: 'Abrir LinkedIn' },
  github: { en: 'Open GitHub', es: 'Abrir GitHub' },
  external: { en: 'External link', es: 'Enlace externo' },
  lang: { en: 'Cambiar a español', es: 'Switch to English' },
  langHint: { en: 'Language', es: 'Idioma' },
  themeDark: { en: 'Switch to dark theme', es: 'Cambiar a tema oscuro' },
  themeLight: { en: 'Switch to light theme', es: 'Cambiar a tema claro' },
  themeHint: { en: 'Theme', es: 'Tema' },
  terminal: { en: 'Open terminal', es: 'Abrir terminal' },
  terminalHint: { en: 'Explore the portfolio by typing', es: 'Explora el portafolio escribiendo' },
} satisfies Record<string, LocalizedText>;

/**
 * Catálogo de acciones del sitio. Lo consumen la paleta de comandos y la
 * terminal, así que una acción nueva aparece en las dos a la vez.
 */
@Injectable({ providedIn: 'root' })
export class CommandService {
  private readonly router = inject(Router);
  private readonly i18n = inject(LanguageStore);
  private readonly themes = inject(ThemeStore);
  private readonly overlays = inject(OverlayStore);
  private readonly transitions = inject(PageTransitionStore);
  private readonly getProjects = inject(GetAllProjectsUseCase);
  private readonly downloadResume = inject(DownloadResumeUseCase);

  readonly projects = computed(() => this.getProjects.execute(this.i18n.language()));

  readonly commands = computed<readonly Command[]>(() => {
    const t = (text: LocalizedText) => text[this.i18n.language()];
    const pages: Command[] = [
      ['home', T.home, AppRoute.home],
      ['about', T.about, AppRoute.about],
      ['works', T.works, AppRoute.works],
      ['experience', T.experience, AppRoute.experience],
      ['contact', T.contact, AppRoute.contact],
    ].map(([id, title, route]) => ({
      id: `page:${id}`,
      group: 'pages' as const,
      title: t(title as LocalizedText),
      hint: t(T.go),
      keywords: String(id),
      run: () => this.navigate(route as string),
    }));

    const projects: Command[] = this.projects().map((project) => ({
      id: `project:${project.routeId}`,
      group: 'projects' as const,
      title: project.title,
      hint: project.category,
      keywords: `${project.platform} ${project.technologyUsed ?? ''}`,
      run: () => this.openProject(project.routeId),
    }));

    const actions: Command[] = [
      { id: 'action:cv', group: 'actions', title: t(T.cv), hint: t(T.cvHint), keywords: 'resume curriculum pdf', run: () => this.downloadResume.execute() },
      { id: 'action:email', group: 'actions', title: t(T.email), hint: ContactInfo.email, keywords: 'mail correo', run: () => this.copyEmail() },
      { id: 'action:terminal', group: 'actions', title: t(T.terminal), hint: t(T.terminalHint), keywords: 'shell cli console', run: () => this.overlays.open('terminal') },
      { id: 'action:linkedin', group: 'actions', title: t(T.linkedin), hint: t(T.external), keywords: 'social', run: () => openExternalLink(ContactInfo.linkedInUrl) },
      { id: 'action:github', group: 'actions', title: t(T.github), hint: t(T.external), keywords: 'code repos', run: () => openExternalLink(ContactInfo.githubUrl) },
      { id: 'action:theme', group: 'actions', title: t(this.themes.isDark() ? T.themeLight : T.themeDark), hint: t(T.themeHint), keywords: 'tema theme dark oscuro claro light modo noche', run: () => this.themes.toggle() },
      { id: 'action:lang', group: 'actions', title: t(T.lang), hint: t(T.langHint), keywords: 'idioma language english español', run: () => this.i18n.toggle() },
    ];

    return [...pages, ...projects, ...actions];
  });

  navigate(route: string): void {
    this.overlays.close();
    this.transitions.markNavigated();
    void this.router.navigateByUrl(route);
  }

  openProject(routeId: string): void {
    this.navigate(`${AppRoute.projectDetail}/${routeId}`);
  }

  async copyEmail(): Promise<boolean> {
    try {
      await navigator.clipboard.writeText(ContactInfo.email);
      return true;
    } catch {
      return false;
    }
  }

  /** Búsqueda tolerante: todas las palabras de la consulta deben aparecer. */
  search(query: string): readonly Command[] {
    const words = normalize(query).split(/\s+/).filter(Boolean);
    if (!words.length) return this.commands();
    return this.commands().filter((command) => {
      const haystack = normalize(`${command.title} ${command.hint} ${command.keywords}`);
      return words.every((word) => haystack.includes(word));
    });
  }
}

function normalize(value: string): string {
  return value.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
}
