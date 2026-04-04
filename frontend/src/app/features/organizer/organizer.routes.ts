import { Routes } from '@angular/router';
import { OrganizerLayoutComponent } from './organizer-layout';
import { MyEventsComponent } from './my-events/my-events';
import { CreateEventComponent } from './create-event/create-event';
import { ScanQrComponent } from './scan-qr/scan-qr';
import { AnalyticsComponent } from './analytics/analytics';
import { ProfileComponent } from '../profile/profile';

export const organizerRoutes: Routes = [
  {
    path: '',
    component: OrganizerLayoutComponent,
    children: [
      { path: '', redirectTo: 'my-events', pathMatch: 'full' },
      { path: 'my-events',          component: MyEventsComponent },
      { path: 'create-event',       component: CreateEventComponent },
      { path: 'edit-event/:id',     component: CreateEventComponent },
      { path: 'scan-qr/:eventId',   component: ScanQrComponent },
      { path: 'analytics/:eventId', component: AnalyticsComponent },
      { path: 'profile',            component: ProfileComponent }
    ]
  }
];
