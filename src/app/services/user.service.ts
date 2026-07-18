import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { firstValueFrom } from 'rxjs/internal/firstValueFrom';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  constructor(private http: HttpClient) {}
  private url = 'https://localhost:7228/api/user';
  async registerUser(email: string, username: string, password: string): Promise<any> {
    return firstValueFrom(this.http.post(`${this.url}/register`, { email, username, password }));
  }
}
