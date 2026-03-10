import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Product } from '../../services/product.service';

@Component({
  selector: 'app-product-card',
  templateUrl: './product-card.component.html',
  styleUrls: ['./product-card.component.scss']
})
export class ProductCardComponent {
  // כאן אנחנו מגדירים את ה-product שהיה חסר
  @Input() product: any; 
  
  // כאן אנחנו מגדירים את ה-output
  @Output() addToCart = new EventEmitter<any>();
  // ה-Output שמוסיפים למעלה
@Output() productClicked = new EventEmitter<string>();

// התיקון לפונקציה הקיימת שלך (במקום onAdd)
// הפונקציה המאוחדת - עושה את שתי הפעולות יחד
onAdd() {
  // 1. שולח את המוצר המלא (בשביל ה-AddToCart המקורי שלך)
  this.addToCart.emit(this.product);
  
  // 2. שולח רק את שם המוצר (בשביל ההודעה הקופצת באנגלית)
  this.productClicked.emit(this.product.name);
}
}