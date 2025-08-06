import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Pelicula } from '../../interfaces/Pelicula';
import { PeliculasService } from '../../../services/pelicula.service';

@Component({
  selector: 'app-peliculas-lista',
  standalone: false,
  templateUrl: './peliculas-list.component.html',
  styleUrls: ['./peliculas-list.component.css']
})
export class PeliculasListComponent implements OnInit {
  listaPeliculas: Pelicula[] = [];
  nombreBuscar: string = ''; 

  constructor(
    private router: Router,
    private peliculasService: PeliculasService
  ) {}

  ngOnInit(): void {
    this.cargarPeliculas();
  }

  cargarPeliculas(): void {
    this.peliculasService.getPeliculas().subscribe({
      next: (data) => this.listaPeliculas = data,
      error: (err) => {
        console.error('Error al cargar películas:', err);
        alert('Ocurrió un error al obtener las películas.');
      }
    });
  }

  buscarPelicula(): void {
    if (!this.nombreBuscar.trim()) {
      this.cargarPeliculas(); 
      return;
    }

    this.peliculasService.buscarPorNombre(this.nombreBuscar).subscribe({
      next: (data) => this.listaPeliculas = data,
      error: (err) => {
        console.error('Error al buscar:', err);
        alert('Error al buscar películas.');
      }
    });
  }

  crearPelicula(): void {
    this.router.navigate(['peliculas/nuevaPelicula']);
  }

  editarPelicula(id: number): void {
    this.router.navigate(['peliculas/editarPelicula', id]);
  }

  eliminarPelicula(id: number): void {
    if (confirm('¿Estás seguro de eliminar esta película?')) {
      this.peliculasService.eliminarPelicula(id).subscribe({
        next: (res) => {
          console.log('Respuesta al eliminar:', res);
          alert('Película eliminada correctamente');
          this.cargarPeliculas();
        },
        error: (err) => {
          console.error('Error al eliminar película:', err);
          alert('No se pudo eliminar la película');
        }
      });
    }
  }

}
