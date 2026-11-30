import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { CardComponent } from './card.component';

@Component({
  imports: [CardComponent],
  template: `
    <cm-card
      class="host-featured"
      variant="featured"
      padding="lg"
      [isInteractive]="true"
      ariaLabelledBy="vehicle-title"
    >
      <img cardMedia src="/images/vehicles/demo.webp" alt="Vehículo histórico de muestra" />
      <span cardHeader>Dorsal #01</span>
      <h3 id="vehicle-title">Jaguar E-Type 1963</h3>
      <span cardFooter>Ver ficha</span>
    </cm-card>

    <cm-card class="host-section" tag="section" variant="elevated" padding="sm">
      <h3>Panel de sección</h3>
    </cm-card>

    <cm-card class="host-div" tag="div">
      <p>Contenido genérico</p>
    </cm-card>
  `,
})
class CardHostTestComponent {}

describe('CardComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CardHostTestComponent],
    }).compileComponents();
  });

  it('should render article with all projected slots, variant and interactive classes', async () => {
    const fixture = TestBed.createComponent(CardHostTestComponent);
    await fixture.whenStable();
    const host = fixture.nativeElement as HTMLElement;
    const featured = host.querySelector('.host-featured article');

    expect(featured).toBeTruthy();
    expect(featured?.classList.contains('card--featured')).toBe(true);
    expect(featured?.classList.contains('card--interactive')).toBe(true);
    expect(featured?.getAttribute('aria-labelledby')).toBe('vehicle-title');
    expect(featured?.querySelector('.card__media img')).toBeTruthy();
    expect(featured?.querySelector('.card__header')?.textContent).toContain('Dorsal #01');
    expect(featured?.querySelector('.card__body')?.textContent).toContain('Jaguar E-Type 1963');
    expect(
      featured?.querySelector('.card__body')?.classList.contains('card__body--padding-lg'),
    ).toBe(true);
    expect(featured?.querySelector('.card__footer')?.textContent).toContain('Ver ficha');
  });

  it('should support section and div tags and keep unused slots empty', async () => {
    const fixture = TestBed.createComponent(CardHostTestComponent);
    await fixture.whenStable();
    const host = fixture.nativeElement as HTMLElement;
    const sectionCard = host.querySelector('.host-section section');
    const divCard = host.querySelector('.host-div div.card');

    expect(sectionCard).toBeTruthy();
    expect(sectionCard?.classList.contains('card--elevated')).toBe(true);
    expect(sectionCard?.querySelector('.card__media')?.childNodes.length).toBe(0);
    expect(sectionCard?.querySelector('.card__header')?.childNodes.length).toBe(0);
    expect(sectionCard?.querySelector('.card__footer')?.childNodes.length).toBe(0);
    expect(divCard).toBeTruthy();
  });
});
