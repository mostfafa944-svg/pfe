import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { roleGuard } from './core/guards/role.guard';

export const routes: Routes = [
  { path: '', redirectTo: '/auth/login', pathMatch: 'full' },

  {
    path: 'auth',
    loadChildren: () => import('./features/auth/auth.routes').then(m => m.authRoutes)
  },

  {
    path: 'participant',
    canActivate: [authGuard, roleGuard('PARTICIPANT')],
    loadChildren: () => import('./features/participant/participant.routes').then(m => m.participantRoutes)
  },

  {
    path: 'organizer',
    canActivate: [authGuard, roleGuard('ORGANIZER')],
    loadChildren: () => import('./features/organizer/organizer.routes').then(m => m.organizerRoutes)
  },

  {
    path: 'admin',
    canActivate: [authGuard, roleGuard('ADMIN')],
    loadChildren: () => import('./features/admin/admin.routes').then(m => m.adminRoutes)
  },

  {
    path: 'unauthorized',
    loadComponent: () => import('./shared/components/unauthorized/unauthorized').then(m => m.UnauthorizedComponent)
  },

  { path: '**', redirectTo: '/auth/login' }
];
