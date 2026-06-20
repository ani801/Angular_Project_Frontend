import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Product } from '../models/product.model';

export interface ProductFilters {
  category_id?: number;
  seller_id?: number;
  min_price?: number;
  max_price?: number;
  in_stock?: boolean;
  sort?: string;
}

@Injectable({ providedIn: 'root' })
export class ProductService {
  private baseUrl = `${environment.apiUrl}/api/v1/products`;

  constructor(private http: HttpClient) {}

  // Lists public products, optionally filtered by category/seller/price/stock and sorted
  getProducts(filters: ProductFilters = {}): Observable<Product[]> {
    let params = new HttpParams();
    if (filters.category_id != null) params = params.set('category_id', filters.category_id);
    if (filters.seller_id != null) params = params.set('seller_id', filters.seller_id);
    if (filters.min_price != null) params = params.set('min_price', filters.min_price);
    if (filters.max_price != null) params = params.set('max_price', filters.max_price);
    if (filters.in_stock != null) params = params.set('in_stock', filters.in_stock);
    if (filters.sort) params = params.set('sort', filters.sort);
    return this.http.get<Product[]>(this.baseUrl, { params });
  }

  // Fetches a single product with its seller and category info
  getProduct(id: number): Observable<Product> {
    return this.http.get<Product>(`${this.baseUrl}/${id}`);
  }
}
