import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LocaisService {

  private apiUrl = 'http://localhost:3000';

  constructor(private http: HttpClient) {}

  getLocais(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/locais`);
  }

  atualizarStatus(id: number, status: string) {
    return this.http.patch(`${this.apiUrl}/locais/${id}/status`, { status });
  }
}
