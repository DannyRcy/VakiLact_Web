import {
  Injectable,
  signal,
  computed,
  effect
} from '@angular/core';

import { Product } from '../models/product.model';
import { CartItem } from '../models/cart-item.model';

@Injectable({
  providedIn: 'root'
})
export class CartService {

  cart = signal<CartItem[]>([]);

  totalItems = computed(() =>
    this.cart().reduce(
      (total, item) => total + item.quantity,
      0
    )
  );

  totalPrice = computed(() =>
    this.cart().reduce(
      (total, item) =>
        total + (item.product.precio * item.quantity),
      0
    )
  );

  constructor() {

    const savedCart = localStorage.getItem('cart');

    if (savedCart) {

      this.cart.set(
        JSON.parse(savedCart)
      );

    }

    effect(() => {

      localStorage.setItem(
        'cart',
        JSON.stringify(this.cart())
      );

    });

  }

  addProduct(product: Product) {

    this.cart.update(items => {

      const existing = items.find(
        item => item.product.id === product.id
      );

      if (existing) {

        return items.map(item =>
          item.product.id === product.id
            ? {
                ...item,
                quantity: item.quantity + 1
              }
            : item
        );

      }

      return [
        ...items,
        {
          product,
          quantity: 1
        }
      ];

    });

  }

  increaseQuantity(id: number) {

    this.cart.update(items =>
      items.map(item =>
        item.product.id === id
          ? {
              ...item,
              quantity: item.quantity + 1
            }
          : item
      )
    );

  }

  decreaseQuantity(id: number) {

    this.cart.update(items =>
      items
        .map(item =>
          item.product.id === id
            ? {
                ...item,
                quantity: item.quantity - 1
              }
            : item
        )
        .filter(item => item.quantity > 0)
    );

  }

  removeProduct(id: number) {

    this.cart.update(items =>
      items.filter(item =>
        item.product.id !== id
      )
    );

  }

  clearCart() {

    this.cart.set([]);

  }
  
}