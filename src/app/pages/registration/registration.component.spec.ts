import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { RegistrationComponent } from './registration.component';

function fillValidRegistrationForm(component: RegistrationComponent): void {
  component.registrationForm.setValue({
    participant: {
      fullName: 'Elena Domínguez Herrera',
      dni: '12345678-z',
      email: 'elena@classicmotorclub.es',
      phone: '600123456',
      birthDate: '1984-05-18',
      companions: 2,
    },
    vehicle: {
      brand: 'Jaguar',
      model: 'E-Type Serie 1 Coupé',
      year: 1963,
      plate: 'h 1963 bcm',
      category: 'sports',
      horsePower: 265,
      history: 'Restaurado en 2021 manteniendo mecánica original.',
    },
    legal: {
      acceptRules: true,
      acceptPrivacy: true,
    },
  });
}

describe('RegistrationComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RegistrationComponent],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('should render semantic form with 3 fieldsets, legends and paired labels', async () => {
    const fixture = TestBed.createComponent(RegistrationComponent);
    await fixture.whenStable();
    const host = fixture.nativeElement as HTMLElement;

    const fieldsets = host.querySelectorAll('form fieldset');
    expect(fieldsets.length).toBe(3);

    const legends = Array.from(host.querySelectorAll('fieldset > legend')).map((el) =>
      el.textContent?.trim(),
    );
    expect(legends[0]).toContain('Datos del participante');
    expect(legends[1]).toContain('Datos del vehículo histórico');
    expect(legends[2]).toContain('Bases reglamentarias y privacidad');

    const controls = host.querySelectorAll<HTMLElement>('input, select, textarea');
    expect(controls.length).toBe(15);
    for (const control of Array.from(controls)) {
      const id = control.getAttribute('id');
      expect(id).toBeTruthy();
      expect(host.querySelector(`label[for="${id}"]`)).toBeTruthy();
    }
  });

  it('should update reactive form values, live history counter and reset cleanly', async () => {
    const fixture = TestBed.createComponent(RegistrationComponent);
    await fixture.whenStable();
    const host = fixture.nativeElement as HTMLElement;

    const nameInput = host.querySelector<HTMLInputElement>('#participant-full-name');
    if (nameInput) {
      nameInput.value = 'Elena Domínguez';
      nameInput.dispatchEvent(new Event('input'));
    }

    const historyInput = host.querySelector<HTMLTextAreaElement>('#vehicle-history');
    if (historyInput) {
      historyInput.value = 'Restaurado en 2021';
      historyInput.dispatchEvent(new Event('input'));
    }
    await fixture.whenStable();

    expect(fixture.componentInstance.registrationForm.controls.participant.value.fullName).toBe(
      'Elena Domínguez',
    );
    expect(host.querySelector('.form-field__counter')?.textContent?.trim()).toBe('18 / 500');

    const resetButton = host.querySelector<HTMLButtonElement>('button[type="button"]');
    resetButton?.click();
    await fixture.whenStable();

    expect(fixture.componentInstance.registrationForm.controls.participant.value.fullName).toBe('');
    expect(host.querySelector('.form-field__counter')?.textContent?.trim()).toBe('0 / 500');
  });

  it('should show field errors on blur/touched for custom and synchronous validators', async () => {
    const fixture = TestBed.createComponent(RegistrationComponent);
    await fixture.whenStable();
    const host = fixture.nativeElement as HTMLElement;

    const dniInput = host.querySelector<HTMLInputElement>('#participant-dni');
    if (dniInput) {
      dniInput.value = '12345678A';
      dniInput.dispatchEvent(new Event('input'));
      dniInput.dispatchEvent(new Event('blur'));
    }

    const birthInput = host.querySelector<HTMLInputElement>('#participant-birth-date');
    if (birthInput) {
      birthInput.value = '2012-06-15';
      birthInput.dispatchEvent(new Event('input'));
      birthInput.dispatchEvent(new Event('blur'));
    }

    const plateInput = host.querySelector<HTMLInputElement>('#vehicle-plate');
    if (plateInput) {
      plateInput.value = 'INVALIDA';
      plateInput.dispatchEvent(new Event('input'));
      plateInput.dispatchEvent(new Event('blur'));
    }
    await fixture.whenStable();

    expect(dniInput?.getAttribute('aria-invalid')).toBe('true');
    expect(birthInput?.getAttribute('aria-invalid')).toBe('true');
    expect(plateInput?.getAttribute('aria-invalid')).toBe('true');

    const alertMessages = Array.from(host.querySelectorAll('[role="alert"]')).map(
      (el) => el.textContent ?? '',
    );
    expect(alertMessages.some((text) => text.includes('letra de control del DNI'))).toBe(true);
    expect(alertMessages.some((text) => text.includes('mayor de edad'))).toBe(true);
    expect(alertMessages.some((text) => text.includes('Formato no reconocido'))).toBe(true);
  });

  it('should show accessible error summary on invalid submit and focus target field on click', async () => {
    const fixture = TestBed.createComponent(RegistrationComponent);
    await fixture.whenStable();
    const host = fixture.nativeElement as HTMLElement;

    const form = host.querySelector<HTMLFormElement>('form');
    form?.dispatchEvent(new Event('submit'));
    await fixture.whenStable();

    const summary = host.querySelector<HTMLElement>('.registration__summary');
    expect(summary).toBeTruthy();

    const summaryButtons = host.querySelectorAll<HTMLButtonElement>('.registration__summary-link');
    expect(summaryButtons.length).toBe(13);

    const dniInput = host.querySelector<HTMLInputElement>('#participant-dni');
    const focusSpy = vi.spyOn(dniInput as HTMLInputElement, 'focus');
    const dniSummaryButton = Array.from(summaryButtons).find((btn) =>
      btn.textContent?.includes('DNI o NIE'),
    );
    dniSummaryButton?.click();

    expect(focusSpy).toHaveBeenCalledTimes(1);
  });

  it('should simulate valid submission, render status confirmation and allow starting a new registration', async () => {
    const fixture = TestBed.createComponent(RegistrationComponent);
    await fixture.whenStable();

    fillValidRegistrationForm(fixture.componentInstance);
    await fixture.whenStable();

    expect(fixture.componentInstance.registrationForm.valid).toBe(true);

    const host = fixture.nativeElement as HTMLElement;
    const form = host.querySelector<HTMLFormElement>('form');
    form?.dispatchEvent(new Event('submit'));
    await fixture.whenStable();

    expect(host.querySelector('form')).toBeNull();
    const confirmation = host.querySelector('cm-registration-confirmation');
    expect(confirmation).toBeTruthy();
    expect(confirmation?.querySelector('[role="status"]')).toBeTruthy();
    expect(confirmation?.textContent).toMatch(/CM-2026-\d{4}/);
    expect(confirmation?.textContent).toContain('12345678Z');
    expect(confirmation?.textContent).toContain('H 1963 BCM');
    expect(confirmation?.textContent).toContain('Jaguar E-Type Serie 1 Coupé');

    const newRegistrationButton =
      confirmation?.querySelector<HTMLButtonElement>('button[type="button"]');
    newRegistrationButton?.click();
    await fixture.whenStable();

    expect(host.querySelector('form')).toBeTruthy();
    expect(fixture.componentInstance.registrationForm.controls.participant.value.fullName).toBe('');
    expect(fixture.componentInstance.registrationForm.controls.participant.value.companions).toBe(
      0,
    );
  });
});
