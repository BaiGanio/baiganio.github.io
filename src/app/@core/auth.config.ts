import { AuthConfig } from 'angular-oauth2-oidc';
import { environment } from '../../environments/environment';

// Keycloak login with Authorization Code + PKCE. No client secret: browser code is public.
export const authConfig: AuthConfig = {
  issuer: environment.auth.issuer,
  clientId: environment.auth.clientId,
  redirectUri: window.location.origin + '/',
  postLogoutRedirectUri: window.location.origin + '/',
  responseType: 'code',
  scope: 'openid profile email offline_access',
  requireHttps: environment.auth.requireHttps,
  showDebugInformation: !environment.production,
};
