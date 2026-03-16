import { HttpClient } from '@angular/common/http';
import { inject, Injectable, PLATFORM_ID } from '@angular/core';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment.development';
import { isPlatformBrowser } from '@angular/common';

@Injectable({
  providedIn: 'root',
})
export class PostsService {
  headerToken: any;
  constructor() {
    this.setHeaderToken();
  }

  setHeaderToken() {
    if (isPlatformBrowser(this.platformId)) {
      this.headerToken = {
        headers: {
          authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      };
    }
  }

  private readonly httpClient = inject(HttpClient);
  private readonly platformId = inject(PLATFORM_ID);

  getAllPosts(): Observable<any> {
    return this.httpClient.get(`${environment.baseUrl}/posts`, this.headerToken);
  }

  createPost(data: any): Observable<any> {
    return this.httpClient.post(`${environment.baseUrl}/posts`, data, this.headerToken);
  }

  getSingelPost(postId: any): Observable<any> {
    return this.httpClient.get(`${environment.baseUrl}/posts/${postId}`, this.headerToken);
  }

  getUserPosts(userId: any): Observable<any> {
    return this.httpClient.get(`${environment.baseUrl}/users/${userId}/posts`, this.headerToken);
  }
}
