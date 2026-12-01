import { FormControl } from '@angular/forms';

import { adultValidator } from './adult.validator';

describe('adultValidator', () => {
  const validatorOnEventDate = adultValidator(18, '2026-12-19');

  it('should return null for empty values', () => {
    expect(validatorOnEventDate(new FormControl(''))).toBeNull();
  });

  it('should accept participants who are 18 or older on the reference date', () => {
    expect(validatorOnEventDate(new FormControl('1985-06-14'))).toBeNull();
    expect(validatorOnEventDate(new FormControl('2008-12-19'))).toBeNull();
    expect(validatorOnEventDate(new FormControl('2008-02-29'))).toBeNull();
  });

  it('should reject participants younger than 18 on the reference date', () => {
    expect(validatorOnEventDate(new FormControl('2008-12-20'))).toEqual({
      underage: { requiredAge: 18, actualAge: 17 },
    });
    expect(validatorOnEventDate(new FormControl('2012-03-10'))).toEqual({
      underage: { requiredAge: 18, actualAge: 14 },
    });
  });

  it('should reject future dates and non-existent calendar dates', () => {
    expect(validatorOnEventDate(new FormControl('2027-01-01'))).toEqual({ futureDate: true });
    expect(validatorOnEventDate(new FormControl('2000-02-31'))).toEqual({ invalidDate: true });
    expect(validatorOnEventDate(new FormControl('1899-05-01'))).toEqual({ invalidDate: true });
    expect(validatorOnEventDate(new FormControl('no-es-fecha'))).toEqual({ invalidDate: true });
  });
});
