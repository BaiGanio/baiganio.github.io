import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, mergeMap } from 'rxjs';
import { apiConfig } from '../@core/api.config';
import { AuthService } from './auth.service';

@Injectable({ providedIn: 'root' })
export class BackendService {

  constructor(private http: HttpClient, private authservice: AuthService) { }

  backendRequest(requestType: string, requestTarget: string, requestData?: any, useUserToken?: boolean): Observable<any> {
    if (apiConfig.idsUrl && !this.authservice.authToken) {
      return this.getClientAccessToken().pipe(mergeMap(response => {
        this.authservice.authToken = response.access_token;
        return this.baseBackendRequest(requestType, requestTarget, requestData, useUserToken);
      }));
    }
    return this.baseBackendRequest(requestType, requestTarget, requestData, useUserToken);
  }

  private baseBackendRequest(requestType: string, requestTarget: string, requestData?: any, useUserToken?: boolean): Observable<any> {
    const url = apiConfig.apiUrl + requestTarget;
    const headers = this.getContentHeaders(useUserToken);
    switch (requestType) {
      case 'post': return this.http.post(url, requestData, { headers });
      case 'put': return this.http.put(url, requestData, { headers });
      case 'delete': return this.http.delete(url, { headers, body: requestData });
      default: return this.http.get(url, { headers, params: requestData ?? undefined, observe: 'response' });
    }
  }

  getClientAccessToken(): Observable<any> {
    const c = apiConfig.identityServerClientCredentials;
    const body = `grant_type=${c.grant_type}&scope=${c.scope}&client_secret=${c.client_secret}&client_id=${c.client_id}`;
    return this.http.post(apiConfig.idsUrl + 'connect/token', body, { headers: this.formHeaders() });
  }

  getUserAccessToken(email: string, password: string): Observable<any> {
    const c = apiConfig.identityServerUserCredentials;
    const body = `grant_type=${c.grant_type}&scope=${c.scope}&client_secret=${c.client_secret}&client_id=${c.client_id}&username=${email}&password=${password}`;
    return this.http.post(apiConfig.idsUrl + 'connect/token', body, { headers: this.formHeaders() });
  }

  getContentHeaders(useUserToken?: boolean): HttpHeaders {
    const token = useUserToken ? this.authservice.userToken : this.authservice.pickAuthenticationToken();
    let headers = new HttpHeaders().set('Accept', 'application/json');
    if (token) { headers = headers.set('Authorization', `Bearer ${token}`); }
    return headers;
  }

  private formHeaders(): HttpHeaders {
    return new HttpHeaders()
      .set('Accept', 'application/json')
      .set('Content-Type', 'application/x-www-form-urlencoded');
  }
}
