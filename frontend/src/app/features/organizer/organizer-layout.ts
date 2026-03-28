import { Component } from '@angular/core';
import { ShellComponent } from '../../shared/components/shell/shell';
import { NavItem } from '../../shared/components/sidebar/sidebar';

@Component({
  selector: 'app-organizer-layout',
  imports: [ShellComponent],
  template: `<app-shell [navItems]="navItems" role="Organizer"></app-shell>`
})
export class OrganizerLayoutComponent {
  navItems: NavItem[] = [
    { label: 'My Events',     icon: 'event',       route: '/organizer/my-events' },
    { label: 'Create Event',  icon: 'add_circle',  route: '/organizer/create-event' }
  ];
}
