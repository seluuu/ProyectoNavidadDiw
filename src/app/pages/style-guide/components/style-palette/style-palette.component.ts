import { ChangeDetectionStrategy, Component } from '@angular/core';

import { BadgeComponent } from '../../../../shared/components/badge/badge.component';
import { PALETTE_GROUPS, PaletteSwatchKey } from '../../style-guide.data';

/**
 * Muestra en vivo la paleta cromática definida en `_variables.scss`
 * con nombre de token, código hexadecimal, uso recomendado y ratio de contraste WCAG.
 */
@Component({
  selector: 'cm-style-palette',
  imports: [BadgeComponent],
  templateUrl: './style-palette.component.html',
  styleUrl: './style-palette.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StylePaletteComponent {
  protected readonly paletteGroups = PALETTE_GROUPS;

  protected getSwatchClass(key: PaletteSwatchKey): string {
    return `style-palette__swatch style-palette__swatch--${key}`;
  }
}
