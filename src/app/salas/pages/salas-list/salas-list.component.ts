import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Sala } from '../../interfaces/Sala';
import { SalaService } from '../../../services/sala.service';

@Component({
  selector: 'app-salas-lista',
  standalone: false,
  templateUrl: './salas-list.component.html',
  styleUrls: ['./salas-list.component.css']
})
export class SalasListComponent implements OnInit {

  listaSalas: Sala[] = [];
  nombreBusqueda: string = '';

  constructor(
    private router: Router,
    private salaService: SalaService
  ) {}

  ngOnInit(): void {
    this.cargarSalas();
  }

  cargarSalas(): void {
    this.salaService.obtenerSalas().subscribe({
      next: (salas) => this.listaSalas = salas,
      error: (err) => console.error('Error al obtener salas:', err)
    });
  }

  buscarSala(): void {
    if (!this.nombreBusqueda.trim()) return;

    this.salaService.obtenerEstado(this.nombreBusqueda).subscribe({
      next: (estado) => alert(`Estado de la sala: ${estado}`),
      error: () => alert('No se encontró la sala.')
    });
  }

  crearSala(): void {
    this.router.navigate(['salas/nuevaSala']);
  }

  editarSala(id: number): void {
    this.router.navigate(['salas/editarSala', id]);
  }

  eliminarSala(id: number): void {
    if (confirm('¿Estás seguro de que deseas eliminar esta sala?')) {
      this.salaService.eliminarSala(id).subscribe({
        next: () => {
          alert('Sala eliminada correctamente.');
          this.listaSalas = this.listaSalas.filter(s => s.id_sala !== id);
        },
        error: () => alert('Error al eliminar la sala.')
      });
    }
  }
}
