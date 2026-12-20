import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Acceso } from './componentes/acceso/acceso';
import { FormsModule } from '@angular/forms';
import { provideHttpClient } from '@angular/common/http';
import { Administrador } from './componentes/administrador/administrador';
import { Usuario } from './componentes/usuario/usuario';
import { Capitan } from './componentes/capitan/capitan';
import { Arbitro } from './componentes/arbitro/arbitro';
import { Cabecera } from './componentes/cabecera/cabecera';
import { Pie } from './componentes/pie/pie';
import { Noticias } from './componentes/noticias/noticias';
import { Equipos } from './componentes/equipos/equipos';
import { Jugadores } from './componentes/jugadores/jugadores';
import { Arbitros } from './componentes/arbitros/arbitros';
import { Resultados } from './componentes/resultados/resultados';
import { Clasificaciones } from './componentes/clasificaciones/clasificaciones';
import { Contacto } from './componentes/contacto/contacto';
import { Legal } from './componentes/legal/legal';

@NgModule({
  declarations: [
    App,
    Acceso,
    Administrador,
    Usuario,
    Capitan,
    Arbitro,
    Cabecera,
    Pie,
    Noticias,
    Equipos,
    Jugadores,
    Arbitros,
    Resultados,
    Clasificaciones,
    Contacto,
    Legal,
  ],
  imports: [BrowserModule, AppRoutingModule, FormsModule],
  providers: [provideBrowserGlobalErrorListeners(), provideHttpClient()],
  bootstrap: [App],
})
export class AppModule {}
