import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { PeliculasService } from '../../../services/pelicula.service';

@Component({
  selector: 'app-pelicula-form',
  standalone: false,
  templateUrl: './pelicula-form.component.html',
  styleUrls: ['./pelicula-form.component.css']
})
export class PeliculaFormComponent implements OnInit {

  formularioPelicula!: FormGroup;
  esEdicion: boolean = false;
  idPeliculaEditando: number | null = null;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private route: ActivatedRoute,
    private peliculasService: PeliculasService
  ) {}

  ngOnInit(): void {
    this.formularioPelicula = this.fb.group({
      nombre: ['', Validators.required],
      duracion: ['', Validators.required]
    });

    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.esEdicion = true;
      this.idPeliculaEditando = +idParam;

      this.peliculasService.getPeliculaPorId(this.idPeliculaEditando).subscribe({
        next: (data) => {
          this.formularioPelicula.patchValue({
            nombre: data.nombre,
            duracion: data.duracion
          });
        },
        error: (err) => {
          console.error('Error al cargar la película para edición:', err);
          alert('No se pudo cargar la película para editar.');
        }
      });
    }
  }

  guardar(): void {
    if (this.formularioPelicula.invalid) return;

    const datos = this.formularioPelicula.value;

    if (this.esEdicion && this.idPeliculaEditando != null) {
      
      const peliculaActualizada = {
        id_pelicula: this.idPeliculaEditando,
        ...datos
      };

      this.peliculasService.actualizarPelicula(this.idPeliculaEditando, peliculaActualizada).subscribe({
        next: (res) => {
          alert('Película actualizada correctamente');
          this.router.navigate(['/peliculas']);
        },
        error: (err) => {
          console.error('Error al actualizar película:', err);
          alert('Error al actualizar la película');
        }
      });
    } else {
      this.peliculasService.crearPelicula(datos).subscribe({
        next: (res) => {
          alert('Película creada correctamente');
          this.router.navigate(['/peliculas']);
        },
        error: (err) => {
          console.error('Error al crear película:', err);
          alert(`Error al crear película: ${err.message}`);
        }
      });
    }
  }


  cancelar(): void {
    this.router.navigate(['/peliculas']);
  }
}
