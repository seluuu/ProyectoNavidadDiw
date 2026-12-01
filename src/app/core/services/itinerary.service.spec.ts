import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';

import { ItineraryData } from '../models/itinerary.model';
import { ItineraryService } from './itinerary.service';

const MOCK_ITINERARY: ItineraryData = {
  eventDate: '2026-12-19',
  totalDistanceKm: 168,
  schedule: [
    {
      id: 'sch-01',
      time: '08:30',
      endTime: '09:00',
      title: 'Recepción de participantes',
      location: 'Plaza Mayor de Segovia',
      description: 'Entrega de dorsales y libro de ruta.',
      kind: 'reception',
    },
  ],
  stages: [
    {
      id: 'stage-1',
      order: 1,
      name: 'Tramo Real',
      origin: 'Segovia',
      destination: 'La Granja',
      estimatedTime: '10:30 – 11:05',
      distanceKm: 24,
      type: 'transit',
      altitudeMaxM: 1190,
      highlights: 'Salida neutralizada.',
    },
  ],
};

describe('ItineraryService', () => {
  let service: ItineraryService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });

    service = TestBed.inject(ItineraryService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should load itinerary JSON once and expose schedule and stages signals', () => {
    service.load();
    const request = httpMock.expectOne('data/itinerary.json');
    request.flush(MOCK_ITINERARY);

    expect(service.isLoading()).toBe(false);
    expect(service.hasError()).toBe(false);
    expect(service.totalDistanceKm()).toBe(168);
    expect(service.schedule().length).toBe(1);
    expect(service.stages().length).toBe(1);

    service.load();
    httpMock.expectNone('data/itinerary.json');
  });

  it('should set error state on failure and recover on forced reload', () => {
    service.load();
    const failedRequest = httpMock.expectOne('data/itinerary.json');
    failedRequest.flush('Error', { status: 500, statusText: 'Server Error' });

    expect(service.hasError()).toBe(true);
    expect(service.schedule()).toEqual([]);

    service.load(true);
    const retryRequest = httpMock.expectOne('data/itinerary.json');
    retryRequest.flush(MOCK_ITINERARY);

    expect(service.hasError()).toBe(false);
    expect(service.schedule().length).toBe(1);
  });
});
