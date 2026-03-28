import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { UserService } from '../../../core/services/user.service';

@Component({
  selector: 'app-admin-stats',
  imports: [CommonModule, RouterLink, MatCardModule, MatIconModule, MatButtonModule, MatProgressSpinnerModule],
  templateUrl: './stats.html',
  styleUrl: './stats.scss'
})
export class AdminStatsComponent implements OnInit {
  stats: { totalUsers: number; totalEvents: number; totalTickets: number; attendanceRate: number } | null = null;
  loading = true;

  constructor(private userService: UserService) {}

  ngOnInit() {
    this.userService.getGlobalStats().subscribe({
      next: (s) => { this.stats = s; this.loading = false; },
      error: () => { this.loading = false; }
    });
  }

  get statCards() {
    if (!this.stats) return [];
    return [
      { label: 'Total Users',     value: this.stats.totalUsers,    icon: 'people',       color: '#3f51b5', bg: '#e8eaf6' },
      { label: 'Total Events',    value: this.stats.totalEvents,   icon: 'event',        color: '#9c27b0', bg: '#f3e5f5' },
      { label: 'Total Tickets',   value: this.stats.totalTickets,  icon: 'confirmation_number', color: '#00796b', bg: '#e0f2f1' },
      { label: 'Attendance Rate', value: this.stats.attendanceRate + '%', icon: 'bar_chart', color: '#f57c00', bg: '#fff3e0' }
    ];
  }
}
