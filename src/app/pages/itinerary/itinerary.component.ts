import { ChangeDetectionStrategy, Component, OnInit, inject } from '@angular/core';

import { EVENT_INFO } from '../../core/constants/event.constants';
import { SCHEDULE_ACTIVITY_LABELS, ScheduleActivityKind } from '../../core/models/itinerary.model';
import { ItineraryService } from '../../core/services/itinerary.service';
import { AlertComponent } from '../../shared/components/alert/alert.component';
import { BadgeComponent, BadgeVariant } from '../../shared/components/badge/badge.component';
import { ButtonComponent } from '../../shared/components/button/button.component';
import { SectionTitleComponent } from '../../shared/components/section-title/section-title.component';
import { RouteStagesMapComponent } from './components/route-stages-map/route-stages-map.component';

const SCHEDULE_SKELETON_COUNT = 5;

const KIND_BADGE_VARIANTS: Readonly<Record<ScheduleActivityKind, BadgeVariant>> = {
  reception: 'neutral',
  inspection: 'warning',
  briefing: 'leather',
  stage: 'primary',
  meal: 'secondary',
  ceremony: 'success',
};

/**
 * Página de itinerario y programa (`/itinerario`).
 * Muestra el cronograma oficial de la jornada cargado desde `public/data/itinerary.json`
 * mediante `ItineraryService` con etiquetas `<time>` semánticas y estados accesibles.
 */
@Component({
  selector: 'cm-itinerary',
  imports: [
    AlertComponent,
    BadgeComponent,
    ButtonComponent,
    RouteStagesMapComponent,
    SectionTitleComponent,
  ],
  templateUrl: './itinerary.component.html',
  styleUrl: './itinerary.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ItineraryComponent implements OnInit {
  private readonly itineraryService = inject(ItineraryService);

  protected readonly event = EVENT_INFO;
  protected readonly skeletonItems = Array.from({ length: SCHEDULE_SKELETON_COUNT }, (_, i) => i);

  protected readonly eventDate = this.itineraryService.eventDate;
  protected readonly totalDistanceKm = this.itineraryService.totalDistanceKm;
  protected readonly schedule = this.itineraryService.schedule;
  protected readonly stages = this.itineraryService.stages;
  protected readonly isLoading = this.itineraryService.isLoading;
  protected readonly hasError = this.itineraryService.hasError;
  protected readonly errorMessage = this.itineraryService.errorMessage;

  ngOnInit(): void {
    this.itineraryService.load();
  }

  protected onRetryLoad(): void {
    this.itineraryService.load(true);
  }

  protected getKindLabel(kind: ScheduleActivityKind): string {
    return SCHEDULE_ACTIVITY_LABELS[kind];
  }

  protected getKindVariant(kind: ScheduleActivityKind): BadgeVariant {
    return KIND_BADGE_VARIANTS[kind];
  }

  protected getDateTimeAttr(time: string): string {
    const date = this.eventDate() || this.event.dateIso;
    return `${date}T${time}`;
  }
}
