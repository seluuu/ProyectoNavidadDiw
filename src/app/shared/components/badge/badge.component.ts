import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

export type BadgeVariant =
  'neutral' | 'primary' | 'secondary' | 'leather' | 'success' | 'warning' | 'error';
export type BadgeSize = 'sm' | 'md';

/**
 * Insignia compacta para categorías de vehículos, dorsales técnicos y estados del rally.
 * Todas las variantes garantizan contraste mínimo WCAG AA sobre sus superficies asociadas.
 */
@Component({
  selector: 'cm-badge',
  templateUrl: './badge.component.html',
  styleUrl: './badge.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BadgeComponent {
  readonly variant = input<BadgeVariant>('neutral');
  readonly size = input<BadgeSize>('md');
  readonly isMono = input(false);
  readonly ariaLabel = input<string | null>(null);

  protected readonly badgeClasses = computed(() => {
    const classes: string[] = ['badge', `badge--${this.variant()}`, `badge--${this.size()}`];

    if (this.isMono()) {
      classes.push('badge--mono');
    }

    return classes.join(' ');
  });
}
