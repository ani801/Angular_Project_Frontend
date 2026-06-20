import { Component, OnInit } from '@angular/core';
import { NgFor, NgIf, CurrencyPipe } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { NavbarComponent } from '../../../components/navbar/navbar.component';
import { CartItemComponent } from '../../../components/cart-item/cart-item.component';
import { CartService } from '../../../services/cart.service';
import { OrderService } from '../../../services/order.service';
import { Cart } from '../../../models/cart.model';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [NgFor, NgIf, CurrencyPipe, RouterLink, NavbarComponent, CartItemComponent],
  template: `
    <app-navbar></app-navbar>
    <main class="cart-page">
      <h1>Your Cart</h1>
      <div *ngIf="loading" class="loading">Loading...</div>

      <ng-container *ngIf="!loading && cart">
        <p *ngIf="cart.cart_items.length === 0" class="empty">
          Your cart is empty. <a routerLink="/products">Browse products</a>
        </p>

        <ng-container *ngIf="cart.cart_items.length > 0">
          <app-cart-item
            *ngFor="let item of cart.cart_items"
            [item]="item"
            (quantityChange)="onQuantityChange($event)"
            (remove)="onRemove($event)">
          </app-cart-item>

          <div class="cart-summary">
            <p class="total">Total: {{ total | currency }}</p>
            <button (click)="placeOrder()" [disabled]="placing" class="btn-primary">
              {{ placing ? 'Placing order...' : 'Place Order' }}
            </button>
            <p *ngIf="orderError" class="error">{{ orderError }}</p>
          </div>
        </ng-container>
      </ng-container>
    </main>
  `
})
export class CartComponent implements OnInit {
  cart: Cart | null = null;
  loading = true;
  placing = false;
  orderError = '';

  constructor(
    private cartService: CartService,
    private orderService: OrderService,
    private router: Router
  ) {}

  // Loads the buyer's cart on page load
  ngOnInit() {
    this.loadCart();
  }

  // Computed cart total — sum of each line item's price times quantity
  get total(): number {
    if (!this.cart) return 0;
    return this.cart.cart_items.reduce(
      (sum, item) => sum + (item.product?.price || 0) * item.quantity, 0
    );
  }

  // Fetches the current cart and its items from the backend
  loadCart() {
    this.loading = true;
    this.cartService.getCart().subscribe({
      next: cart => { this.cart = cart; this.loading = false; },
      error: () => { this.loading = false; }
    });
  }

  // Updates a cart item's quantity, then reloads the cart to reflect the new total
  onQuantityChange(event: { id: number; quantity: number }) {
    this.cartService.updateCartItem(event.id, event.quantity).subscribe({
      next: () => this.loadCart()
    });
  }

  // Removes a cart item, then reloads the cart
  onRemove(id: number) {
    this.cartService.removeCartItem(id).subscribe({
      next: () => this.loadCart()
    });
  }

  // Places the order from the current cart and navigates to its detail page on success
  placeOrder() {
    this.placing = true;
    this.orderError = '';
    this.orderService.placeOrder().subscribe({
      next: order => this.router.navigate(['/buyer/orders', order.id]),
      error: err => {
        this.orderError = err.error?.error || 'Failed to place order.';
        this.placing = false;
      }
    });
  }
}
