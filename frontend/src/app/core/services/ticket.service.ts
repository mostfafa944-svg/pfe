import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { AttendanceResult, Ticket } from '../models/ticket.model';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class TicketService {
  private base = `${environment.apiUrl}/tickets`;

  constructor(private http: HttpClient) {}

  reserveTicket(eventId: number) {
    return this.http.post<Ticket>(`${this.base}/reserve/${eventId}`, {});
  }

  cancelTicket(ticketId: number) {
    return this.http.patch<Ticket>(`${this.base}/${ticketId}/cancel`, {});
  }

  getMyTickets() {
    return this.http.get<Ticket[]>(`${this.base}/my-tickets`);
  }

  validateQrCode(qrCode: string) {
    return this.http.post<AttendanceResult>(`${this.base}/validate`, { qrCode });
  }

  getEventTickets(eventId: number) {
    return this.http.get<Ticket[]>(`${this.base}/event/${eventId}`);
  }
}
