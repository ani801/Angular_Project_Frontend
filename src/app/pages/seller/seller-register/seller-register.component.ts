import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { NgIf } from '@angular/common';
import { NavbarComponent } from '../../../components/navbar/navbar.component';
import { SellerAuthService } from '../../../services/seller-auth.service';

@Component({
  selector: 'app-seller-register',
  standalone: true,
  imports: [ReactiveFormsModule, NgIf, RouterLink, NavbarComponent],
  template: `
    <app-navbar></app-navbar>
    <main class="auth-page">
      <h1>Seller Registration</h1>
      <form [formGroup]="form" (ngSubmit)="onSubmit()">
        <input formControlName="name" type="text" placeholder="Full name" />
        <input formControlName="email" type="email" placeholder="Email" />
        <input formControlName="password" type="password" placeholder="Password (min 6 chars)" />
        <button type="submit" [disabled]="form.invalid || loading">
          {{ loading ? 'Sending code...' : 'Register' }}
        </button>
      </form>
      <p *ngIf="error" class="error">{{ error }}</p>
      <p>Already have an account? <a routerLink="/seller/login">Login</a></p>
    </main>
  `
})
export class SellerRegisterComponent {
  form: FormGroup;
  loading = false;
  error = '';

  constructor(
    private fb: FormBuilder,
    private sellerAuth: SellerAuthService,
    private router: Router
  ) {
    this.form = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  // Submits registration details, which sends an OTP email, then navigates to the OTP screen
  onSubmit() {
    if (this.form.invalid) return;
    this.loading = true;
    this.error = '';
    this.sellerAuth.register(this.form.value).subscribe({
      next: () => this.router.navigate(['/seller/verify-otp']),
      error: err => {
        this.error = err.error?.error || 'Registration failed.';
        this.loading = false;
      }
    });
  }
}
