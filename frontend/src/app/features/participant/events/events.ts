import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatChipsModule } from '@angular/material/chips';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { EventService } from '../../../core/services/event.service';
import { TicketService } from '../../../core/services/ticket.service';
import { Event } from '../../../core/models/event.model';

@Component({
  selector: 'app-events',
  imports: [
    CommonModule, FormsModule, RouterLink,
    MatCardModule, MatButtonModule, MatIconModule,
    MatFormFieldModule, MatInputModule, MatChipsModule,
    MatProgressSpinnerModule, MatPaginatorModule, MatSnackBarModule
  ],
  templateUrl: './events.html',
  styleUrl: './events.scss'
})
export class EventsComponent implements OnInit {
  private eventService = inject(EventService);
  private ticketService = inject(TicketService);
  private snack = inject(MatSnackBar);
  private cdr = inject(ChangeDetectorRef);

  events: Event[] = [];
  totalElements = 0;
  pageSize = 9;
  currentPage = 0;
  searchQuery = '';
  loading = false;
  reservingId: number | null = null;

  ngOnInit() { this.loadEvents(); }

  loadEvents() {
    this.loading = true;
    this.eventService.getPublishedEvents(this.currentPage, this.pageSize, this.searchQuery).subscribe({
      next: (page) => {
        this.events = page.content;
        this.totalElements = page.totalElements;
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: () => {
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  onSearch() { this.currentPage = 0; this.loadEvents(); }

  onPageChange(e: PageEvent) {
    this.currentPage = e.pageIndex;
    this.pageSize = e.pageSize;
    this.loadEvents();
  }

  reserve(eventId: number) {
    this.reservingId = eventId;
    this.ticketService.reserveTicket(eventId).subscribe({
      next: () => {
        this.reservingId = null;
        this.snack.open('Ticket reserved! Check your tickets page for your QR code.', 'Close', {
          duration: 4000, panelClass: 'success-snack'
        });
        this.loadEvents();
      },
      error: (err) => {
        this.reservingId = null;
        this.snack.open(err?.error?.message || 'Reservation failed', 'Close', {
          duration: 4000, panelClass: 'error-snack'
        });
      }
    });
  }

  availableSpots(event: Event): number {
    return event.availableSeats ?? (event.capacity - (event.registeredCount || 0));
  }

  getBannerColor(id: number): string {
    const colors = ['#3f51b5','#9c27b0','#e91e63','#00796b','#f57c00','#0288d1'];
    return colors[id % colors.length];
  }
}
