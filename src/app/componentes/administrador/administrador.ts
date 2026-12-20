import { Component, ChangeDetectorRef } from '@angular/core';
import { Partidos } from '../../servicios/partidos';

@Component({
  selector: 'app-administrador',
  standalone: false,
  styleUrl: './administrador.css',
  templateUrl: './administrador.html',
})
export class Administrador {
  equipos: any[] = [];
  arbitros: string[] = [];
  partidos: any[] = [];
  deportes = ['Fútbol 7', 'Baloncesto', 'Balonmano', 'Voleibol'];
  partido: any = this.nuevoPartido();
  aviso = '';
  error = '';
  autorizado = false;
  guardando = false;

  constructor(private servicio: Partidos, private cambios: ChangeDetectorRef) {}

  ngOnInit() {
    this.cargarDatos();
  }

  nuevoPartido() {
    return { deporte: '', local: '', visitante: '', arbitro: '', fecha: '', ubicacion: '', resultado: '' };
  }

  // Al entrar y después de guardar actualizamos la tabla.
  cargarDatos() {
    this.servicio.obtenerDatos().subscribe({
      next: datos => {
        this.equipos = datos.equipos;
        this.arbitros = datos.arbitros;
        this.partidos = datos.partidos;
        this.autorizado = true;
        this.cambios.markForCheck();
      },
      error: error => this.mostrarError(error)
    });
  }

  guardarPartido() {
    this.guardando = true;
    this.servicio.guardarPartido(this.partido).subscribe({
      next: respuesta => {
        this.guardando = false;
        this.limpiarFormulario();
        this.aviso = respuesta.mensaje;
        this.cargarDatos();
      },
      error: error => this.mostrarError(error)
    });
  }

  // Copiamos el partido para no cambiar la tabla hasta que se guarde.
  editarPartido(partido: any) {
    this.limpiarFormulario();
    this.partido = { ...partido };
    window.scrollTo(0, 0);
  }

  limpiarFormulario() {
    this.partido = this.nuevoPartido();
    this.aviso = '';
    this.error = '';
  }

  mostrarError(error: any) {
    this.guardando = false;
    this.aviso = '';
    if (error.status === 403) this.autorizado = false;
    this.error = error.error?.mensaje || 'No se pudo completar la operación. Revisa el servidor.';
    this.cambios.markForCheck();
  }
}
