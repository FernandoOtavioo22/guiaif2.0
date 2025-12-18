import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class FavoritosService {

  private apiUrl = 'http://localhost:3000/favoritos';

  constructor(private http: HttpClient) {}

  listarFavoritos(usuarioId: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/${usuarioId}`);
  }

 adicionarFavorito(dados: {
    usuarioId: number;
    origem: string;
    localId: number;
  }) {
    return this.http.post(this.apiUrl, dados);
  }

  removerFavorito(usuarioId: number, localId: number) {
    return this.http.delete(`${this.apiUrl}/${usuarioId}/${localId}`);
  } 

}
