import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';

export type AlertVariant = 'info' | 'success' | 'warning' | 'error';
export type AlertRole = 'alert' | 'status' | 'region' | 'none';

const ALERT_ICONS: Readonly<Record<AlertVariant, string>> = {
  info: 'i',
  success: '✓',
  warning: '!',
  error: '×',
};

/**
 * Aviso accesible del sistema de diseño Classic Motor para estados informativos,
 * confirmaciones, advertencias y resúmenes de error.
 * Asigna automáticamente `role="alert"` a errores/advertencias y `role="status"`
 * a confirmaciones e información, con opción de sobrescritura explícita.
 */
@Component({
  selector: 'cm-alert',
  templateUrl: './alert.component.html',
  styleUrl: './alert.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AlertComponent {
  readonly variant = input<AlertVariant>('info');
  readonly title = input<string | null>(null);
  readonly isDismissible = input(false);
  readonly dismissLabel = input('Cerrar aviso');
  readonly role = input<AlertRole | null>(null);

  readonly dismissed = output<void>();

  protected readonly alertClasses = computed(() => `alert alert--${this.variant()}`);
  protected readonly iconClasses = computed(() => `alert__icon alert__icon--${this.variant()}`);
  protected readonly titleClasses = computed(() => `alert__title alert__title--${this.variant()}`);
  protected readonly iconGlyph = computed(() => ALERT_ICONS[this.variant()]);

  protected readonly resolvedRole = computed<string | null>(() => {
    const explicitRole = this.role();
    if (explicitRole === 'none') {
      return null;
    }
    if (explicitRole) {
      return explicitRole;
    }
    const currentVariant = this.variant();
    return currentVariant === 'error' || currentVariant === 'warning' ? 'alert' : 'status';
  });

  protected onDismiss(): void {
    this.dismissed.emit();
  }
}
