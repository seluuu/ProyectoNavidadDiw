import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import { AlertComponent } from '../../../../shared/components/alert/alert.component';
import { BadgeComponent } from '../../../../shared/components/badge/badge.component';
import { ButtonComponent } from '../../../../shared/components/button/button.component';
import { CardComponent } from '../../../../shared/components/card/card.component';
import { FormFieldControlDirective } from '../../../../shared/components/form-field/form-field-control.directive';
import { FormFieldComponent } from '../../../../shared/components/form-field/form-field.component';
import { SectionTitleComponent } from '../../../../shared/components/section-title/section-title.component';
import { BADGE_DEMOS } from '../../style-guide.data';

/**
 * Demostración interactiva en vivo de los componentes base del sistema de diseño:
 * `cm-card`, `cm-badge`, `cm-section-title`, `cm-form-field` (todos los controles y estados),
 * `cm-alert` y estados de enlaces de navegación (`nav-link`).
 */
@Component({
  selector: 'cm-style-components',
  imports: [
    AlertComponent,
    BadgeComponent,
    ButtonComponent,
    CardComponent,
    FormFieldComponent,
    FormFieldControlDirective,
    RouterLink,
    SectionTitleComponent,
  ],
  templateUrl: './style-components.component.html',
  styleUrl: './style-components.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StyleComponentsComponent {
  protected readonly badgeDemos = BADGE_DEMOS;
  protected readonly isDismissibleAlertVisible = signal(true);

  protected onDismissAlert(): void {
    this.isDismissibleAlertVisible.set(false);
  }

  protected onRestoreAlert(): void {
    this.isDismissibleAlertVisible.set(true);
  }
}
