import { Component, OnInit } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { NavbarComponent } from '../../components/navbar/navbar.component';
import { ProductCardComponent } from '../../components/product-card/product-card.component';
import { ProductFiltersComponent } from '../../components/product-filters/product-filters.component';
import { ProductService, ProductFilters } from '../../services/product.service';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [NgFor, NgIf, NavbarComponent, ProductCardComponent, ProductFiltersComponent],
  template: `
    <app-navbar></app-navbar>
    <main class="products-page">
      <h1>Products</h1>
      <app-product-filters (filtersChange)="onFiltersChange($event)"></app-product-filters>
      <div *ngIf="loading" class="loading">Loading...</div>
      <div *ngIf="!loading" class="products-grid">
        <app-product-card
          *ngFor="let product of products"
          [product]="product">
        </app-product-card>
        <p *ngIf="products.length === 0" class="empty">No products found.</p>
      </div>
    </main>
  `
})
export class ProductsComponent implements OnInit {
  products: Product[] = [];
  loading = true;

  constructor(private productService: ProductService) {}

  // Loads the unfiltered product list on first render
  ngOnInit() {
    this.loadProducts({});
  }

  // Re-fetches products whenever the filter panel emits a new set of filters
  onFiltersChange(filters: ProductFilters) {
    this.loadProducts(filters);
  }

  // Fetches products matching the given filters and updates the grid
  private loadProducts(filters: ProductFilters) {
    this.loading = true;
    this.productService.getProducts(filters).subscribe({
      next: products => { this.products = products; this.loading = false; },
      error: () => { this.loading = false; }
    });
  }
}
