import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

const MODERN_PLATE_PATTERN = /^\d{4}[\s-]?[A-Z]{3}$/;
const HISTORICAL_PLATE_PATTERN = /^H[\s-]?\d{4}[\s-]?[A-Z]{3}$/;
const PROVINCIAL_ALPHANUMERIC_PATTERN = /^[A-Z]{1,2}[\s-]?\d{4}[\s-]?[A-Z]{1,2}$/;
const PROVINCIAL_NUMERIC_PATTERN = /^[A-Z]{1,2}[\s-]?\d{1,6}$/;

/**
 * Normaliza una matrícula en mayúsculas y con espacios simples para mostrarla en el resumen.
 */
export function normalizePlateValue(rawValue: string): string {
  return rawValue.trim().toUpperCase().replace(/\s+/g, ' ');
}

/**
 * Valida matrículas españolas admitidas en concentraciones de clásicos:
 * moderna (`1234 ABC`), histórica (`H 1234 ABC`) y provincial antigua (`M 1234 AB` o `M 123456`).
 * Devuelve `null` si el campo está vacío para delegar la obligatoriedad en `Validators.required`.
 */
export const plateValidator: ValidatorFn = (
  control: AbstractControl<unknown>,
): ValidationErrors | null => {
  const rawValue = typeof control.value === 'string' ? control.value.trim() : '';

  if (rawValue.length === 0) {
    return null;
  }

  const normalized = rawValue.toUpperCase();
  const isValidPlate =
    MODERN_PLATE_PATTERN.test(normalized) ||
    HISTORICAL_PLATE_PATTERN.test(normalized) ||
    PROVINCIAL_ALPHANUMERIC_PATTERN.test(normalized) ||
    PROVINCIAL_NUMERIC_PATTERN.test(normalized);

  return isValidPlate ? null : { invalidPlate: true };
};
