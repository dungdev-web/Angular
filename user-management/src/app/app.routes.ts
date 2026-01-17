import { authGuard } from './core/guards/auth.guard';
import { adminGuard } from './core/guards/role.guard';
import { Routes } from '@angular/router';
export const routes: Routes = [
  {
    path: 'login',
    loadComponent: () => import('./pages/auth/login/login')
      .then(m => m.LoginComponent)
  },
  {
    path: 'users',
    canActivate: [authGuard],
    loadComponent: () => import('./pages/users/users-list/users-list')
      .then(m => m.UsersListComponent)
  },
  {
    path: 'admin',
    canActivate: [authGuard, adminGuard],
    data: { roles: ['Admin'] },
    loadComponent: () => import('./pages/admin/admin')
      .then(m => m.AdminComponent)
  },
  { path: '', redirectTo: 'login', pathMatch: 'full' }
];
