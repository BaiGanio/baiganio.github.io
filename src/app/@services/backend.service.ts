import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { apiConfig } from '../@core/api.config';
import { AuthService } from './auth.service';

@Injectable({ providedIn: 'root' })
export class BackendService {

  constructor(private http: HttpClient, private authservice: AuthService) { }

  // _useUserToken: kept so old callers compile. The user token is always sent when present.
  backendRequest(requestType: string, requestTarget: string, requestData?: any, _useUserToken?: boolean): Observable<any> {
    const url = apiConfig.apiUrl + requestTarget;
    const headers = this.getContentHeaders();
    switch (requestType) {
      case 'post': return this.http.post(url, requestData, { headers });
      case 'put': return this.http.put(url, requestData, { headers });
      case 'delete': return this.http.delete(url, { headers, body: requestData });
      default: return this.http.get(url, { headers, params: requestData ?? undefined, observe: 'response' });
    }
  }

  getContentHeaders(): HttpHeaders {
    const token = this.authservice.userToken;
    let headers = new HttpHeaders().set('Accept', 'application/json');
    if (token) { headers = headers.set('Authorization', `Bearer ${token}`); }
    return headers;
  }
}
