import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { environment } from '../../environments/environment';
import { Buyer } from '../models/buyer.model';

@Injectable({ providedIn: 'root' })
export class BuyerAuthService {
  private baseUrl = `${environment.apiUrl}/api/v1/buyer/auth`;

  constructor(private http: HttpClient) {}

  // Creates a buyer account (starts out unverified) and sends a verification link email
  register(data: { name: string; email: string; password: string }): Observable<any> {
    return this.http.post(`${this.baseUrl}/register`, data);
  }

  // Logs the buyer in and stores the JWT + profile in localStorage
  login(data: { email: string; password: string }): Observable<any> {
    return this.http.post<{ token: string; buyer: Buyer }>(`${this.baseUrl}/login`, data).pipe(
      tap(res => {
        localStorage.setItem('buyer_token', res.token);
        localStorage.setItem('buyer_profile', JSON.stringify(res.buyer));
      })
    );
  }

  // Logs the buyer out and clears their token/profile from localStorage
  logout(): Observable<any> {
    return this.http.delete(`${this.baseUrl}/logout`).pipe(
      tap(() => {
        localStorage.removeItem('buyer_token');
        localStorage.removeItem('buyer_profile');
      })
    );
  }

  // Confirms the buyer's email using the token from the verification link, then stores the returned JWT
  verify(token: string): Observable<any> {
    const params = new HttpParams().set('token', token);
    return this.http.get<{ token: string; buyer: Buyer }>(`${this.baseUrl}/verify`, { params }).pipe(
      tap(res => {
        localStorage.setItem('buyer_token', res.token);
        localStorage.setItem('buyer_profile', JSON.stringify(res.buyer));
      })
    );
  }

  // Requests a fresh verification email to be sent
  resendVerify(email: string): Observable<any> {
    return this.http.post(`${this.baseUrl}/resend_verify`, { email });
  }

  // Saves the buyer's FCM push token on the backend so restock notifications can reach their browser
  updatePushToken(pushToken: string): Observable<any> {
    return this.http.patch(`${this.baseUrl}/push_token`, { push_token: pushToken });
  }

  // True if a buyer JWT exists in localStorage
  isLoggedIn(): boolean {
    return !!localStorage.getItem('buyer_token');
  }

  // True only if the stored buyer profile has verified: true
  isVerified(): boolean {
    const profile = localStorage.getItem('buyer_profile');
    if (!profile) return false;
    const buyer: Buyer = JSON.parse(profile);
    return buyer.verified === true;
  }

  // Reads the cached buyer profile out of localStorage, or null if not logged in
  getCurrentBuyer(): Buyer | null {
    const profile = localStorage.getItem('buyer_profile');
    return profile ? JSON.parse(profile) : null;
  }
}
