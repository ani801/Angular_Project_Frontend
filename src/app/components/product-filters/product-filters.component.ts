import { Component, OnInit, OnDestroy, Output, EventEmitter } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { NgFor } from '@angular/common';
import { Subscription } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Category } from '../../models/category.model';
import { ProductFilters } from '../../services/product.service';

@Component({
  selector: 'app-product-filters',
  standalone: true,
  imports: [ReactiveFormsModule, NgFor],
  templateUrl: './product-filters.component.html'
})
export class ProductFiltersComponent implements OnInit, OnDestroy {
  @Output() filtersChange = new EventEmitter<ProductFilters>();

  filterForm!: FormGroup;
  categories: Category[] = [];
  private sub!: Subscription;

  constructor(private fb: FormBuilder, private http: HttpClient) {}

  // Builds the filter form, loads categories for the dropdown, and emits filters on every value change
  ngOnInit() {
    this.filterForm = this.fb.group({
      category_id: [''],
      min_price: [''],
      max_price: [''],
      in_stock: [false],
      sort: ['']
    });

    this.http.get<Category[]>(`${environment.apiUrl}/api/v1/categories`).subscribe({
      next: cats => { this.categories = cats; }
    });

    this.sub = this.filterForm.valueChanges.subscribe(values => {
      const filters: ProductFilters = {};
      if (values.category_id) filters.category_id = +values.category_id;
      if (values.min_price !== '' && values.min_price != null) filters.min_price = +values.min_price;
      if (values.max_price !== '' && values.max_price != null) filters.max_price = +values.max_price;
      if (values.in_stock) filters.in_stock = true;
      if (values.sort) filters.sort = values.sort;
      this.filtersChange.emit(filters);
    });
  }

  // Unsubscribes from form value changes to avoid leaking the subscription
  ngOnDestroy() {
    this.sub?.unsubscribe();
  }
}
