import { ChangeDetectionStrategy, Component } from '@angular/core';

/**
 * Mapa vectorial accesible del punto de encuentro en la Plaza Mayor de Segovia.
 * Sin dependencias externas ni peticiones de terceros, estilizado con los tokens SCSS del sistema.
 */
@Component({
  selector: 'cm-meeting-point-map',
  templateUrl: './meeting-point-map.component.html',
  styleUrl: './meeting-point-map.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MeetingPointMapComponent {}
