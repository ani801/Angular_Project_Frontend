import { Component, OnInit } from '@angular/core';
import { NgFor, NgIf, DatePipe, CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { NavbarComponent } from '../../../components/navbar/navbar.component';
import { OrderService } from '../../../services/order.service';
import { Order } from '../../../models/order.model';

@Component({
  selector: 'app-orders',
  standalone: true,
  imports: [NgFor, NgIf, DatePipe, CurrencyPipe, RouterLink, NavbarComponent],
  template: `
    <app-navbar></app-navbar>
    <main class="orders-page">
      <h1>Your Orders</h1>
      <div *ngIf="loading" class="loading">Loading...</div>

      <ng-container *ngIf="!loading">
        <p *ngIf="orders.length === 0" class="empty">No orders yet. <a routerLink="/products">Start shopping</a></p>

        <div class="orders-list" *ngIf="orders.length > 0">
          <div *ngFor="let order of orders" class="order-row">
            <span class="order-id">Order #{{ order.id }}</span>
            <span class="order-date">{{ order.created_at | date:'mediumDate' }}</span>
            <span class="order-status" [class]="'status-' + order.status">{{ order.status }}</span>
            <span class="order-total">{{ order.total_price | currency }}</span>
            <a [routerLink]="['/buyer/orders', order.id]" class="view-link">View</a>
          </div>
        </div>
      </ng-container>
    </main>
  `
})
export class OrdersComponent implements OnInit {
  orders: Order[] = [];
  loading = true;

  constructor(private orderService: OrderService) {}

  // Loads the buyer's order history on page load
  ngOnInit() {
    this.orderService.getOrders().subscribe({
      next: orders => { this.orders = orders; this.loading = false; },
      error: () => { this.loading = false; }
    });
  }
}
