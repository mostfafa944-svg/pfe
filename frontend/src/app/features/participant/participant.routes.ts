import { Routes } from '@angular/router';
import { ParticipantLayoutComponent } from './participant-layout';
import { EventsComponent } from './events/events';
import { EventDetailComponent } from './event-detail/event-detail';
import { MyTicketsComponent } from './my-tickets/my-tickets';
import { ProfileComponent } from '../profile/profile';

export const participantRoutes: Routes = [
  {
    path: '',
    component: ParticipantLayoutComponent,
    children: [
      { path: '', redirectTo: 'events', pathMatch: 'full' },
      { path: 'events',      component: EventsComponent },
      { path: 'events/:id',  component: EventDetailComponent },
      { path: 'my-tickets',  component: MyTicketsComponent },
      { path: 'profile',     component: ProfileComponent }
    ]
  }
];
