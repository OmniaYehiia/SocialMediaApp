import { isPlatformBrowser } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { inject, Injectable, PLATFORM_ID } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { environment } from '../../../../environments/environment.development';

@Injectable({
  providedIn: 'root',
})
export class ProfileService {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly httpClient = inject(HttpClient);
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

  getProfileDetails(): Observable<any> {
    return this.httpClient.get(`${environment.baseUrl}/users/profile-data`, this.headerToken);
  }

  private profileData = new BehaviorSubject<any>(null);
  profile$ = this.profileData.asObservable();

  setProfile(data: any) {
    this.profileData.next(data);
  }
}
