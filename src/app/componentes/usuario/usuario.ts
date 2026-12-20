import { Component, ChangeDetectorRef } from '@angular/core';
import { Partidos } from '../../servicios/partidos';

@Component({
  selector: 'app-usuario',
  standalone: false,
  styleUrl: './usuario.css',
  templateUrl: './usuario.html',
})
export class Usuario {
  equipo = '';
  partidos: any[] = [];
  mensaje = 'Cargando partidos…';

  constructor(private servicio: Partidos, private cambios: ChangeDetectorRef) {}

  // Cargamos el calendario del jugador al entrar.
  ngOnInit() {
    this.servicio.obtenerPartidosUsuario().subscribe({
      next: datos => {
        this.equipo = datos.equipo;
        this.partidos = datos.partidos;
        this.mensaje = this.partidos.length ? '' : 'Tu equipo todavía no tiene partidos.';
        this.cambios.markForCheck();
      },
      error: error => {
        this.mensaje = error.error?.mensaje || 'No se pudieron cargar los partidos.';
        this.cambios.markForCheck();
      }
    });
  }
}
