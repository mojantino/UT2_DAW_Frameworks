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
@NgModule({
  declarations: [App, Acceso, Administrador, Usuario, Capitan, Arbitro],
  imports: [BrowserModule, AppRoutingModule, FormsModule],
  providers: [provideBrowserGlobalErrorListeners(), provideHttpClient()],
  bootstrap: [App],
})
export class AppModule {}
