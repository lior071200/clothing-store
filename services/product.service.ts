import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  imageUrl: string;
}

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private initialProducts: Product[] = [
    { id: 1, name: 'CK Classic White Tee', price: 189, category: 'Men', imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRC1TjC7BJjPi0e11W6FfJCuGnIWRkhO667-Q&s' },
    { id: 2, name: "Levi's 501 Original Jeans", price: 399, category: 'Men', imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQw4IU4V5JViRV35TcWhuPJ_PVp8Sb3aR1J6Q&s' },
    { id: 3, name: 'CK Summer Silk Dress', price: 550, category: 'Women', imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQkG-yyOxZ0OwGvGm02PHP9WP4_a-678-fZqA&s' },
    { id: 4, name: 'Diesel Leather Biker Jacket', price: 1200, category: 'Men', imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRt5yctVqJSdtjuy8LQAYVMcjia8EDwbVHOew&s' },
    { id: 5, name: 'Nike Sport Tech Hoodie', price: 320, category: 'Women', imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRMjE0MHeIGkVHwrE7SMBw5j7A1AsxbZCDmfw&s' },
    { id: 6, name: 'Tommy Hilfiger Denim Skirt', price: 280, category: 'Women', imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSd_ZD50WYtYbHgBP-A89mqBNEDyjZ3rpX6rw&s' },
    { id: 7, name: 'Adidas Ultraboost Sneakers', price: 650, category: 'Kids', imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSZkEUvVLmXsNGPuda4fkfUiw81tExxErSpqA&s' },
    { id: 8, name: 'CK Monogram Scarf', price: 220, category: 'Accessories', imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_Nsti1t_GMADZDGcfWGrFlLCOStdZjLIdAg&s' },
    { id: 9, name: 'Polo Ralph Lauren Socks Set', price: 95, category: 'Accessories', imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRNU0hsT0NlwKaQWz4b6IGYndkxJOFx3nfKQQ&s' },
    { id: 10, name: 'Hugo Boss Cotton Trousers', price: 450, category: 'Men', imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTx_HZqq1j2-n-OwLAC2zhNkT7wTuPBeiQV0Q&s' }
];

  private productsSubject = new BehaviorSubject<Product[]>(this.initialProducts);
  products$ = this.productsSubject.asObservable();

  constructor() { }

  sortByPrice() {
    const sorted = [...this.productsSubject.value].sort((a, b) => a.price - b.price);
    this.productsSubject.next(sorted);
  }

  searchProducts(term: string) {
    const filtered = this.initialProducts.filter(p => 
      p.name.toLowerCase().includes(term.toLowerCase())
    );
    this.productsSubject.next(filtered);
  }

  // פונקציה נוספת שתעזור לך עם דרישת ה"מיתוגים/סינונים"
  filterByCategory(category: string) {
    if (category === 'All') {
      this.productsSubject.next(this.initialProducts);
    } else {
      const filtered = this.initialProducts.filter(p => p.category === category);
      this.productsSubject.next(filtered);
    }
  }
}

