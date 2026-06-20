import { Component, OnInit, OnDestroy } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { NgIf, NgFor } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Subject } from 'rxjs';
import { debounceTime, distinctUntilChanged, filter, switchMap, takeUntil } from 'rxjs/operators';
import { NavbarComponent } from '../../../components/navbar/navbar.component';
import { SellerCategoryService } from '../../../services/seller-category.service';
import { Category } from '../../../models/category.model';

@Component({
  selector: 'app-seller-categories',
  standalone: true,
  imports: [ReactiveFormsModule, NgIf, NgFor, RouterLink, NavbarComponent],
  template: `
    <app-navbar></app-navbar>
    <main class="categories-page">
      <h1>Manage Categories</h1>

      <section class="create-category">
        <h2>Add Category</h2>
        <div class="input-wrapper">
          <input
            [formControl]="searchControl"
            type="text"
            placeholder="Type a category name..."
            (blur)="hideSuggestions()"
          />
          <p *ngIf="namePreview" class="name-preview">
            We'll save this as: <strong>{{ namePreview }}</strong>
          </p>
          <ul *ngIf="suggestions.length > 0 && showSuggestions" class="suggestions">
            <li *ngFor="let s of suggestions" (mousedown)="selectSuggestion(s)">
              {{ s.name }} <span class="usage-count">({{ s.usage_count }})</span>
            </li>
          </ul>
        </div>
        <button (click)="createCategory()" [disabled]="!searchControl.value || creating">
          {{ creating ? 'Adding...' : 'Add Category' }}
        </button>
        <p *ngIf="createError" class="error">{{ createError }}</p>
        <p *ngIf="createSuccess" class="success">{{ createSuccess }}</p>
      </section>

      <section class="category-list">
        <h2>All Categories</h2>
        <p *ngIf="loading">Loading...</p>
        <p *ngIf="!loading && categories.length === 0">No categories yet.</p>
        <table *ngIf="categories.length > 0">
          <thead>
            <tr>
              <th>Name</th>
              <th>Products</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let cat of categories">
              <td>{{ cat.name }}</td>
              <td>{{ cat.usage_count }}</td>
              <td>
                <button
                  (click)="deleteCategory(cat)"
                  [disabled]="cat.usage_count > 0"
                  class="btn-danger-sm"
                >
                  {{ cat.usage_count > 0 ? 'In use' : 'Delete' }}
                </button>
              </td>
            </tr>
          </tbody>
        </table>
        <p *ngIf="listError" class="error">{{ listError }}</p>
      </section>

      <p><a routerLink="/seller/dashboard">Back to dashboard</a></p>
    </main>
  `
})
export class SellerCategoriesComponent implements OnInit, OnDestroy {
  searchControl = new FormControl('');
  suggestions: Category[] = [];
  showSuggestions = false;
  namePreview = '';
  categories: Category[] = [];
  loading = false;
  creating = false;
  createError = '';
  createSuccess = '';
  listError = '';

  private destroy$ = new Subject<void>();

  constructor(private sellerCategoryService: SellerCategoryService) {}

  // Loads existing categories, wires up the name preview, and starts the debounced suggestion search
  ngOnInit() {
    this.loadCategories();

    this.searchControl.valueChanges.pipe(
      debounceTime(300),
      distinctUntilChanged(),
      takeUntil(this.destroy$)
    ).subscribe(value => {
      const q = value || '';
      this.namePreview = q.trim().length > 0 ? this.previewName(q) : '';
    });

    this.searchControl.valueChanges.pipe(
      debounceTime(300),
      distinctUntilChanged(),
      filter(q => (q || '').length >= 2),
      switchMap(q => this.sellerCategoryService.getSuggestions(q || '')),
      takeUntil(this.destroy$)
    ).subscribe({
      next: results => {
        this.suggestions = results;
        this.showSuggestions = true;
      },
      error: () => {
        this.suggestions = [];
      }
    });
  }

  // Unsubscribes both valueChanges pipes to avoid leaking subscriptions
  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }

  // Computes the cosmetic "We'll save this as: X" preview — capitalized + pluralized client-side
  private previewName(input: string): string {
    const trimmed = input.trim();
    if (!trimmed) return '';
    const capitalized = trimmed.charAt(0).toUpperCase() + trimmed.slice(1).toLowerCase();
    return this.simplePluralize(capitalized);
  }

  // Best-effort English pluralization for the preview only — the server's Rails inflector is the source of truth
  private simplePluralize(word: string): string {
    if (word.endsWith('s')) {
      return word;
    }
    if (word.endsWith('y') && !/[aeiou]y$/i.test(word)) {
      return word.slice(0, -1) + 'ies';
    }
    if (/(?:sh|ch|x|z)$/i.test(word)) {
      return word + 'es';
    }
    return word + 's';
  }

  // Fills the input with a clicked suggestion's exact name without re-triggering the search pipe
  selectSuggestion(cat: Category) {
    this.searchControl.setValue(cat.name, { emitEvent: false });
    this.namePreview = cat.name;
    this.suggestions = [];
    this.showSuggestions = false;
  }

  // Hides the dropdown shortly after blur, delayed so a suggestion click can register first
  hideSuggestions() {
    setTimeout(() => { this.showSuggestions = false; }, 150);
  }

  // Submits the typed name — backend finds-or-creates the normalized category
  createCategory() {
    const name = (this.searchControl.value || '').trim();
    if (!name) return;
    this.creating = true;
    this.createError = '';
    this.createSuccess = '';
    this.sellerCategoryService.createCategory({ name }).subscribe({
      next: cat => {
        this.createSuccess = `Category "${cat.name}" saved.`;
        this.searchControl.setValue('');
        this.namePreview = '';
        this.suggestions = [];
        this.creating = false;
        this.loadCategories();
      },
      error: err => {
        this.createError = err.error?.error || 'Failed to create category.';
        this.creating = false;
      }
    });
  }

  // Fetches the full list of global categories for the table below the form
  loadCategories() {
    this.loading = true;
    this.sellerCategoryService.getCategories().subscribe({
      next: cats => {
        this.categories = cats;
        this.loading = false;
      },
      error: () => {
        this.listError = 'Failed to load categories.';
        this.loading = false;
      }
    });
  }

  // Deletes a category after confirmation — only allowed client-side when usage_count is zero
  deleteCategory(cat: Category) {
    if (cat.usage_count > 0) return;
    if (!confirm(`Delete category "${cat.name}"?`)) return;
    this.sellerCategoryService.deleteCategory(cat.id).subscribe({
      next: () => {
        this.categories = this.categories.filter(c => c.id !== cat.id);
      },
      error: err => {
        this.listError = err.error?.error || 'Failed to delete category.';
      }
    });
  }
}
