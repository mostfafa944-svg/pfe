import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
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
    ThemeToggleComponent
  ],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss'
})
export class NavbarComponent {
  @Input() title = 'EventHub';
  @Output() menuToggle = new EventEmitter<void>();

  constructor(public auth: AuthService) {}

  logout() { this.auth.logout(); }
}
