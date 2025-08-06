import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LayoutComponent } from './layout.component';


const routes: Routes = [
    {
        path: '',
        component: LayoutComponent,
        children: [
        {
            path: 'dashboard',
            loadChildren: () => import('../../dashboard/dashboard.module').then(m => m.DashboardModule)
        },
        {
            path: 'peliculas',
            loadChildren: () => import('../../peliculas/peliculas.module').then(m => m.PeliculasModule)
        },
        {
            path: 'salas',
            loadChildren: () => import('../../salas/salas.module').then(m => m.SalasModule)
        },
        {
            path: 'asignaciones',
            loadChildren: () => import('../../asignaciones/asignaciones.module').then(m => m.AsignacionesModule)
        },
        {
            path: '',
            redirectTo: 'dashboard',
            pathMatch: 'full'
        }
        ]
    }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class LayoutRoutingModule {}
