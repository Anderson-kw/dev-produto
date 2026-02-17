import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Produto } from '../types';

@Injectable({ providedIn: 'root' })
export class ProdutosService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:3000/produtos';

  listar() {
    return this.http.get<Produto[]>(this.apiUrl);
  }
  criar(produto: Produto) {
    return this.http.post<Produto>(this.apiUrl, produto);
  }
  deletar(id: number) {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
