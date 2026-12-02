import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Product, SupermarketService } from '../supermarket.service';

@Component({
  selector: 'app-supermarket-new',
  templateUrl: './supermarket-new.component.html',
  styleUrls: ['./supermarket-new.component.css']
})
export class SupermarketNewComponent {
  product: Product = new Product();

  constructor(private supermarketService: SupermarketService, private router: Router) { }

  add(): void {
    this.supermarketService.addProduct(this.product).subscribe(() => {
      this.router.navigate(['/supermarket']);
    });
  }

  return(): void {
    this.router.navigate(['/supermarket']);
  }
}
