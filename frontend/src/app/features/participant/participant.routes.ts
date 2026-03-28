import { Routes } from '@angular/router';
import { ParticipantLayoutComponent } from './participant-layout';

export const participantRoutes: Routes = [
  {
    path: '',
    component: ParticipantLayoutComponent,
    children: [
      { path: '', redirectTo: 'events', pathMatch: 'full' },
      {
        path: 'events',
        loadComponent: () => import('./events/events').then(m => m.EventsComponent)
      },
      {
        path: 'events/:id',
        loadComponent: () => import('./event-detail/event-detail').then(m => m.EventDetailComponent)
      },
      {
        path: 'my-tickets',
        loadComponent: () => import('./my-tickets/my-tickets').then(m => m.MyTicketsComponent)
      }
    ]
  }
];
