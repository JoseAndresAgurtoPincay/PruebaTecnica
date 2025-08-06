import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AsignarPeliculaComponent } from './pages/asignar-pelicula/asignar-pelicula.component';

const routes: Routes = [
  { path: '', component: AsignarPeliculaComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AsignacionesRoutingModule { }
