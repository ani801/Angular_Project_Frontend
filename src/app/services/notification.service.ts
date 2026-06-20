import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, from } from 'rxjs';
import { environment } from '../../environments/environment';
import { requestPushToken } from '../../firebase';

@Injectable({ providedIn: 'root' })
export class NotificationService {
  private baseUrl = `${environment.apiUrl}/api/v1/buyer`;

  constructor(private http: HttpClient) {}

  // Subscribes the buyer to a restock notification for a product
  subscribeToRestock(productId: number): Observable<any> {
    return this.http.post(`${this.baseUrl}/stock_notifications`, { product_id: productId });
  }

  // Cancels an existing restock notification subscription
  unsubscribeFromRestock(id: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/stock_notifications/${id}`);
  }

  // Asks the browser for notification permission and resolves with the FCM push token
  requestPushPermission(): Observable<string> {
    return from(requestPushToken());
  }
}
