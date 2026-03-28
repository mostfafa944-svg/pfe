import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { AuthService } from '../../../core/services/auth.service';
import { ThemeToggleComponent } from '../../../shared/components/theme-toggle/theme-toggle';

@Component({
  selector: 'app-register',
  imports: [
    CommonModule, ReactiveFormsModule, RouterLink,
    MatFormFieldModule, MatInputModule,
    MatButtonModule, MatIconModule, MatProgressSpinnerModule,
    MatSnackBarModule, ThemeToggleComponent
  ],
  templateUrl: './register.html',
  styleUrl: './register.scss'
})
export class RegisterComponent {
  private fb     = inject(FormBuilder);
  private auth   = inject(AuthService);
  private router = inject(Router);
  private snack  = inject(MatSnackBar);

  selectedRole: 'PARTICIPANT' | 'ORGANIZER' = 'PARTICIPANT';

  form = this.fb.group({
    firstName: ['', Validators.required],
    lastName:  ['', Validators.required],
    email:     ['', [Validators.required, Validators.email]],
    password:  ['', [Validators.required, Validators.minLength(6)]]
  });
  loading = false;
  hidePassword = true;

  submit() {
    if (this.form.invalid) return;
    this.loading = true;
    const payload = { ...this.form.value, role: this.selectedRole };

    this.auth.register(payload as any).subscribe({
      next: () => {
        this.loading = false;
        this.snack.open('Account created! Welcome to EventHub.', 'Close', {
          duration: 3000, panelClass: 'success-snack'
        });
        const redirect = this.selectedRole === 'ORGANIZER'
          ? '/organizer/my-events'
          : '/participant/events';
        this.router.navigate([redirect]);
      },
      error: (err) => {
        this.loading = false;
        this.snack.open(err?.error?.message || 'Registration failed', 'Close', {
          duration: 4000, panelClass: 'error-snack'
        });
      }
    });
  }
}
