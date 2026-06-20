import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { SellerAuthService } from '../services/seller-auth.service';

// Blocks access to seller-only routes unless a seller token exists (sellers are always verified once logged in)
export const sellerAuthGuard: CanActivateFn = () => {
  const sellerAuth = inject(SellerAuthService);
  const router = inject(Router);

  if (!sellerAuth.isLoggedIn()) {
    router.navigate(['/seller/login']);
    return false;
  }

  return true;
};
