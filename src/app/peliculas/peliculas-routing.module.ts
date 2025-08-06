import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PeliculasListComponent } from './pages/peliculas-list/peliculas-list.component';
import { PeliculaFormComponent } from './pages/pelicula-form/pelicula-form.component';

const routes: Routes = [
  { path: '', component: PeliculasListComponent },
  { path: 'nuevaPelicula', component: PeliculaFormComponent },
  { path: 'editarPelicula/:id', component: PeliculaFormComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PeliculasRoutingModule { }
