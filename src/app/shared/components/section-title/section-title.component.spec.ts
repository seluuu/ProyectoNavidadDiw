import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { SectionTitleComponent } from './section-title.component';

@Component({
  imports: [SectionTitleComponent],
  template: `
    <cm-section-title
      class="host-default"
      eyebrow="Edición inaugural"
      title="Vehículos destacados"
      subtitle="Selección de clásicos participantes en el rally."
      headingId="destacados-heading"
    />

    <cm-section-title
      class="host-hero"
      title="I Rally Classic Motor"
      headingLevel="h1"
      align="center"
      surface="dark"
    />
  `,
})
class SectionTitleHostTestComponent {}

describe('SectionTitleComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SectionTitleHostTestComponent],
    }).compileComponents();
  });

  it('should render default h2 with eyebrow, subtitle, heading id and decorative rule', async () => {
    const fixture = TestBed.createComponent(SectionTitleHostTestComponent);
    await fixture.whenStable();
    const host = fixture.nativeElement as HTMLElement;
    const block = host.querySelector('.host-default');
    const heading = block?.querySelector('h2');
    const rule = block?.querySelector('.section-title__rule');

    expect(heading?.textContent?.trim()).toBe('Vehículos destacados');
    expect(heading?.getAttribute('id')).toBe('destacados-heading');
    expect(block?.querySelector('.section-title__eyebrow')?.textContent?.trim()).toBe(
      'Edición inaugural',
    );
    expect(block?.querySelector('.section-title__subtitle')?.textContent?.trim()).toBe(
      'Selección de clásicos participantes en el rally.',
    );
    expect(rule?.getAttribute('aria-hidden')).toBe('true');
    expect(block?.querySelectorAll('.section-title__rule-chrome').length).toBe(1);
  });

  it('should render configured heading level, centered rule and dark surface modifiers', async () => {
    const fixture = TestBed.createComponent(SectionTitleHostTestComponent);
    await fixture.whenStable();
    const host = fixture.nativeElement as HTMLElement;
    const block = host.querySelector('.host-hero');
    const heading = block?.querySelector('h1');

    expect(heading?.textContent?.trim()).toBe('I Rally Classic Motor');
    expect(heading?.classList.contains('section-title__heading--on-dark')).toBe(true);
    expect(block?.querySelector('.section-title--center')).toBeTruthy();
    expect(block?.querySelectorAll('.section-title__rule-chrome').length).toBe(2);
  });
});
