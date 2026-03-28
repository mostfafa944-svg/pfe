import { Component } from '@angular/core';
import { ShellComponent } from '../../shared/components/shell/shell';
import { NavItem } from '../../shared/components/sidebar/sidebar';

@Component({
  selector: 'app-participant-layout',
  imports: [ShellComponent],
  template: `<app-shell [navItems]="navItems" role="Participant"></app-shell>`
})
export class ParticipantLayoutComponent {
  navItems: NavItem[] = [
    { label: 'Browse Events', icon: 'event',          route: '/participant/events' },
    { label: 'My Tickets',    icon: 'confirmation_number', route: '/participant/my-tickets' }
  ];
}
