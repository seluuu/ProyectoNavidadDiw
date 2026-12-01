import { ChangeDetectionStrategy, Component } from '@angular/core';

import { ButtonComponent } from '../../../../shared/components/button/button.component';
import {
  BUTTON_SIZE_DEMOS,
  BUTTON_STATE_COLUMNS,
  BUTTON_VARIANT_ROWS,
} from '../../style-guide.data';

/**
 * Muestra la matriz en vivo de variantes y estados de `cm-button`
 * (`primary`, `secondary`, `ghost` × `default`, `hover`, `focus-visible`, `active`, `disabled`),
 * además de sus tamaños y su contraste sobre fondo oscuro.
 */
@Component({
  selector: 'cm-style-buttons',
  imports: [ButtonComponent],
  templateUrl: './style-buttons.component.html',
  styleUrl: './style-buttons.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StyleButtonsComponent {
  protected readonly variantRows = BUTTON_VARIANT_ROWS;
  protected readonly stateColumns = BUTTON_STATE_COLUMNS;
  protected readonly sizeDemos = BUTTON_SIZE_DEMOS;
}
