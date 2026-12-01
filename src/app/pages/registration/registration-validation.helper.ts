import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

import { MAX_VEHICLE_YEAR, MIN_VEHICLE_YEAR } from '../../core/models/vehicle.model';

export const MIN_COMPANIONS = 0;
export const MAX_COMPANIONS = 3;
export const MAX_HISTORY_LENGTH = 500;
export const MIN_HORSE_POWER = 1;
export const MIN_PARTICIPANT_AGE = 18;
export const MIN_FULL_NAME_LENGTH = 3;
export const MAX_FULL_NAME_LENGTH = 120;
export const MIN_BRAND_LENGTH = 2;
export const MAX_BRAND_LENGTH = 60;
export const MAX_MODEL_LENGTH = 80;

export const EMAIL_DOMAIN_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const SPANISH_PHONE_PATTERN = /^\d{9}$/;
export const NON_NEGATIVE_INTEGER_PATTERN = /^\d+$/;
export const FOUR_DIGIT_YEAR_PATTERN = /^\d{4}$/;

export type RegistrationFieldKey =
  | 'fullName'
  | 'dni'
  | 'email'
  | 'phone'
  | 'birthDate'
  | 'companions'
  | 'brand'
  | 'model'
  | 'year'
  | 'plate'
  | 'category'
  | 'horsePower'
  | 'history'
  | 'acceptRules'
  | 'acceptPrivacy';

export interface RegistrationFieldDescriptor {
  readonly key: RegistrationFieldKey;
  readonly controlId: string;
  readonly label: string;
  readonly isOptional?: boolean;
}

export const REGISTRATION_FIELD_DESCRIPTORS: readonly RegistrationFieldDescriptor[] = [
  { key: 'fullName', controlId: 'participant-full-name', label: 'Nombre completo' },
  { key: 'dni', controlId: 'participant-dni', label: 'DNI o NIE' },
  { key: 'email', controlId: 'participant-email', label: 'Correo electrónico' },
  { key: 'phone', controlId: 'participant-phone', label: 'Teléfono de contacto' },
  { key: 'birthDate', controlId: 'participant-birth-date', label: 'Fecha de nacimiento' },
  { key: 'companions', controlId: 'participant-companions', label: 'Número de acompañantes' },
  { key: 'brand', controlId: 'vehicle-brand', label: 'Marca del vehículo' },
  { key: 'model', controlId: 'vehicle-model', label: 'Modelo del vehículo' },
  { key: 'year', controlId: 'vehicle-year', label: 'Año de fabricación' },
  { key: 'plate', controlId: 'vehicle-plate', label: 'Matrícula' },
  { key: 'category', controlId: 'vehicle-category', label: 'Categoría histórica' },
  { key: 'horsePower', controlId: 'vehicle-power', label: 'Potencia (CV)' },
  {
    key: 'history',
    controlId: 'vehicle-history',
    label: 'Breve historial del vehículo',
    isOptional: true,
  },
  { key: 'acceptRules', controlId: 'legal-accept-rules', label: 'Bases reglamentarias' },
  { key: 'acceptPrivacy', controlId: 'legal-accept-privacy', label: 'Política de privacidad' },
];

type ErrorMessageResolver = (errors: ValidationErrors) => string;

const FIELD_ERROR_RESOLVERS: Readonly<Record<RegistrationFieldKey, ErrorMessageResolver>> = {
  fullName: (errors) => {
    if (errors['required'] || errors['whitespace']) {
      return 'Introduce tu nombre y apellidos.';
    }
    if (errors['minlength']) {
      return `El nombre completo debe tener al menos ${MIN_FULL_NAME_LENGTH} caracteres.`;
    }
    return `El nombre completo no puede superar los ${MAX_FULL_NAME_LENGTH} caracteres.`;
  },
  dni: (errors) => {
    if (errors['required']) {
      return 'Introduce tu DNI o NIE.';
    }
    if (errors['dniLetter']) {
      return 'La letra de control del DNI o NIE no coincide con el número introducido.';
    }
    return 'El formato debe ser 8 dígitos y letra (DNI) o X/Y/Z, 7 dígitos y letra (NIE).';
  },
  email: (errors) =>
    errors['required']
      ? 'Introduce un correo electrónico de contacto.'
      : 'Introduce un correo electrónico válido (ej. piloto@classicmotorclub.es).',
  phone: (errors) =>
    errors['required']
      ? 'Introduce un teléfono de contacto.'
      : 'El teléfono debe tener exactamente 9 dígitos sin espacios ni prefijo.',
  birthDate: (errors) => {
    if (errors['required']) {
      return 'Indica tu fecha de nacimiento.';
    }
    if (errors['futureDate']) {
      return 'La fecha de nacimiento no puede ser posterior a la fecha del evento.';
    }
    if (errors['underage']) {
      return `Debes ser mayor de edad (≥ ${MIN_PARTICIPANT_AGE} años) en la fecha oficial del rally.`;
    }
    return 'La fecha de nacimiento introducida no es válida.';
  },
  companions: (errors) => {
    if (errors['required']) {
      return 'Indica el número de acompañantes (0 si participas sin acompañante).';
    }
    if (errors['min'] || errors['max']) {
      return `El número de acompañantes debe estar entre ${MIN_COMPANIONS} y ${MAX_COMPANIONS}.`;
    }
    return `Introduce un número entero de acompañantes entre ${MIN_COMPANIONS} y ${MAX_COMPANIONS}.`;
  },
  brand: (errors) => {
    if (errors['required'] || errors['whitespace']) {
      return 'Indica la marca del vehículo histórico.';
    }
    if (errors['minlength']) {
      return `La marca debe tener al menos ${MIN_BRAND_LENGTH} caracteres.`;
    }
    return `La marca no puede superar los ${MAX_BRAND_LENGTH} caracteres.`;
  },
  model: (errors) =>
    errors['required'] || errors['whitespace']
      ? 'Indica el modelo del vehículo histórico.'
      : `El modelo no puede superar los ${MAX_MODEL_LENGTH} caracteres.`,
  year: (errors) => {
    if (errors['required']) {
      return 'Indica el año de fabricación del vehículo.';
    }
    if (errors['min'] || errors['max']) {
      return `El año de fabricación debe estar entre ${MIN_VEHICLE_YEAR} y ${MAX_VEHICLE_YEAR}.`;
    }
    return 'Introduce un año de fabricación de 4 cifras sin decimales.';
  },
  plate: (errors) =>
    errors['required']
      ? 'Introduce la matrícula del vehículo.'
      : 'Formato no reconocido. Usa matrícula moderna (1234 ABC), histórica (H 1234 ABC) o provincial.',
  category: () => 'Selecciona una categoría histórica para el vehículo.',
  horsePower: (errors) => {
    if (errors['required']) {
      return 'Indica la potencia del vehículo en CV.';
    }
    if (errors['min']) {
      return 'La potencia del vehículo debe ser mayor que 0 CV.';
    }
    return 'Introduce una potencia entera positiva en CV.';
  },
  history: () => `El historial del vehículo no puede superar los ${MAX_HISTORY_LENGTH} caracteres.`,
  acceptRules: () => 'Debes aceptar las bases técnicas y normas de regularidad para inscribirte.',
  acceptPrivacy: () => 'Debes aceptar la política de privacidad para tramitar la solicitud.',
};

/**
 * Rechaza cadenas compuestas únicamente por espacios en blanco sin interferir con `required`.
 */
export const nonWhitespaceValidator: ValidatorFn = (
  control: AbstractControl<unknown>,
): ValidationErrors | null => {
  if (typeof control.value !== 'string' || control.value.length === 0) {
    return null;
  }

  return control.value.trim().length > 0 ? null : { whitespace: true };
};

/**
 * Devuelve el mensaje de error en español prioritario para un campo del formulario de inscripción.
 */
export function resolveRegistrationFieldError(
  field: RegistrationFieldKey,
  errors: ValidationErrors | null,
): string | null {
  if (!errors) {
    return null;
  }

  return FIELD_ERROR_RESOLVERS[field](errors);
}
