import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { environment } from '../../environments/environment';
import { Seller } from '../models/seller.model';

@Injectable({ providedIn: 'root' })
export class SellerAuthService {
  private baseUrl = `${environment.apiUrl}/api/v1/seller/auth`;

  constructor(private http: HttpClient) {}

  // Submits registration details, triggering an OTP email; stores the pending email for the OTP screen
  register(data: { name: string; email: string; password: string }): Observable<any> {
    return this.http.post(`${this.baseUrl}/register`, data).pipe(
      tap(() => {
        sessionStorage.setItem('pending_seller_email', data.email);
      })
    );
  }

  // Confirms the OTP, which creates the seller account; stores the JWT and clears the pending email
  verifyOtp(data: { email: string; otp: string }): Observable<any> {
    return this.http.post<{ token: string; seller: Seller }>(`${this.baseUrl}/verify_otp`, data).pipe(
      tap(res => {
        sessionStorage.removeItem('pending_seller_email');
        localStorage.setItem('seller_token', res.token);
        localStorage.setItem('seller_profile', JSON.stringify(res.seller));
      })
    );
  }

  // Requests a new OTP code (subject to the server's 60s cooldown)
  resendOtp(email: string): Observable<any> {
    return this.http.post(`${this.baseUrl}/resend_otp`, { email });
  }

  // Logs the seller in and stores the JWT + profile in localStorage
  login(data: { email: string; password: string }): Observable<any> {
    return this.http.post<{ token: string; seller: Seller }>(`${this.baseUrl}/login`, data).pipe(
      tap(res => {
        localStorage.setItem('seller_token', res.token);
        localStorage.setItem('seller_profile', JSON.stringify(res.seller));
      })
    );
  }

  // Logs the seller out and clears their token/profile from localStorage
  logout(): Observable<any> {
    return this.http.delete(`${this.baseUrl}/logout`).pipe(
      tap(() => {
        localStorage.removeItem('seller_token');
        localStorage.removeItem('seller_profile');
      })
    );
  }

  // Requests a password reset email — backend always replies with the same message to prevent enumeration
  forgotPassword(email: string): Observable<any> {
    return this.http.post(`${this.baseUrl}/forgot_password`, { email });
  }

  // Submits a new password along with the reset token from the emailed link
  resetPassword(data: { token: string; password: string }): Observable<any> {
    return this.http.post(`${this.baseUrl}/reset_password`, data);
  }

  // True if a seller JWT exists in localStorage (sellers only exist post-OTP, so this implies verified)
  isLoggedIn(): boolean {
    return !!localStorage.getItem('seller_token');
  }

  // Reads the cached seller profile out of localStorage, or null if not logged in
  getCurrentSeller(): Seller | null {
    const profile = localStorage.getItem('seller_profile');
    return profile ? JSON.parse(profile) : null;
  }
}
