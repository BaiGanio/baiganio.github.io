import { EventEmitter, Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class AuthService {
  roles: string[] = [];
  authToken: string | null = null;
  private readonly tokenKeyName = 'bgut';
  private uToken: any;
  get userToken() { return this.uToken; }
  set userToken(token) {
    if (token && token.access_token) {
      this.uToken = token.access_token;
    } else {
      this.uToken = token;
    }
  }

  public authEmitter: EventEmitter<boolean> = new EventEmitter<boolean>();

  constructor() {
    this.userToken = sessionStorage.getItem(this.tokenKeyName);
  }

  setUserTokenAndRemember(token: any) {
    this.clearUserToken();
    this.userToken = token.access_token;
    sessionStorage.setItem(this.tokenKeyName, this.userToken);
  }

  pickAuthenticationToken(): string | null { return this.authToken; }
  pickUserToken(): string { return this.userToken; }

  clearUserToken() {
    this.userToken = null;
    sessionStorage.removeItem(this.tokenKeyName);
  }

  public isAuthenticated(): boolean {
    const token = sessionStorage.getItem(this.tokenKeyName);
    if (token === null) { return false; }
    const decoded = this.decodeToken(token);
    if (!decoded || !decoded.exp) { return !!decoded; }
    return decoded.exp * 1000 > Date.now();
  }

  public decode() { return this.decodeToken(this.userToken); }

  public isExpectedRole(allowedRoles: string[]): boolean {
    if (allowedRoles == null || allowedRoles.length === 0) { return true; }
    const token = sessionStorage.getItem(this.tokenKeyName);
    if (token === null) { return false; }
    const decodedToken = this.decodeToken(token);
    if (!decodedToken) { return false; }
    const role = decodedToken.role;
    const roles: string[] = typeof role === 'string' ? [role] : (role || []);
    this.roles = roles;
    return roles.some(r => allowedRoles.includes(r));
  }

  // Small JWT payload reader (replaces @auth0/angular-jwt from the old app).
  private decodeToken(token: string | null): any {
    if (!token) { return null; }
    try {
      const payload = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
      const json = decodeURIComponent(atob(payload).split('')
        .map(c => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2)).join(''));
      return JSON.parse(json);
    } catch {
      return null;
    }
  }
}
