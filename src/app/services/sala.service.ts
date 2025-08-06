import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Sala } from '../salas/interfaces/Sala';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class SalaService {

  private apiUrl = `${environment.apiUrl}/SalaCine`;

  constructor(private http: HttpClient) {}

  obtenerSalas(): Observable<Sala[]> {
    return this.http.get<Sala[]>(`${this.apiUrl}`);
  }

  obtenerSalaPorId(id: number): Observable<Sala> {
    return this.http.get<Sala>(`${this.apiUrl}/${id}`);
  }

  crearSala(sala: Sala): Observable<any> {
    return this.http.post(this.apiUrl, sala);
  }

  actualizarSala(id: number, sala: Sala): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, sala);
  }

  eliminarSala(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }

  obtenerEstado(nombre: string): Observable<string> {
    return this.http.get(`${this.apiUrl}/estado?nombre=${nombre}`, { responseType: 'text' });
  }
}

