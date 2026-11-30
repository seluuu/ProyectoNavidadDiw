import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { Vehicle } from '../../../core/models/vehicle.model';
import { VehicleCardComponent } from './vehicle-card.component';

const SAMPLE_VEHICLE: Vehicle = {
  id: 'jaguar-e-type-1963',
  brand: 'Jaguar',
  model: 'E-Type Serie 1 Coupé',
  year: 1963,
  category: 'sports',
  horsePower: 265,
  engine: '6 cilindros en línea, 3.8 L, triple carburador SU',
  topSpeedKmh: 241,
  weightKg: 1220,
  history: 'Primera serie con faros carenados.',
  owner: 'Rodrigo Benítez',
  image: 'images/vehicles/jaguar-e-type-1963.jpg',
  imageAlt: 'Jaguar E-Type Serie 1 Coupé verde carreras de 1963',
  isFeatured: true,
};

@Component({
  imports: [VehicleCardComponent],
  template: `<cm-vehicle-card [vehicle]="vehicle" />`,
})
class VehicleCardHostTestComponent {
  readonly vehicle = SAMPLE_VEHICLE;
}

describe('VehicleCardComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VehicleCardHostTestComponent],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('should render semantic article with descriptive image, badges, specs and detail link', async () => {
    const fixture = TestBed.createComponent(VehicleCardHostTestComponent);
    await fixture.whenStable();
    const host = fixture.nativeElement as HTMLElement;
    const article = host.querySelector('article');
    const img = host.querySelector<HTMLImageElement>('img');
    const link = host.querySelector<HTMLAnchorElement>('a');

    expect(article).toBeTruthy();
    expect(article?.getAttribute('aria-labelledby')).toBe('vehicle-card-title-jaguar-e-type-1963');
    expect(img?.getAttribute('src')).toBe('images/vehicles/jaguar-e-type-1963.jpg');
    expect(img?.getAttribute('alt')).toBe('Jaguar E-Type Serie 1 Coupé verde carreras de 1963');
    expect(img?.getAttribute('loading')).toBe('lazy');
    expect(img?.getAttribute('width')).toBe('960');
    expect(img?.getAttribute('height')).toBe('640');

    expect(host.textContent).toContain('Deportivos');
    expect(host.textContent).toContain('1963');
    expect(host.textContent).toContain('Jaguar');
    expect(host.textContent).toContain('E-Type Serie 1 Coupé');
    expect(host.textContent).toContain('265 CV');
    expect(host.textContent).toContain('Destacado');

    expect(link?.getAttribute('href')).toBe('/catalogo/jaguar-e-type-1963');
    expect(link?.getAttribute('aria-label')).toBe(
      'Ver ficha técnica de Jaguar E-Type Serie 1 Coupé (1963)',
    );
  });
});
