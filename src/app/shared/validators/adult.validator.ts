import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

const ISO_DATE_PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/;
const MIN_BIRTH_YEAR = 1900;
const DEFAULT_MIN_ADULT_AGE = 18;

interface CalendarDate {
  readonly year: number;
  readonly month: number;
  readonly day: number;
}

function parseIsoCalendarDate(value: string): CalendarDate | null {
  const match = ISO_DATE_PATTERN.exec(value.trim());
  if (!match) {
    return null;
  }

  const year = Number.parseInt(match[1], 10);
  const month = Number.parseInt(match[2], 10);
  const day = Number.parseInt(match[3], 10);

  if (year < MIN_BIRTH_YEAR || month < 1 || month > 12 || day < 1 || day > 31) {
    return null;
  }

  const checkDate = new Date(year, month - 1, day);
  const isRealCalendarDate =
    checkDate.getFullYear() === year &&
    checkDate.getMonth() === month - 1 &&
    checkDate.getDate() === day;

  return isRealCalendarDate ? { year, month, day } : null;
}

function getTodayCalendarDate(): CalendarDate {
  const now = new Date();
  return {
    year: now.getFullYear(),
    month: now.getMonth() + 1,
    day: now.getDate(),
  };
}

function isAfter(dateA: CalendarDate, dateB: CalendarDate): boolean {
  if (dateA.year !== dateB.year) {
    return dateA.year > dateB.year;
  }
  if (dateA.month !== dateB.month) {
    return dateA.month > dateB.month;
  }
  return dateA.day > dateB.day;
}

function calculateAgeOnDate(birth: CalendarDate, reference: CalendarDate): number {
  let age = reference.year - birth.year;
  const hasReachedBirthday =
    reference.month > birth.month ||
    (reference.month === birth.month && reference.day >= birth.day);

  if (!hasReachedBirthday) {
    age -= 1;
  }

  return age;
}

function resolveReferenceDate(referenceDateIso?: string): CalendarDate {
  if (!referenceDateIso) {
    return getTodayCalendarDate();
  }
  return parseIsoCalendarDate(referenceDateIso) ?? getTodayCalendarDate();
}

/**
 * Crea un validador de mayoría de edad (`>= minAge`) a partir de una fecha ISO (`AAAA-MM-DD`).
 * Si se indica `referenceDateIso`, calcula la edad en la fecha oficial del evento evitando
 * desfases de zona horaria; en caso contrario usa la fecha local actual.
 */
export function adultValidator(
  minAge = DEFAULT_MIN_ADULT_AGE,
  referenceDateIso?: string,
): ValidatorFn {
  return (control: AbstractControl<unknown>): ValidationErrors | null => {
    const rawValue = typeof control.value === 'string' ? control.value.trim() : '';
    if (rawValue.length === 0) {
      return null;
    }

    const birthDate = parseIsoCalendarDate(rawValue);
    if (!birthDate) {
      return { invalidDate: true };
    }

    const referenceDate = resolveReferenceDate(referenceDateIso);
    if (isAfter(birthDate, referenceDate)) {
      return { futureDate: true };
    }

    const age = calculateAgeOnDate(birthDate, referenceDate);
    if (age < minAge) {
      return { underage: { requiredAge: minAge, actualAge: age } };
    }

    return null;
  };
}
