import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { MatSidenavModule } from '@angular/material/sidenav';
import { NavbarComponent } from '../navbar/navbar';
import { SidebarComponent, NavItem } from '../sidebar/sidebar';

@Component({
  selector: 'app-shell',
  imports: [CommonModule, RouterOutlet, MatSidenavModule, NavbarComponent, SidebarComponent],
  templateUrl: './shell.html',
  styleUrl: './shell.scss'
})
export class ShellComponent {
  @Input() navItems: NavItem[] = [];
  @Input() role = '';
  sidenavOpen = true;
}
