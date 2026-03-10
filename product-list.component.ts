import { Component, OnInit } from '@angular/core';
import { ProductService, Product } from '../../services/product.service';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.scss']
})
export class ProductListComponent implements OnInit { // וודא שכתוב כאן List!
  products$!: Observable<Product[]>;

  constructor(private productService: ProductService) { }

  ngOnInit(): void {
    this.products$ = this.productService.products$;
  }

  onSortByPrice() {
    this.productService.sortByPrice();
  }

  handleCartUpdate(product: Product) {
    alert(`Added to cart: ${product.name}`);
  }
  // הפונקציה שתופסת את האירוע ומציגה הודעה באנגלית
onItemAdded(name: string) {
  alert('Great choice! You added ' + name + ' to your cart');
}
}