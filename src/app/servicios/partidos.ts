import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class Partidos {
  url = 'http://localhost:3000';

  constructor(private http: HttpClient) {}

  // La cookie identifica a quien ha iniciado sesión.
  obtenerPartidosArbitro() {
    return this.http.get<any[]>(this.url + '/partidos/arbitro', { withCredentials: true });
  }

  obtenerPartidosUsuario() {
    return this.http.get<any>(this.url + '/partidos/usuario', { withCredentials: true });
  }

  obtenerDatos() {
    return this.http.get<any>(this.url + '/administrador', { withCredentials: true });
  }

  guardarPartido(partido: any) {
    return this.http.post<{ mensaje: string }>(this.url + '/partidos', partido, {
      withCredentials: true
    });
  }
}
