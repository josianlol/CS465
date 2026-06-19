import { Inject, Injectable } from '@angular/core';
import { Observable, tap } from 'rxjs';

import { BROWSER_STORAGE } from '../storage';
import { User } from '../models/user';
import { AuthResponse } from '../models/auth-response';
import { TripData } from './trip-data';

@Injectable({
  providedIn: 'root'
})
export class AuthenticationService {
  constructor(
    @Inject(BROWSER_STORAGE) private storage: Storage,
    private tripDataService: TripData
  ) {}

  public getToken(): string {
    const token = this.storage.getItem('travlr-token');

    if (!token) {
      return '';
    }

    return token;
  }

  public saveToken(token: string): void {
    this.storage.setItem('travlr-token', token);
  }

  public logout(): void {
    this.storage.removeItem('travlr-token');
  }

  public isLoggedIn(): boolean {
    const token = this.getToken();

    if (!token) {
      return false;
    }

    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      return payload.exp > Date.now() / 1000;
    } catch {
      return false;
    }
  }

  public getCurrentUser(): User {
    const token = this.getToken();

    if (!token) {
      return new User();
    }

    const { email, name } = JSON.parse(atob(token.split('.')[1]));

    const user = new User();
    user.email = email;
    user.name = name;

    return user;
  }

  public login(user: User, password: string): Observable<AuthResponse> {
    return this.tripDataService.login(user, password)
      .pipe(
        tap((authResponse: AuthResponse) => {
          this.saveToken(authResponse.token);
        })
      );
  }

  public register(user: User, password: string): Observable<AuthResponse> {
    return this.tripDataService.register(user, password)
      .pipe(
        tap((authResponse: AuthResponse) => {
          this.saveToken(authResponse.token);
        })
      );
  }
}