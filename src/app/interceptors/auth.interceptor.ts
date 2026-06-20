import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';

// Attaches the buyer/seller JWT to every outgoing request and logs the user out on 401
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const router = inject(Router);

  const buyerToken = localStorage.getItem('buyer_token');
  const sellerToken = localStorage.getItem('seller_token');
  const token = buyerToken || sellerToken;
  const isSeller = !buyerToken && !!sellerToken;

  const authReq = token
    ? req.clone({ setHeaders: { Authorization: `Bearer ${token}` } })
    : req;

  return next(authReq).pipe(
    catchError(err => {
      if (err.status === 401) {
        localStorage.removeItem('buyer_token');
        localStorage.removeItem('buyer_profile');
        localStorage.removeItem('seller_token');
        localStorage.removeItem('seller_profile');
        router.navigate([isSeller ? '/seller/login' : '/buyer/login']);
      }
      return throwError(() => err);
    })
  );
};
