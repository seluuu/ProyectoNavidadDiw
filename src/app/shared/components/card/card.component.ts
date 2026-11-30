import { NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

export type CardVariant = 'surface' | 'elevated' | 'featured';
export type CardPadding = 'none' | 'sm' | 'md' | 'lg';
export type CardTag = 'article' | 'div' | 'section';

/**
 * Tarjeta base reutilizable del sistema de diseño Classic Motor.
 * Admite ranuras opcionales `[cardMedia]`, `[cardHeader]`, contenido principal y `[cardFooter]`,
 * y permite elegir la etiqueta semántica raíz (`article`, `section` o `div`) según el contexto.
 */
@Component({
  selector: 'cm-card',
  imports: [NgTemplateOutlet],
  templateUrl: './card.component.html',
  styleUrl: './card.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CardComponent {
  readonly variant = input<CardVariant>('surface');
  readonly padding = input<CardPadding>('md');
  readonly tag = input<CardTag>('article');
  readonly isInteractive = input(false);
  readonly ariaLabelledBy = input<string | null>(null);

  protected readonly cardClasses = computed(() => {
    const classes: string[] = ['card', `card--${this.variant()}`];

    if (this.isInteractive()) {
      classes.push('card--interactive');
    }

    return classes.join(' ');
  });

  protected readonly headerClasses = computed(
    () => `card__header card__header--padding-${this.padding()}`,
  );

  protected readonly bodyClasses = computed(
    () => `card__body card__body--padding-${this.padding()}`,
  );

  protected readonly footerClasses = computed(
    () => `card__footer card__footer--padding-${this.padding()}`,
  );
}
