import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NavbarComponent } from '../../components/navbar/navbar.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, NavbarComponent],
  template: `
    <app-navbar></app-navbar>
    <main class="home">
      <h1>Inventory Marketplace</h1>
      <p>Browse products from verified sellers. Create an account to start shopping.</p>
      <a routerLink="/products" class="btn-primary">Browse Products</a>
    </main>
  `
})
// Public landing page — no logic, just links into the products catalog
export class HomeComponent {}
