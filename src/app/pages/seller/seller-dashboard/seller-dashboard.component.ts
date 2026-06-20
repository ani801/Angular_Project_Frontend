import { Component, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { NgIf } from '@angular/common';
import { NavbarComponent } from '../../../components/navbar/navbar.component';
import { SellerAuthService } from '../../../services/seller-auth.service';
import { Seller } from '../../../models/seller.model';

@Component({
  selector: 'app-seller-dashboard',
  standalone: true,
  imports: [NgIf, RouterLink, NavbarComponent],
  template: `
    <app-navbar></app-navbar>
    <main class="dashboard-page">
      <h1>Seller Dashboard</h1>
      <p *ngIf="seller">Welcome back, <strong>{{ seller.name }}</strong>!</p>

      <nav class="dashboard-nav">
        <a routerLink="/seller/products">My Products</a>
        <a routerLink="/seller/products/new">Add Product</a>
        <a routerLink="/seller/categories">Manage Categories</a>
      </nav>

      <button (click)="logout()" class="btn-danger">Logout</button>
    </main>
  `
})
export class SellerDashboardComponent implements OnInit {
  seller: Seller | null = null;

  constructor(
    private sellerAuth: SellerAuthService,
    private router: Router
  ) {}

  // Loads the cached seller profile to greet them by name
  ngOnInit() {
    this.seller = this.sellerAuth.getCurrentSeller();
  }

  // Logs the seller out and redirects to the seller login page
  logout() {
    this.sellerAuth.logout().subscribe({
      next: () => this.router.navigate(['/seller/login']),
      error: () => this.router.navigate(['/seller/login'])
    });
  }
}
