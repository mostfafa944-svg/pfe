import { Component, OnInit, DestroyRef, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatDialogModule } from '@angular/material/dialog';
import { EventService } from '../../../core/services/event.service';
import { Event } from '../../../core/models/event.model';

@Component({
  selector: 'app-my-events',
  imports: [
    CommonModule, RouterLink,
    MatCardModule, MatButtonModule, MatIconModule, MatMenuModule,
    MatProgressSpinnerModule, MatPaginatorModule, MatSnackBarModule, MatDialogModule
  ],
  templateUrl: './my-events.html',
  styleUrl: './my-events.scss'
})
export class MyEventsComponent implements OnInit {
  private eventService = inject(EventService);
  private snack = inject(MatSnackBar);
  private cdr = inject(ChangeDetectorRef);

  events: Event[] = [];
  totalElements = 0;
  pageSize = 10;
  currentPage = 0;
  loading = false;
  error = '';

  ngOnInit() { this.loadEvents(); }

  loadEvents() {
    this.loading = true;
    this.error = '';
    this.eventService.getOrganizerEvents(this.currentPage, this.pageSize).subscribe({
      next: (page) => {
        this.events = page.content;
        this.totalElements = page.totalElements;
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.loading = false;
        this.error = err?.error?.message || 'Failed to load events';
        this.cdr.detectChanges();
        console.error('My events error:', err);
      }
    });
  }

  onPageChange(e: PageEvent) {
    this.currentPage = e.pageIndex;
    this.pageSize = e.pageSize;
    this.loadEvents();
  }

  publish(id: number) {
    this.eventService.publishEvent(id).subscribe({
      next: () => {
        this.snack.open('Event published!', 'Close', { duration: 3000, panelClass: 'success-snack' });
        this.loadEvents();
      },
      error: (err) => {
        this.snack.open(err?.error?.message || 'Failed to publish', 'Close', { duration: 4000, panelClass: 'error-snack' });
      }
    });
  }

  archive(id: number) {
    this.eventService.archiveEvent(id).subscribe({
      next: () => {
        this.snack.open('Event archived', 'Close', { duration: 3000 });
        this.loadEvents();
      },
      error: (err) => {
        this.snack.open(err?.error?.message || 'Failed to archive', 'Close', { duration: 4000, panelClass: 'error-snack' });
      }
    });
  }

  delete(id: number) {
    if (!confirm('Delete this event? This action cannot be undone.')) return;
    this.eventService.deleteEvent(id).subscribe({
      next: () => {
        this.snack.open('Event deleted', 'Close', { duration: 3000 });
        this.loadEvents();
      },
      error: (err) => {
        this.snack.open(err?.error?.message || 'Failed to delete', 'Close', { duration: 4000, panelClass: 'error-snack' });
      }
    });
  }
}
