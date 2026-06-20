import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, ActivatedRoute, RouterLink } from '@angular/router';
import { NgIf } from '@angular/common';
import { NavbarComponent } from '../../../components/navbar/navbar.component';
import { SellerAuthService } from '../../../services/seller-auth.service';

@Component({
  selector: 'app-seller-reset-password',
  standalone: true,
  imports: [ReactiveFormsModule, NgIf, RouterLink, NavbarComponent],
  template: `
    <app-navbar></app-navbar>
    <main class="auth-page">
      <h1>Reset Password</h1>

      <div *ngIf="!token" class="error">
        <p>Invalid reset link. Please request a new one.</p>
        <a routerLink="/seller/forgot-password">Request reset link</a>
      </div>

      <form *ngIf="token" [formGroup]="form" (ngSubmit)="onSubmit()">
        <input formControlName="password" type="password" placeholder="New password (min 6 chars)" />
        <input formControlName="confirm" type="password" placeholder="Confirm new password" />
        <p *ngIf="passwordMismatch" class="error">Passwords do not match.</p>
        <button type="submit" [disabled]="form.invalid || loading || passwordMismatch">
          {{ loading ? 'Resetting...' : 'Reset Password' }}
        </button>
      </form>

      <p *ngIf="error" class="error">{{ error }}</p>
      <p *ngIf="success" class="success">{{ success }} <a routerLink="/seller/login">Login</a></p>
    </main>
  `
})
export class SellerResetPasswordComponent implements OnInit {
  form: FormGroup;
  token = '';
  loading = false;
  error = '';
  success = '';

  constructor(
    private fb: FormBuilder,
    private sellerAuth: SellerAuthService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.form = this.fb.group({
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirm: ['', Validators.required]
    });
  }

  // Reads the reset token out of the ?token= query param
  ngOnInit() {
    this.token = this.route.snapshot.queryParamMap.get('token') || '';
  }

  // True once the confirm field has been typed and doesn't match the password field
  get passwordMismatch(): boolean {
    const { password, confirm } = this.form.value;
    return !!(confirm && password !== confirm);
  }

  // Submits the new password along with the reset token
  onSubmit() {
    if (this.form.invalid || this.passwordMismatch) return;
    this.loading = true;
    this.error = '';
    this.success = '';
    this.sellerAuth.resetPassword({ token: this.token, password: this.form.value.password }).subscribe({
      next: (res: any) => {
        this.success = res.message || 'Password reset successfully.';
        this.loading = false;
      },
      error: err => {
        this.error = err.error?.error || 'Reset failed. The link may have expired.';
        this.loading = false;
      }
    });
  }
}
