import { ChangeDetectionStrategy, Component } from '@angular/core';

import { BadgeComponent } from '../../../../shared/components/badge/badge.component';
import { BREAKPOINT_SPECS, SPACING_SCALE, SpacingScaleItem } from '../../style-guide.data';

/**
 * Representación visual de la escala de espaciados (`$space-1`–`$space-9`),
 * radios, sombras y breakpoints mobile-first (`375px`, `768px`, `1440px`).
 */
@Component({
  selector: 'cm-style-layout-tokens',
  imports: [BadgeComponent],
  templateUrl: './style-layout-tokens.component.html',
  styleUrl: './style-layout-tokens.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StyleLayoutTokensComponent {
  protected readonly spacingScale = SPACING_SCALE;
  protected readonly breakpoints = BREAKPOINT_SPECS;

  protected getSpaceBarClass(key: SpacingScaleItem['key']): string {
    return `style-layout__bar style-layout__bar--${key}`;
  }

  protected getBreakpointCardClass(id: 'mobile' | 'tablet' | 'desktop'): string {
    return `style-layout__bp-card style-layout__bp-card--${id}`;
  }
}
