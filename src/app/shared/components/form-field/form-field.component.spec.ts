import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { FormFieldControlDirective } from './form-field-control.directive';
import { FormFieldComponent } from './form-field.component';

@Component({
  imports: [FormFieldComponent, FormFieldControlDirective],
  template: `
    <cm-form-field
      class="host-error"
      label="DNI / NIE"
      controlId="participant-dni"
      hint="Formato 12345678A"
      errorMessage="Introduce un DNI o NIE válido."
      [isRequired]="true"
      characterCount="9 / 9"
    >
      <input cmFormControl type="text" />
    </cm-form-field>

    <cm-form-field
      class="host-select"
      label="Categoría"
      successMessage="Categoría confirmada."
      statePreview="focus"
    >
      <select cmFormControl id="vehicle-category">
        <option value="sports">Deportivos</option>
      </select>
    </cm-form-field>

    <cm-form-field class="host-textarea" label="Historial" [isDisabled]="true">
      <textarea cmFormControl disabled></textarea>
    </cm-form-field>

    <cm-form-field
      class="host-checkbox"
      layout="choice"
      label="Acepto las bases del rally"
      [isRequired]="true"
    >
      <input cmFormControl type="checkbox" />
    </cm-form-field>

    <cm-form-field
      class="host-radio-group"
      layout="group"
      groupRole="radiogroup"
      label="Modalidad"
      hint="Elige una modalidad de participación"
    >
      <cm-form-field layout="choice" label="Regularidad histórica">
        <input cmFormControl type="radio" name="modality" value="regularity" />
      </cm-form-field>
    </cm-form-field>
  `,
})
class FormFieldHostTestComponent {}

describe('FormFieldComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormFieldHostTestComponent],
    }).compileComponents();
  });

  it('should wire label, hint, error alert and aria attributes on stacked input', async () => {
    const fixture = TestBed.createComponent(FormFieldHostTestComponent);
    await fixture.whenStable();
    const host = fixture.nativeElement as HTMLElement;
    const field = host.querySelector('.host-error');
    const label = field?.querySelector('label');
    const input = field?.querySelector('input');
    const alert = field?.querySelector('[role="alert"]');

    expect(label?.getAttribute('for')).toBe('participant-dni');
    expect(input?.getAttribute('id')).toBe('participant-dni');
    expect(input?.getAttribute('aria-invalid')).toBe('true');
    expect(input?.getAttribute('aria-required')).toBe('true');
    expect(input?.getAttribute('aria-describedby')).toBe(
      'participant-dni-hint participant-dni-error',
    );
    expect(input?.classList.contains('form-field__control')).toBe(true);
    expect(input?.classList.contains('form-field__control--error')).toBe(true);
    expect(alert?.textContent).toContain('Introduce un DNI o NIE válido.');
    expect(field?.querySelector('.form-field__counter')?.textContent?.trim()).toBe('9 / 9');
  });

  it('should synchronize explicit control id, select/textarea classes, success status and disabled state', async () => {
    const fixture = TestBed.createComponent(FormFieldHostTestComponent);
    await fixture.whenStable();
    const host = fixture.nativeElement as HTMLElement;
    const selectField = host.querySelector('.host-select');
    const selectLabel = selectField?.querySelector('label');
    const select = selectField?.querySelector('select');
    const status = selectField?.querySelector('[role="status"]');
    const textareaField = host.querySelector('.host-textarea');
    const textarea = textareaField?.querySelector('textarea');

    expect(selectLabel?.getAttribute('for')).toBe('vehicle-category');
    expect(select?.getAttribute('id')).toBe('vehicle-category');
    expect(select?.classList.contains('form-field__control--select')).toBe(true);
    expect(select?.classList.contains('form-field__control--success')).toBe(true);
    expect(select?.classList.contains('form-field__control--is-focus')).toBe(true);
    expect(status?.textContent).toContain('Categoría confirmada.');

    expect(textareaField?.classList.contains('form-field--disabled')).toBe(true);
    expect(textarea?.classList.contains('form-field__control--textarea')).toBe(true);
    expect(textarea?.classList.contains('form-field__control--disabled')).toBe(true);
  });

  it('should render choice checkbox and accessible radiogroup with matching label ids', async () => {
    const fixture = TestBed.createComponent(FormFieldHostTestComponent);
    await fixture.whenStable();
    const host = fixture.nativeElement as HTMLElement;
    const checkboxField = host.querySelector('.host-checkbox');
    const checkbox = checkboxField?.querySelector('input[type="checkbox"]');
    const checkboxLabel = checkboxField?.querySelector('label');
    const radioGroup = host.querySelector('.host-radio-group');
    const radio = radioGroup?.querySelector('input[type="radio"]');

    expect(checkbox?.getAttribute('id')).toBeTruthy();
    expect(checkboxLabel?.getAttribute('for')).toBe(checkbox?.getAttribute('id'));
    expect(checkbox?.classList.contains('form-field__choice-input--checkbox')).toBe(true);

    expect(radioGroup?.getAttribute('role')).toBe('radiogroup');
    expect(radioGroup?.getAttribute('aria-labelledby')).toBeTruthy();
    expect(radioGroup?.getAttribute('aria-describedby')).toBeTruthy();
    expect(radio?.classList.contains('form-field__choice-input--radio')).toBe(true);
  });
});
