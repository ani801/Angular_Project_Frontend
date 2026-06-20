import { Component, OnInit, OnDestroy } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { NgIf } from '@angular/common';
import { NavbarComponent } from '../../../components/navbar/navbar.component';
import { SellerAuthService } from '../../../services/seller-auth.service';

@Component({
  selector: 'app-seller-otp',
  standalone: true,
  imports: [ReactiveFormsModule, NgIf, RouterLink, NavbarComponent],
  template: `
    <app-navbar></app-navbar>
    <main class="auth-page">
      <h1>Verify Your Email</h1>
      <p>A 6-digit code was sent to <strong>{{ email }}</strong></p>

      <p class="timer" [class.expired]="expiryExpired">
        Code expires in: {{ formatTime(expirySeconds) }}
      </p>

      <form [formGroup]="form" (ngSubmit)="onSubmit()">
        <input formControlName="otp" type="text" placeholder="6-digit code" maxlength="6" />
        <button type="submit" [disabled]="form.invalid || loading || expiryExpired">
          {{ loading ? 'Verifying...' : 'Verify' }}
        </button>
      </form>

      <p *ngIf="error" class="error">{{ error }}</p>
      <p *ngIf="success" class="success">{{ success }}</p>

      <div class="resend-section">
        <button
          (click)="onResend()"
          [disabled]="resendCooldown > 0 || resending"
          class="link-btn"
        >
          {{ resendCooldown > 0 ? 'Resend in ' + resendCooldown + 's' : (resending ? 'Sending...' : 'Resend Code') }}
        </button>
      </div>

      <p><a routerLink="/seller/register">Back to registration</a></p>
    </main>
  `
})
export class SellerOtpComponent implements OnInit, OnDestroy {
  form: FormGroup;
  email = '';
  loading = false;
  resending = false;
  error = '';
  success = '';

  expirySeconds = 600;
  resendCooldown = 60;
  expiryExpired = false;

  private expiryTimer: any;
  private resendTimer: any;

  constructor(
    private fb: FormBuilder,
    private sellerAuth: SellerAuthService,
    private router: Router
  ) {
    this.form = this.fb.group({
      otp: ['', [Validators.required, Validators.pattern(/^\d{6}$/)]]
    });
  }

  // Reads the pending email from sessionStorage (bounces back to register if missing) and starts both timers
  ngOnInit() {
    this.email = sessionStorage.getItem('pending_seller_email') || '';
    if (!this.email) {
      this.router.navigate(['/seller/register']);
      return;
    }
    this.startExpiryTimer();
    this.startResendTimer();
  }

  // Clears both interval timers so they don't keep ticking after the component is destroyed
  ngOnDestroy() {
    clearInterval(this.expiryTimer);
    clearInterval(this.resendTimer);
  }

  // Counts down the 600s OTP expiry window; disables verification once it hits zero
  private startExpiryTimer() {
    this.expiryTimer = setInterval(() => {
      this.expirySeconds--;
      if (this.expirySeconds <= 0) {
        this.expirySeconds = 0;
        this.expiryExpired = true;
        clearInterval(this.expiryTimer);
      }
    }, 1000);
  }

  // Counts down the 60s resend cooldown independently of the expiry timer
  private startResendTimer() {
    this.resendTimer = setInterval(() => {
      if (this.resendCooldown > 0) {
        this.resendCooldown--;
      } else {
        clearInterval(this.resendTimer);
      }
    }, 1000);
  }

  // Formats a seconds count as M:SS for the countdown display
  formatTime(seconds: number): string {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  }

  // Submits the entered code; on success the seller account is created and we land on the dashboard
  onSubmit() {
    if (this.form.invalid || this.expiryExpired) return;
    this.loading = true;
    this.error = '';
    this.sellerAuth.verifyOtp({ email: this.email, otp: this.form.value.otp }).subscribe({
      next: () => this.router.navigate(['/seller/dashboard']),
      error: err => {
        this.error = err.error?.error || 'Verification failed.';
        this.loading = false;
      }
    });
  }

  // Requests a new OTP and restarts both timers from scratch (only enabled once cooldown hits 0)
  onResend() {
    if (this.resendCooldown > 0) return;
    this.resending = true;
    this.error = '';
    this.success = '';
    this.sellerAuth.resendOtp(this.email).subscribe({
      next: () => {
        this.success = 'New code sent. Check your inbox.';
        this.resending = false;
        this.resendCooldown = 60;
        this.expirySeconds = 600;
        this.expiryExpired = false;
        clearInterval(this.expiryTimer);
        clearInterval(this.resendTimer);
        this.startExpiryTimer();
        this.startResendTimer();
      },
      error: err => {
        this.error = err.error?.error || 'Could not resend. Try again.';
        this.resending = false;
      }
    });
  }
}
