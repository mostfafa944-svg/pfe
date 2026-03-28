import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatDialogModule } from '@angular/material/dialog';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { TicketService } from '../../../core/services/ticket.service';
import { Ticket } from '../../../core/models/ticket.model';

@Component({
  selector: 'app-my-tickets',
  imports: [
    CommonModule, RouterLink,
    MatCardModule, MatButtonModule, MatIconModule, MatChipsModule,
    MatProgressSpinnerModule, MatDialogModule, MatSnackBarModule
  ],
  templateUrl: './my-tickets.html',
  styleUrl: './my-tickets.scss'
})
export class MyTicketsComponent implements OnInit {
  private ticketService = inject(TicketService);
  private snack = inject(MatSnackBar);
  private cdr = inject(ChangeDetectorRef);

  tickets: Ticket[] = [];
  loading = true;
  cancellingId: number | null = null;

  ngOnInit() { this.loadTickets(); }

  loadTickets() {
    this.loading = true;
    this.ticketService.getMyTickets().subscribe({
      next: (t) => { this.tickets = t; this.loading = false; this.cdr.detectChanges(); },
      error: () => { this.loading = false; this.cdr.detectChanges(); }
    });
  }

  cancel(ticketId: number) {
    this.cancellingId = ticketId;
    this.ticketService.cancelTicket(ticketId).subscribe({
      next: () => {
        this.cancellingId = null;
        this.snack.open('Ticket cancelled', 'Close', { duration: 3000 });
        this.loadTickets();
      },
      error: (err) => {
        this.cancellingId = null;
        this.snack.open(err?.error?.message || 'Could not cancel ticket', 'Close', {
          duration: 4000, panelClass: 'error-snack'
        });
      }
    });
  }

  get activeTickets()    { return this.tickets.filter(t => t.status === 'RESERVED'); }
  get usedTickets()      { return this.tickets.filter(t => t.status === 'USED'); }
  get cancelledTickets() { return this.tickets.filter(t => t.status === 'CANCELLED'); }
}
