import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { firstValueFrom } from 'rxjs/internal/firstValueFrom';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  constructor(private http: HttpClient) {}
  private url = 'https://localhost:7228/api/user';
  async registerUser(email: string, username: string, password: string): Promise<string> {
    return firstValueFrom(
      this.http.post<string>(`${this.url}/register`, { email, username, password }),
    );
  }
  async loginUser(usernameOrEmail: string, password: string): Promise<string> {
    return firstValueFrom(
      this.http.post<string>(`${this.url}/login`, { usernameOrEmail, password }),
    );
  }
}
