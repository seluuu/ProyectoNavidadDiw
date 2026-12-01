import { VehicleCategory } from './vehicle.model';

/**
 * Datos normalizados del participante en una solicitud de inscripción confirmada.
 */
export interface RegistrationParticipant {
  readonly fullName: string;
  readonly dni: string;
  readonly email: string;
  readonly phone: string;
  readonly birthDate: string;
  readonly companions: number;
}

/**
 * Especificaciones del automóvil histórico declaradas en la solicitud de inscripción.
 */
export interface RegistrationVehicle {
  readonly brand: string;
  readonly model: string;
  readonly year: number;
  readonly plate: string;
  readonly category: VehicleCategory;
  readonly horsePower: number;
  readonly history: string;
}

/**
 * Registro simulado emitido tras validar y enviar el formulario de `/inscripcion`.
 */
export interface RegistrationSubmission {
  readonly referenceCode: string;
  readonly submittedAtLabel: string;
  readonly participant: RegistrationParticipant;
  readonly vehicle: RegistrationVehicle;
  readonly acceptedRules: boolean;
  readonly acceptedPrivacy: boolean;
}

/**
 * Elemento de resumen de errores accesibles asociado al control nativo del formulario.
 */
export interface RegistrationValidationError {
  readonly controlId: string;
  readonly label: string;
  readonly message: string;
}
