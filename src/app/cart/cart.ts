import { Component, inject } from '@angular/core';
import { CartItem } from './ui/cart-item/cart-item';
import { CartStateService } from '../shared/data-access/cart-state.service';
import { ProductItemCart } from '../shared/interfaces/product.interface';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-cart',
  imports: [CartItem, CurrencyPipe],
  templateUrl: './cart.html',
  styles: ``
})
export default class Cart {

  state = inject(CartStateService).state;

  onRemove(productId: number){
    this.state.remove(productId);
  }


  onIncrease(product: ProductItemCart){
    this.state.updateQuantity({
      product: product.product,
      quantity: product.quantity + 1 });
  }

  onDecrease(product: ProductItemCart){
    this.state.updateQuantity({
      ...product,
      quantity: product.quantity - 1 });
  }

}
