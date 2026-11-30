import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { BadgeComponent } from './badge.component';

@Component({
  imports: [BadgeComponent],
  template: `
    <cm-badge class="host-default">Clásico</cm-badge>
    <cm-badge
      class="host-dorsal"
      variant="primary"
      size="sm"
      [isMono]="true"
      ariaLabel="Dorsal número 14"
    >
      #14
    </cm-badge>
    <cm-badge class="host-error" variant="error">Plazas agotadas</cm-badge>
  `,
})
class BadgeHostTestComponent {}

describe('BadgeComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BadgeHostTestComponent],
    }).compileComponents();
  });

  it('should render default neutral badge', async () => {
    const fixture = TestBed.createComponent(BadgeHostTestComponent);
    await fixture.whenStable();
    const badge = (fixture.nativeElement as HTMLElement).querySelector('.host-default span');

    expect(badge).toBeTruthy();
    expect(badge?.classList.contains('badge--neutral')).toBe(true);
    expect(badge?.classList.contains('badge--md')).toBe(true);
    expect(badge?.textContent?.trim()).toBe('Clásico');
  });

  it('should apply variant, size, monospace style and aria-label', async () => {
    const fixture = TestBed.createComponent(BadgeHostTestComponent);
    await fixture.whenStable();
    const host = fixture.nativeElement as HTMLElement;
    const dorsal = host.querySelector('.host-dorsal span');
    const errorBadge = host.querySelector('.host-error span');

    expect(dorsal?.classList.contains('badge--primary')).toBe(true);
    expect(dorsal?.classList.contains('badge--sm')).toBe(true);
    expect(dorsal?.classList.contains('badge--mono')).toBe(true);
    expect(dorsal?.getAttribute('aria-label')).toBe('Dorsal número 14');
    expect(errorBadge?.classList.contains('badge--error')).toBe(true);
  });
});
