import { ApplicationConfig, importProvidersFrom, inject, provideAppInitializer, provideZoneChangeDetection } from '@angular/core';
import { provideOAuthClient } from 'angular-oauth2-oidc';
import { AuthService } from './@services/auth.service';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { provideHttpClient, withFetch } from '@angular/common/http'; // Added for 2025 API standards
import { provideAnimations } from '@angular/platform-browser/animations';
import { TranslateModule } from '@ngx-translate/core'; 
import { provideTranslateHttpLoader } from '@ngx-translate/http-loader';
import { routes } from './app.routes';


export const appConfig: ApplicationConfig = {
  providers: [
    // Optimized Zone handling for 2025
    provideZoneChangeDetection({ eventCoalescing: true }), 
    
    // Router with Input Binding (allows signals to capture URL params automatically)
    provideRouter(routes, withComponentInputBinding()), 
    
    // Best for 2025: Uses the modern 'fetch' API instead of old XHR
    provideHttpClient(withFetch()), 

    // Keycloak login. BackendService adds the token to BGAPI calls.
    provideOAuthClient(),
    provideAppInitializer(() => inject(AuthService).init()),
    
    // Async animations to keep your 'Initial Bundle' under that 1MB budget
    provideAnimations(), // <-- correct
    // ngx-translate provider 
   importProvidersFrom( TranslateModule.forRoot() ), provideTranslateHttpLoader({ prefix: '/i18n/', suffix: '.json' })
  ]
};
