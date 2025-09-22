import { Component, effect, inject, input } from '@angular/core';
import { ProductsDetailStateService } from '../../data/product.detail-state.service';


@Component({
  selector: 'app-product-detail',
  imports: [],
  templateUrl: './product-detail.html',
  providers: [ProductsDetailStateService]
})
export default class ProductDetail {

  productDetailState = inject(ProductsDetailStateService).state;
  id = input.required<string>();

  constructor(){
    effect(() => {
      console.log(this.id());
      this.productDetailState.getById(this.id());
    });
  }

}
