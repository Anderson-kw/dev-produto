import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs';
import { LoginResponse, Usuario } from '../types';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:3000/auth';

  login(dados: Usuario) {
    return this.http.post<LoginResponse>(`${this.apiUrl}/login`, dados).pipe(
      tap(response => localStorage.setItem('token', response.access_token))
    );
  }

  logout() { localStorage.removeItem('token'); }
  estaLogado() { return !!localStorage.getItem('token'); }
}