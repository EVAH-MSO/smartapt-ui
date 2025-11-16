import { Injectable } from '@angular/core';
import { ApiService } from './api.service';
import { tap } from 'rxjs/operators';
import { Observable } from 'rxjs';
export interface LoginResponse {
  token: string;
  role: string;
  userId: number;
  fullName: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private tokenKey = 'smartapt_token';
  private roleKey = 'smartapt_role';
  private userKey = 'smartapt_user';

  constructor(private api: ApiService) {}

  login(email: string, password: string): Observable<LoginResponse> {
    return this.api.post<LoginResponse>('auth/login', { email, password }).pipe(
      tap((res) => {
        localStorage.setItem(this.tokenKey, res.token);
        localStorage.setItem(this.roleKey, res.role);
        localStorage.setItem(this.userKey, JSON.stringify({ id: res.userId, name: res.fullName }));
      }),
    );
  }

  logout() {
    localStorage.removeItem(this.tokenKey);
    localStorage.removeItem(this.roleKey);
    localStorage.removeItem(this.userKey);
  }

  getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  getRole(): string | null {
    return localStorage.getItem(this.roleKey);
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }

  getUser() {
    const userJson = localStorage.getItem(this.userKey);
    return userJson ? JSON.parse(userJson) : null;
  }

  // ✅ Role checks
  isAdmin(): boolean {
    return this.getRole() === 'admin';
  }

  isTenant(): boolean {
    return this.getRole() === 'tenant';
  }
}
