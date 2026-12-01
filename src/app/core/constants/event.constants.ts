export interface EventMetadata {
  readonly name: string;
  readonly shortName: string;
  readonly edition: string;
  readonly club: string;
  readonly dateIso: string;
  readonly dateLabel: string;
  readonly gatheringDateTimeIso: string;
  readonly gatheringTimeLabel: string;
  readonly city: string;
  readonly meetingPointName: string;
  readonly meetingPointAddress: string;
  readonly coordinatesLabel: string;
  readonly meetingPointAccessNotes: string;
  readonly totalDistanceKm: number;
  readonly stagesCount: number;
  readonly eligibleYears: string;
  readonly maxParticipants: number;
  readonly email: string;
  readonly heroImage: string;
  readonly heroImageAlt: string;
}

/**
 * Fuente centralizada de datos oficiales del evento para portada, itinerario,
 * inscripción y pies informativos.
 */
export const EVENT_INFO: EventMetadata = {
  name: 'I Rally & Concentración Histórica Classic Motor',
  shortName: 'I Rally Classic Motor',
  edition: 'Edición inaugural · Temporada 2026/2027',
  club: 'Asociación Classic Motor Club',
  dateIso: '2026-12-19',
  dateLabel: '19 de diciembre de 2026',
  gatheringDateTimeIso: '2026-12-19T08:30',
  gatheringTimeLabel: '08:30 h · Apertura del Parque Cerrado',
  city: 'Segovia',
  meetingPointName: 'Plaza Mayor de Segovia · Parque Cerrado',
  meetingPointAddress: 'Plaza Mayor, s/n, 40001 Segovia',
  coordinatesLabel: '40°57′00″ N · 4°07′24″ O',
  meetingPointAccessNotes:
    'Acceso reservado por Calle Real para vehículos inscritos con dorsal confirmado. Estacionamiento habilitado para remolques junto al Acueducto.',
  totalDistanceKm: 168,
  stagesCount: 5,
  eligibleYears: '1920–1985',
  maxParticipants: 60,
  email: 'inscripciones@classicmotorclub.es',
  heroImage: 'images/hero/classic-rally-hero.jpg',
  heroImageAlt:
    'Automóvil clásico Jaguar E-Type en verde carreras británico estacionado sobre una avenida histórica de piedra al atardecer',
};
