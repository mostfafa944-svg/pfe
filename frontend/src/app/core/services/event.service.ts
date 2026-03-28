import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Event, EventPage, EventRequest } from '../models/event.model';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class EventService {
  private base = `${environment.apiUrl}/events`;

  constructor(private http: HttpClient) {}

  getPublishedEvents(page = 0, size = 9, search = '', category = '') {
    let params = new HttpParams().set('page', page).set('size', size);
    if (search) params = params.set('search', search);
    if (category) params = params.set('category', category);
    return this.http.get<EventPage>(this.base, { params });
  }

  getEventById(id: number) {
    return this.http.get<Event>(`${this.base}/${id}`);
  }

  getOrganizerEvents(page = 0, size = 10) {
    const params = new HttpParams().set('page', page).set('size', size);
    return this.http.get<EventPage>(`${this.base}/my-events`, { params });
  }

  createEvent(req: EventRequest) {
    return this.http.post<Event>(this.base, req);
  }

  updateEvent(id: number, req: EventRequest) {
    return this.http.put<Event>(`${this.base}/${id}`, req);
  }

  publishEvent(id: number) {
    return this.http.patch<Event>(`${this.base}/${id}/publish`, {});
  }

  archiveEvent(id: number) {
    return this.http.patch<Event>(`${this.base}/${id}/archive`, {});
  }

  deleteEvent(id: number) {
    return this.http.delete<void>(`${this.base}/${id}`);
  }

  getAllEvents(page = 0, size = 10) {
    const params = new HttpParams().set('page', page).set('size', size);
    return this.http.get<EventPage>(this.base, { params });
  }
}
