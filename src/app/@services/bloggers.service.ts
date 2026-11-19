import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { BackendService } from './backend.service';

@Injectable({ providedIn: 'root' })
export class BloggersService {
  constructor(private backendService: BackendService) { }

  getBloggers(): Observable<any> { return this.backendService.backendRequest('get', 'Bloggers', null); }
  getById(id: string): Observable<any> { return this.backendService.backendRequest('get', 'Bloggers/' + id, null); }
  getByToken(): Observable<any> { return this.backendService.backendRequest('get', 'Bloggers/GetByToken', null, true); }
  update(data: any): Observable<any> { return this.backendService.backendRequest('post', 'Bloggers/Update', data, true); }
  createPost(data: any): Observable<any> { return this.backendService.backendRequest('post', 'Bloggers/CreatePost', data, true); }
}
