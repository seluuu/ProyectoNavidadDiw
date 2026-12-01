import { ChangeDetectionStrategy, Component, ElementRef, signal, viewChild } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

import { MAIN_NAV_ITEMS, NavItem } from './nav.model';

@Component({
  selector: 'cm-nav',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './nav.component.html',
  styleUrl: './nav.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(document:keydown.escape)': 'onEscapeClose()',
  },
})
export class NavComponent {
  private readonly menuToggle = viewChild<ElementRef<HTMLButtonElement>>('menuToggle');

  protected readonly navItems: readonly NavItem[] = MAIN_NAV_ITEMS;
  protected readonly isMenuOpen = signal(false);

  protected onToggleMenu(): void {
    this.isMenuOpen.update((isOpen) => !isOpen);
  }

  protected onCloseMenu(): void {
    if (this.isMenuOpen()) {
      this.isMenuOpen.set(false);
    }
  }

  /**
   * Cierra el menú móvil al pulsar Escape y devuelve el foco al botón disparador
   * para no perder la posición del usuario de teclado.
   */
  protected onEscapeClose(): void {
    if (this.isMenuOpen()) {
      this.isMenuOpen.set(false);
      this.menuToggle()?.nativeElement.focus();
    }
  }
}
