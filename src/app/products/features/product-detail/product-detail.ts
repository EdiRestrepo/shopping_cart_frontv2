import { Component, effect, inject, input } from '@angular/core';
import { ProductsDetailStateService } from '../../data/product.detail-state.service';
import { CartStateService } from '../../../shared/data-access/cart-state.service';


@Component({
  selector: 'app-product-detail',
  imports: [],
  templateUrl: './product-detail.html',
  providers: [ProductsDetailStateService]
})
export default class ProductDetail {

  productDetailState = inject(ProductsDetailStateService).state;
  id = input.required<string>();
  cartState = inject(CartStateService).state;

  constructor(){
    effect(() => {
      console.log(this.id());
      this.productDetailState.getById(this.id());
    });
  }

  addToCart(){
    this.cartState.add({
      product: this.productDetailState.product()!, quantity: 1 });
  }
}
