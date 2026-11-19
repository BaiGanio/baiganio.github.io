import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { BackendService } from './backend.service';

@Injectable({ providedIn: 'root' })
export class UserDataService {
  constructor(private backendService: BackendService) { }

  getUserByToken(): Observable<any> { return this.backendService.backendRequest('get', 'Account', null, true); }
}
