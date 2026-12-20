import { Component } from '@angular/core';

@Component({
  selector: 'app-acceso',
  standalone: false,
  styleUrl: './acceso.css',
  templateUrl: './acceso.html',
})
export class Acceso {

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

    alert('Formulario de registro preparado');

  } else {

    alert('Formulario de inicio de sesión preparado');

  }

}
}
