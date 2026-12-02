import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';

import {
  MAX_VEHICLE_YEAR,
  MIN_VEHICLE_YEAR,
  VEHICLE_CATEGORIES,
  VEHICLE_CATEGORY_LABELS,
  VehicleCategory,
  VehicleSortOption,
} from '../../../../core/models/vehicle.model';
import { ButtonComponent } from '../../../../shared/components/button/button.component';
import { FormFieldControlDirective } from '../../../../shared/components/form-field/form-field-control.directive';
import { FormFieldComponent } from '../../../../shared/components/form-field/form-field.component';

interface CategoryOption {
  readonly value: VehicleCategory | 'all';
  readonly label: string;
}

interface SortSelectOption {
  readonly value: VehicleSortOption;
  readonly label: string;
}

const CATEGORY_OPTIONS: readonly CategoryOption[] = [
  { value: 'all', label: 'Todas las categorías' },
  ...VEHICLE_CATEGORIES.map((category) => ({
    value: category,
    label: VEHICLE_CATEGORY_LABELS[category],
  })),
];

const SORT_OPTIONS: readonly SortSelectOption[] = [
  { value: 'year-asc', label: 'Año: más antiguos primero' },
  { value: 'year-desc', label: 'Año: más recientes primero' },
  { value: 'power-desc', label: 'Potencia: mayor a menor' },
  { value: 'power-asc', label: 'Potencia: menor a mayor' },
  { value: 'name-asc', label: 'Marca y modelo (A–Z)' },
];

function isCategoryFilterValue(value: string): value is VehicleCategory | 'all' {
  return value === 'all' || VEHICLE_CATEGORIES.some((category) => category === value);
}

function isSortOptionValue(value: string): value is VehicleSortOption {
  return SORT_OPTIONS.some((option) => option.value === value);
}

/**
 * Barra de filtros interactivos en tiempo real del catálogo de vehículos.
 * Comunica cada cambio mediante salidas de señales (`output()`) hacia el contenedor
 * conectado a `VehicleService` y anuncia el recuento con `aria-live="polite"`.
 */
@Component({
  selector: 'cm-catalog-filters',
  imports: [ButtonComponent, FormFieldComponent, FormFieldControlDirective],
  templateUrl: './catalog-filters.component.html',
  styleUrl: './catalog-filters.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CatalogFiltersComponent {
  readonly searchTerm = input('');
  readonly selectedCategory = input<VehicleCategory | 'all'>('all');
  readonly maxYear = input<number>(MAX_VEHICLE_YEAR);
  readonly minYearBound = input<number>(MIN_VEHICLE_YEAR);
  readonly maxYearBound = input<number>(MAX_VEHICLE_YEAR);
  readonly sortBy = input<VehicleSortOption>('year-asc');
  readonly resultsCount = input(0);
  readonly totalCount = input(0);
  readonly hasActiveFilters = input(false);

  readonly searchTermChange = output<string>();
  readonly categoryChange = output<VehicleCategory | 'all'>();
  readonly maxYearChange = output<number>();
  readonly sortByChange = output<VehicleSortOption>();
  readonly resetFilters = output<void>();

  protected readonly categoryOptions = CATEGORY_OPTIONS;
  protected readonly sortOptions = SORT_OPTIONS;

  protected readonly maxYearDisplay = computed(() => `Hasta ${this.maxYear()}`);
  protected readonly maxYearAriaText = computed(() => `Hasta el año ${this.maxYear()}`);

  protected readonly resultsSummaryText = computed(() => {
    const shown = this.resultsCount();
    const total = this.totalCount();
    const noun = shown === 1 ? 'vehículo' : 'vehículos';
    return `Mostrando ${shown} ${noun} de ${total}`;
  });

  protected onSearchInput(event: Event): void {
    if (event.target instanceof HTMLInputElement) {
      this.searchTermChange.emit(event.target.value);
    }
  }

  protected onCategoryChange(event: Event): void {
    if (event.target instanceof HTMLSelectElement && isCategoryFilterValue(event.target.value)) {
      this.categoryChange.emit(event.target.value);
    }
  }

  protected onMaxYearInput(event: Event): void {
    if (!(event.target instanceof HTMLInputElement)) {
      return;
    }
    const parsedYear = Number(event.target.value);
    if (Number.isFinite(parsedYear)) {
      this.maxYearChange.emit(parsedYear);
    }
  }

  protected onSortChange(event: Event): void {
    if (event.target instanceof HTMLSelectElement && isSortOptionValue(event.target.value)) {
      this.sortByChange.emit(event.target.value);
    }
  }

  protected onResetClick(): void {
    if (!this.hasActiveFilters()) {
      return;
    }
    this.resetFilters.emit();
  }
}
