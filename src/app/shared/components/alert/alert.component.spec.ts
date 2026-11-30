import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { AlertComponent } from './alert.component';

@Component({
  imports: [AlertComponent],
  template: `
    <cm-alert class="host-info" title="Punto de encuentro">
      La recepción abrirá a las 08:30 en la Plaza Mayor.
    </cm-alert>

    <cm-alert
      class="host-error"
      variant="error"
      title="Revisa los campos"
      [isDismissible]="true"
      dismissLabel="Descartar error"
      (dismissed)="onDismissed()"
    >
      El formato del DNI no es válido.
    </cm-alert>

    <cm-alert class="host-static" variant="warning" role="none">
      Muestra estática para guía de estilo.
    </cm-alert>
  `,
})
class AlertHostTestComponent {
  readonly dismissCount = signal(0);

  onDismissed(): void {
    this.dismissCount.update((count) => count + 1);
  }
}

describe('AlertComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AlertHostTestComponent],
    }).compileComponents();
  });

  it('should render default info alert with status role and title', async () => {
    const fixture = TestBed.createComponent(AlertHostTestComponent);
    await fixture.whenStable();
    const host = fixture.nativeElement as HTMLElement;
    const alert = host.querySelector('.host-info .alert');

    expect(alert).toBeTruthy();
    expect(alert?.classList.contains('alert--info')).toBe(true);
    expect(alert?.getAttribute('role')).toBe('status');
    expect(alert?.querySelector('.alert__title')?.textContent?.trim()).toBe('Punto de encuentro');
    expect(alert?.querySelector('.alert__body')?.textContent).toContain('08:30');
    expect(alert?.querySelector('.alert__dismiss')).toBeNull();
  });

  it('should render error alert with alert role and emit dismissed event on click', async () => {
    const fixture = TestBed.createComponent(AlertHostTestComponent);
    await fixture.whenStable();
    const host = fixture.nativeElement as HTMLElement;
    const alert = host.querySelector('.host-error .alert');
    const dismissButton = alert?.querySelector<HTMLButtonElement>('.alert__dismiss');

    expect(alert?.classList.contains('alert--error')).toBe(true);
    expect(alert?.getAttribute('role')).toBe('alert');
    expect(dismissButton?.getAttribute('aria-label')).toBe('Descartar error');

    dismissButton?.click();
    expect(fixture.componentInstance.dismissCount()).toBe(1);
  });

  it('should omit role attribute when role input is none', async () => {
    const fixture = TestBed.createComponent(AlertHostTestComponent);
    await fixture.whenStable();
    const staticAlert = (fixture.nativeElement as HTMLElement).querySelector('.host-static .alert');

    expect(staticAlert?.classList.contains('alert--warning')).toBe(true);
    expect(staticAlert?.hasAttribute('role')).toBe(false);
  });
});
