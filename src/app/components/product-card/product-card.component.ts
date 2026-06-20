import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgIf, CurrencyPipe } from '@angular/common';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [RouterLink, NgIf, CurrencyPipe],
  templateUrl: './product-card.component.html'
})
// Renders a single product preview tile — used in product grids on Home/Products pages
export class ProductCardComponent {
  @Input() product!: Product;
}
