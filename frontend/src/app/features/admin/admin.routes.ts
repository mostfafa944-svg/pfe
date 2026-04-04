import { Routes } from '@angular/router';
import { AdminLayoutComponent } from './admin-layout';
import { AdminStatsComponent } from './stats/stats';
import { AdminUsersComponent } from './users/users';
import { AdminEventsComponent } from './events/admin-events';
import { ActivityComponent } from './activity/activity';
import { ProfileComponent } from '../profile/profile';

export const adminRoutes: Routes = [
  {
    path: '',
    component: AdminLayoutComponent,
    children: [
      { path: '', redirectTo: 'stats', pathMatch: 'full' },
      { path: 'stats',    component: AdminStatsComponent },
      { path: 'users',    component: AdminUsersComponent },
      { path: 'events',   component: AdminEventsComponent },
      { path: 'activity', component: ActivityComponent },
      { path: 'profile',  component: ProfileComponent }
    ]
  }
];
