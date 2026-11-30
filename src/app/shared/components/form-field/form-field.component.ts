import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  computed,
  input,
  signal,
} from '@angular/core';

export type FormFieldLayout = 'stacked' | 'choice' | 'group';
export type FormFieldState = 'default' | 'error' | 'success';
export type FormFieldStatePreview = 'focus';
export type FormFieldGroupRole = 'group' | 'radiogroup';

let nextFormFieldId = 0;

/**
 * Contenedor accesible de campo de formulario (`input`, `select`, `textarea`, `checkbox` y `radio`).
 * Gestiona `<label for>`, texto de ayuda, mensajes de error (`role="alert"`) y confirmación
 * (`role="status"`), además de sincronizar `id`, `aria-describedby` y `aria-invalid` junto a `[cmFormControl]`.
 */
@Component({
  selector: 'cm-form-field',
  templateUrl: './form-field.component.html',
  styleUrl: './form-field.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  host: {
    class: 'form-field',
    '[class.form-field--choice]': 'layout() === "choice"',
    '[class.form-field--group]': 'layout() === "group"',
    '[class.form-field--error]': 'isError()',
    '[class.form-field--success]': 'isSuccess()',
    '[class.form-field--disabled]': 'isDisabled()',
    '[attr.role]': 'layout() === "group" ? groupRole() : null',
    '[attr.aria-labelledby]': 'layout() === "group" ? legendId() : null',
    '[attr.aria-describedby]': 'layout() === "group" ? describedBy() : null',
  },
})
export class FormFieldComponent {
  private readonly fallbackId = `cm-form-field-${++nextFormFieldId}`;
  private readonly projectedControlId = signal<string | null>(null);

  readonly label = input.required<string>();
  readonly controlId = input<string | null>(null);
  readonly layout = input<FormFieldLayout>('stacked');
  readonly groupRole = input<FormFieldGroupRole>('group');
  readonly hint = input<string | null>(null);
  readonly errorMessage = input<string | null>(null);
  readonly successMessage = input<string | null>(null);
  readonly state = input<FormFieldState>('default');
  readonly statePreview = input<FormFieldStatePreview | null>(null);
  readonly isRequired = input(false);
  readonly isDisabled = input(false);
  readonly characterCount = input<string | null>(null);

  readonly resolvedId = computed(
    () => this.controlId() ?? this.projectedControlId() ?? this.fallbackId,
  );

  readonly legendId = computed(() => `${this.resolvedId()}-legend`);
  readonly hintId = computed(() => (this.hint() ? `${this.resolvedId()}-hint` : null));
  readonly errorId = computed(() => (this.errorMessage() ? `${this.resolvedId()}-error` : null));
  readonly successId = computed(() =>
    !this.errorMessage() && this.successMessage() ? `${this.resolvedId()}-success` : null,
  );

  readonly isError = computed(
    () => !this.isDisabled() && (Boolean(this.errorMessage()) || this.state() === 'error'),
  );

  readonly isSuccess = computed(
    () =>
      !this.isDisabled() &&
      !this.isError() &&
      (Boolean(this.successMessage()) || this.state() === 'success'),
  );

  readonly isFocusPreview = computed(() => !this.isDisabled() && this.statePreview() === 'focus');

  readonly describedBy = computed(() => {
    const ids = [this.hintId(), this.errorId(), this.successId()].filter(
      (id): id is string => id !== null,
    );
    return ids.length > 0 ? ids.join(' ') : null;
  });

  protected readonly labelClasses = computed(() =>
    this.isDisabled() ? 'form-field__label form-field__label--disabled' : 'form-field__label',
  );

  protected readonly choiceLabelClasses = computed(() =>
    this.isDisabled()
      ? 'form-field__choice-label form-field__choice-label--disabled'
      : 'form-field__choice-label',
  );

  protected readonly legendClasses = computed(() =>
    this.isDisabled() ? 'form-field__legend form-field__legend--disabled' : 'form-field__legend',
  );

  protected readonly controlContainerClasses = computed(() => {
    if (this.layout() === 'choice') {
      return 'form-field__choice';
    }
    if (this.layout() === 'group') {
      return 'form-field__group-items';
    }
    return 'form-field__control-wrap';
  });

  /**
   * Permite a `[cmFormControl]` registrar un atributo `id` explícito cuando no se pasa `controlId`.
   */
  registerControlId(id: string): void {
    this.projectedControlId.set(id);
  }
}
