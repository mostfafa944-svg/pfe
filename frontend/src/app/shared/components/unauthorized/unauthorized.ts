import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-unauthorized',
  imports: [MatButtonModule, MatIconModule],
  template: `
    <div style="min-height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px">
      <mat-icon style="font-size:72px;height:72px;width:72px;color:#ef5350">lock</mat-icon>
      <h1 style="font-size:32px;color:#333">Access Denied</h1>
      <p style="color:#666">You don't have permission to view this page.</p>
      <button mat-raised-button color="primary" (click)="goBack()">Go Back</button>
    </div>
  `
})
export class UnauthorizedComponent {
  constructor(private router: Router) {}
  goBack() { this.router.navigate(['/']); }
}
