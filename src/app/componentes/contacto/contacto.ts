import { Component } from '@angular/core';

// Bootstrap ya está cargado en index.html.
declare const bootstrap: any;

@Component({
  selector: 'app-contacto',
  standalone: false,
  templateUrl: './contacto.html',
})
export class Contacto {
  enviar(formulario: HTMLFormElement) {
    bootstrap.Toast.getOrCreateInstance('#toastContacto').show();
    formulario.reset();
  }
}
