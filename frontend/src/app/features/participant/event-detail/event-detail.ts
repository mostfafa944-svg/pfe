import { Component, OnInit, Input, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatDividerModule } from '@angular/material/divider';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { EventService } from '../../../core/services/event.service';
import { TicketService } from '../../../core/services/ticket.service';
import { Event } from '../../../core/models/event.model';

@Component({
  selector: 'app-event-detail',
  imports: [
    CommonModule, RouterLink,
    MatCardModule, MatButtonModule, MatIconModule, MatChipsModule,
    MatProgressSpinnerModule, MatDividerModule, MatSnackBarModule
  ],
  templateUrl: './event-detail.html',
  styleUrl: './event-detail.scss'
})
export class EventDetailComponent implements OnInit {
  @Input() id!: string;

  private eventService = inject(EventService);
  private ticketService = inject(TicketService);
  private snack = inject(MatSnackBar);
  private cdr = inject(ChangeDetectorRef);

  event: Event | null = null;
  loading = true;
  reserving = false;
  alreadyReserved = false;

  ngOnInit() {
    this.eventService.getEventById(+this.id).subscribe({
      next: (e) => {
        this.event = e;
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: () => {
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  reserve() {
    if (!this.event) return;
    this.reserving = true;
    this.ticketService.reserveTicket(this.event.id).subscribe({
      next: () => {
        this.reserving = false;
        this.alreadyReserved = true;
        this.snack.open('Ticket reserved! Check My Tickets for your QR code.', 'Close', {
          duration: 5000, panelClass: 'success-snack'
        });
        if (this.event) this.event.registeredCount++;
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.reserving = false;
        this.snack.open(err?.error?.message || 'Could not reserve ticket', 'Close', {
          duration: 4000, panelClass: 'error-snack'
        });
        this.cdr.detectChanges();
      }
    });
  }

  get spotsLeft(): number {
    return this.event?.availableSeats ?? ((this.event?.capacity ?? 0) - (this.event?.registeredCount ?? 0));
  }
}
