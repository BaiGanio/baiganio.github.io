import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { apiConfig } from '../@core/api.config';
import { BackendService } from './backend.service';

@Injectable({ providedIn: 'root' })
export class SubscriptionService {
  constructor(private backendService: BackendService, private http: HttpClient) { }

  getAllSubscriptions(): Observable<any> { return this.http.get(apiConfig.apiUrl + 'Subscriptions'); }
  getUserActiveSubscriptions(): Observable<any> { return this.backendService.backendRequest('get', 'Subscriptions/GetUserActiveSubscriptions', null, true); }
  sendRequestForSub(data: any): Observable<any> { return this.backendService.backendRequest('post', 'Subscriptions/Request4Subscription', data, true); }
  confirmRequestForSub(token: any): Observable<any> { return this.backendService.backendRequest('get', 'Subscriptions/Confirm', { code: token }, false); }
  getSubscriptionById(id: string): Observable<any> { return this.backendService.backendRequest('get', 'Subscriptions/' + id); }
  getSubscriptionsWithConfirmedUserIds(): Observable<any> { return this.backendService.backendRequest('get', 'Subscriptions/WithConfirmedUserIds', null, true); }
}
