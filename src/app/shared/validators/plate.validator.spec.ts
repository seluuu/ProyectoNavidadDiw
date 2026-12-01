import { FormControl } from '@angular/forms';

import { normalizePlateValue, plateValidator } from './plate.validator';

describe('plateValidator', () => {
  it('should return null for empty values', () => {
    expect(plateValidator(new FormControl(''))).toBeNull();
  });

  it('should accept modern, historical and classic provincial Spanish plates', () => {
    expect(plateValidator(new FormControl('1234 ABC'))).toBeNull();
    expect(plateValidator(new FormControl('1234-bcd'))).toBeNull();
    expect(plateValidator(new FormControl('H 1963 BCM'))).toBeNull();
    expect(plateValidator(new FormControl('H-1234-ABC'))).toBeNull();
    expect(plateValidator(new FormControl('M 4521 AB'))).toBeNull();
    expect(plateValidator(new FormControl('SG-1234-C'))).toBeNull();
    expect(plateValidator(new FormControl('M 123456'))).toBeNull();
    expect(plateValidator(new FormControl('B-54321'))).toBeNull();
  });

  it('should reject invalid license plate patterns', () => {
    expect(plateValidator(new FormControl('ABC 123'))).toEqual({ invalidPlate: true });
    expect(plateValidator(new FormControl('12345'))).toEqual({ invalidPlate: true });
    expect(plateValidator(new FormControl('MATRICULA'))).toEqual({ invalidPlate: true });
    expect(plateValidator(new FormControl('M 1234567'))).toEqual({ invalidPlate: true });
    expect(plateValidator(new FormControl('H 123 ABC'))).toEqual({ invalidPlate: true });
  });

  it('should normalize spacing and case for presentation', () => {
    expect(normalizePlateValue('  h   1963  bcm ')).toBe('H 1963 BCM');
  });
});
