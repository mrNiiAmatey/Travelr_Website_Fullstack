import { Inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { BROWSER_STORAGE } from '../storage';
import { User } from '../models/user';
import { AuthResponse } from '../models/auth-response';
import { TripDataService } from './trip-data.service';

@Injectable({
  providedIn: 'root'
})
export class AuthenticationService {

  constructor(
    @Inject(BROWSER_STORAGE) private storage: Storage,
    private tripDataService: TripDataService
  ) { }

  /** Get token from localStorage */
  public getToken(): string | null {
    return this.storage.getItem('travlr-token');
  }

  /** Save token to localStorage */
  private saveToken(token: string): void {
    this.storage.setItem('travlr-token', token);
  }

  /** Login: returns the raw AuthResponse, but also saves the JWT */
  public login(user: User, password: string): Observable<AuthResponse> {
    return this.tripDataService
      .login(user, password)
      .pipe(
        tap((resp: AuthResponse) => this.saveToken(resp.token))
      );
  }

  /** Register: same pattern as login */
  public register(user: User, password: string): Observable<AuthResponse> {
    return this.tripDataService
      .register(user, password)
      .pipe(
        tap((resp: AuthResponse) => this.saveToken(resp.token))
      );
  }

  /** Remove token */
  public logout(): void {
    this.storage.removeItem('travlr-token');
  }

  /** Decode the JWT payload, or null if the token is missing or malformed */
  private getPayload(): any | null {
    const token = this.getToken();
    if (!token) { return null; }
    try {
      const base64 = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
      return JSON.parse(atob(base64));
    } catch {
      return null;
    }
  }

  /** Returns true if JWT is present and not expired */
  public isLoggedIn(): boolean {
    const payload = this.getPayload();
    return !!payload && payload.exp > Date.now() / 1000;
  }

  /** Return the decoded User object from the JWT */
  public getCurrentUser(): User | null {
    if (!this.isLoggedIn()) { return null; }
    const { email, name } = this.getPayload();
    return { email, name } as User;
  }
}


