import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

import {
  VEHICLE_CATEGORY_LABELS,
  Vehicle,
  VehicleCategory,
} from '../../../core/models/vehicle.model';
import { BadgeComponent, BadgeVariant } from '../badge/badge.component';
import { ButtonComponent } from '../button/button.component';
import { CardComponent } from '../card/card.component';

export type VehicleCardHeadingLevel = 'h2' | 'h3';

const CATEGORY_BADGE_VARIANTS: Readonly<Record<VehicleCategory, BadgeVariant>> = {
  'pre-war': 'leather',
  'post-war': 'neutral',
  sports: 'primary',
  luxury: 'secondary',
  competition: 'warning',
};

/**
 * Tarjeta semántica (`<article>`) de vehículo histórico reutilizable entre el catálogo
 * interactivo (`/catalogo`) y el bloque de vehículos destacados de la portada (`/`).
 */
@Component({
  selector: 'cm-vehicle-card',
  imports: [BadgeComponent, ButtonComponent, CardComponent],
  templateUrl: './vehicle-card.component.html',
  styleUrl: './vehicle-card.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class VehicleCardComponent {
  readonly vehicle = input.required<Vehicle>();
  readonly headingLevel = input<VehicleCardHeadingLevel>('h3');
  readonly isPriorityImage = input(false);

  protected readonly headingId = computed(() => `vehicle-card-title-${this.vehicle().id}`);
  protected readonly cardVariant = computed(() =>
    this.vehicle().isFeatured ? 'featured' : 'surface',
  );
  protected readonly categoryLabel = computed(
    () => VEHICLE_CATEGORY_LABELS[this.vehicle().category],
  );
  protected readonly categoryBadgeVariant = computed(
    () => CATEGORY_BADGE_VARIANTS[this.vehicle().category],
  );
  protected readonly titleClasses = computed(() =>
    this.vehicle().isFeatured
      ? 'vehicle-card__title vehicle-card__title--featured'
      : 'vehicle-card__title',
  );
  protected readonly detailRoute = computed(() => ['/catalogo', this.vehicle().id]);
  protected readonly detailAriaLabel = computed(() => {
    const item = this.vehicle();
    return `Ver ficha técnica de ${item.brand} ${item.model} (${item.year})`;
  });
}
