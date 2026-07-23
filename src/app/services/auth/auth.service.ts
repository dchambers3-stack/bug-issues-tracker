import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { CurrentUser } from '../../models/current-user.type';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private http = inject(HttpClient);
  private url = 'https://localhost:7228/api/auth';

  private key = 'authToken';

  currentUser = signal<CurrentUser | null>(null);

  setToken(token: string): void {
    localStorage.setItem(this.key, token);
  }

  getToken(): string | null {
    return localStorage.getItem(this.key);
  }
  clearToken(): void {
    localStorage.removeItem(this.key);
  }

  isAuthenticated(): boolean {
    const token = this.getToken();
    if (token === null) {
      return false;
    }

    const payload = this.decodeToken(token);
    if (payload === null) {
      return false;
    }

    return payload.exp > Date.now() / 1000;
  }

  private decodeToken(token: string): { exp: number } | null {
    try {
      const segment = token.split('.')[1];
      const base64 = segment.replace(/-/g, '+').replace(/_/g, '/');
      const padded = base64.padEnd(base64.length + ((4 - (base64.length % 4)) % 4), '=');
      return JSON.parse(atob(padded));
    } catch {
      return null;
    }
  }
  me(): Observable<CurrentUser> {
    return this.http
      .get<CurrentUser>(`${this.url}/me`)
      .pipe(tap((user) => this.currentUser.set(user)));
  }
}
