import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { StyleGuideComponent } from './style-guide.component';

describe('StyleGuideComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StyleGuideComponent],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('should render a single h1 and all 5 live style guide sections', async () => {
    const fixture = TestBed.createComponent(StyleGuideComponent);
    await fixture.whenStable();
    const host = fixture.nativeElement as HTMLElement;

    expect(host.querySelectorAll('h1').length).toBe(1);
    expect(host.querySelector('#paleta')).toBeTruthy();
    expect(host.querySelector('#tipografia')).toBeTruthy();
    expect(host.querySelector('#botones')).toBeTruthy();
    expect(host.querySelector('#componentes')).toBeTruthy();
    expect(host.querySelector('#espaciados')).toBeTruthy();

    expect(host.querySelectorAll('.style-palette__card').length).toBe(20);
    expect(host.querySelectorAll('.style-buttons__state-cell').length).toBe(15);
    expect(host.querySelectorAll('.style-layout__spacing-row').length).toBe(9);
    expect(host.querySelectorAll('.style-layout__bp-card').length).toBe(3);
  });

  it('should expose live color tokens, contrast ratios, form states and dismissible alert', async () => {
    const fixture = TestBed.createComponent(StyleGuideComponent);
    await fixture.whenStable();
    const host = fixture.nativeElement as HTMLElement;

    expect(host.textContent).toContain('$color-brg-500');
    expect(host.textContent).toContain('#004225');
    expect(host.textContent).toContain('10.32:1');
    expect(host.textContent).toContain('Playfair Display');
    expect(host.textContent).toContain('Source Sans 3');
    expect(host.textContent).toContain('IBM Plex Mono');

    expect(host.querySelector('#sg-input-error')?.getAttribute('aria-invalid')).toBe('true');
    expect(host.querySelector('#sg-input-disabled')?.hasAttribute('disabled')).toBe(true);
    expect(host.querySelector('.style-components__nav-link[aria-current="page"]')).toBeTruthy();

    const dismissButton = host.querySelector<HTMLButtonElement>(
      'button[aria-label="Cerrar alerta de ejemplo"]',
    );
    expect(dismissButton).toBeTruthy();
    dismissButton?.click();
    await fixture.whenStable();

    expect(host.querySelector('button[aria-label="Cerrar alerta de ejemplo"]')).toBeNull();
    expect(host.textContent).toContain('Restaurar alerta descartable');
  });
});
