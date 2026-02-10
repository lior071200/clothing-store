import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Product } from '../../services/product.service';

@Component({
  selector: 'app-product-card',
  templateUrl: './product-card.component.html',
  styleUrls: ['./product-card.component.scss']
})
export class ProductCardComponent {
  // כאן אנחנו מגדירים את ה-product שהיה חסר
  @Input() product!: Product; 
  
  // כאן אנחנו מגדירים את ה-output
  @Output() addToCart = new EventEmitter<Product>();

  // כאן אנחנו מגדירים את הפונקציה onAdd שהייתה חסרה
  onAdd() {
    this.addToCart.emit(this.product);
  }
}