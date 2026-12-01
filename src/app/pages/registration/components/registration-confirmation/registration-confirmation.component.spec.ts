import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { RegistrationSubmission } from '../../../../core/models/registration.model';
import { RegistrationConfirmationComponent } from './registration-confirmation.component';

const MOCK_SUBMISSION: RegistrationSubmission = {
  referenceCode: 'CM-2026-4812',
  submittedAtLabel: '01/12/2026, 16:30',
  participant: {
    fullName: 'Elena Domínguez Herrera',
    dni: '12345678Z',
    email: 'elena@classicmotorclub.es',
    phone: '600123456',
    birthDate: '1984-05-18',
    companions: 2,
  },
  vehicle: {
    brand: 'Jaguar',
    model: 'E-Type Serie 1 Coupé',
    year: 1963,
    plate: 'H 1963 BCM',
    category: 'sports',
    horsePower: 265,
    history: 'Restauración integral completada en 2021 con especificaciones de fábrica.',
  },
  acceptedRules: true,
  acceptedPrivacy: true,
};

describe('RegistrationConfirmationComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RegistrationConfirmationComponent],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('should render accessible status alert, reference badge and full participant/vehicle summary', async () => {
    const fixture = TestBed.createComponent(RegistrationConfirmationComponent);
    fixture.componentRef.setInput('submission', MOCK_SUBMISSION);
    await fixture.whenStable();

    const host = fixture.nativeElement as HTMLElement;
    const statusAlert = host.querySelector('[role="status"]');
    expect(statusAlert).toBeTruthy();
    expect(statusAlert?.textContent).toContain('CM-2026-4812');

    expect(host.textContent).toContain('Elena Domínguez Herrera');
    expect(host.textContent).toContain('12345678Z');
    expect(host.textContent).toContain('18/05/1984');
    expect(host.textContent).toContain('2 acompañantes');
    expect(host.textContent).toContain('Jaguar E-Type Serie 1 Coupé');
    expect(host.textContent).toContain('H 1963 BCM');
    expect(host.textContent).toContain('Deportivos');
    expect(host.textContent).toContain('265 CV');
    expect(host.textContent).toContain('Restauración integral completada en 2021');
  });

  it('should handle zero companions and empty history cleanly and emit newRegistration', async () => {
    const fixture = TestBed.createComponent(RegistrationConfirmationComponent);
    fixture.componentRef.setInput('submission', {
      ...MOCK_SUBMISSION,
      participant: { ...MOCK_SUBMISSION.participant, companions: 0 },
      vehicle: { ...MOCK_SUBMISSION.vehicle, history: '' },
    });
    let emitted = false;
    fixture.componentInstance.newRegistration.subscribe(() => {
      emitted = true;
    });
    await fixture.whenStable();

    const host = fixture.nativeElement as HTMLElement;
    expect(host.textContent).toContain('Sin acompañantes');
    expect(host.textContent).toContain('No especificado por el participante.');

    const resetButton = host.querySelector<HTMLButtonElement>('button[type="button"]');
    resetButton?.click();
    expect(emitted).toBe(true);
  });
});
