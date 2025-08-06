import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Sala } from '../../interfaces/Sala';
import { SalaService } from '../../../services/sala.service';

@Component({
  selector: 'app-sala-form',
  standalone: false,
  templateUrl: './sala-form.component.html',
  styleUrls: ['./sala-form.component.css']
})
export class SalaFormComponent implements OnInit {

  formularioSala!: FormGroup;
  esEdicion: boolean = false;
  idSalaEditando: number | null = null;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private route: ActivatedRoute,
    private salaService: SalaService
  ) {}

  ngOnInit(): void {
    this.formularioSala = this.fb.group({
      nombre: ['', Validators.required],
      estado: [true, Validators.required]
    });

    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.esEdicion = true;
      this.idSalaEditando = +idParam;

      this.salaService.obtenerSalaPorId(this.idSalaEditando).subscribe({
        next: (sala) => {
          this.formularioSala.patchValue({
            nombre: sala.nombre,
            estado: sala.estado
          });
        },
        error: (err) => {
          console.error('Error al cargar la sala:', err);
          alert('No se pudo cargar la sala para editar.');
          this.router.navigate(['/salas']);
        }
      });
    }
  }

  guardar(): void {
    if (this.formularioSala.invalid) {
      return;
    }

    const datos: Sala = this.formularioSala.value;

    if (this.esEdicion && this.idSalaEditando !== null) {
      const salaActualizada: Sala = {
        id_sala: this.idSalaEditando,
        nombre: datos.nombre,
        estado: datos.estado
      };

      this.salaService.actualizarSala(this.idSalaEditando, salaActualizada).subscribe({
        next: () => {
          alert('Sala actualizada correctamente');
          this.router.navigate(['/salas']);
        },
        error: (err) => {
          console.error('Error al actualizar sala:', err);
          alert('Error al actualizar la sala');
        }
      });
    } else {
      this.salaService.crearSala(datos).subscribe({
        next: () => {
          alert('Sala creada correctamente');
          this.router.navigate(['/salas']);
        },
        error: (err) => {
          console.error('Error al crear sala:', err);
          alert('Error al crear la sala');
        }
      });
    }
  }

  cancelar(): void {
    this.router.navigate(['/salas']);
  }
}

