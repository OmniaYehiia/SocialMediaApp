import { isPlatformBrowser } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { inject, Injectable, PLATFORM_ID } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment.development';

@Injectable({
  providedIn: 'root',
})
export class CommentsService {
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

  getPostComments(postId: any): Observable<any> {
    return this.httpClient.get(`${environment.baseUrl}/posts/${postId}/comments`, this.headerToken);
  }

  getFirstComments(postId: any): Observable<any> {
    return this.httpClient.get(
      `${environment.baseUrl}/posts/${postId}/comments?page=1&limit=1`,
      this.headerToken,
    );
  }

  createComment(data: any, postId: any): Observable<any> {
    return this.httpClient.post(
      `${environment.baseUrl}/posts/${postId}/comments`,
      data,
      this.headerToken,
    );
  }
}
