import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgIf, NgFor, CurrencyPipe } from '@angular/common';
import { NavbarComponent } from '../../../components/navbar/navbar.component';
import { SellerProductService } from '../../../services/seller-product.service';
import { ProductService } from '../../../services/product.service';
import { SellerAuthService } from '../../../services/seller-auth.service';
import { Product } from '../../../models/product.model';

@Component({
  selector: 'app-seller-products',
  standalone: true,
  imports: [NgIf, NgFor, CurrencyPipe, RouterLink, NavbarComponent],
  template: `
    <app-navbar></app-navbar>
    <main class="seller-products-page">
      <div class="page-header">
        <h1>My Products</h1>
        <a routerLink="/seller/products/new" class="btn-primary">+ Add Product</a>
      </div>

      <p *ngIf="loading">Loading products...</p>
      <p *ngIf="error" class="error">{{ error }}</p>

      <p *ngIf="!loading && products.length === 0">
        You haven't added any products yet.
      </p>

      <table *ngIf="products.length > 0">
        <thead>
          <tr>
            <th>Name</th>
            <th>Price</th>
            <th>Stock</th>
            <th>Category</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let product of products">
            <td>{{ product.name }}</td>
            <td>{{ product.price | currency }}</td>
            <td>{{ product.inventory_count }}</td>
            <td>{{ product.category?.name || '—' }}</td>
            <td>
              <a [routerLink]="['/seller/products', product.id, 'edit']">Edit</a>
              <button (click)="deleteProduct(product.id)" class="btn-danger-sm">Delete</button>
            </td>
          </tr>
        </tbody>
      </table>
    </main>
  `
})
export class SellerProductsComponent implements OnInit {
  products: Product[] = [];
  loading = false;
  error = '';

  constructor(
    private productService: ProductService,
    private sellerProductService: SellerProductService,
    private sellerAuth: SellerAuthService
  ) {}

  // Loads this seller's own products on page load
  ngOnInit() {
    this.loadProducts();
  }

  // Fetches products filtered down to the current seller's id (public products endpoint, scoped client-side via filter)
  loadProducts() {
    const seller = this.sellerAuth.getCurrentSeller();
    if (!seller) return;
    this.loading = true;
    this.productService.getProducts({ seller_id: seller.id }).subscribe({
      next: products => {
        this.products = products;
        this.loading = false;
      },
      error: () => {
        this.error = 'Failed to load products.';
        this.loading = false;
      }
    });
  }

  // Deletes a product after confirmation and removes it from the local list
  deleteProduct(id: number) {
    if (!confirm('Delete this product?')) return;
    this.sellerProductService.deleteProduct(id).subscribe({
      next: () => {
        this.products = this.products.filter(p => p.id !== id);
      },
      error: () => {
        this.error = 'Failed to delete product.';
      }
    });
  }
}
