import { Component, inject, signal, ViewChild, ElementRef, OnInit } from '@angular/core';
import { DatePipe } from '@angular/common';
import { AbstractControl, FormBuilder, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatDividerModule } from '@angular/material/divider';
import { AuthService } from '../../core/services/auth.service';
import { UserService } from '../../core/services/user.service';

function passwordMatchValidator(control: AbstractControl): ValidationErrors | null {
  const newPwd = control.get('newPassword')?.value;
  const confirm = control.get('confirmPassword')?.value;
  return newPwd && confirm && newPwd !== confirm ? { passwordMismatch: true } : null;
}

@Component({
  selector: 'app-profile',
  imports: [
    DatePipe, ReactiveFormsModule,
    MatCardModule, MatFormFieldModule, MatInputModule,
    MatButtonModule, MatIconModule, MatSnackBarModule,
    MatProgressSpinnerModule, MatDividerModule,
  ],
  templateUrl: './profile.html',
  styleUrl: './profile.scss',
})
export class ProfileComponent implements OnInit {
  private auth = inject(AuthService);
  private userService = inject(UserService);
  private fb = inject(FormBuilder);
  private router = inject(Router);
  private snack = inject(MatSnackBar);

  @ViewChild('avatarInput') avatarInput!: ElementRef<HTMLInputElement>;

  user = this.auth.user;
  savingProfile = signal(false);
  savingPassword = signal(false);
  uploadingAvatar = signal(false);
  showCurrentPwd = signal(false);
  showNewPwd = signal(false);
  showConfirmPwd = signal(false);

  get avatarSrc(): string {
    const pic = this.user()?.profilePicture;
    return pic ? `data:image/jpeg;base64,${pic}` : '';
  }

  get initials(): string {
    const u = this.user();
    return `${u?.firstName?.[0] ?? ''}${u?.lastName?.[0] ?? ''}`.toUpperCase();
  }

  profileForm = this.fb.group({
    firstName: ['', Validators.required],
    lastName: ['', Validators.required],
  });

  passwordForm = this.fb.group(
    {
      currentPassword: ['', Validators.required],
      newPassword: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', Validators.required],
    },
    { validators: passwordMatchValidator }
  );

  ngOnInit() {
    const u = this.user();
    if (u) {
      this.profileForm.patchValue({ firstName: u.firstName, lastName: u.lastName });
    }
  }

  triggerAvatarUpload() {
    this.avatarInput.nativeElement.click();
  }

  onAvatarSelected(event: Event) {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (!file) return;
    this.uploadingAvatar.set(true);
    this.userService.uploadAvatar(file).subscribe({
      next: (user) => {
        this.auth.updateCurrentUser(user);
        this.snack.open('Profile picture updated!', 'OK', { duration: 3000 });
        this.uploadingAvatar.set(false);
      },
      error: () => {
        this.snack.open('Failed to upload image', 'OK', { duration: 3000 });
        this.uploadingAvatar.set(false);
        (event.target as HTMLInputElement).value = '';
      },
    });
  }

  saveProfile() {
    if (this.profileForm.invalid) return;
    this.savingProfile.set(true);
    const { firstName, lastName } = this.profileForm.value;
    this.userService.updateProfile({ firstName: firstName!, lastName: lastName! }).subscribe({
      next: (user) => {
        this.auth.updateCurrentUser(user);
        this.snack.open('Profile updated!', 'OK', { duration: 3000 });
        this.savingProfile.set(false);
      },
      error: () => {
        this.snack.open('Failed to update profile', 'OK', { duration: 3000 });
        this.savingProfile.set(false);
      },
    });
  }

  changePassword() {
    if (this.passwordForm.invalid) return;
    this.savingPassword.set(true);
    const { currentPassword, newPassword } = this.passwordForm.value;
    this.userService
      .changePassword({ currentPassword: currentPassword!, newPassword: newPassword! })
      .subscribe({
        next: () => {
          this.snack.open('Password changed successfully!', 'OK', { duration: 3000 });
          this.passwordForm.reset();
          this.savingPassword.set(false);
        },
        error: (err) => {
          const msg = err.error?.message || 'Current password is incorrect';
          this.snack.open(msg, 'OK', { duration: 4000 });
          this.savingPassword.set(false);
        },
      });
  }

  goBack() {
    const role = this.user()?.role?.toLowerCase();
    this.router.navigate([`/${role}`]);
  }
}
