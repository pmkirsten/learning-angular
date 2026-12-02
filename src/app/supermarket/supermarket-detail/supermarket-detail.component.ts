import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Product, SupermarketService } from '../supermarket.service';

@Component({
  selector: 'app-supermarket-detail',
  templateUrl: './supermarket-detail.component.html',
  styleUrls: ['./supermarket-detail.component.css']
})
export class SupermarketDetailComponent implements OnInit {
  product: Product = new Product();

  constructor(
    private activeRoute: ActivatedRoute,
    private supermarketService: SupermarketService,
    private router: Router
  ) { }

  ngOnInit(): void {
    const id = Number(this.activeRoute.snapshot.paramMap.get('id'));
    this.supermarketService.getProduct(id).subscribe(product => this.product = product);
  }

  update(): void {
    this.supermarketService.updateProduct(this.product).subscribe(() => {
      this.router.navigate(['/supermarket']);
    });
  }

  return(): void {
    this.router.navigate(['/supermarket']);
  }
}
