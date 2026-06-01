import { Component } from '@angular/core';
import { PRODUCTS } from '../../data/products';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-products',
  standalone: true,
  templateUrl: './products.html',
  styleUrl: './products.css'
})
export class ProductsComponent {

  products = PRODUCTS;

  constructor(
    public cartService: CartService
  ) {}

  addToCart(product: any) {

    this.cartService.addProduct(product);

  }

}
