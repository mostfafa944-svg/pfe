import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { User, UserPage } from '../models/user.model';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class UserService {
  private base = `${environment.apiUrl}/users`;

  constructor(private http: HttpClient) {}

  getAllUsers(page = 0, size = 10) {
    const params = new HttpParams().set('page', page).set('size', size);
    return this.http.get<UserPage>(this.base, { params });
  }

  getUserById(id: number) {
    return this.http.get<User>(`${this.base}/${id}`);
  }

  updateUserRole(id: number, role: string) {
    return this.http.patch<User>(`${this.base}/${id}/role`, { role });
  }

  toggleUserStatus(id: number) {
    return this.http.patch<User>(`${this.base}/${id}/toggle-status`, {});
  }

  deleteUser(id: number) {
    return this.http.delete<void>(`${this.base}/${id}`);
  }

  getGlobalStats() {
    return this.http.get<{
      totalUsers: number;
      totalEvents: number;
      totalTickets: number;
      attendanceRate: number;
    }>(`${environment.apiUrl}/admin/stats`);
  }
}
