import { Component, OnInit, Input, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSelectModule } from '@angular/material/select';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { EventService } from '../../../core/services/event.service';

@Component({
  selector: 'app-create-event',
  imports: [
    CommonModule, ReactiveFormsModule, RouterLink,
    MatCardModule, MatFormFieldModule, MatInputModule, MatButtonModule,
    MatIconModule, MatProgressSpinnerModule, MatSelectModule, MatSnackBarModule
  ],
  templateUrl: './create-event.html',
  styleUrl: './create-event.scss'
})
export class CreateEventComponent implements OnInit {
  @Input() id?: string;

  private fb = inject(FormBuilder);
  private eventService = inject(EventService);
  private router = inject(Router);
  private snack = inject(MatSnackBar);

  form = this.fb.group({
    title:       ['', Validators.required],
    description: ['', Validators.required],
    location:    ['', Validators.required],
    startDate:   ['', Validators.required],
    endDate:     ['', Validators.required],
    capacity:    [50, [Validators.required, Validators.min(1)]],
    category:    [''],
    imageUrl:    ['']
  });

  loading = false;
  isEdit = false;
  categories = ['Workshop', 'Seminar', 'Conference', 'Networking', 'Training', 'Other'];

  ngOnInit() {
    if (this.id) {
      this.isEdit = true;
      this.eventService.getEventById(+this.id).subscribe({
        next: (e) => {
          this.form.patchValue({
            title: e.title, description: e.description, location: e.location,
            startDate: e.startDate, endDate: e.endDate,
            capacity: e.capacity, category: e.category, imageUrl: e.imageUrl
          });
        }
      });
    }
  }

  submit() {
    if (this.form.invalid) return;
    this.loading = true;
    const payload = this.form.value as any;

    const request$ = this.isEdit
      ? this.eventService.updateEvent(+this.id!, payload)
      : this.eventService.createEvent(payload);

    request$.subscribe({
      next: () => {
        this.loading = false;
        this.snack.open(
          this.isEdit ? 'Event updated!' : 'Event created!',
          'Close', { duration: 3000, panelClass: 'success-snack' }
        );
        this.router.navigate(['/organizer/my-events']);
      },
      error: (err) => {
        this.loading = false;
        this.snack.open(err?.error?.message || 'Operation failed', 'Close', {
          duration: 4000, panelClass: 'error-snack'
        });
      }
    });
  }
}
