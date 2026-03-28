import { Routes } from '@angular/router';
import { AdminLayoutComponent } from './admin-layout';

export const adminRoutes: Routes = [
  {
    path: '',
    component: AdminLayoutComponent,
    children: [
      { path: '', redirectTo: 'stats', pathMatch: 'full' },
      {
        path: 'stats',
        loadComponent: () => import('./stats/stats').then(m => m.AdminStatsComponent)
      },
      {
        path: 'users',
        loadComponent: () => import('./users/users').then(m => m.AdminUsersComponent)
      },
      {
        path: 'events',
        loadComponent: () => import('./events/admin-events').then(m => m.AdminEventsComponent)
      },
      {
        path: 'activity',
        loadComponent: () => import('./activity/activity').then(m => m.ActivityComponent)
      }
    ]
  }
];
