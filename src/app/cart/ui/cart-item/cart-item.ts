import { Component, input, output } from '@angular/core';
import { ProductItemCart } from '../../../shared/interfaces/product.interface';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-cart-item',
  imports: [CurrencyPipe],
  templateUrl: './cart-item.html',
  styleUrl: './cart-item.scss'
})
export class CartItem {

  productCartItem = input.required<ProductItemCart>();

  // eslint-disable-next-line @angular-eslint/no-output-on-prefix
  onRemove = output<number>();

  // eslint-disable-next-line @angular-eslint/no-output-on-prefix
  onIncrease = output<ProductItemCart>();

  // eslint-disable-next-line @angular-eslint/no-output-on-prefix
  onDecrease = output<ProductItemCart>();
}
