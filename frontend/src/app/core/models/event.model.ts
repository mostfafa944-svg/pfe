export type EventStatus = 'DRAFT' | 'PUBLISHED' | 'ARCHIVED';

export interface Event {
  id: number;
  title: string;
  description: string;
  location: string;
  startDate: string;
  endDate: string;
  capacity: number;
  availableSeats: number;
  registeredCount: number;
  attendedCount: number;
  organizerId: number;
  organizerName: string;
  status: EventStatus;
  imageUrl?: string;
  category?: string;
  createdAt?: string;
  latitude?: number;
  longitude?: number;
}

export interface EventRequest {
  title: string;
  description: string;
  location: string;
  startDate: string;
  endDate: string;
  capacity: number;
  imageUrl?: string;
  category?: string;
  latitude?: number;
  longitude?: number;
}

export interface EventPage {
  content: Event[];
  totalElements: number;
  totalPages: number;
  number: number;
  size: number;
}
