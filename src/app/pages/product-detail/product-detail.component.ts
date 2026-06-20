import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { NgIf, CurrencyPipe } from '@angular/common';
import { NavbarComponent } from '../../components/navbar/navbar.component';
import { ProductService } from '../../services/product.service';
import { CartService } from '../../services/cart.service';
import { NotificationService } from '../../services/notification.service';
import { BuyerAuthService } from '../../services/buyer-auth.service';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [NgIf, CurrencyPipe, RouterLink, NavbarComponent],
  template: `
    <app-navbar></app-navbar>
    <main class="product-detail">
      <div *ngIf="loading" class="loading">Loading...</div>

      <ng-container *ngIf="!loading && product">
        <img *ngIf="product.image_url" [src]="product.image_url" [alt]="product.name" class="product-image" />
        <div *ngIf="!product.image_url" class="no-image">No Image</div>

        <h1>{{ product.name }}</h1>
        <p *ngIf="product.description" class="description">{{ product.description }}</p>
        <p class="price">{{ product.price | currency }}</p>
        <p *ngIf="product.category">Category: {{ product.category!.name }}</p>
        <p>Seller: {{ product.seller?.name }}</p>

        <p *ngIf="product.inventory_count > 0" class="in-stock">
          In Stock ({{ product.inventory_count }} available)
        </p>
        <p *ngIf="product.inventory_count === 0" class="out-of-stock">Out of Stock</p>

        <ng-container *ngIf="buyerAuth.isLoggedIn() && buyerAuth.isVerified()">
          <button
            *ngIf="product.inventory_count > 0"
            (click)="addToCart()"
            [disabled]="actionLoading"
            class="btn-primary">
            Add to Cart
          </button>
          <button
            *ngIf="product.inventory_count === 0"
            (click)="subscribeRestock()"
            [disabled]="actionLoading"
            class="btn-secondary">
            Notify Me When Back in Stock
          </button>
        </ng-container>

        <p *ngIf="message" class="message">{{ message }}</p>
        <a routerLink="/products">← Back to Products</a>
      </ng-container>

      <p *ngIf="!loading && !product" class="error">Product not found.</p>
    </main>
  `
})
export class ProductDetailComponent implements OnInit {
  product: Product | null = null;
  loading = true;
  actionLoading = false;
  message = '';

  constructor(
    private route: ActivatedRoute,
    private productService: ProductService,
    private cartService: CartService,
    private notificationService: NotificationService,
    public buyerAuth: BuyerAuthService
  ) {}

  // Loads the product whose id is in the route — shows "not found" if the fetch fails
  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.productService.getProduct(id).subscribe({
      next: product => { this.product = product; this.loading = false; },
      error: () => { this.loading = false; }
    });
  }

  // Adds one unit of this product to the verified buyer's cart
  addToCart() {
    if (!this.product) return;
    this.actionLoading = true;
    this.cartService.addToCart(this.product.id, 1).subscribe({
      next: () => { this.message = 'Added to cart!'; this.actionLoading = false; },
      error: err => { this.message = err.error?.error || 'Failed to add to cart.'; this.actionLoading = false; }
    });
  }

  // Subscribes the buyer to be notified by email/push once this out-of-stock product is restocked
  subscribeRestock() {
    if (!this.product) return;
    this.actionLoading = true;
    this.notificationService.subscribeToRestock(this.product.id).subscribe({
      next: () => { this.message = "You'll be notified when this item is back in stock."; this.actionLoading = false; },
      error: err => { this.message = err.error?.error || 'Failed to subscribe.'; this.actionLoading = false; }
    });
  }
}
