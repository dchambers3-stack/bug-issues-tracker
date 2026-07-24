import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { firstValueFrom } from 'rxjs/internal/firstValueFrom';
import { ProfileInfoDto } from '../models/profile-info-dto.type';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  constructor(private http: HttpClient) {}
  private url = 'https://localhost:7228/api/user';
  async registerUser(
    firstName: string,
    lastName: string,
    email: string,
    username: string,
    password: string,
  ): Promise<string> {
    return firstValueFrom(
      this.http.post<string>(`${this.url}/register`, {
        firstName,
        lastName,
        email,
        username,
        password,
      }),
    );
  }
  async loginUser(usernameOrEmail: string, password: string): Promise<string> {
    return firstValueFrom(
      this.http.post<string>(`${this.url}/login`, { usernameOrEmail, password }),
    );
  }
  async updateProfile(userId: number, profileInfo: ProfileInfoDto): Promise<string> {
    return firstValueFrom(
      this.http.patch<string>(`${this.url}/profile/${userId}`, { profileInfo }),
    );
  }
  async getProfileInfo(userId: number): Promise<ProfileInfoDto> {
    return firstValueFrom(this.http.get<ProfileInfoDto>(`${this.url}/profile/${userId}`));
  }
}
