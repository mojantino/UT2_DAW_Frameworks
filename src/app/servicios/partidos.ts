import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class Partidos {
  url = location.port === '4200' ? 'http://localhost:3000/api' : '/api';

  constructor(private http: HttpClient) {}

  // La cookie identifica a quien ha iniciado sesión.
  obtenerPartidosArbitro() {
    return this.http.get<any[]>(this.url + '/partidos/arbitro', { withCredentials: true });
  }

  obtenerPartidosUsuario() {
    return this.http.get<any>(this.url + '/partidos/usuario', { withCredentials: true });
  }

  obtenerPartidosCapitan() {
    return this.http.get<any>(this.url + '/partidos/capitan', { withCredentials: true });
  }

  enviarResultado(id: string, resultado: string) {
    return this.http.post<{ mensaje: string }>(this.url + '/partidos/resultado',
      { id, resultado }, { withCredentials: true });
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
