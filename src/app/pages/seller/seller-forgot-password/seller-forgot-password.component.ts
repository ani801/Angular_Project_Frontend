import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { NgIf } from '@angular/common';
import { NavbarComponent } from '../../../components/navbar/navbar.component';
import { SellerAuthService } from '../../../services/seller-auth.service';

@Component({
  selector: 'app-seller-forgot-password',
  standalone: true,
  imports: [ReactiveFormsModule, NgIf, RouterLink, NavbarComponent],
  template: `
    <app-navbar></app-navbar>
    <main class="auth-page">
      <h1>Forgot Password</h1>
      <p>Enter your email and we'll send a reset link if the account exists.</p>
      <form [formGroup]="form" (ngSubmit)="onSubmit()">
        <input formControlName="email" type="email" placeholder="Email" />
        <button type="submit" [disabled]="form.invalid || loading">
          {{ loading ? 'Sending...' : 'Send Reset Link' }}
        </button>
      </form>
      <p *ngIf="error" class="error">{{ error }}</p>
      <p *ngIf="success" class="success">{{ success }}</p>
      <p><a routerLink="/seller/login">Back to login</a></p>
    </main>
  `
})
export class SellerForgotPasswordComponent {
  form: FormGroup;
  loading = false;
  error = '';
  success = '';

  constructor(
    private fb: FormBuilder,
    private sellerAuth: SellerAuthService
  ) {
    this.form = this.fb.group({
      email: ['', [Validators.required, Validators.email]]
    });
  }

  // Requests a reset email — backend always returns the same message regardless of whether the email exists
  onSubmit() {
    if (this.form.invalid) return;
    this.loading = true;
    this.error = '';
    this.success = '';
    this.sellerAuth.forgotPassword(this.form.value.email).subscribe({
      next: (res: any) => {
        this.success = res.message || 'If that email is registered, a reset link has been sent.';
        this.loading = false;
      },
      error: err => {
        this.error = err.error?.error || 'Something went wrong.';
        this.loading = false;
      }
    });
  }
}
