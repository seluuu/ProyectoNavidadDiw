import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';

import { MAX_VEHICLE_YEAR, MIN_VEHICLE_YEAR, Vehicle } from '../models/vehicle.model';
import { VehicleService } from './vehicle.service';

const MOCK_VEHICLES: Vehicle[] = [
  {
    id: 'bugatti-type-35b-1927',
    brand: 'Bugatti',
    model: 'Type 35B',
    year: 1927,
    category: 'pre-war',
    horsePower: 140,
    engine: '8 cilindros en línea, 2.3 L',
    topSpeedKmh: 210,
    weightKg: 750,
    history: 'Compitió en subidas pirenaicas.',
    owner: 'Enrique Valdés',
    image: 'images/vehicles/bugatti-type-35b-1927.jpg',
    imageAlt: 'Bugatti Type 35B azul francés de 1927 en patio histórico',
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
    topSpeedKmh: 241,
    weightKg: 1220,
    history: 'Primera serie con faros carenados.',
    owner: 'Rodrigo Benítez',
    image: 'images/vehicles/jaguar-e-type-1963.jpg',
    imageAlt: 'Jaguar E-Type Coupé verde carreras de 1963',
    isFeatured: true,
  },
  {
    id: 'audi-sport-quattro-1984',
    brand: 'Audi',
    model: 'Sport Quattro',
    year: 1984,
    category: 'competition',
    horsePower: 306,
    engine: '5 cilindros turbo 20V, 2.1 L',
    topSpeedKmh: 250,
    weightKg: 1300,
    history: 'Homologación Grupo B de batalla corta.',
    owner: 'Elena Domínguez',
    image: 'images/vehicles/audi-sport-quattro-1984.jpg',
    imageAlt: 'Audi Sport Quattro rojo carmesí de 1984',
    isFeatured: false,
  },
];

describe('VehicleService', () => {
  let service: VehicleService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });

    service = TestBed.inject(VehicleService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  function loadMockVehicles(): void {
    service.load();
    const request = httpMock.expectOne('data/vehicles.json');
    expect(request.request.method).toBe('GET');
    request.flush(MOCK_VEHICLES);
  }

  it('should load vehicles once, expose featured items and compute year bounds', () => {
    expect(service.isLoading()).toBe(true);
    expect(service.hasError()).toBe(false);

    loadMockVehicles();

    expect(service.isLoading()).toBe(false);
    expect(service.hasError()).toBe(false);
    expect(service.totalCount()).toBe(3);
    expect(service.resultsCount()).toBe(3);
    expect(service.featuredVehicles().map((vehicle) => vehicle.id)).toEqual([
      'bugatti-type-35b-1927',
      'jaguar-e-type-1963',
    ]);
    expect(service.availableYearBounds()).toEqual({ min: 1927, max: 1984 });

    // Una segunda llamada sin force no debe lanzar una petición repetida
    service.load();
    httpMock.expectNone('data/vehicles.json');
  });

  it('should expose error state on HTTP failure and recover on forced retry', () => {
    service.load();
    const failedRequest = httpMock.expectOne('data/vehicles.json');
    failedRequest.flush('Error de servidor', { status: 500, statusText: 'Server Error' });

    expect(service.isLoading()).toBe(false);
    expect(service.hasError()).toBe(true);
    expect(service.errorMessage()).toBeTruthy();
    expect(service.vehicles()).toEqual([]);

    service.load(true);
    const retryRequest = httpMock.expectOne('data/vehicles.json');
    retryRequest.flush(MOCK_VEHICLES);

    expect(service.hasError()).toBe(false);
    expect(service.errorMessage()).toBeNull();
    expect(service.totalCount()).toBe(3);
  });

  it('should filter reactively by accent-insensitive search, category and year range', () => {
    loadMockVehicles();

    service.setSearchTerm('coupe');
    expect(service.resultsCount()).toBe(1);
    expect(service.filteredVehicles()[0].id).toBe('jaguar-e-type-1963');
    expect(service.hasActiveFilters()).toBe(true);

    service.setSearchTerm('');
    service.setCategory('competition');
    expect(service.filteredVehicles().map((vehicle) => vehicle.id)).toEqual([
      'audi-sport-quattro-1984',
    ]);

    service.setCategory('all');
    service.setMaxYear(1965);
    expect(service.filteredVehicles().map((vehicle) => vehicle.id)).toEqual([
      'bugatti-type-35b-1927',
      'jaguar-e-type-1963',
    ]);

    service.setMinYear(1970);
    expect(service.maxYear()).toBe(1970);
    expect(service.isEmptyResult()).toBe(true);

    service.resetFilters();
    expect(service.hasActiveFilters()).toBe(false);
    expect(service.minYear()).toBe(MIN_VEHICLE_YEAR);
    expect(service.maxYear()).toBe(MAX_VEHICLE_YEAR);
    expect(service.resultsCount()).toBe(3);
  });

  it('should sort filtered vehicles and locate items by id', () => {
    loadMockVehicles();

    service.setSortBy('power-desc');
    expect(service.filteredVehicles().map((vehicle) => vehicle.id)).toEqual([
      'audi-sport-quattro-1984',
      'jaguar-e-type-1963',
      'bugatti-type-35b-1927',
    ]);

    service.setSortBy('year-desc');
    expect(service.filteredVehicles().map((vehicle) => vehicle.year)).toEqual([1984, 1963, 1927]);

    service.setSortBy('name-asc');
    expect(service.filteredVehicles().map((vehicle) => vehicle.brand)).toEqual([
      'Audi',
      'Bugatti',
      'Jaguar',
    ]);

    expect(service.findById('jaguar-e-type-1963')?.model).toBe('E-Type Serie 1 Coupé');
    expect(service.findById('inexistente')).toBeUndefined();
  });
});
