import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { User, UserPage } from '../models/user.model';
import { environment } from '../../../environments/environment';

export interface UpdateProfileRequest {
  firstName: string;
  lastName: string;
}

export interface ChangePasswordRequest {
  currentPassword: string;
  newPassword: string;
}

@Injectable({ providedIn: 'root' })
export class UserService {
  private base = `${environment.apiUrl}/users`;

  constructor(private http: HttpClient) {}

  getMe() {
    return this.http.get<User>(`${this.base}/me`);
  }

  updateProfile(request: UpdateProfileRequest) {
    return this.http.put<User>(`${this.base}/me`, request);
  }

  changePassword(request: ChangePasswordRequest) {
    return this.http.patch<void>(`${this.base}/me/password`, request);
  }

  uploadAvatar(file: File) {
    const form = new FormData();
    form.append('file', file);
    return this.http.post<User>(`${this.base}/me/avatar`, form);
  }

  getAllUsers(page = 0, size = 10) {
    const params = new HttpParams().set('page', page).set('size', size);
    return this.http.get<UserPage>(this.base, { params });
  }

  updateUserRole(id: number, role: string) {
    return this.http.patch<User>(`${this.base}/${id}/role`, null, { params: { role } });
  }

  toggleUserStatus(id: number) {
    return this.http.patch<User>(`${this.base}/${id}/status`, {});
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
