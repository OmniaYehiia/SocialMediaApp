import { Routes } from '@angular/router';
import { AuthLayoutComponent } from './Core/layouts/auth-layout/auth-layout.component';
import { LoginComponent } from './Core/auth/login/login.component';
import { BlankLayoutComponent } from './Core/layouts/blank-layout/blank-layout.component';
import { HomeComponent } from './features/home/home.component';
import { RegisterComponent } from './Core/auth/register/register.component';
import { NotFoundComponent } from './features/not-found/not-found.component';
import { authGuard } from './Core/guards/auth/auth-guard';
import { noauthGuard } from './Core/guards/noauth/noauth-guard';
import { ProfileComponent } from './features/profile/profile.component';
import { PostDetailsComponent } from './features/post-details/post-details.component';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  {
    path: '',
    component: AuthLayoutComponent,
    canActivate: [noauthGuard],
    children: [
      { path: 'login', component: LoginComponent },
      { path: 'register', component: RegisterComponent },
    ],
  },
  {
    path: '',
    component: BlankLayoutComponent,
    children: [
      {
        path: 'home',
        component: HomeComponent,
        title: 'HomeFeed | Route',
        canActivate: [authGuard],
      },
      {
        path: 'profile',
        component: ProfileComponent,
        title: 'Profile | Route',
        canActivate: [authGuard],
      },
      {
        path: 'post-details/:id',
        component: PostDetailsComponent,
        title: 'HomeFeed | Route',
        canActivate: [authGuard],
      },
    ],
  },
  { path: '**', component: NotFoundComponent },
];
