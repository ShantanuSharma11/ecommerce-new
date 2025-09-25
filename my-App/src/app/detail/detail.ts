import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
@Component({
  selector: 'app-detail',
  imports: [CommonModule],
  templateUrl: './detail.html',
  styleUrl: './detail.css'
})
export class Detail {
productId: string | null = null;
product: any;

  constructor(private route: ActivatedRoute ,
     private router: Router
  ) {}

  ngOnInit() {
    this.productId = String(this.route.snapshot.paramMap.get('id'));

    // Replace this with actual service call
    this.product = this.getProductById(this.productId);
  }    
  getProductById(id: String) {
    const mockProducts = [
      {
    "id": "P001",
    "name": "Wireless Bluetooth Headphones",
    "category": "Electronics",
    "description": "High-quality wireless headphones with noise cancellation and 20-hour battery life.",
    "price": 59.99,
    "currency": "USD",
    "image": "https://cdn.shopify.com/s/files/1/0057/8938/4802/files/Rockerz_650_pp_renders_main_banner.124.png?v=1740735495",
    "stock": 120,
    "rating": 4.5,
    "brand": "SoundMax",
    "variants": ["Black", "White", "Blue"],
    "tags": ["headphones", "wireless", "bluetooth", "audio"],
    "quantity": 1
  },
  {
    "id": "P002",
    "name": "Men's Casual Leather Wallet",
    "category": "Fashion",
    "description": "Genuine leather wallet with 8 card slots and coin pocket.",
    "price": 24.50,
    "currency": "USD",
    "image": "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcQ06v4zgJn-rsTfpMOxgqcyyl7J0aDun1QiExT-Io5MLTY8YNX4CvcAKTwKSc5tPhC5lLEYKsSePRsxZhU-IIS7-zEfqKcUp8_LsW-013mh",
    "stock": 300,
    "rating": 4.2,
    "brand": "UrbanStyle",
    "variants": ["Brown", "Black"],
    "tags": ["wallet", "leather", "men", "accessories"],
    "quantity": 1
    
  },
  {
    "id": "P003",
    "name": "Stainless Steel Water Bottle - 1L",
    "category": "Home & Kitchen",
    "description": "Leak-proof, BPA-free stainless steel bottle ideal for travel, gym, and school.",
    "price": 15.99,
    "currency": "USD",
    "image": "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcT_N3FlSvrrc_zFqgG3yq6wWd4jZsnIzj7VII60NDz03P5kZW7NVKaidF8YinjfEEeM1LrgM4rRrz-H2fwQ2SM5OTKW54vpaN5Gkqwl4so_3I6zvBXeUUBsbQ",
    "stock": 500,
    "rating": 4.7,
    "brand": "EcoBottle",
    "variants": ["Silver", "Black", "Blue"],
    "tags": ["water bottle", "eco-friendly", "bottle", "kitchen"],
     "quantity": 1
  },
  {
    "id": "P004",
    "name": "4K Ultra HD Smart LED TV - 50 inch",
    "category": "Electronics",
    "description": "Smart TV with built-in streaming apps, 4K resolution, and HDMI/USB ports.",
    "price": 389.00,
    "currency": "USD",
    "image": "https://www.livemint.com/lm-img/img/2023/12/15/600x338/60_inch_smart_tv_1702631917864_1702631932459.jpg",
    "stock": 45,
    "rating": 4.6,
    "brand": "VisionTech",
    "variants": ["50 inch", "55 inch", "65 inch"],
    "tags": ["smart tv", "4K", "electronics", "television"],
     "quantity": 1
  },
  {
    "id": "P005",
    "name": "Women's Running Shoes",
    "category": "Footwear",
    "description": "Comfortable and lightweight shoes designed for performance running.",
    "price": 69.95,
    "currency": "USD",
    "image": "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcR7wDEx7FeYrUNgCq8bN-w9GDlXKpfJl2SweX6jLSE3gf-T6jb3vc-vrxYmAZm4h297_BaZlnIL1ZoKFKQRR3fVPuxbNCXP1wYs5zi4Vjd4n6qDqoB0iPaHrSfPsnkUCx4IsaIaimg&usqp=CAc",
    "stock": 250,
    "rating": 4.3,
    "brand": "RunFit",
    "variants": ["6", "7", "8", "9", "10"], 
    "tags": ["shoes", "women", "running", "fitness"],
     "quantity": 1
  }
    ];

    return mockProducts.find(p => p.id === id);
  }
  goback()
  {
    this.router.navigate(['/product']);
  }
   cart: any[] = [];

addcart(product: any) {
  // Step 1: Purana cart localStorage se nikalo
  const storedCart = localStorage.getItem("cart");
  this.cart = storedCart ? JSON.parse(storedCart) : [];

  // Step 2: Check karo product already hai ya nahi
  const exists = this.cart.find((p) => p.id === product.id);

  if (!exists) {
    this.cart.push(product);
    console.log("Product added successfully");
  } else {
    console.log("Product already in cart");
  }

  // Step 3: Updated cart ko save karo
  localStorage.setItem("cart", JSON.stringify(this.cart));

  console.log(this.cart);
}

}
