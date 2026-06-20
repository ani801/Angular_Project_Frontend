import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { NgIf } from '@angular/common';
import { NavbarComponent } from '../../../components/navbar/navbar.component';
import { SellerAuthService } from '../../../services/seller-auth.service';

@Component({
  selector: 'app-seller-login',
  standalone: true,
  imports: [ReactiveFormsModule, NgIf, RouterLink, NavbarComponent],
  template: `
    <app-navbar></app-navbar>
    <main class="auth-page">
      <h1>Seller Login</h1>
      <form [formGroup]="form" (ngSubmit)="onSubmit()">
        <input formControlName="email" type="email" placeholder="Email" />
        <input formControlName="password" type="password" placeholder="Password" />
        <button type="submit" [disabled]="form.invalid || loading">
          {{ loading ? 'Logging in...' : 'Login' }}
        </button>
      </form>
      <p *ngIf="error" class="error">{{ error }}</p>
      <p *ngIf="success" class="success">{{ success }}</p>
      <p>Don't have an account? <a routerLink="/seller/register">Register</a></p>
      <p><a routerLink="/seller/forgot-password">Forgot password?</a></p>
    </main>
  `
})
export class SellerLoginComponent {
  form: FormGroup;
  loading = false;
  error = '';
  success = '';

  constructor(
    private fb: FormBuilder,
    private sellerAuth: SellerAuthService,
    private router: Router
  ) {
    this.form = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    });
  }

  // Logs the seller in and navigates to the dashboard on success
  onSubmit() {
    if (this.form.invalid) return;
    this.loading = true;
    this.error = '';
    this.sellerAuth.login(this.form.value).subscribe({
      next: () => this.router.navigate(['/seller/dashboard']),
      error: err => {
        this.error = err.error?.error || 'Login failed.';
        this.loading = false;
      }
    });
  }
}
