import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

const DNI_CONTROL_LETTERS = 'TRWAGMYFPDXBNJZSQVHLCKE';
const DNI_MODULO = 23;
const DNI_NIE_PATTERN = /^(?:(\d{8})|([XYZ])(\d{7}))[\s-]?([A-Z])$/;

const NIE_PREFIX_DIGIT: Readonly<Record<string, string>> = {
  X: '0',
  Y: '1',
  Z: '2',
};

/**
 * Normaliza un DNI o NIE eliminando espacios externos y separadores intermedios en mayúsculas.
 */
export function normalizeDniValue(rawValue: string): string {
  return rawValue
    .trim()
    .toUpperCase()
    .replace(/[\s-]+/g, '');
}

/**
 * Valida un DNI español (8 dígitos + letra de control) o NIE (`X`/`Y`/`Z` + 7 dígitos + letra).
 * Devuelve `null` si el campo está vacío para delegar la obligatoriedad en `Validators.required`.
 */
export const dniValidator: ValidatorFn = (
  control: AbstractControl<unknown>,
): ValidationErrors | null => {
  const rawValue = typeof control.value === 'string' ? control.value.trim() : '';

  if (rawValue.length === 0) {
    return null;
  }

  const normalized = rawValue.toUpperCase();
  const match = DNI_NIE_PATTERN.exec(normalized);

  if (!match) {
    return { dniFormat: true };
  }

  const dniDigits = match[1];
  const niePrefix = match[2];
  const nieDigits = match[3];
  const providedLetter = match[4];

  const numericPart = dniDigits
    ? Number.parseInt(dniDigits, 10)
    : Number.parseInt(`${NIE_PREFIX_DIGIT[niePrefix]}${nieDigits}`, 10);

  const expectedLetter = DNI_CONTROL_LETTERS.charAt(numericPart % DNI_MODULO);

  if (providedLetter !== expectedLetter) {
    return {
      dniLetter: {
        expected: expectedLetter,
        actual: providedLetter,
      },
    };
  }

  return null;
};
