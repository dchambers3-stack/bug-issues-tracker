import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';
import { inject } from '@angular/core/primitives/di';
import { AuthService } from './services/auth/auth.service';

export const routes: Routes = [
  {
    path: 'register',
    loadComponent: () => import('./registration/registration.page').then((m) => m.RegistrationPage),
  },
  {
    path: 'login',
    loadComponent: () => import('./login/login.page').then((m) => m.LoginPage),
  },
  {
    path: 'dashboard',
    pathMatch: 'full',
    canActivate: [authGuard],
    loadComponent: () => import('./dashboard/dashboard.page').then((m) => m.DashboardPage),
  },
  {
    path: '',
    pathMatch: 'full',
    redirectTo: () => (inject(AuthService).isAuthenticated() ? '/dashboard' : '/login'),
  },
  {
    path: 'edit-profile/:id',
    canActivate: [authGuard],
    loadComponent: () => import('./profile/edit-profile.page').then((m) => m.EditProfilePage),
  },
];
