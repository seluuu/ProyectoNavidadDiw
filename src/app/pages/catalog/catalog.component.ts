import { ChangeDetectionStrategy, Component, OnInit, inject } from '@angular/core';

import { VehicleCategory, VehicleSortOption } from '../../core/models/vehicle.model';
import { VehicleService } from '../../core/services/vehicle.service';
import { SectionTitleComponent } from '../../shared/components/section-title/section-title.component';
import { VehicleCardComponent } from '../../shared/components/vehicle-card/vehicle-card.component';
import { CatalogFiltersComponent } from './components/catalog-filters/catalog-filters.component';

/**
 * Vista principal del catálogo interactivo (`/catalogo`).
 * Conecta los controles de filtrado y la rejilla CSS Grid de vehículos directamente
 * a las señales reactivas de `VehicleService`.
 */
@Component({
  selector: 'cm-catalog',
  imports: [CatalogFiltersComponent, SectionTitleComponent, VehicleCardComponent],
  templateUrl: './catalog.component.html',
  styleUrl: './catalog.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CatalogComponent implements OnInit {
  private readonly vehicleService = inject(VehicleService);

  protected readonly filteredVehicles = this.vehicleService.filteredVehicles;
  protected readonly searchTerm = this.vehicleService.searchTerm;
  protected readonly selectedCategory = this.vehicleService.selectedCategory;
  protected readonly maxYear = this.vehicleService.maxYear;
  protected readonly yearBounds = this.vehicleService.availableYearBounds;
  protected readonly sortBy = this.vehicleService.sortBy;
  protected readonly resultsCount = this.vehicleService.resultsCount;
  protected readonly totalCount = this.vehicleService.totalCount;
  protected readonly hasActiveFilters = this.vehicleService.hasActiveFilters;

  ngOnInit(): void {
    this.vehicleService.load();
  }

  protected onSearchTermChange(term: string): void {
    this.vehicleService.setSearchTerm(term);
  }

  protected onCategoryChange(category: VehicleCategory | 'all'): void {
    this.vehicleService.setCategory(category);
  }

  protected onMaxYearChange(year: number): void {
    this.vehicleService.setMaxYear(year);
  }

  protected onSortByChange(sortBy: VehicleSortOption): void {
    this.vehicleService.setSortBy(sortBy);
  }

  protected onResetFilters(): void {
    this.vehicleService.resetFilters();
  }
}
