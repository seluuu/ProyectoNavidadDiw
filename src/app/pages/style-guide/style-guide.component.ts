import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { SectionTitleComponent } from '../../shared/components/section-title/section-title.component';
import { StyleButtonsComponent } from './components/style-buttons/style-buttons.component';
import { StyleComponentsComponent } from './components/style-components/style-components.component';
import { StyleLayoutTokensComponent } from './components/style-layout-tokens/style-layout-tokens.component';
import { StylePaletteComponent } from './components/style-palette/style-palette.component';
import { StyleTypographyComponent } from './components/style-typography/style-typography.component';
import { STYLE_GUIDE_TOC } from './style-guide.data';

/**
 * Guía de estilo en vivo (`/guia-estilo`), accesible desde la navegación principal.
 * Documenta con los mismos tokens SCSS y componentes standalone del sitio la paleta cromática,
 * la tipografía, la matriz de botones, los componentes base y la escala de espaciados/breakpoints.
 */
@Component({
  selector: 'cm-style-guide',
  imports: [
    RouterLink,
    SectionTitleComponent,
    StyleButtonsComponent,
    StyleComponentsComponent,
    StyleLayoutTokensComponent,
    StylePaletteComponent,
    StyleTypographyComponent,
  ],
  templateUrl: './style-guide.component.html',
  styleUrl: './style-guide.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StyleGuideComponent {
  protected readonly tocItems = STYLE_GUIDE_TOC;
}
