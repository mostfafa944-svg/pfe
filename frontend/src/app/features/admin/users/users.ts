import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatSelectModule } from '@angular/material/select';
import { UserService } from '../../../core/services/user.service';
import { User } from '../../../core/models/user.model';

@Component({
  selector: 'app-admin-users',
  imports: [
    CommonModule, FormsModule,
    MatCardModule, MatTableModule, MatButtonModule, MatIconModule, MatMenuModule,
    MatFormFieldModule, MatInputModule, MatProgressSpinnerModule,
    MatPaginatorModule, MatSnackBarModule, MatSelectModule
  ],
  templateUrl: './users.html',
  styleUrl: './users.scss'
})
export class AdminUsersComponent implements OnInit {
  users: User[] = [];
  totalElements = 0;
  pageSize = 10;
  currentPage = 0;
  loading = false;
  displayedColumns = ['name', 'email', 'role', 'status', 'actions'];

  constructor(private userService: UserService, private snack: MatSnackBar) {}

  ngOnInit() { this.loadUsers(); }

  loadUsers() {
    this.loading = true;
    this.userService.getAllUsers(this.currentPage, this.pageSize).subscribe({
      next: (page) => { this.users = page.content; this.totalElements = page.totalElements; this.loading = false; },
      error: () => { this.loading = false; }
    });
  }

  onPageChange(e: PageEvent) { this.currentPage = e.pageIndex; this.pageSize = e.pageSize; this.loadUsers(); }

  changeRole(userId: number, role: string) {
    this.userService.updateUserRole(userId, role).subscribe({
      next: () => { this.snack.open('Role updated', 'Close', { duration: 3000, panelClass: 'success-snack' }); this.loadUsers(); },
      error: (err) => { this.snack.open(err?.error?.message || 'Failed', 'Close', { duration: 4000, panelClass: 'error-snack' }); }
    });
  }

  toggleStatus(userId: number) {
    this.userService.toggleUserStatus(userId).subscribe({
      next: () => { this.snack.open('User status toggled', 'Close', { duration: 3000 }); this.loadUsers(); },
      error: (err) => { this.snack.open(err?.error?.message || 'Failed', 'Close', { duration: 4000, panelClass: 'error-snack' }); }
    });
  }

  deleteUser(userId: number) {
    if (!confirm('Permanently delete this user?')) return;
    this.userService.deleteUser(userId).subscribe({
      next: () => { this.snack.open('User deleted', 'Close', { duration: 3000 }); this.loadUsers(); },
      error: (err) => { this.snack.open(err?.error?.message || 'Failed', 'Close', { duration: 4000, panelClass: 'error-snack' }); }
    });
  }
}
