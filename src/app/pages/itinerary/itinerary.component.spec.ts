import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { ItineraryData } from '../../core/models/itinerary.model';
import { ItineraryComponent } from './itinerary.component';

const TEST_ITINERARY: ItineraryData = {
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
    {
      id: 'sch-02',
      time: '18:00',
      title: 'Entrega de trofeos',
      location: 'Ayuntamiento de Segovia',
      description: 'Clausura oficial del evento.',
      kind: 'ceremony',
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

describe('ItineraryComponent', () => {
  let httpMock: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ItineraryComponent],
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should render loading state and then semantic ordered schedule with time elements', async () => {
    const fixture = TestBed.createComponent(ItineraryComponent);
    fixture.detectChanges();

    const host = fixture.nativeElement as HTMLElement;
    expect(host.querySelector('[aria-busy="true"]')).toBeTruthy();

    const request = httpMock.expectOne('data/itinerary.json');
    request.flush(TEST_ITINERARY);
    await fixture.whenStable();

    const items = host.querySelectorAll('ol.itinerary__timeline > li');
    expect(items.length).toBe(2);
    expect(host.querySelector('time[datetime="2026-12-19T08:30"]')).toBeTruthy();
    expect(host.textContent).toContain('Recepción de participantes');
    expect(host.textContent).toContain('Entrega de trofeos');
    expect(host.querySelector('cm-route-stages-map svg[role="img"]')).toBeTruthy();
    expect(host.querySelectorAll('ol.route-map__stage-list > li').length).toBe(1);
  });

  it('should show error alert on failure and retry cleanly', async () => {
    const fixture = TestBed.createComponent(ItineraryComponent);
    fixture.detectChanges();

    const failedRequest = httpMock.expectOne('data/itinerary.json');
    failedRequest.flush('Error', { status: 500, statusText: 'Server Error' });
    await fixture.whenStable();

    const host = fixture.nativeElement as HTMLElement;
    expect(host.querySelector('[role="alert"]')).toBeTruthy();

    const retryButton = host.querySelector<HTMLButtonElement>('.itinerary__status button');
    retryButton?.click();

    const retryRequest = httpMock.expectOne('data/itinerary.json');
    retryRequest.flush(TEST_ITINERARY);
    await fixture.whenStable();

    expect(host.querySelectorAll('ol.itinerary__timeline > li').length).toBe(2);
  });
});
