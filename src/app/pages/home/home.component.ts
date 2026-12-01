import { ChangeDetectionStrategy, Component, OnInit, inject } from '@angular/core';

import { EVENT_INFO } from '../../core/constants/event.constants';
import { VehicleService } from '../../core/services/vehicle.service';
import { AlertComponent } from '../../shared/components/alert/alert.component';
import { BadgeComponent } from '../../shared/components/badge/badge.component';
import { ButtonComponent } from '../../shared/components/button/button.component';
import { CardComponent } from '../../shared/components/card/card.component';
import { SectionTitleComponent } from '../../shared/components/section-title/section-title.component';
import { VehicleCardComponent } from '../../shared/components/vehicle-card/vehicle-card.component';
import { MeetingPointMapComponent } from './components/meeting-point-map/meeting-point-map.component';

const FEATURED_SKELETON_COUNT = 4;

/**
 * Página de inicio (`/`): presenta el banner principal del evento, la selección reactiva
 * de vehículos destacados desde `VehicleService.featuredVehicles` y la localización del
 * punto de encuentro con mapa accesible y datos textuales.
 */
@Component({
  selector: 'cm-home',
  imports: [
    AlertComponent,
    BadgeComponent,
    ButtonComponent,
    CardComponent,
    MeetingPointMapComponent,
    SectionTitleComponent,
    VehicleCardComponent,
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeComponent implements OnInit {
  private readonly vehicleService = inject(VehicleService);

  protected readonly event = EVENT_INFO;
  protected readonly skeletonSlots = Array.from({ length: FEATURED_SKELETON_COUNT }, (_, i) => i);

  protected readonly featuredVehicles = this.vehicleService.featuredVehicles;
  protected readonly isLoading = this.vehicleService.isLoading;
  protected readonly hasError = this.vehicleService.hasError;
  protected readonly errorMessage = this.vehicleService.errorMessage;

  ngOnInit(): void {
    this.vehicleService.load();
  }

  protected onRetryLoad(): void {
    this.vehicleService.load(true);
  }
}
