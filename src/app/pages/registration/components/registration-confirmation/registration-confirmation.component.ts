import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  afterNextRender,
  computed,
  input,
  output,
  viewChild,
} from '@angular/core';

import { EVENT_INFO } from '../../../../core/constants/event.constants';
import { RegistrationSubmission } from '../../../../core/models/registration.model';
import { VEHICLE_CATEGORY_LABELS } from '../../../../core/models/vehicle.model';
import { AlertComponent } from '../../../../shared/components/alert/alert.component';
import { BadgeComponent } from '../../../../shared/components/badge/badge.component';
import { ButtonComponent } from '../../../../shared/components/button/button.component';
import { CardComponent } from '../../../../shared/components/card/card.component';

/**
 * Vista de confirmación accesible tras completar una solicitud de inscripción simulada.
 * Anuncia la confirmación con `role="status"`, mueve el foco al contenedor de resumen
 * y expone los datos normalizados del participante y del vehículo histórico.
 */
@Component({
  selector: 'cm-registration-confirmation',
  imports: [AlertComponent, BadgeComponent, ButtonComponent, CardComponent],
  templateUrl: './registration-confirmation.component.html',
  styleUrl: './registration-confirmation.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RegistrationConfirmationComponent {
  private readonly confirmationRef = viewChild<ElementRef<HTMLElement>>('confirmationRegion');

  readonly submission = input.required<RegistrationSubmission>();
  readonly newRegistration = output<void>();

  protected readonly event = EVENT_INFO;

  protected readonly categoryLabel = computed(
    () => VEHICLE_CATEGORY_LABELS[this.submission().vehicle.category],
  );

  protected readonly companionsLabel = computed(() => {
    const count = this.submission().participant.companions;
    if (count === 0) {
      return 'Sin acompañantes';
    }
    return count === 1 ? '1 acompañante' : `${count} acompañantes`;
  });

  protected readonly formattedBirthDate = computed(() => {
    const parts = this.submission().participant.birthDate.split('-');
    if (parts.length !== 3) {
      return this.submission().participant.birthDate;
    }
    return `${parts[2]}/${parts[1]}/${parts[0]}`;
  });

  protected readonly vehicleHistoryText = computed(() => {
    const history = this.submission().vehicle.history.trim();
    return history.length > 0 ? history : 'No especificado por el participante.';
  });

  constructor() {
    afterNextRender(() => {
      this.confirmationRef()?.nativeElement.focus();
    });
  }

  protected onRequestNewRegistration(): void {
    this.newRegistration.emit();
  }
}
