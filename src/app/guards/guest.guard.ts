import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { BuyerAuthService } from '../services/buyer-auth.service';
import { SellerAuthService } from '../services/seller-auth.service';

// Keeps logged-in buyers/sellers away from login/register pages by redirecting them to their home screen
export const guestGuard: CanActivateFn = () => {
  const buyerAuth = inject(BuyerAuthService);
  const sellerAuth = inject(SellerAuthService);
  const router = inject(Router);

  if (buyerAuth.isLoggedIn()) {
    router.navigate(['/buyer/cart']);
    return false;
  }

  if (sellerAuth.isLoggedIn()) {
    router.navigate(['/seller/dashboard']);
    return false;
  }

  return true;
};
