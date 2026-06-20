import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { NgIf } from '@angular/common';
import { NavbarComponent } from '../../../components/navbar/navbar.component';
import { BuyerAuthService } from '../../../services/buyer-auth.service';

@Component({
  selector: 'app-buyer-register',
  standalone: true,
  imports: [ReactiveFormsModule, NgIf, RouterLink, NavbarComponent],
  template: `
    <app-navbar></app-navbar>
    <main class="auth-page">
      <h1>Create Buyer Account</h1>
      <ng-container *ngIf="!success">
        <form [formGroup]="form" (ngSubmit)="onSubmit()">
          <input formControlName="name" placeholder="Full name" />
          <input formControlName="email" type="email" placeholder="Email" />
          <input formControlName="password" type="password" placeholder="Password (min 6 characters)" />
          <button type="submit" [disabled]="form.invalid || loading">
            {{ loading ? 'Creating account...' : 'Register' }}
          </button>
        </form>
        <p *ngIf="error" class="error">{{ error }}</p>
        <p>Already have an account? <a routerLink="/buyer/login">Login</a></p>
      </ng-container>
      <div *ngIf="success" class="success-box">
        <p>Account created! Check your email for a verification link before logging in.</p>
        <a routerLink="/buyer/login">Go to Login</a>
      </div>
    </main>
  `
})
export class BuyerRegisterComponent {
  form: FormGroup;
  loading = false;
  error = '';
  success = false;

  constructor(private fb: FormBuilder, private buyerAuth: BuyerAuthService) {
    this.form = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  // Submits the registration form, then shows a "check your email" success state
  onSubmit() {
    if (this.form.invalid) return;
    this.loading = true;
    this.error = '';
    this.buyerAuth.register(this.form.value).subscribe({
      next: () => { this.success = true; this.loading = false; },
      error: err => {
        this.error = err.error?.error || 'Registration failed.';
        this.loading = false;
      }
    });
  }
}
