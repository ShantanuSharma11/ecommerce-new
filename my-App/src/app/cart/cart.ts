import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-cart',
  imports: [CommonModule],
  templateUrl: './cart.html',
  styleUrl: './cart.css'
})
export class Cart {
cart: any[] = [];

ngOnInit() {
  const storedCart = localStorage.getItem("cart");
  if (storedCart) {
    this.cart = JSON.parse(storedCart);
  }
}


getTotal(): number {
  
  let total = 0;
  for (let i = 0; i < this.cart.length; i++) {
    total =total+ this.cart[i].price*this.cart[i].quantity;  
  }
  return total;
}

removeitem(productId: String) {
  let cart = JSON.parse(localStorage.getItem('cart') || '[]');
  cart = cart.filter((item: any) => item.id !== productId);
  localStorage.setItem('cart', JSON.stringify(cart));
  this.cart = cart;
}

// Increase quantity
increaseQuantity(product: any) {
  product.quantity += 1;
  this.updateCart();
}

// Decrease quantity
decreaseQuantity(product: any) {
  if (product.quantity > 1) {
    product.quantity -= 1;
    this.updateCart();
  }
}

updateCart() {
  localStorage.setItem('cart', JSON.stringify(this.cart));
}

}
