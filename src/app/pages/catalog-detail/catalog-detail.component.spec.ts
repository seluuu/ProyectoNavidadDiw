import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { Title } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';

import { Vehicle } from '../../core/models/vehicle.model';
import { CatalogDetailComponent } from './catalog-detail.component';

const TEST_VEHICLES: Vehicle[] = [
  {
    id: 'jaguar-e-type-1963',
    brand: 'Jaguar',
    model: 'E-Type Serie 1 Coupé',
    year: 1963,
    category: 'sports',
    horsePower: 265,
    engine: '6 cilindros en línea, 3.8 L, triple carburador SU',
    topSpeedKmh: 241,
    weightKg: 1220,
    history: 'Ejemplar de primera serie con consola en aluminio cepillado.',
    owner: 'Rodrigo Benítez',
    image: 'images/vehicles/jaguar-e-type-1963.jpg',
    imageAlt: 'Jaguar E-Type Serie 1 Coupé de 1963 en verde carreras',
    isFeatured: true,
  },
];

describe('CatalogDetailComponent', () => {
  let httpMock: HttpTestingController;
  let titleService: Title;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CatalogDetailComponent],
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    httpMock = TestBed.inject(HttpTestingController);
    titleService = TestBed.inject(Title);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should show loading state and then render full specs, history and dynamic title', async () => {
    const fixture = TestBed.createComponent(CatalogDetailComponent);
    fixture.componentRef.setInput('id', 'jaguar-e-type-1963');
    fixture.detectChanges();

    const host = fixture.nativeElement as HTMLElement;
    expect(host.querySelector('[aria-busy="true"]')).toBeTruthy();

    const request = httpMock.expectOne('data/vehicles.json');
    request.flush(TEST_VEHICLES);
    await fixture.whenStable();

    expect(host.querySelector('h1')?.textContent?.trim()).toBe('E-Type Serie 1 Coupé');
    expect(host.querySelector('img')?.getAttribute('alt')).toBe(
      'Jaguar E-Type Serie 1 Coupé de 1963 en verde carreras',
    );
    expect(host.textContent).toContain('265 CV');
    expect(host.textContent).toContain('241 km/h');
    expect(host.textContent).toContain('1220 kg');
    expect(host.textContent).toContain('Ejemplar de primera serie');
    expect(titleService.getTitle()).toBe(
      'Jaguar E-Type Serie 1 Coupé (1963) · I Rally Classic Motor',
    );
  });

  it('should show error state and recover when clicking retry', async () => {
    const fixture = TestBed.createComponent(CatalogDetailComponent);
    fixture.componentRef.setInput('id', 'jaguar-e-type-1963');
    fixture.detectChanges();

    const failedRequest = httpMock.expectOne('data/vehicles.json');
    failedRequest.flush('Error', { status: 500, statusText: 'Server Error' });
    await fixture.whenStable();

    const host = fixture.nativeElement as HTMLElement;
    expect(host.querySelector('[role="alert"]')).toBeTruthy();

    const retryButton = host.querySelector<HTMLButtonElement>(
      '.catalog-detail__state-actions button',
    );
    retryButton?.click();

    const retryRequest = httpMock.expectOne('data/vehicles.json');
    retryRequest.flush(TEST_VEHICLES);
    await fixture.whenStable();

    expect(host.querySelector('h1')?.textContent?.trim()).toBe('E-Type Serie 1 Coupé');
  });

  it('should render warning alert when requested vehicle id does not exist', async () => {
    const fixture = TestBed.createComponent(CatalogDetailComponent);
    fixture.componentRef.setInput('id', 'vehiculo-inexistente');
    fixture.detectChanges();

    const request = httpMock.expectOne('data/vehicles.json');
    request.flush(TEST_VEHICLES);
    await fixture.whenStable();

    const host = fixture.nativeElement as HTMLElement;
    expect(host.querySelector('[role="alert"]')?.textContent).toContain('Vehículo no encontrado');
  });
});
