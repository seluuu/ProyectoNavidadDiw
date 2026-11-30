import { HttpClient } from '@angular/common/http';
import { Injectable, computed, inject, signal } from '@angular/core';

import {
  MAX_VEHICLE_YEAR,
  MIN_VEHICLE_YEAR,
  Vehicle,
  VehicleCategory,
  VehicleSortOption,
} from '../models/vehicle.model';

const VEHICLES_DATA_URL = 'data/vehicles.json';
const DEFAULT_SORT_OPTION: VehicleSortOption = 'year-asc';
const LOAD_ERROR_MESSAGE =
  'No se ha podido cargar el catálogo de vehículos. Comprueba tu conexión e inténtalo de nuevo.';

function normalizeSearchText(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

function clampYear(year: number): number {
  if (!Number.isFinite(year)) {
    return MAX_VEHICLE_YEAR;
  }
  return Math.min(MAX_VEHICLE_YEAR, Math.max(MIN_VEHICLE_YEAR, Math.trunc(year)));
}

function compareVehicles(a: Vehicle, b: Vehicle, sortBy: VehicleSortOption): number {
  switch (sortBy) {
    case 'year-desc':
      return b.year - a.year || a.brand.localeCompare(b.brand, 'es');
    case 'power-desc':
      return b.horsePower - a.horsePower || a.year - b.year;
    case 'power-asc':
      return a.horsePower - b.horsePower || a.year - b.year;
    case 'name-asc':
      return `${a.brand} ${a.model}`.localeCompare(`${b.brand} ${b.model}`, 'es');
    case 'year-asc':
    default:
      return a.year - b.year || a.brand.localeCompare(b.brand, 'es');
  }
}

/**
 * Servicio central del catálogo histórico de vehículos.
 * Carga el JSON local mediante `HttpClient` y expone el estado de carga, los filtros
 * y las colecciones derivadas exclusivamente con Signals (`signal` y `computed`).
 */
@Injectable({ providedIn: 'root' })
export class VehicleService {
  private readonly http = inject(HttpClient);

  private hasLoaded = false;
  private isRequestInFlight = false;

  private readonly vehiclesState = signal<Vehicle[]>([]);
  private readonly isLoadingState = signal(true);
  private readonly hasErrorState = signal(false);
  private readonly errorMessageState = signal<string | null>(null);

  readonly vehicles = this.vehiclesState.asReadonly();
  readonly isLoading = this.isLoadingState.asReadonly();
  readonly hasError = this.hasErrorState.asReadonly();
  readonly errorMessage = this.errorMessageState.asReadonly();

  readonly searchTerm = signal('');
  readonly selectedCategory = signal<VehicleCategory | 'all'>('all');
  readonly minYear = signal<number>(MIN_VEHICLE_YEAR);
  readonly maxYear = signal<number>(MAX_VEHICLE_YEAR);
  readonly sortBy = signal<VehicleSortOption>(DEFAULT_SORT_OPTION);

  readonly featuredVehicles = computed(() =>
    this.vehiclesState().filter((vehicle) => vehicle.isFeatured),
  );

  readonly availableYearBounds = computed(() => {
    const list = this.vehiclesState();
    if (list.length === 0) {
      return { min: MIN_VEHICLE_YEAR, max: MAX_VEHICLE_YEAR };
    }
    let min = list[0].year;
    let max = list[0].year;
    for (const vehicle of list) {
      if (vehicle.year < min) {
        min = vehicle.year;
      }
      if (vehicle.year > max) {
        max = vehicle.year;
      }
    }
    return { min, max };
  });

  readonly filteredVehicles = computed(() => {
    const term = normalizeSearchText(this.searchTerm());
    const category = this.selectedCategory();
    const min = this.minYear();
    const max = this.maxYear();
    const sortOption = this.sortBy();

    const filtered = this.vehiclesState().filter((vehicle) => {
      if (category !== 'all' && vehicle.category !== category) {
        return false;
      }
      if (vehicle.year < min || vehicle.year > max) {
        return false;
      }
      if (!term) {
        return true;
      }
      const searchable = normalizeSearchText(
        `${vehicle.brand} ${vehicle.model} ${vehicle.engine} ${vehicle.year}`,
      );
      return searchable.includes(term);
    });

    return [...filtered].sort((a, b) => compareVehicles(a, b, sortOption));
  });

  readonly resultsCount = computed(() => this.filteredVehicles().length);
  readonly totalCount = computed(() => this.vehiclesState().length);

  readonly hasActiveFilters = computed(
    () =>
      this.searchTerm().trim().length > 0 ||
      this.selectedCategory() !== 'all' ||
      this.minYear() !== MIN_VEHICLE_YEAR ||
      this.maxYear() !== MAX_VEHICLE_YEAR ||
      this.sortBy() !== DEFAULT_SORT_OPTION,
  );

  readonly isEmptyResult = computed(
    () =>
      !this.isLoadingState() &&
      !this.hasErrorState() &&
      this.vehiclesState().length > 0 &&
      this.filteredVehicles().length === 0,
  );

  /**
   * Carga el catálogo desde `public/data/vehicles.json`.
   * Evita peticiones duplicadas tras la primera carga salvo que `force` sea `true` (reintento).
   */
  load(force = false): void {
    if (!force && (this.hasLoaded || this.isRequestInFlight)) {
      return;
    }

    this.isRequestInFlight = true;
    this.isLoadingState.set(true);
    this.hasErrorState.set(false);
    this.errorMessageState.set(null);

    this.http.get<Vehicle[]>(VEHICLES_DATA_URL).subscribe({
      next: (data) => {
        if (!Array.isArray(data)) {
          this.handleLoadFailure();
          return;
        }
        this.vehiclesState.set(data);
        this.hasLoaded = true;
        this.isRequestInFlight = false;
        this.isLoadingState.set(false);
      },
      error: () => {
        this.handleLoadFailure();
      },
    });
  }

  setSearchTerm(term: string): void {
    this.searchTerm.set(term);
  }

  setCategory(category: VehicleCategory | 'all'): void {
    this.selectedCategory.set(category);
  }

  setMinYear(year: number): void {
    const clamped = clampYear(year);
    this.minYear.set(clamped);
    if (clamped > this.maxYear()) {
      this.maxYear.set(clamped);
    }
  }

  setMaxYear(year: number): void {
    const clamped = clampYear(year);
    this.maxYear.set(clamped);
    if (clamped < this.minYear()) {
      this.minYear.set(clamped);
    }
  }

  setSortBy(sortBy: VehicleSortOption): void {
    this.sortBy.set(sortBy);
  }

  resetFilters(): void {
    this.searchTerm.set('');
    this.selectedCategory.set('all');
    this.minYear.set(MIN_VEHICLE_YEAR);
    this.maxYear.set(MAX_VEHICLE_YEAR);
    this.sortBy.set(DEFAULT_SORT_OPTION);
  }

  /**
   * Busca un vehículo por su identificador leyendo la señal reactiva del catálogo.
   */
  findById(id: string): Vehicle | undefined {
    return this.vehiclesState().find((vehicle) => vehicle.id === id);
  }

  private handleLoadFailure(): void {
    this.vehiclesState.set([]);
    this.hasErrorState.set(true);
    this.errorMessageState.set(LOAD_ERROR_MESSAGE);
    this.isRequestInFlight = false;
    this.isLoadingState.set(false);
  }
}
