import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { RouteStage } from '../../../../core/models/itinerary.model';
import { RouteStagesMapComponent } from './route-stages-map.component';

const TEST_STAGES: RouteStage[] = [
  {
    id: 'stage-1',
    order: 1,
    name: 'Tramo Real de San Ildefonso',
    origin: 'Segovia',
    destination: 'La Granja',
    estimatedTime: '10:30 – 11:05',
    distanceKm: 24,
    type: 'transit',
    altitudeMaxM: 1190,
    highlights: 'Salida neutralizada.',
  },
  {
    id: 'stage-2',
    order: 2,
    name: 'Siete Revueltas y Navacerrada',
    origin: 'La Granja',
    destination: 'Rascafría',
    estimatedTime: '11:05 – 12:15',
    distanceKm: 34,
    type: 'regularity',
    altitudeMaxM: 1858,
    highlights: 'Sector cronometrado de montaña.',
  },
];

@Component({
  imports: [RouteStagesMapComponent],
  template: `<cm-route-stages-map [stages]="stages" [totalDistanceKm]="58" />`,
})
class RouteStagesMapHostTestComponent {
  readonly stages = TEST_STAGES;
}

describe('RouteStagesMapComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RouteStagesMapHostTestComponent],
    }).compileComponents();
  });

  it('should render accessible SVG map with title/desc, legend totals and textual stage list', async () => {
    const fixture = TestBed.createComponent(RouteStagesMapHostTestComponent);
    await fixture.whenStable();
    const host = fixture.nativeElement as HTMLElement;
    const svg = host.querySelector('svg[role="img"]');

    expect(svg).toBeTruthy();
    expect(svg?.querySelector('title')?.textContent).toContain('5 etapas');
    expect(svg?.querySelector('desc')?.textContent).toContain('58 kilómetros');
    expect(host.querySelector('.route-map__legend')?.textContent).toContain('Regularidad (34 km)');
    expect(host.querySelector('.route-map__legend')?.textContent).toContain('Tránsito (24 km)');

    const stageItems = host.querySelectorAll('ol.route-map__stage-list > li');
    expect(stageItems.length).toBe(2);
    expect(stageItems[0].textContent).toContain('Etapa 1');
    expect(stageItems[0].textContent).toContain('Tránsito');
    expect(stageItems[1].textContent).toContain('Etapa 2');
    expect(stageItems[1].textContent).toContain('Regularidad');
    expect(stageItems[1].textContent).toContain('34 km');
  });
});
