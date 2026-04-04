import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatDividerModule } from '@angular/material/divider';
import { AuthService } from '../../../core/services/auth.service';
import { ThemeToggleComponent } from '../theme-toggle/theme-toggle';

@Component({
  selector: 'app-navbar',
  imports: [
    CommonModule,
    MatToolbarModule, MatButtonModule, MatIconModule,
    MatMenuModule, MatDividerModule,
    ThemeToggleComponent,
  ],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
})
export class NavbarComponent {
  @Input() title = 'EventHub';
  @Output() menuToggle = new EventEmitter<void>();

  constructor(public auth: AuthService, private router: Router) {}

  get avatarSrc(): string {
    const pic = this.auth.user()?.profilePicture;
    return pic ? `data:image/jpeg;base64,${pic}` : '';
  }

  get initials(): string {
    const u = this.auth.user();
    return `${u?.firstName?.[0] ?? ''}${u?.lastName?.[0] ?? ''}`.toUpperCase();
  }

  goToDashboard() {
    const role = this.auth.user()?.role?.toLowerCase();
    if (role) this.router.navigate([`/${role}`]);
  }

  goToProfile() {
    const role = this.auth.user()?.role?.toLowerCase();
    this.router.navigate([`/${role}/profile`]);
  }

  logout() {
    this.auth.logout();
  }
}
