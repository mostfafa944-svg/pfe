import { Routes } from '@angular/router';
import { OrganizerLayoutComponent } from './organizer-layout';

export const organizerRoutes: Routes = [
  {
    path: '',
    component: OrganizerLayoutComponent,
    children: [
      { path: '', redirectTo: 'my-events', pathMatch: 'full' },
      {
        path: 'my-events',
        loadComponent: () => import('./my-events/my-events').then(m => m.MyEventsComponent)
      },
      {
        path: 'create-event',
        loadComponent: () => import('./create-event/create-event').then(m => m.CreateEventComponent)
      },
      {
        path: 'edit-event/:id',
        loadComponent: () => import('./create-event/create-event').then(m => m.CreateEventComponent)
      },
      {
        path: 'scan-qr/:eventId',
        loadComponent: () => import('./scan-qr/scan-qr').then(m => m.ScanQrComponent)
      },
      {
        path: 'analytics/:eventId',
        loadComponent: () => import('./analytics/analytics').then(m => m.AnalyticsComponent)
      }
    ]
  }
];
