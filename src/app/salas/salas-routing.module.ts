import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SalasListComponent } from './pages/salas-list/salas-list.component';
import { SalaFormComponent } from './pages/sala-form/sala-form.component';

const routes: Routes = [
  { path: '', component: SalasListComponent },
  { path: 'nuevaSala', component: SalaFormComponent },
  { path: 'editarSala/:id', component: SalaFormComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SalasRoutingModule { }
