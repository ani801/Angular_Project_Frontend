import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { BuyerAuthService } from '../services/buyer-auth.service';

// Blocks access to buyer-only routes unless the buyer is logged in AND verified
export const buyerAuthGuard: CanActivateFn = () => {
  const buyerAuth = inject(BuyerAuthService);
  const router = inject(Router);

  if (!buyerAuth.isLoggedIn()) {
    router.navigate(['/buyer/login']);
    return false;
  }

  if (!buyerAuth.isVerified()) {
    alert('Please verify your email before accessing this page.');
    router.navigate(['/buyer/login']);
    return false;
  }

  return true;
};
