import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { NgFor, NgIf, DatePipe, CurrencyPipe } from '@angular/common';
import { NavbarComponent } from '../../../components/navbar/navbar.component';
import { OrderService } from '../../../services/order.service';
import { Order } from '../../../models/order.model';

@Component({
  selector: 'app-order-detail',
  standalone: true,
  imports: [NgFor, NgIf, DatePipe, CurrencyPipe, RouterLink, NavbarComponent],
  template: `
    <app-navbar></app-navbar>
    <main class="order-detail-page">
      <div *ngIf="loading" class="loading">Loading...</div>

      <ng-container *ngIf="!loading && order">
        <h1>Order #{{ order.id }}</h1>
        <p>Date: {{ order.created_at | date:'medium' }}</p>
        <p>Status: <span [class]="'status-' + order.status">{{ order.status }}</span></p>

        <table class="order-items-table">
          <thead>
            <tr>
              <th>Product</th>
              <th>Qty</th>
              <th>Unit Price</th>
              <th>Subtotal</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let item of (order.order_items || [])">
              <td>{{ item.product?.name }}</td>
              <td>{{ item.quantity }}</td>
              <td>{{ item.unit_price | currency }}</td>
              <td>{{ item.quantity * item.unit_price | currency }}</td>
            </tr>
          </tbody>
        </table>

        <p class="order-total"><strong>Total: {{ order.total_price | currency }}</strong></p>
        <a routerLink="/buyer/orders">← Back to Orders</a>
      </ng-container>

      <p *ngIf="!loading && !order" class="error">Order not found.</p>
    </main>
  `
})
export class OrderDetailComponent implements OnInit {
  order: Order | null = null;
  loading = true;

  constructor(private route: ActivatedRoute, private orderService: OrderService) {}

  // Loads the order whose id is in the route, including its line items
  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.orderService.getOrder(id).subscribe({
      next: order => { this.order = order; this.loading = false; },
      error: () => { this.loading = false; }
    });
  }
}
