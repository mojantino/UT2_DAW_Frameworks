import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-clasificaciones',
  standalone: false,
  templateUrl: './clasificaciones.html',
})
export class Clasificaciones {
  deporte = 'futbol';

  // Desde la portada se puede abrir directamente un deporte.
  constructor(ruta: ActivatedRoute) {
    this.deporte = ruta.snapshot.queryParams['deporte'] || 'futbol';
  }
}
