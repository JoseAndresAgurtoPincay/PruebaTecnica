import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';
import { Sala } from '../../../salas/interfaces/Sala';
import { Pelicula } from '../../../peliculas/interfaces/Pelicula';
import { AsignarPeliculaService } from '../../../services/asignar-pelicula.service';

@Component({
  selector: 'app-asignar-pelicula',
  standalone: false,
  templateUrl: './asignar-pelicula.component.html',
  styleUrls: ['./asignar-pelicula.component.css']
})
export class AsignarPeliculaComponent implements OnInit {

  formularioAsignacion!: FormGroup;

  listaSalas: Sala[] = [];
  listaPeliculas: Pelicula[] = [];
  peliculasAsignadasSala: Pelicula[] = [];

  mensajeEstadoSala: string = '';
  salaSeleccionada: Sala | null = null;

  constructor(
    private fb: FormBuilder,
    private asignarService: AsignarPeliculaService
  ) {}

  ngOnInit(): void {
    this.formularioAsignacion = this.fb.group({
      idSala: ['', Validators.required],
      idPelicula: ['', Validators.required],
      fechaPublicacion: ['', Validators.required],
      fechaFin: ['', Validators.required]
    }, { validators: fechasValidas });

    this.cargarSalas();
    this.cargarPeliculas();
  }

  cargarSalas(): void {
    this.asignarService.obtenerSalas().subscribe({
      next: salas => this.listaSalas = salas.filter(s => s.estado === true),
      error: err => console.error('Error al obtener salas', err)
    });
  }

  cargarPeliculas(): void {
    this.asignarService.obtenerPeliculas().subscribe({
      next: peliculas => this.listaPeliculas = peliculas,
      error: err => console.error('Error al obtener películas', err)
    });
  }

  onSeleccionarSala(): void {
    const idSala = this.formularioAsignacion.get('idSala')?.value;
    this.salaSeleccionada = this.listaSalas.find(s => s.id_sala === idSala) || null;

    if (!idSala) return;

    this.asignarService.obtenerAsignaciones().subscribe({
      next: asignaciones => {
        this.peliculasAsignadasSala = asignaciones
          .filter(a => a.id_sala_cine === idSala)
          .map(a => ({
            id_pelicula: a.id_pelicula,
            nombre: a.id_peliculaNavigation?.nombre || '',
            duracion: a.id_peliculaNavigation?.duracion || ''
          }));

        const cantidad = this.peliculasAsignadasSala.length;
        if (cantidad < 3) {
          this.mensajeEstadoSala = 'Sala disponible';
        } else if (cantidad >= 3 && cantidad <= 5) {
          this.mensajeEstadoSala = `Sala con ${cantidad} películas asignadas`;
        } else {
          this.mensajeEstadoSala = 'Sala no disponible';
        }
      },
      error: err => {
        console.error('Error al obtener asignaciones', err);
        this.peliculasAsignadasSala = [];
      }
    });
  }

  guardarAsignacion(): void {
    if (this.formularioAsignacion.invalid) {
      this.formularioAsignacion.markAllAsTouched();
      return;
    }

    const datos = this.formularioAsignacion.value;

    const asignacion = {
      idSalaCine: datos.idSala,
      idPelicula: datos.idPelicula,
      fechaPublicacion: datos.fechaPublicacion,
      fechaFin: datos.fechaFin ? datos.fechaFin : null
    };


    console.log('Datos a enviar:', asignacion); // Debug

    this.asignarService.asignarPelicula(asignacion).subscribe({
      next: () => {
        alert('Película asignada correctamente');
        this.onSeleccionarSala(); // refrescar
        this.formularioAsignacion.reset();
      },
      error: err => {
        console.error(err);
        alert('Error al asignar película');
      }
    });
  }

  formatearFecha(fecha: string): string {
    const d = new Date(fecha);
    const year = d.getFullYear();
    const month = (d.getMonth() + 1).toString().padStart(2, '0');
    const day = d.getDate().toString().padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  cancelar(): void {
    this.formularioAsignacion.reset();
    this.peliculasAsignadasSala = [];
    this.mensajeEstadoSala = '';
    this.salaSeleccionada = null;
  }
}

export const fechasValidas: ValidatorFn = (control: AbstractControl): ValidationErrors | null => {
  const inicio = new Date(control.get('fechaPublicacion')?.value);
  const fin = new Date(control.get('fechaFin')?.value);
  return fin < inicio ? { fechasInvalidas: true } : null;
};

