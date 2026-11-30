import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { Vehicle } from '../../core/models/vehicle.model';
import { CatalogComponent } from './catalog.component';

const TEST_VEHICLES: Vehicle[] = [
  {
    id: 'bugatti-type-35b-1927',
    brand: 'Bugatti',
    model: 'Type 35B',
    year: 1927,
    category: 'pre-war',
    horsePower: 140,
    engine: '8 cilindros en línea, 2.3 L',
    history: 'Compitió en subidas pirenaicas.',
    owner: 'Enrique Valdés',
    image: 'images/vehicles/bugatti-type-35b-1927.jpg',
    imageAlt: 'Bugatti Type 35B de 1927 en azul francés',
    isFeatured: true,
  },
  {
    id: 'jaguar-e-type-1963',
    brand: 'Jaguar',
    model: 'E-Type Serie 1 Coupé',
    year: 1963,
    category: 'sports',
    horsePower: 265,
    engine: '6 cilindros en línea, 3.8 L',
    history: 'Primera serie con faros carenados.',
    owner: 'Rodrigo Benítez',
    image: 'images/vehicles/jaguar-e-type-1963.jpg',
    imageAlt: 'Jaguar E-Type Serie 1 Coupé de 1963 en verde carreras',
    isFeatured: true,
  },
];

describe('CatalogComponent', () => {
  let httpMock: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CatalogComponent],
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should render loading skeletons, then vehicles, and handle empty filter recovery', async () => {
    const fixture = TestBed.createComponent(CatalogComponent);
    fixture.detectChanges();

    const host = fixture.nativeElement as HTMLElement;
    expect(host.querySelector('[aria-busy="true"]')).toBeTruthy();
    expect(host.querySelectorAll('.catalog__skeleton-card').length).toBe(6);

    const request = httpMock.expectOne('data/vehicles.json');
    request.flush(TEST_VEHICLES);
    await fixture.whenStable();

    expect(host.querySelectorAll('.catalog__grid article').length).toBe(2);

    const searchInput = host.querySelector<HTMLInputElement>('#catalog-search');
    if (searchInput) {
      searchInput.value = 'inexistente';
      searchInput.dispatchEvent(new Event('input'));
    }
    await fixture.whenStable();

    expect(host.querySelector('.catalog__empty')?.textContent).toContain(
      'Ningún vehículo coincide',
    );

    const emptyResetButton = host.querySelector<HTMLButtonElement>('.catalog__empty button');
    emptyResetButton?.click();
    await fixture.whenStable();

    expect(host.querySelectorAll('.catalog__grid article').length).toBe(2);
  });

  it('should render error alert on HTTP failure and reload catalog on retry', async () => {
    const fixture = TestBed.createComponent(CatalogComponent);
    fixture.detectChanges();

    const failedRequest = httpMock.expectOne('data/vehicles.json');
    failedRequest.flush('Error de red', { status: 500, statusText: 'Server Error' });
    await fixture.whenStable();

    const host = fixture.nativeElement as HTMLElement;
    expect(host.querySelector('[role="alert"]')?.textContent).toContain(
      'No se ha podido cargar el catálogo',
    );

    const retryButton = host.querySelector<HTMLButtonElement>('.catalog__state-actions button');
    retryButton?.click();

    const retryRequest = httpMock.expectOne('data/vehicles.json');
    retryRequest.flush(TEST_VEHICLES);
    await fixture.whenStable();

    expect(host.querySelectorAll('.catalog__grid article').length).toBe(2);
  });
});
