import { Component, OnInit, Input, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatDividerModule } from '@angular/material/divider';
import { TicketService } from '../../../core/services/ticket.service';
import { AttendanceResult } from '../../../core/models/ticket.model';

@Component({
  selector: 'app-scan-qr',
  imports: [
    CommonModule, ReactiveFormsModule, RouterLink,
    MatCardModule, MatFormFieldModule, MatInputModule, MatButtonModule,
    MatIconModule, MatProgressSpinnerModule, MatDividerModule
  ],
  templateUrl: './scan-qr.html',
  styleUrl: './scan-qr.scss'
})
export class ScanQrComponent implements OnInit {
  @Input() eventId!: string;

  private fb = inject(FormBuilder);
  private ticketService = inject(TicketService);

  form = this.fb.group({
    qrCode: ['', Validators.required]
  });

  loading = false;
  result: AttendanceResult | null = null;
  scanHistory: AttendanceResult[] = [];

  ngOnInit() {}

  validate() {
    if (this.form.invalid) return;
    this.loading = true;
    this.result = null;

    this.ticketService.validateQrCode(this.form.value.qrCode!).subscribe({
      next: (res) => {
        this.loading = false;
        this.result = res;
        this.scanHistory.unshift(res);
        if (res.valid) this.form.reset();
      },
      error: (err) => {
        this.loading = false;
        this.result = { valid: false, message: err?.error?.message || 'Validation failed' };
      }
    });
  }

  clearHistory() { this.scanHistory = []; }
}
