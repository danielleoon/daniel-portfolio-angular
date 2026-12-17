import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommandPaletteComponent } from './presentation/shared/interactive/command-palette.component';
import { CursorComponent } from './presentation/shared/interactive/cursor.component';
import { ScrollProgressComponent } from './presentation/shared/interactive/scroll-progress.component';
import { TerminalComponent } from './presentation/shared/interactive/terminal.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ScrollProgressComponent, CommandPaletteComponent, TerminalComponent, CursorComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-scroll-progress />
    <router-outlet />
    <!-- Búsqueda y terminal se cargan cuando el navegador queda libre: no
         compiten con la primera pintura y siguen listas antes de que alguien
         alcance a pulsar ⌘K o \`. -->
    @defer (on idle) {
      <app-command-palette />
      <app-terminal />
    }
    <app-cursor />
  `,
})
export class AppComponent {}
