import {
  ChangeDetectionStrategy,
  Component,
  OnInit,
  computed,
  effect,
  inject,
  input,
} from '@angular/core';
import { Title } from '@angular/platform-browser';

import { VEHICLE_CATEGORY_LABELS, VehicleCategory } from '../../core/models/vehicle.model';
import { VehicleService } from '../../core/services/vehicle.service';
import { AlertComponent } from '../../shared/components/alert/alert.component';
import { BadgeComponent, BadgeVariant } from '../../shared/components/badge/badge.component';
import { ButtonComponent } from '../../shared/components/button/button.component';
import { CardComponent } from '../../shared/components/card/card.component';
import { SectionTitleComponent } from '../../shared/components/section-title/section-title.component';

interface VehicleSpecEntry {
  readonly label: string;
  readonly value: string;
}

const DEFAULT_DETAIL_TITLE = 'Ficha del vehículo · I Rally Classic Motor';

const CATEGORY_BADGE_VARIANTS: Readonly<Record<VehicleCategory, BadgeVariant>> = {
  'pre-war': 'leather',
  'post-war': 'neutral',
  sports: 'primary',
  luxury: 'secondary',
  competition: 'warning',
};

/**
 * Vista de ficha técnica detallada de un automóvil histórico (`/catalogo/:id`).
 * Recibe el parámetro `id` mediante `withComponentInputBinding()`, consulta de forma
 * reactiva `VehicleService` y presenta especificaciones, historial y estados accesibles.
 */
@Component({
  selector: 'cm-catalog-detail',
  imports: [AlertComponent, BadgeComponent, ButtonComponent, CardComponent, SectionTitleComponent],
  templateUrl: './catalog-detail.component.html',
  styleUrl: './catalog-detail.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CatalogDetailComponent implements OnInit {
  private readonly vehicleService = inject(VehicleService);
  private readonly titleService = inject(Title);

  readonly id = input('');

  protected readonly isLoading = this.vehicleService.isLoading;
  protected readonly hasError = this.vehicleService.hasError;
  protected readonly errorMessage = this.vehicleService.errorMessage;

  protected readonly vehicle = computed(() => {
    const vehicleId = this.id();
    return vehicleId ? this.vehicleService.findById(vehicleId) : undefined;
  });

  protected readonly categoryLabel = computed(() => {
    const item = this.vehicle();
    return item ? VEHICLE_CATEGORY_LABELS[item.category] : '';
  });

  protected readonly categoryBadgeVariant = computed<BadgeVariant>(() => {
    const item = this.vehicle();
    return item ? CATEGORY_BADGE_VARIANTS[item.category] : 'neutral';
  });

  protected readonly specEntries = computed<readonly VehicleSpecEntry[]>(() => {
    const item = this.vehicle();
    if (!item) {
      return [];
    }
    const entries: VehicleSpecEntry[] = [
      { label: 'Marca y modelo', value: `${item.brand} ${item.model}` },
      { label: 'Año de fabricación', value: String(item.year) },
      { label: 'Categoría', value: VEHICLE_CATEGORY_LABELS[item.category] },
      { label: 'Potencia declarada', value: `${item.horsePower} CV` },
      { label: 'Motorización', value: item.engine },
    ];
    if (item.topSpeedKmh !== undefined) {
      entries.push({ label: 'Velocidad máxima', value: `${item.topSpeedKmh} km/h` });
    }
    if (item.weightKg !== undefined) {
      entries.push({ label: 'Peso en vacío', value: `${item.weightKg} kg` });
    }
    entries.push({ label: 'Propietario / Escudería', value: item.owner });
    return entries;
  });

  protected readonly isNotFound = computed(
    () => !this.isLoading() && !this.hasError() && !this.vehicle(),
  );

  constructor() {
    effect(() => {
      const item = this.vehicle();
      if (item) {
        this.titleService.setTitle(
          `${item.brand} ${item.model} (${item.year}) · I Rally Classic Motor`,
        );
      } else {
        this.titleService.setTitle(DEFAULT_DETAIL_TITLE);
      }
    });
  }

  ngOnInit(): void {
    this.vehicleService.load();
  }

  protected onRetryLoad(): void {
    this.vehicleService.load(true);
  }
}
