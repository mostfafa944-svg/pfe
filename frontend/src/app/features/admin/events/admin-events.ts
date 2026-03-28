import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { EventService } from '../../../core/services/event.service';
import { Event } from '../../../core/models/event.model';

@Component({
  selector: 'app-admin-events',
  imports: [
    CommonModule, MatCardModule, MatTableModule, MatButtonModule, MatIconModule,
    MatMenuModule, MatProgressSpinnerModule, MatPaginatorModule, MatSnackBarModule
  ],
  templateUrl: './admin-events.html',
  styleUrl: './admin-events.scss'
})
export class AdminEventsComponent implements OnInit {
  events: Event[] = [];
  totalElements = 0;
  pageSize = 10;
  currentPage = 0;
  loading = false;
  displayedColumns = ['title', 'organizer', 'date', 'capacity', 'status', 'actions'];

  constructor(private eventService: EventService, private snack: MatSnackBar) {}

  ngOnInit() { this.loadEvents(); }

  loadEvents() {
    this.loading = true;
    this.eventService.getAllEvents(this.currentPage, this.pageSize).subscribe({
      next: (page) => { this.events = page.content; this.totalElements = page.totalElements; this.loading = false; },
      error: () => { this.loading = false; }
    });
  }

  onPageChange(e: PageEvent) { this.currentPage = e.pageIndex; this.pageSize = e.pageSize; this.loadEvents(); }

  deleteEvent(id: number) {
    if (!confirm('Delete this event?')) return;
    this.eventService.deleteEvent(id).subscribe({
      next: () => { this.snack.open('Event deleted', 'Close', { duration: 3000 }); this.loadEvents(); },
      error: (err) => { this.snack.open(err?.error?.message || 'Failed', 'Close', { duration: 4000, panelClass: 'error-snack' }); }
    });
  }
}
