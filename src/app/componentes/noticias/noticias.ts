import { Component } from '@angular/core';
import { noticias } from './datos';

// Bootstrap ya está cargado en index.html.
declare const bootstrap: any;

@Component({
  selector: 'app-noticias',
  standalone: false,
  templateUrl: './noticias.html',
  styleUrl: './noticias.css',
})
export class Noticias {
  noticias = noticias;
  ficha = noticias[0];
  carrusel: any;

  // Al volver a Inicio arrancamos otra vez el carrusel.
  ngAfterViewInit() {
    const elemento = document.getElementById('carruselNoticias')!;
    this.carrusel = bootstrap.Carousel.getOrCreateInstance(elemento);
    elemento.addEventListener('slid.bs.carousel', (evento: any) => {
      document.getElementById('contadorCarrusel')!.textContent =
        'Noticia ' + (evento.to + 1) + ' de 3';
    });
  }

  ngOnDestroy() {
    this.carrusel.dispose();
  }

  inscribir() {
    bootstrap.Modal.getInstance('#modalInscripcion').hide();
    bootstrap.Toast.getOrCreateInstance('#toastInscripcion').show();
  }
}
