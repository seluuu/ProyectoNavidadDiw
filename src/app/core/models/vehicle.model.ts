export type VehicleCategory = 'pre-war' | 'post-war' | 'sports' | 'luxury' | 'competition';

export type VehicleSortOption = 'year-asc' | 'year-desc' | 'power-desc' | 'power-asc' | 'name-asc';

/** Año mínimo admitido en el catálogo histórico y formulario de inscripción. */
export const MIN_VEHICLE_YEAR = 1900;

/** Año máximo admitido para automóviles históricos participantes en el rally. */
export const MAX_VEHICLE_YEAR = 1985;

export const VEHICLE_CATEGORIES: readonly VehicleCategory[] = [
  'pre-war',
  'post-war',
  'sports',
  'luxury',
  'competition',
];

export const VEHICLE_CATEGORY_LABELS: Readonly<Record<VehicleCategory, string>> = {
  'pre-war': 'Pre-guerra',
  'post-war': 'Posguerra',
  sports: 'Deportivos',
  luxury: 'Gran Turismo y Lujo',
  competition: 'Competición',
};

/**
 * Representa un automóvil histórico participante en el catálogo oficial del rally.
 */
export interface Vehicle {
  id: string;
  brand: string;
  model: string;
  year: number;
  category: VehicleCategory;
  horsePower: number;
  engine: string;
  topSpeedKmh?: number;
  weightKg?: number;
  history: string;
  owner: string;
  image: string;
  imageAlt: string;
  isFeatured: boolean;
}

/**
 * Estado agrupado de filtros activos del catálogo interactivo.
 */
export interface VehicleFilters {
  searchTerm: string;
  category: VehicleCategory | 'all';
  maxYear: number;
  sortBy: VehicleSortOption;
}
