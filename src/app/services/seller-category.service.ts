import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Category } from '../models/category.model';

@Injectable({ providedIn: 'root' })
export class SellerCategoryService {
  private baseUrl = `${environment.apiUrl}/api/v1/seller/categories`;

  constructor(private http: HttpClient) {}

  // Lists all global categories — any verified seller can browse all of them
  getCategories(): Observable<Category[]> {
    return this.http.get<Category[]>(this.baseUrl);
  }

  // Fetches a single category along with its products
  getCategory(id: number): Observable<Category> {
    return this.http.get<Category>(`${this.baseUrl}/${id}`);
  }

  // Finds or creates a category by (server-normalized) name — never creates a duplicate
  createCategory(data: { name: string }): Observable<Category> {
    return this.http.post<Category>(this.baseUrl, data);
  }

  // Deletes a category — backend rejects this with 422 if usage_count is still above zero
  deleteCategory(id: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/${id}`);
  }

  // Returns up to 5 category name suggestions ranked by usage, for the live search dropdown
  getSuggestions(query: string): Observable<Category[]> {
    const params = new HttpParams().set('q', query);
    return this.http.get<Category[]>(`${this.baseUrl}/suggestions`, { params });
  }
}
