import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

export type SectionTitleLevel = 'h1' | 'h2' | 'h3' | 'h4';
export type SectionTitleAlign = 'left' | 'center';
export type SectionTitleSurface = 'light' | 'dark';

/**
 * Encabezado de sección con antetítulo técnico opcional, filete decorativo
 * en cuero y cromo, y nivel semántico configurable para mantener una jerarquía
 * de encabezados HTML5 sin saltos.
 */
@Component({
  selector: 'cm-section-title',
  templateUrl: './section-title.component.html',
  styleUrl: './section-title.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SectionTitleComponent {
  readonly title = input.required<string>();
  readonly eyebrow = input<string | null>(null);
  readonly subtitle = input<string | null>(null);
  readonly headingLevel = input<SectionTitleLevel>('h2');
  readonly headingId = input<string | null>(null);
  readonly align = input<SectionTitleAlign>('left');
  readonly surface = input<SectionTitleSurface>('light');

  protected readonly rootClasses = computed(() =>
    this.align() === 'center' ? 'section-title section-title--center' : 'section-title',
  );

  protected readonly eyebrowClasses = computed(() =>
    this.surface() === 'dark'
      ? 'section-title__eyebrow section-title__eyebrow--on-dark'
      : 'section-title__eyebrow',
  );

  protected readonly headingClasses = computed(() =>
    this.surface() === 'dark'
      ? 'section-title__heading section-title__heading--on-dark'
      : 'section-title__heading',
  );

  protected readonly ruleClasses = computed(() =>
    this.align() === 'center'
      ? 'section-title__rule section-title__rule--center'
      : 'section-title__rule',
  );

  protected readonly ruleAccentClasses = computed(() =>
    this.surface() === 'dark'
      ? 'section-title__rule-accent section-title__rule-accent--on-dark'
      : 'section-title__rule-accent',
  );

  protected readonly ruleChromeClasses = computed(() =>
    this.surface() === 'dark'
      ? 'section-title__rule-chrome section-title__rule-chrome--on-dark'
      : 'section-title__rule-chrome',
  );

  protected readonly subtitleClasses = computed(() =>
    this.surface() === 'dark'
      ? 'section-title__subtitle section-title__subtitle--on-dark'
      : 'section-title__subtitle',
  );
}
