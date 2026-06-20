import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { NgIf } from '@angular/common';
import { NavbarComponent } from '../../../components/navbar/navbar.component';
import { BuyerAuthService } from '../../../services/buyer-auth.service';

@Component({
  selector: 'app-buyer-login',
  standalone: true,
  imports: [ReactiveFormsModule, NgIf, RouterLink, NavbarComponent],
  template: `
    <app-navbar></app-navbar>
    <main class="auth-page">
      <h1>Buyer Login</h1>
      <form [formGroup]="form" (ngSubmit)="onSubmit()">
        <input formControlName="email" type="email" placeholder="Email" />
        <input formControlName="password" type="password" placeholder="Password" />
        <button type="submit" [disabled]="form.invalid || loading">
          {{ loading ? 'Logging in...' : 'Login' }}
        </button>
      </form>
      <p *ngIf="error" class="error">{{ error }}</p>
      <p>Don't have an account? <a routerLink="/buyer/register">Register</a></p>
    </main>
  `
})
export class BuyerLoginComponent {
  form: FormGroup;
  loading = false;
  error = '';

  constructor(
    private fb: FormBuilder,
    private buyerAuth: BuyerAuthService,
    private router: Router
  ) {
    this.form = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    });
  }

  // Logs the buyer in and navigates to the cart on success
  onSubmit() {
    if (this.form.invalid) return;
    this.loading = true;
    this.error = '';
    this.buyerAuth.login(this.form.value).subscribe({
      next: () => this.router.navigate(['/buyer/cart']),
      error: err => {
        this.error = err.error?.error || 'Login failed.';
        this.loading = false;
      }
    });
  }
}
