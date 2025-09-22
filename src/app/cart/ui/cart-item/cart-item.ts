import { Component, input } from '@angular/core';
import { ProductItemCart } from '../../../shared/interfaces/product.interface';

@Component({
  selector: 'app-cart-item',
  imports: [],
  templateUrl: './cart-item.html',
  styleUrl: './cart-item.scss'
})
export class CartItem {

  productCartItem = input.required<ProductItemCart>();
}
