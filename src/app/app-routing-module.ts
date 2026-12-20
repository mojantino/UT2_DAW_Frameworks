import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

// Importamos los componentes de cada usuario
import { Acceso } from './componentes/acceso/acceso';
import { Administrador } from './componentes/administrador/administrador';
import { Usuario } from './componentes/usuario/usuario';
import { Capitan } from './componentes/capitan/capitan';
import { Arbitro } from './componentes/arbitro/arbitro';

// Definimos las rutas de nuestra aplicación
const routes: Routes = [

  { path: '', component: Acceso },

  { path: 'index_administrador', component: Administrador },

  { path: 'index_usuario', component: Usuario },

  { path: 'index_capitan', component: Capitan },

  { path: 'index_arbitro', component: Arbitro },

  // Si la dirección no existe volvemos al inicio
  { path: '**', redirectTo: '' }

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})

export class AppRoutingModule {}
