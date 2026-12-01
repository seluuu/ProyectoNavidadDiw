import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Router } from '@angular/router';

import { EVENT_INFO } from '../../core/constants/event.constants';
import { BadgeComponent } from '../../shared/components/badge/badge.component';
import { ButtonComponent } from '../../shared/components/button/button.component';
import { CardComponent } from '../../shared/components/card/card.component';

/**
 * Página de error 404 (`**`) con estética de dorsal clásico de rally.
 * Informa de la ruta no encontrada y ofrece accesos directos a las secciones oficiales.
 */
@Component({
  selector: 'cm-not-found',
  imports: [BadgeComponent, ButtonComponent, CardComponent],
  templateUrl: './not-found.component.html',
  styleUrl: './not-found.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NotFoundComponent {
  private readonly router = inject(Router);

  protected readonly event = EVENT_INFO;
  protected readonly requestedPath = this.router.url;
}
