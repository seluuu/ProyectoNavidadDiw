import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { EVENT_INFO } from '../../core/constants/event.constants';
import { Vehicle } from '../../core/models/vehicle.model';
import { HomeComponent } from './home.component';

const MOCK_VEHICLES: Vehicle[] = [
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
    imageAlt: 'Bugatti Type 35B azul francés de 1927',
    isFeatured: true,
  },
  {
    id: 'bentley-4-5-litre-1929',
    brand: 'Bentley',
    model: '4½ Litre Tourer',
    year: 1929,
    category: 'pre-war',
    horsePower: 110,
    engine: '4 cilindros en línea, 4.4 L',
    history: 'Carrozado por Vanden Plas.',
    owner: 'Beatriz Alcázar',
    image: 'images/vehicles/bentley-4-5-litre-1929.jpg',
    imageAlt: 'Bentley 4½ Litre verde carreras de 1929',
    isFeatured: false,
  },
];

describe('HomeComponent', () => {
  let httpMock: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomeComponent],
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should render hero CTA, only featured vehicle cards, and accessible meeting point map', async () => {
    const fixture = TestBed.createComponent(HomeComponent);
    fixture.detectChanges();

    const request = httpMock.expectOne('data/vehicles.json');
    request.flush(MOCK_VEHICLES);
    await fixture.whenStable();

    const host = fixture.nativeElement as HTMLElement;
    expect(host.querySelector('h1')?.textContent?.trim()).toBe(EVENT_INFO.name);
    expect(host.querySelector('.home-hero__actions a')?.getAttribute('href')).toBe('/inscripcion');
    expect(host.querySelectorAll('.home-featured__grid article').length).toBe(1);
    expect(host.querySelector('.home-featured__grid')?.textContent).toContain('Type 35B');
    expect(host.querySelector('svg[role="img"]')).toBeTruthy();
    expect(host.querySelector('.home-location')?.textContent).toContain(
      EVENT_INFO.meetingPointAddress,
    );
  });
});
