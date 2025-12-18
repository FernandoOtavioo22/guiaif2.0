import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class HistoricoService {

  private apiUrl = 'http://localhost:3000/historico';

  constructor(private http: HttpClient) {}

  listarHistorico(usuarioId: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/${usuarioId}`);
  }

adicionarHistorico(dados: {
  usuarioId: number;
  origem: string;
  localId: number;
}) {
  return this.http.post(this.apiUrl, dados);
}

  limparHistorico(usuarioId: number) {
        return this.http.delete(`${this.apiUrl}/${usuarioId}`);
    }

}
