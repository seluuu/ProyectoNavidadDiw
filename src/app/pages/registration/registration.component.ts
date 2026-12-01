import { DOCUMENT } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  computed,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import {
  AbstractControl,
  FormBuilder,
  FormControl,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';

import { EVENT_INFO } from '../../core/constants/event.constants';
import {
  RegistrationSubmission,
  RegistrationValidationError,
} from '../../core/models/registration.model';
import {
  MAX_VEHICLE_YEAR,
  MIN_VEHICLE_YEAR,
  VEHICLE_CATEGORIES,
  VEHICLE_CATEGORY_LABELS,
  VehicleCategory,
} from '../../core/models/vehicle.model';
import { AlertComponent } from '../../shared/components/alert/alert.component';
import { ButtonComponent } from '../../shared/components/button/button.component';
import { FormFieldControlDirective } from '../../shared/components/form-field/form-field-control.directive';
import {
  FormFieldComponent,
  FormFieldState,
} from '../../shared/components/form-field/form-field.component';
import { SectionTitleComponent } from '../../shared/components/section-title/section-title.component';
import { adultValidator } from '../../shared/validators/adult.validator';
import { dniValidator, normalizeDniValue } from '../../shared/validators/dni.validator';
import { normalizePlateValue, plateValidator } from '../../shared/validators/plate.validator';
import { RegistrationConfirmationComponent } from './components/registration-confirmation/registration-confirmation.component';
import {
  EMAIL_DOMAIN_PATTERN,
  FOUR_DIGIT_YEAR_PATTERN,
  MAX_BRAND_LENGTH,
  MAX_COMPANIONS,
  MAX_FULL_NAME_LENGTH,
  MAX_HISTORY_LENGTH,
  MAX_MODEL_LENGTH,
  MIN_BRAND_LENGTH,
  MIN_COMPANIONS,
  MIN_FULL_NAME_LENGTH,
  MIN_HORSE_POWER,
  MIN_PARTICIPANT_AGE,
  NON_NEGATIVE_INTEGER_PATTERN,
  REGISTRATION_FIELD_DESCRIPTORS,
  RegistrationFieldKey,
  SPANISH_PHONE_PATTERN,
  nonWhitespaceValidator,
  resolveRegistrationFieldError,
} from './registration-validation.helper';

const FIRST_FORM_CONTROL_ID = 'participant-full-name';
const REFERENCE_CODE_PREFIX = 'CM-2026';
const REFERENCE_HASH_MULTIPLIER = 31;
const REFERENCE_CODE_RANGE = 9000;
const REFERENCE_CODE_OFFSET = 1000;

interface CategorySelectOption {
  readonly value: VehicleCategory;
  readonly label: string;
}

const VEHICLE_CATEGORY_OPTIONS: readonly CategorySelectOption[] = VEHICLE_CATEGORIES.map(
  (category) => ({
    value: category,
    label: VEHICLE_CATEGORY_LABELS[category],
  }),
);

function buildReferenceCode(dni: string, plate: string): string {
  const seed = `${dni}-${plate}`;
  let hash = 0;

  for (let index = 0; index < seed.length; index += 1) {
    hash = (hash * REFERENCE_HASH_MULTIPLIER + seed.charCodeAt(index)) % REFERENCE_CODE_RANGE;
  }

  return `${REFERENCE_CODE_PREFIX}-${hash + REFERENCE_CODE_OFFSET}`;
}

function formatSubmissionTimestamp(date: Date): string {
  return new Intl.DateTimeFormat('es-ES', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
}

/**
 * Página de inscripción oficial (`/inscripcion`).
 * Gestiona el formulario reactivo en tres grupos semánticos (`fieldset` + `legend`),
 * validadores síncronos y personalizados, resumen accesible de errores y envío simulado
 * con pantalla de confirmación (`role="status"`).
 */
@Component({
  selector: 'cm-registration',
  imports: [
    AlertComponent,
    ButtonComponent,
    FormFieldComponent,
    FormFieldControlDirective,
    ReactiveFormsModule,
    RegistrationConfirmationComponent,
    SectionTitleComponent,
  ],
  templateUrl: './registration.component.html',
  styleUrl: './registration.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RegistrationComponent {
  private readonly fb = inject(FormBuilder);
  private readonly document = inject(DOCUMENT);
  private readonly errorSummaryRef = viewChild<ElementRef<HTMLElement>>('errorSummary');

  private readonly formRevision = signal(0);

  protected readonly event = EVENT_INFO;
  protected readonly minVehicleYear = MIN_VEHICLE_YEAR;
  protected readonly maxVehicleYear = MAX_VEHICLE_YEAR;
  protected readonly minCompanions = MIN_COMPANIONS;
  protected readonly maxCompanions = MAX_COMPANIONS;
  protected readonly maxHistoryLength = MAX_HISTORY_LENGTH;
  protected readonly minHorsePower = MIN_HORSE_POWER;
  protected readonly categoryOptions = VEHICLE_CATEGORY_OPTIONS;
  protected readonly hasSubmittedAttempt = signal(false);
  protected readonly submittedRegistration = signal<RegistrationSubmission | null>(null);

  readonly registrationForm = this.fb.group({
    participant: this.fb.group({
      fullName: this.fb.nonNullable.control('', [
        Validators.required,
        nonWhitespaceValidator,
        Validators.minLength(MIN_FULL_NAME_LENGTH),
        Validators.maxLength(MAX_FULL_NAME_LENGTH),
      ]),
      dni: this.fb.nonNullable.control('', [Validators.required, dniValidator]),
      email: this.fb.nonNullable.control('', [
        Validators.required,
        Validators.email,
        Validators.pattern(EMAIL_DOMAIN_PATTERN),
      ]),
      phone: this.fb.nonNullable.control('', [
        Validators.required,
        Validators.pattern(SPANISH_PHONE_PATTERN),
      ]),
      birthDate: this.fb.nonNullable.control('', [
        Validators.required,
        adultValidator(MIN_PARTICIPANT_AGE, EVENT_INFO.dateIso),
      ]),
      companions: new FormControl<number | null>(MIN_COMPANIONS, [
        Validators.required,
        Validators.min(MIN_COMPANIONS),
        Validators.max(MAX_COMPANIONS),
        Validators.pattern(NON_NEGATIVE_INTEGER_PATTERN),
      ]),
    }),
    vehicle: this.fb.group({
      brand: this.fb.nonNullable.control('', [
        Validators.required,
        nonWhitespaceValidator,
        Validators.minLength(MIN_BRAND_LENGTH),
        Validators.maxLength(MAX_BRAND_LENGTH),
      ]),
      model: this.fb.nonNullable.control('', [
        Validators.required,
        nonWhitespaceValidator,
        Validators.maxLength(MAX_MODEL_LENGTH),
      ]),
      year: new FormControl<number | null>(null, [
        Validators.required,
        Validators.min(MIN_VEHICLE_YEAR),
        Validators.max(MAX_VEHICLE_YEAR),
        Validators.pattern(FOUR_DIGIT_YEAR_PATTERN),
      ]),
      plate: this.fb.nonNullable.control('', [Validators.required, plateValidator]),
      category: this.fb.nonNullable.control<VehicleCategory | ''>('', [Validators.required]),
      horsePower: new FormControl<number | null>(null, [
        Validators.required,
        Validators.min(MIN_HORSE_POWER),
        Validators.pattern(NON_NEGATIVE_INTEGER_PATTERN),
      ]),
      history: this.fb.nonNullable.control('', [Validators.maxLength(MAX_HISTORY_LENGTH)]),
    }),
    legal: this.fb.nonNullable.group({
      acceptRules: [false, [Validators.requiredTrue]],
      acceptPrivacy: [false, [Validators.requiredTrue]],
    }),
  });

  protected readonly historyLength = computed(() => {
    this.formRevision();
    return this.registrationForm.controls.vehicle.controls.history.value.length;
  });

  protected readonly historyCountLabel = computed(
    () => `${this.historyLength()} / ${MAX_HISTORY_LENGTH}`,
  );

  protected readonly fieldErrors = computed<Readonly<Record<RegistrationFieldKey, string | null>>>(
    () => {
      this.formRevision();
      const showAll = this.hasSubmittedAttempt();
      const result = {} as Record<RegistrationFieldKey, string | null>;

      for (const descriptor of REGISTRATION_FIELD_DESCRIPTORS) {
        const control = this.getControlByKey(descriptor.key);
        const shouldDisplay = control.invalid && (control.touched || showAll);
        result[descriptor.key] = shouldDisplay
          ? resolveRegistrationFieldError(descriptor.key, control.errors)
          : null;
      }

      return result;
    },
  );

  protected readonly fieldStates = computed<Readonly<Record<RegistrationFieldKey, FormFieldState>>>(
    () => {
      this.formRevision();
      const errors = this.fieldErrors();
      const result = {} as Record<RegistrationFieldKey, FormFieldState>;

      for (const descriptor of REGISTRATION_FIELD_DESCRIPTORS) {
        const control = this.getControlByKey(descriptor.key);
        if (errors[descriptor.key]) {
          result[descriptor.key] = 'error';
        } else if (this.isControlValidatedSuccess(control, descriptor.isOptional)) {
          result[descriptor.key] = 'success';
        } else {
          result[descriptor.key] = 'default';
        }
      }

      return result;
    },
  );

  protected readonly validationSummary = computed<readonly RegistrationValidationError[]>(() => {
    if (!this.hasSubmittedAttempt()) {
      return [];
    }

    const errors = this.fieldErrors();
    const items: RegistrationValidationError[] = [];

    for (const descriptor of REGISTRATION_FIELD_DESCRIPTORS) {
      const message = errors[descriptor.key];
      if (message) {
        items.push({
          controlId: descriptor.controlId,
          label: descriptor.label,
          message,
        });
      }
    }

    return items;
  });

  protected readonly summaryDescription = computed(() => {
    const count = this.validationSummary().length;
    return count === 1
      ? 'Se ha detectado 1 error en la solicitud. Selecciona el enlace para ir directamente al campo:'
      : `Se han detectado ${count} errores en la solicitud. Selecciona cualquier elemento para ir directamente al campo:`;
  });

  constructor() {
    this.registrationForm.events.pipe(takeUntilDestroyed()).subscribe(() => {
      this.formRevision.update((value) => value + 1);
    });
  }

  protected onSubmit(): void {
    this.hasSubmittedAttempt.set(true);
    this.registrationForm.markAllAsTouched();
    this.formRevision.update((value) => value + 1);

    if (this.registrationForm.invalid) {
      this.focusErrorSummary();
      return;
    }

    this.submittedRegistration.set(this.buildSubmissionRecord());
    this.hasSubmittedAttempt.set(false);
  }

  protected onResetForm(): void {
    this.hasSubmittedAttempt.set(false);
    this.registrationForm.reset({
      participant: {
        fullName: '',
        dni: '',
        email: '',
        phone: '',
        birthDate: '',
        companions: MIN_COMPANIONS,
      },
      vehicle: {
        brand: '',
        model: '',
        year: null,
        plate: '',
        category: '',
        horsePower: null,
        history: '',
      },
      legal: {
        acceptRules: false,
        acceptPrivacy: false,
      },
    });
    this.formRevision.update((value) => value + 1);
  }

  protected onStartNewRegistration(): void {
    this.submittedRegistration.set(null);
    this.onResetForm();
    queueMicrotask(() => {
      this.onFocusControl(FIRST_FORM_CONTROL_ID);
    });
  }

  protected onFocusControl(controlId: string): void {
    const target = this.document.getElementById(controlId);
    if (target instanceof HTMLElement) {
      target.focus();
    }
  }

  private buildSubmissionRecord(): RegistrationSubmission {
    const { participant, vehicle, legal } = this.registrationForm.getRawValue();
    const normalizedDni = normalizeDniValue(participant.dni);
    const normalizedPlate = normalizePlateValue(vehicle.plate);
    const selectedCategory = vehicle.category as VehicleCategory;

    return {
      referenceCode: buildReferenceCode(normalizedDni, normalizedPlate),
      submittedAtLabel: formatSubmissionTimestamp(new Date()),
      participant: {
        fullName: participant.fullName.trim(),
        dni: normalizedDni,
        email: participant.email.trim(),
        phone: participant.phone.trim(),
        birthDate: participant.birthDate,
        companions: Number(participant.companions ?? MIN_COMPANIONS),
      },
      vehicle: {
        brand: vehicle.brand.trim(),
        model: vehicle.model.trim(),
        year: Number(vehicle.year),
        plate: normalizedPlate,
        category: selectedCategory,
        horsePower: Number(vehicle.horsePower),
        history: vehicle.history.trim(),
      },
      acceptedRules: legal.acceptRules,
      acceptedPrivacy: legal.acceptPrivacy,
    };
  }

  private focusErrorSummary(): void {
    queueMicrotask(() => {
      this.errorSummaryRef()?.nativeElement.focus();
    });
  }

  private isControlValidatedSuccess(
    control: AbstractControl<unknown>,
    isOptional?: boolean,
  ): boolean {
    if (!control.touched || !control.valid) {
      return false;
    }

    if (isOptional && typeof control.value === 'string') {
      return control.value.trim().length > 0;
    }

    return true;
  }

  private getControlByKey(key: RegistrationFieldKey): AbstractControl<unknown> {
    const { participant, vehicle, legal } = this.registrationForm.controls;
    const controlsMap: Record<RegistrationFieldKey, AbstractControl<unknown>> = {
      fullName: participant.controls.fullName,
      dni: participant.controls.dni,
      email: participant.controls.email,
      phone: participant.controls.phone,
      birthDate: participant.controls.birthDate,
      companions: participant.controls.companions,
      brand: vehicle.controls.brand,
      model: vehicle.controls.model,
      year: vehicle.controls.year,
      plate: vehicle.controls.plate,
      category: vehicle.controls.category,
      horsePower: vehicle.controls.horsePower,
      history: vehicle.controls.history,
      acceptRules: legal.controls.acceptRules,
      acceptPrivacy: legal.controls.acceptPrivacy,
    };

    return controlsMap[key];
  }
}
