import { Directive, ElementRef, computed, effect, inject, input } from '@angular/core';

import { FormFieldComponent } from './form-field.component';

type FormControlKind = 'input' | 'select' | 'textarea' | 'checkbox' | 'radio';
type NativeFormControl = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

/**
 * Directiva complementaria de `cm-form-field` que aplica las clases BEM del sistema de diseño
 * y vincula automáticamente `id`, `aria-describedby`, `aria-invalid` y `aria-required` sobre
 * controles nativos (`input`, `select`, `textarea`, `checkbox` y `radio`).
 */
@Directive({
  selector: 'input[cmFormControl], select[cmFormControl], textarea[cmFormControl]',
  host: {
    '[attr.id]': 'resolvedId()',
    '[attr.aria-describedby]': 'describedBy()',
    '[attr.aria-invalid]': 'ariaInvalid()',
    '[attr.aria-required]': 'ariaRequired()',
    '[class.form-field__control]': '!isChoice',
    '[class.form-field__control--select]': 'controlKind === "select"',
    '[class.form-field__control--textarea]': 'controlKind === "textarea"',
    '[class.form-field__control--error]': '!isChoice && isError()',
    '[class.form-field__control--success]': '!isChoice && isSuccess()',
    '[class.form-field__control--disabled]': '!isChoice && isDisabled()',
    '[class.form-field__control--is-focus]': '!isChoice && isFocusPreview()',
    '[class.form-field__choice-input]': 'isChoice',
    '[class.form-field__choice-input--checkbox]': 'controlKind === "checkbox"',
    '[class.form-field__choice-input--radio]': 'controlKind === "radio"',
    '[class.form-field__choice-input--error]': 'isChoice && isError()',
    '[class.form-field__choice-input--success]': 'isChoice && isSuccess()',
    '[class.form-field__choice-input--disabled]': 'isChoice && isDisabled()',
    '[class.form-field__choice-input--is-focus]': 'isChoice && isFocusPreview()',
  },
})
export class FormFieldControlDirective {
  private readonly elementRef = inject<ElementRef<NativeFormControl>>(ElementRef);
  private readonly formField = inject(FormFieldComponent, { optional: true });

  readonly id = input<string | null>(null);
  readonly extraDescribedBy = input<string | null>(null);

  protected readonly controlKind: FormControlKind = this.resolveControlKind();
  protected readonly isChoice = this.controlKind === 'checkbox' || this.controlKind === 'radio';

  protected readonly resolvedId = computed(() => this.id() ?? this.formField?.resolvedId() ?? null);

  protected readonly describedBy = computed(() => {
    const ids = [this.formField?.describedBy() ?? null, this.extraDescribedBy()].filter(
      (value): value is string => Boolean(value),
    );
    return ids.length > 0 ? ids.join(' ') : null;
  });

  protected readonly isError = computed(() => this.formField?.isError() ?? false);
  protected readonly isSuccess = computed(() => this.formField?.isSuccess() ?? false);
  protected readonly isDisabled = computed(() => this.formField?.isDisabled() ?? false);
  protected readonly isFocusPreview = computed(() => this.formField?.isFocusPreview() ?? false);
  protected readonly ariaInvalid = computed(() => (this.isError() ? 'true' : null));
  protected readonly ariaRequired = computed(() => (this.formField?.isRequired() ? 'true' : null));

  constructor() {
    effect(() => {
      const customId = this.id();
      if (customId) {
        this.formField?.registerControlId(customId);
      }
    });
  }

  private resolveControlKind(): FormControlKind {
    const element = this.elementRef.nativeElement;
    const tag = element.tagName.toUpperCase();

    if (tag === 'SELECT') {
      return 'select';
    }
    if (tag === 'TEXTAREA') {
      return 'textarea';
    }
    if (element instanceof HTMLInputElement) {
      if (element.type === 'checkbox') {
        return 'checkbox';
      }
      if (element.type === 'radio') {
        return 'radio';
      }
    }
    return 'input';
  }
}
