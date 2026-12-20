import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})

export class Usuarios {

  // En desarrollo usamos dos puertos. En Render basta con la ruta.
  url = location.port === '4200' ? 'http://localhost:3000/api' : '/api';

  constructor(private http: HttpClient) {}

  obtenerEquipos() {
    return this.http.get<string[]>(this.url + '/equipos');
  }

  // Enviamos los datos del registro al servidor
  registrarUsuario(usuario: string, contrasena: string, equipo: string) {

    const datos = {
      usuario: usuario,
      contrasena: contrasena,
      equipo: equipo
    };

    return this.http.post<{ mensaje: string }>(
      this.url + '/registro', datos
    );

  }
  // Enviamos los datos para iniciar sesión
  iniciarSesion(usuario: string, contrasena: string) {

    const headers = {
      usuario: encodeURIComponent(usuario.trim()),
      contrasena: encodeURIComponent(contrasena)
    };

    return this.http.get<any>(this.url + '/login', {
      headers,
      withCredentials: true
    });

  }
}
