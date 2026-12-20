import { Component, ChangeDetectorRef } from '@angular/core';
import { Partidos } from '../../servicios/partidos';

@Component({
  selector: 'app-arbitro',
  standalone: false,
  styleUrl: './arbitro.css',
  templateUrl: './arbitro.html',
})
export class Arbitro {
  partidos: any[] = [];
  mensaje = 'Cargando partidos…';

  constructor(private servicio: Partidos, private cambios: ChangeDetectorRef) {}

  // Al entrar pedimos solo los partidos asignados.
  ngOnInit() {
    this.servicio.obtenerPartidosArbitro().subscribe({
      next: lista => {
        this.partidos = lista;
        this.mensaje = lista.length ? '' : 'Todavía no tienes partidos asignados.';
        this.cambios.markForCheck();
      },
      error: error => {
        this.mensaje = error.error?.mensaje || 'No se pudieron cargar los partidos.';
        this.cambios.markForCheck();
      }
    });
  }
}
