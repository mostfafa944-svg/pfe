import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { MatDividerModule } from '@angular/material/divider';

interface ActivityEntry {
  icon: string;
  color: string;
  title: string;
  subtitle: string;
  time: string;
}

@Component({
  selector: 'app-activity',
  imports: [CommonModule, MatCardModule, MatIconModule, MatListModule, MatDividerModule],
  templateUrl: './activity.html',
  styleUrl: './activity.scss'
})
export class ActivityComponent {
  // In production this comes from the backend audit log API
  activities: ActivityEntry[] = [
    { icon: 'person_add',     color: '#4caf50', title: 'New user registered',      subtitle: 'alice@example.com joined as Participant', time: '2 minutes ago' },
    { icon: 'event',          color: '#3f51b5', title: 'Event published',           subtitle: '"Spring Workshop 2026" by John Doe',       time: '15 minutes ago' },
    { icon: 'confirmation_number', color: '#9c27b0', title: 'Ticket reserved',     subtitle: 'Bob reserved a ticket for "AI Summit"',    time: '1 hour ago' },
    { icon: 'qr_code_scanner',color: '#00796b', title: 'Attendance validated',      subtitle: '45 tickets scanned at "Tech Conference"',  time: '3 hours ago' },
    { icon: 'delete',         color: '#ef5350', title: 'Event deleted',             subtitle: '"Old Workshop" deleted by admin',           time: '5 hours ago' },
    { icon: 'manage_accounts',color: '#f57c00', title: 'Role changed',              subtitle: 'charlie@example.com → Organizer',           time: 'Yesterday' },
  ];
}
