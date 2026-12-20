import { Component } from '@angular/core';
import { equipos } from './datos';

@Component({
  selector: 'app-equipos',
  standalone: false,
  templateUrl: './equipos.html',
})
export class Equipos {
  equipos = equipos;
  deporte = 'futbol';
  ficha = equipos[0];
}
