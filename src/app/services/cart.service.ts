import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Cart } from '../models/cart.model';

@Injectable({ providedIn: 'root' })
export class CartService {
  private baseUrl = `${environment.apiUrl}/api/v1/buyer`;

  constructor(private http: HttpClient) {}

  // Fetches the current buyer's cart with items and product details
  getCart(): Observable<Cart> {
    return this.http.get<Cart>(`${this.baseUrl}/cart`);
  }

  // Adds a product to the cart (creates the cart on first add); increases quantity if already present
  addToCart(productId: number, quantity: number): Observable<any> {
    return this.http.post(`${this.baseUrl}/cart_items`, { product_id: productId, quantity });
  }

  // Updates the quantity of an existing cart item
  updateCartItem(id: number, quantity: number): Observable<any> {
    return this.http.patch(`${this.baseUrl}/cart_items/${id}`, { quantity });
  }

  // Removes a single item from the cart
  removeCartItem(id: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/cart_items/${id}`);
  }
}
