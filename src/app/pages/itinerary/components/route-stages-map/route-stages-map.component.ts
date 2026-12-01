import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

import {
  ROUTE_STAGE_TYPE_LABELS,
  RouteStage,
  RouteStageType,
} from '../../../../core/models/itinerary.model';
import { BadgeComponent } from '../../../../shared/components/badge/badge.component';
import { CardComponent } from '../../../../shared/components/card/card.component';

/**
 * Mapa vectorial SVG accesible de las etapas del recorrido circular del rally
 * acompañado de su alternativa textual completa en lista ordenada (`<ol>`).
 */
@Component({
  selector: 'cm-route-stages-map',
  imports: [BadgeComponent, CardComponent],
  templateUrl: './route-stages-map.component.html',
  styleUrl: './route-stages-map.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RouteStagesMapComponent {
  readonly stages = input.required<readonly RouteStage[]>();
  readonly totalDistanceKm = input.required<number>();

  protected readonly regularityDistanceKm = computed(() =>
    this.stages()
      .filter((stage) => stage.type === 'regularity')
      .reduce((total, stage) => total + stage.distanceKm, 0),
  );

  protected readonly transitDistanceKm = computed(() =>
    this.stages()
      .filter((stage) => stage.type === 'transit')
      .reduce((total, stage) => total + stage.distanceKm, 0),
  );

  protected getStageTypeLabel(type: RouteStageType): string {
    return ROUTE_STAGE_TYPE_LABELS[type];
  }
}
