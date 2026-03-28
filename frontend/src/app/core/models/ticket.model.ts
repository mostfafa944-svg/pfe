export type TicketStatus = 'RESERVED' | 'USED' | 'CANCELLED';

export interface Ticket {
  id: number;
  qrCode: string;
  status: TicketStatus;
  eventId: number;
  eventTitle: string;
  eventLocation: string;
  eventStartDate: string;
  participantId: number;
  participantEmail: string;
  participantName: string;
  reservedAt: string;
  usedAt?: string;
  qrCodeImage?: string;
}

export interface AttendanceResult {
  valid: boolean;
  message: string;
  ticket?: Ticket;
}
