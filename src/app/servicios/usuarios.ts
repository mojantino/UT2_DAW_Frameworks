import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})

export class Usuarios {

  // Dirección de nuestro servidor
  url = 'http://localhost:3000';

  constructor(private http: HttpClient) {}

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

}
