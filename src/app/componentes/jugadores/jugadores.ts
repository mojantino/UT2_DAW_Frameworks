import { Component } from '@angular/core';
import { jugadores } from './datos';

@Component({
  selector: 'app-jugadores',
  standalone: false,
  templateUrl: './jugadores.html',
})
export class Jugadores {
  nombre = '';
  deporte = 'todas';
  visibles = jugadores;
  ficha = jugadores[0];

  // Así se puede buscar Ibáñez escribiendo ibanez.
  sinTildes(texto: string) {
    return texto
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');
  }

  filtrar() {
    const texto = this.sinTildes(this.nombre.trim());
    this.visibles = jugadores.filter((j) => {
      const coincide = this.deporte === 'todas' || j.clave === this.deporte;
      return coincide && this.sinTildes(j.nombre).includes(texto);
    });
  }
}
