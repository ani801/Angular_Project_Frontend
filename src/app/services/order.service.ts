import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Order } from '../models/order.model';

@Injectable({ providedIn: 'root' })
export class OrderService {
  private baseUrl = `${environment.apiUrl}/api/v1/buyer/orders`;

  constructor(private http: HttpClient) {}

  // Places an order from the buyer's current cart — backend handles stock checks, pricing, and clearing the cart
  placeOrder(): Observable<Order> {
    return this.http.post<Order>(this.baseUrl, {});
  }

  // Lists all orders placed by the current buyer
  getOrders(): Observable<Order[]> {
    return this.http.get<Order[]>(this.baseUrl);
  }

  // Fetches a single order with its line items
  getOrder(id: number): Observable<Order> {
    return this.http.get<Order>(`${this.baseUrl}/${id}`);
  }
}
