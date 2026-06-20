import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { NgIf, NgFor } from '@angular/common';
import { NavbarComponent } from '../../../components/navbar/navbar.component';
import { SellerProductService } from '../../../services/seller-product.service';
import { SellerCategoryService } from '../../../services/seller-category.service';
import { Category } from '../../../models/category.model';

@Component({
  selector: 'app-seller-product-form',
  standalone: true,
  imports: [ReactiveFormsModule, NgIf, NgFor, RouterLink, NavbarComponent],
  template: `
    <app-navbar></app-navbar>
    <main class="product-form-page">
      <h1>Add New Product</h1>

      <form [formGroup]="form" (ngSubmit)="onSubmit()">
        <input formControlName="name" type="text" placeholder="Product name" />

        <textarea formControlName="description" placeholder="Description (optional)" rows="3"></textarea>

        <input formControlName="price" type="number" placeholder="Price" min="0" step="0.01" />

        <input formControlName="inventory_count" type="number" placeholder="Stock quantity" min="0" />

        <select formControlName="category_id">
          <option value="">— Select category —</option>
          <option *ngFor="let cat of categories" [value]="cat.id">{{ cat.name }}</option>
        </select>

        <div class="file-input">
          <label>Product image</label>
          <input type="file" accept="image/*" (change)="onFileSelect($event)" />
        </div>

        <button type="submit" [disabled]="form.invalid || loading">
          {{ loading ? 'Creating...' : 'Create Product' }}
        </button>
      </form>

      <p *ngIf="error" class="error">{{ error }}</p>
      <p><a routerLink="/seller/products">Back to products</a></p>
    </main>
  `
})
export class SellerProductFormComponent implements OnInit {
  form: FormGroup;
  categories: Category[] = [];
  selectedFile: File | null = null;
  loading = false;
  error = '';

  constructor(
    private fb: FormBuilder,
    private sellerProductService: SellerProductService,
    private sellerCategoryService: SellerCategoryService,
    private router: Router
  ) {
    this.form = this.fb.group({
      name: ['', Validators.required],
      description: [''],
      price: ['', [Validators.required, Validators.min(0)]],
      inventory_count: ['', [Validators.required, Validators.min(0)]],
      category_id: ['']
    });
  }

  // Loads the category list for the dropdown
  ngOnInit() {
    this.sellerCategoryService.getCategories().subscribe({
      next: cats => this.categories = cats,
      error: () => {}
    });
  }

  // Stores the chosen file reference; actual upload happens on submit
  onFileSelect(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.selectedFile = input.files[0];
    }
  }

  // Builds multipart FormData (Rails-style product[key] params) and creates the product
  onSubmit() {
    if (this.form.invalid) return;
    this.loading = true;
    this.error = '';

    const formData = new FormData();
    formData.append('product[name]', this.form.value.name);
    formData.append('product[description]', this.form.value.description || '');
    formData.append('product[price]', this.form.value.price);
    formData.append('product[inventory_count]', this.form.value.inventory_count);
    if (this.form.value.category_id) {
      formData.append('product[category_id]', this.form.value.category_id);
    }
    if (this.selectedFile) {
      formData.append('product[image]', this.selectedFile);
    }

    this.sellerProductService.createProduct(formData).subscribe({
      next: () => this.router.navigate(['/seller/products']),
      error: err => {
        this.error = err.error?.error || 'Failed to create product.';
        this.loading = false;
      }
    });
  }
}
