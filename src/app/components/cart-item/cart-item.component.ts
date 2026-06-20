import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { CartItem } from '../../models/cart.model';

@Component({
  selector: 'app-cart-item',
  standalone: true,
  imports: [CurrencyPipe],
  templateUrl: './cart-item.component.html'
})
export class CartItemComponent {
  @Input() item!: CartItem;
  @Output() quantityChange = new EventEmitter<{ id: number; quantity: number }>();
  @Output() remove = new EventEmitter<number>();

  // Decreases quantity by one, but never below 1 (use remove to drop the item entirely)
  decrease() {
    if (this.item.quantity > 1) {
      this.quantityChange.emit({ id: this.item.id, quantity: this.item.quantity - 1 });
    }
  }

  // Increases quantity by one
  increase() {
    this.quantityChange.emit({ id: this.item.id, quantity: this.item.quantity + 1 });
  }

  // Emits a request to remove this item from the cart
  onRemove() {
    this.remove.emit(this.item.id);
  }
}
