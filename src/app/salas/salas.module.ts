import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { SalasRoutingModule } from './salas-routing.module';
import { SalaFormComponent } from './pages/sala-form/sala-form.component';
import { SalasListComponent } from './pages/salas-list/salas-list.component';

import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select'; 
import { MatButtonModule } from '@angular/material/button';

@NgModule({
  declarations: [
    SalaFormComponent,
    SalasListComponent
  ],
  imports: [
    CommonModule,
    SalasRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule, 
    MatButtonModule
  ]
})
export class SalasModule { }
