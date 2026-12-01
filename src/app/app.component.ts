import { ChangeDetectionStrategy, Component, ElementRef, viewChild } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { FooterComponent } from './layout/footer/footer.component';
import { HeaderComponent } from './layout/header/header.component';

@Component({
  selector: 'cm-root',
  imports: [RouterOutlet, HeaderComponent, FooterComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  private readonly mainContent = viewChild<ElementRef<HTMLElement>>('mainContent');

  /**
   * Mueve el foco al contenedor principal sin alterar la ruta activa
   * (evita que `<base href="/">` redirija a inicio desde subpáginas).
   */
  protected onSkipToContent(event: Event): void {
    event.preventDefault();
    const main = this.mainContent()?.nativeElement;
    if (main) {
      main.focus();
      main.scrollIntoView?.();
    }
  }
}
