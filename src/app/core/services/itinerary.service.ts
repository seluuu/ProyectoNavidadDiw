import { HttpClient } from '@angular/common/http';
import { Injectable, computed, inject, signal } from '@angular/core';

import { ItineraryData, RouteStage, ScheduleItem } from '../models/itinerary.model';

const ITINERARY_DATA_URL = 'data/itinerary.json';
const LOAD_ERROR_MESSAGE =
  'No se ha podido cargar el programa del itinerario. Comprueba tu conexión e inténtalo de nuevo.';

/**
 * Servicio reactivo encargado de cargar el cronograma y las etapas del evento desde
 * `public/data/itinerary.json` exponiendo estados de carga, error y colecciones con Signals.
 */
@Injectable({ providedIn: 'root' })
export class ItineraryService {
  private readonly http = inject(HttpClient);

  private hasLoaded = false;
  private isRequestInFlight = false;

  private readonly itineraryState = signal<ItineraryData | null>(null);
  private readonly isLoadingState = signal(true);
  private readonly hasErrorState = signal(false);
  private readonly errorMessageState = signal<string | null>(null);

  readonly itinerary = this.itineraryState.asReadonly();
  readonly isLoading = this.isLoadingState.asReadonly();
  readonly hasError = this.hasErrorState.asReadonly();
  readonly errorMessage = this.errorMessageState.asReadonly();

  readonly eventDate = computed(() => this.itineraryState()?.eventDate ?? '');
  readonly totalDistanceKm = computed(() => this.itineraryState()?.totalDistanceKm ?? 0);
  readonly schedule = computed<readonly ScheduleItem[]>(
    () => this.itineraryState()?.schedule ?? [],
  );
  readonly stages = computed<readonly RouteStage[]>(() => this.itineraryState()?.stages ?? []);

  /**
   * Carga los datos del itinerario de forma idempotente salvo reintento explícito (`force = true`).
   */
  load(force = false): void {
    if (!force && (this.hasLoaded || this.isRequestInFlight)) {
      return;
    }

    this.isRequestInFlight = true;
    this.isLoadingState.set(true);
    this.hasErrorState.set(false);
    this.errorMessageState.set(null);

    this.http.get<ItineraryData>(ITINERARY_DATA_URL).subscribe({
      next: (data) => {
        if (!data || !Array.isArray(data.schedule) || !Array.isArray(data.stages)) {
          this.handleLoadFailure();
          return;
        }
        this.itineraryState.set(data);
        this.hasLoaded = true;
        this.isRequestInFlight = false;
        this.isLoadingState.set(false);
      },
      error: () => {
        this.handleLoadFailure();
      },
    });
  }

  private handleLoadFailure(): void {
    this.itineraryState.set(null);
    this.hasErrorState.set(true);
    this.errorMessageState.set(LOAD_ERROR_MESSAGE);
    this.isRequestInFlight = false;
    this.isLoadingState.set(false);
  }
}
