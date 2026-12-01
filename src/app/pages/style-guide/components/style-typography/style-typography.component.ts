import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { BadgeComponent } from '../../../../shared/components/badge/badge.component';
import {
  FONT_FAMILIES,
  FontFamilySpecimen,
  TYPOGRAPHY_SCALE,
  TypographyScaleItem,
} from '../../style-guide.data';

/**
 * Documenta en vivo las familias tipográficas (`Playfair Display`, `Source Sans 3`,
 * `IBM Plex Mono`), la jerarquía visual `h1`–`h6`, texto corrido, `small`, código y enlaces.
 */
@Component({
  selector: 'cm-style-typography',
  imports: [BadgeComponent, RouterLink],
  templateUrl: './style-typography.component.html',
  styleUrl: './style-typography.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StyleTypographyComponent {
  protected readonly fontFamilies = FONT_FAMILIES;
  protected readonly typographyScale = TYPOGRAPHY_SCALE;

  protected getFamilySampleClass(key: FontFamilySpecimen['key']): string {
    return `style-typography__family-sample style-typography__family-sample--${key}`;
  }

  protected getScaleSampleClass(key: TypographyScaleItem['key']): string {
    return `style-typography__sample style-typography__sample--${key}`;
  }
}
