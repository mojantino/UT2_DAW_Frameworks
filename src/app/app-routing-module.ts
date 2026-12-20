import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

// Importamos los componentes de cada usuario
import { Acceso } from './componentes/acceso/acceso';
import { Administrador } from './componentes/administrador/administrador';
import { Usuario } from './componentes/usuario/usuario';
import { Capitan } from './componentes/capitan/capitan';
import { Arbitro } from './componentes/arbitro/arbitro';

import { Noticias } from './componentes/noticias/noticias';
import { Equipos } from './componentes/equipos/equipos';
import { Jugadores } from './componentes/jugadores/jugadores';
import { Arbitros } from './componentes/arbitros/arbitros';
import { Resultados } from './componentes/resultados/resultados';
import { Clasificaciones } from './componentes/clasificaciones/clasificaciones';
import { Contacto } from './componentes/contacto/contacto';
import { Legal } from './componentes/legal/legal';

const routes: Routes = [
  { path: '', component: Acceso },
  { path: 'acceso', component: Acceso },

  // Páginas de la primera tarea.
  { path: 'inicio', component: Noticias },
  { path: 'equipos', component: Equipos },
  { path: 'jugadores', component: Jugadores },
  { path: 'arbitros', component: Arbitros },
  { path: 'resultados', component: Resultados },
  { path: 'clasificaciones', component: Clasificaciones },
  { path: 'contacto', component: Contacto },
  { path: 'legal', component: Legal },

  { path: 'index_administrador', component: Administrador },

  { path: 'index_usuario', component: Usuario },

  { path: 'index_capitan', component: Capitan },

  { path: 'index_arbitro', component: Arbitro },

  // Si la dirección no existe volvemos al inicio
  { path: '**', redirectTo: '' },
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, {
      anchorScrolling: 'enabled',
      scrollPositionRestoration: 'enabled',
    }),
  ],
  exports: [RouterModule],
})
export class AppRoutingModule {}
