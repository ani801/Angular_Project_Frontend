import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Product } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class SellerProductService {
  private baseUrl = `${environment.apiUrl}/api/v1/seller/products`;

  constructor(private http: HttpClient) {}

  // Creates a product owned by the current seller; expects multipart FormData (image upload)
  createProduct(formData: FormData): Observable<Product> {
    return this.http.post<Product>(this.baseUrl, formData);
  }

  // Updates one of the current seller's own products; expects multipart FormData
  updateProduct(id: number, formData: FormData): Observable<Product> {
    return this.http.patch<Product>(`${this.baseUrl}/${id}`, formData);
  }

  // Deletes one of the current seller's own products
  deleteProduct(id: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/${id}`);
  }
}
