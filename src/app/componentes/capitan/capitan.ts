import { Component, ChangeDetectorRef } from '@angular/core';
import { Partidos } from '../../servicios/partidos';

@Component({
  selector: 'app-capitan',
  standalone: false,
  styleUrl: './capitan.css',
  templateUrl: './capitan.html',
})
export class Capitan {
  equipo = '';
  partidos: any[] = [];
  aviso = '';
  error = '';

  constructor(private servicio: Partidos, private cambios: ChangeDetectorRef) {}

  ngOnInit() {
    this.cargarPartidos();
  }

  cargarPartidos() {
    this.error = '';
    this.servicio.obtenerPartidosCapitan().subscribe({
      next: datos => {
        this.equipo = datos.equipo;
        this.partidos = datos.partidos;
        this.cambios.markForCheck();
      },
      error: error => {
        this.equipo = '';
        this.partidos = [];
        this.error = error.error?.mensaje || 'No se pudo cargar el calendario.';
        this.cambios.markForCheck();
      }
    });
  }

  // El servidor decide si falta un marcador o ya se pueden comparar.
  enviar(partido: any) {
    this.aviso = '';
    partido.enviando = true;
    this.servicio.enviarResultado(partido._id, partido.marcador).subscribe({
      next: respuesta => {
        this.aviso = respuesta.mensaje;
        this.cargarPartidos();
      },
      error: error => {
        partido.enviando = false;
        this.error = error.error?.mensaje || 'No se pudo enviar el resultado.';
        this.cambios.markForCheck();
      }
    });
  }
}
