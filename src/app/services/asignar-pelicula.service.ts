import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Sala } from '../salas/interfaces/Sala';
import { Pelicula } from '../peliculas/interfaces/Pelicula';

@Injectable({
  providedIn: 'root'
})
export class AsignarPeliculaService {
  constructor(private http: HttpClient) {}

  obtenerSalas(): Observable<Sala[]> {
    return this.http.get<Sala[]>(`https://localhost:7006/api/SalaCine`);
  }

  obtenerPeliculas(): Observable<Pelicula[]> {
    return this.http.get<Pelicula[]>(`https://localhost:7006/api/Pelicula`);
  }

  obtenerAsignaciones(): Observable<any[]> {
    return this.http.get<any[]>(`https://localhost:7006/api/Asignacion`);
  }

  asignarPelicula(asignacion: any): Observable<any> {
    return this.http.post(`https://localhost:7006/api/Asignacion`, asignacion);
  }
}