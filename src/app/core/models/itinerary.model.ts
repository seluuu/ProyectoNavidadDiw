export type ScheduleActivityKind =
  'reception' | 'inspection' | 'briefing' | 'stage' | 'meal' | 'ceremony';

export type RouteStageType = 'regularity' | 'transit';

export const SCHEDULE_ACTIVITY_LABELS: Readonly<Record<ScheduleActivityKind, string>> = {
  reception: 'Recepción',
  inspection: 'Verificaciones',
  briefing: 'Briefing',
  stage: 'Recorrido',
  meal: 'Almuerzo',
  ceremony: 'Clausura',
};

export const ROUTE_STAGE_TYPE_LABELS: Readonly<Record<RouteStageType, string>> = {
  regularity: 'Regularidad',
  transit: 'Tránsito',
};

/**
 * Representa un hito horario del cronograma oficial de la jornada del rally.
 */
export interface ScheduleItem {
  id: string;
  time: string;
  endTime?: string;
  title: string;
  location: string;
  description: string;
  kind: ScheduleActivityKind;
  distanceKm?: number;
}

/**
 * Representa una etapa numerada del recorrido con sus datos de distancia y modalidad.
 */
export interface RouteStage {
  id: string;
  order: number;
  name: string;
  origin: string;
  destination: string;
  estimatedTime: string;
  distanceKm: number;
  type: RouteStageType;
  altitudeMaxM: number;
  highlights: string;
}

/**
 * Estructura raíz del archivo mock `public/data/itinerary.json`.
 */
export interface ItineraryData {
  eventDate: string;
  totalDistanceKm: number;
  schedule: ScheduleItem[];
  stages: RouteStage[];
}
