import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Pelicula } from '../peliculas/interfaces/Pelicula';


@Injectable({
  providedIn: 'root'
})
export class PeliculasService {

  private apiUrl = `${environment.apiUrl}/Pelicula`;

  constructor(private http: HttpClient) {}

  getPeliculas(): Observable<Pelicula[]> {
    return this.http.get<Pelicula[]>(this.apiUrl);
  }

  getPeliculaPorId(id: number): Observable<Pelicula> {
    return this.http.get<Pelicula>(`${this.apiUrl}/${id}`);
  }

  buscarPorNombre(nombre: string): Observable<Pelicula[]> {
    return this.http.get<Pelicula[]>(`${this.apiUrl}/buscar?nombre=${nombre}`);
  }

  buscarPorFecha(fecha: string): Observable<Pelicula[]> {
    return this.http.get<Pelicula[]>(`${this.apiUrl}/fecha?fecha=${fecha}`);
  }

  crearPelicula(pelicula: Pelicula): Observable<any> {
    return this.http.post(this.apiUrl, pelicula);
  }

  actualizarPelicula(id: number, pelicula: Pelicula): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, pelicula);
  }

  eliminarPelicula(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}

