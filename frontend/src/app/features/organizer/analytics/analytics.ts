import { Component, OnInit, DestroyRef, Input, AfterViewInit, ElementRef, ViewChild, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { EventService } from '../../../core/services/event.service';
import { TicketService } from '../../../core/services/ticket.service';
import { Event } from '../../../core/models/event.model';
import { Ticket } from '../../../core/models/ticket.model';
import { Chart, registerables } from 'chart.js';

Chart.register(...registerables);

@Component({
  selector: 'app-analytics',
  imports: [
    CommonModule, RouterLink,
    MatCardModule, MatButtonModule, MatIconModule, MatProgressSpinnerModule
  ],
  templateUrl: './analytics.html',
  styleUrl: './analytics.scss'
})
export class AnalyticsComponent implements OnInit, AfterViewInit {
  @Input() eventId!: string;
  @ViewChild('attendanceChart') chartRef!: ElementRef;

  private eventService = inject(EventService);
  private ticketService = inject(TicketService);
  private cdr = inject(ChangeDetectorRef);
  private destroyRef = inject(DestroyRef);

  event: Event | null = null;
  tickets: Ticket[] = [];
  loading = true;
  chart: Chart | null = null;

  ngOnInit() {
    this.eventService.getEventById(+this.eventId)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(e => {
        this.event = e;
        this.ticketService.getEventTickets(+this.eventId)
          .pipe(takeUntilDestroyed(this.destroyRef))
          .subscribe(t => {
            this.tickets = t;
            this.loading = false;
            this.cdr.detectChanges();
            setTimeout(() => this.buildChart(), 100);
          });
      });
  }

  ngAfterViewInit() {}

  buildChart() {
    if (!this.chartRef) return;
    if (this.chart) { this.chart.destroy(); this.chart = null; }

    const reserved  = this.tickets.filter(t => t.status === 'RESERVED').length;
    const used      = this.tickets.filter(t => t.status === 'USED').length;
    const cancelled = this.tickets.filter(t => t.status === 'CANCELLED').length;
    const empty     = Math.max(0, (this.event?.capacity ?? 0) - reserved - used);

    this.chart = new Chart(this.chartRef.nativeElement, {
      type: 'doughnut',
      data: {
        labels: ['Attended', 'Reserved', 'Cancelled', 'Available'],
        datasets: [{
          data: [used, reserved, cancelled, empty],
          backgroundColor: ['#4caf50', '#3f51b5', '#ef5350', '#e0e0e0'],
          borderWidth: 0
        }]
      },
      options: {
        responsive: true,
        plugins: { legend: { position: 'bottom' } }
      }
    });
  }

  get registeredCount(): number {
    return this.tickets.filter(t => t.status !== 'CANCELLED').length;
  }

  get attendedCount(): number {
    return this.tickets.filter(t => t.status === 'USED').length;
  }

  get attendanceRate(): number {
    if (!this.registeredCount) return 0;
    return Math.round((this.attendedCount / this.registeredCount) * 100);
  }

  get statCards() {
    return [
      { label: 'Capacity',   value: this.event?.capacity ?? 0,  icon: 'people',       color: '#3f51b5' },
      { label: 'Registered', value: this.registeredCount,        icon: 'how_to_reg',   color: '#9c27b0' },
      { label: 'Attended',   value: this.attendedCount,          icon: 'check_circle', color: '#4caf50' },
      { label: 'Attendance', value: this.attendanceRate + '%',   icon: 'bar_chart',    color: '#f57c00' }
    ];
  }
}
