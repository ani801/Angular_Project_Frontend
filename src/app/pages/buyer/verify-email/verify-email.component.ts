import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { NgIf } from '@angular/common';
import { BuyerAuthService } from '../../../services/buyer-auth.service';

@Component({
  selector: 'app-verify-email',
  standalone: true,
  imports: [NgIf, RouterLink],
  template: `
    <main class="verify-page">
      <div *ngIf="verifying" class="loading">Verifying your email...</div>
      <div *ngIf="success" class="success-box">
        <p>Email verified successfully! Redirecting to products...</p>
      </div>
      <div *ngIf="error" class="error-box">
        <p class="error">{{ error }}</p>
        <p>The link may have expired. <a routerLink="/buyer/login">Try logging in</a> or request a new verification email.</p>
      </div>
    </main>
  `
})
export class VerifyEmailComponent implements OnInit {
  verifying = true;
  success = false;
  error = '';

  constructor(
    private route: ActivatedRoute,
    private buyerAuth: BuyerAuthService,
    private router: Router
  ) {}

  // Confirms the buyer's email using the ?token= from the verification link, then redirects on success
  ngOnInit() {
    const token = this.route.snapshot.queryParamMap.get('token') || '';
    if (!token) {
      this.verifying = false;
      this.error = 'Invalid verification link.';
      return;
    }
    this.buyerAuth.verify(token).subscribe({
      next: () => {
        this.verifying = false;
        this.success = true;
        setTimeout(() => this.router.navigate(['/products']), 2000);
      },
      error: err => {
        this.verifying = false;
        this.error = err.error?.error || 'Verification failed. The link may have expired.';
      }
    });
  }
}
