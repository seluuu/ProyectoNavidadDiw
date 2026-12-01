import { FormControl } from '@angular/forms';

import { dniValidator, normalizeDniValue } from './dni.validator';

describe('dniValidator', () => {
  it('should return null for empty values so Validators.required owns presence checks', () => {
    expect(dniValidator(new FormControl(''))).toBeNull();
    expect(dniValidator(new FormControl('   '))).toBeNull();
  });

  it('should accept valid Spanish DNI and NIE numbers with optional hyphen or lowercase', () => {
    expect(dniValidator(new FormControl('12345678Z'))).toBeNull();
    expect(dniValidator(new FormControl('12345678-z'))).toBeNull();
    expect(dniValidator(new FormControl('X1234567L'))).toBeNull();
    expect(dniValidator(new FormControl('y 1234567 x'.replace(' ', '')))).toBeNull();
    expect(dniValidator(new FormControl('Y1234567X'))).toBeNull();
    expect(dniValidator(new FormControl('Z1234567R'))).toBeNull();
  });

  it('should reject malformed DNI/NIE formats', () => {
    expect(dniValidator(new FormControl('1234567Z'))).toEqual({ dniFormat: true });
    expect(dniValidator(new FormControl('A1234567Z'))).toEqual({ dniFormat: true });
    expect(dniValidator(new FormControl('12345678'))).toEqual({ dniFormat: true });
  });

  it('should reject valid formats whose control letter does not match', () => {
    expect(dniValidator(new FormControl('12345678A'))).toEqual({
      dniLetter: { expected: 'Z', actual: 'A' },
    });
    expect(dniValidator(new FormControl('X1234567A'))).toEqual({
      dniLetter: { expected: 'L', actual: 'A' },
    });
  });

  it('should normalize DNI/NIE strings to compact uppercase', () => {
    expect(normalizeDniValue(' 12345678-z ')).toBe('12345678Z');
    expect(normalizeDniValue('x1234567 l')).toBe('X1234567L');
  });
});
