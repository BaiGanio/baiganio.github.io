import { EventEmitter, Injectable } from '@angular/core';
import { OAuthService } from 'angular-oauth2-oidc';
import { authConfig } from '../@core/auth.config';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class AuthService {
  public authEmitter: EventEmitter<boolean> = new EventEmitter<boolean>();

  constructor(private oauth: OAuthService) {
    this.oauth.configure(authConfig);
    this.oauth.events.subscribe(() => this.authEmitter.emit(this.isAuthenticated()));
  }

  /** Runs once at app start: reads Keycloak settings and finishes a login that just came back. */
  async init(): Promise<void> {
    try {
      await this.oauth.loadDiscoveryDocumentAndTryLogin();
      this.oauth.setupAutomaticSilentRefresh();
    } catch (err) {
      // Keycloak is down or unreachable. The site still works, just logged out.
      console.warn('Auth init failed', err);
    }
  }

  login(): void { this.oauth.initCodeFlow(); }

  /** Opens the Keycloak sign-up page. */
  register(): void { this.oauth.initCodeFlow('', { prompt: 'create' }); }

  logout(): void { this.oauth.logOut(); }

  get userToken(): string | null {
    return this.oauth.hasValidAccessToken() ? this.oauth.getAccessToken() : null;
  }

  isAuthenticated(): boolean { return this.oauth.hasValidAccessToken(); }

  decode(): any { return this.decodeToken(this.userToken); }

  /** Roles on bgapi-api, from resource_access.bgapi-api.roles. */
  get roles(): string[] {
    return this.decode()?.resource_access?.[environment.auth.audience]?.roles ?? [];
  }

  isExpectedRole(allowedRoles: string[]): boolean {
    if (!allowedRoles?.length) { return true; }
    return this.roles.some(r => allowedRoles.includes(r));
  }

  // Small JWT payload reader. It does not check the signature; BGAPI does that.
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
