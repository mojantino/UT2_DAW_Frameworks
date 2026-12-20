import { Component, ChangeDetectorRef } from '@angular/core';
import { Usuarios } from '../../servicios/usuarios';
import { Router } from '@angular/router';
@Component({
  selector: 'app-acceso',
  standalone: false,
  styleUrl: './acceso.css',
  templateUrl: './acceso.html',
})
export class Acceso {
  constructor(private usuarios: Usuarios, private router: Router, private cambios: ChangeDetectorRef) {}
  equipos: string[] = [];
  // Creamos nuestras dos variables  para el inicio de sesion
  usuario="";
  contrasena=""
  // Necesitamos unos campos adicionales para realizar el proceso de registro.
  confirmarContrasena = '';
  equipo = '';

  // Controlamos qué formulario se muestra
registro = false;

// Cambiamos entre inicio de sesión y registro
cambiarFormulario() {
  this.registro = !this.registro;
  // Solo necesitamos los equipos al crear una cuenta.
  if (this.registro) {
    this.usuarios.obtenerEquipos().subscribe({
      next: nombres => {
        this.equipos = nombres;
        this.cambios.markForCheck();
      },
      error: () => alert('No se pudieron cargar los equipos')
    });
  }
}
// Comprobamos los datos antes de enviar el formulario
enviarFormulario() {

  // El usuario y la contraseña son obligatorios
  if (this.usuario.trim() === '' || this.contrasena === '') {
    alert('Introduce el usuario y la contraseña');
    return;
  }

  if (this.registro) {

    // Comprobamos que las contraseñas coincidan
    if (this.contrasena !== this.confirmarContrasena) {
      alert('Las contraseñas no coinciden');
      return;
    }

    // Comprobamos que ha seleccionado un equipo
    if (this.equipo === '') {
      alert('Selecciona un equipo');
      return;
    }

    // Enviamos los datos al servidor
this.usuarios.registrarUsuario(
  this.usuario,
  this.contrasena,
  this.equipo
).subscribe({

  next: (respuesta) => {

    alert(respuesta.mensaje);

    // Limpiamos los campos después del registro
    this.usuario = '';
    this.contrasena = '';
    this.confirmarContrasena = '';
    this.equipo = '';

    // Volvemos al inicio de sesión
    this.registro = false;

  },

  error: (error) => {

    if (error.status === 0) {
      alert('No se puede conectar con el servidor');
    } else {
      alert(error.error.mensaje);
    }

  }

});

  } else {

    // Comprobamos los datos del inicio de sesión
this.usuarios.iniciarSesion(this.usuario, this.contrasena).subscribe({

  next: (datos) => {

  // Redirigimos al usuario según el tipo de cuenta
  if (datos.tipo === 'admin') {

    this.router.navigate(['/index_administrador']);

  } else if (datos.tipo === 'normal') {

    this.router.navigate(['/index_usuario']);

  } else if (datos.tipo === 'capitán') {

    this.router.navigate(['/index_capitan']);

  } else if (datos.tipo === 'árbitro') {

    this.router.navigate(['/index_arbitro']);

  } else {

    alert('Tipo de usuario desconocido');

  }

},

  error: (error) => {
    if (error.status === 401) {
      alert('Usuario o contraseña incorrectos');
    } else {
      alert('Error al conectar con el servidor');
    }
  }

});

  }

}
}
