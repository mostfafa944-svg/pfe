import { Component } from '@angular/core';
import { ShellComponent } from '../../shared/components/shell/shell';
import { NavItem } from '../../shared/components/sidebar/sidebar';

@Component({
  selector: 'app-admin-layout',
  imports: [ShellComponent],
  template: `<app-shell [navItems]="navItems" role="Administrator"></app-shell>`
})
export class AdminLayoutComponent {
  navItems: NavItem[] = [
    { label: 'Global Stats',  icon: 'dashboard',     route: '/admin/stats' },
    { label: 'User Management', icon: 'manage_accounts', route: '/admin/users' },
    { label: 'All Events',    icon: 'event',          route: '/admin/events' },
    { label: 'Activity Log',  icon: 'history',        route: '/admin/activity' }
  ];
}
