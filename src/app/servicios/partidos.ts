import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class Partidos {
  url = 'http://localhost:3000';

  constructor(private http: HttpClient) {}

  // Mandamos la cookie para que el servidor reconozca al administrador.
  obtenerDatos() {
    return this.http.get<any>(this.url + '/administrador', { withCredentials: true });
  }

  guardarPartido(partido: any) {
    return this.http.post<{ mensaje: string }>(this.url + '/partidos', partido, {
      withCredentials: true
    });
  }
}
