import { Component, OnInit } from '@angular/core';
import { Product } from '../../core/models/billing-model';

@Component({
  selector: 'app-products',
  templateUrl: './products.component.html',
  styleUrl: './products.component.scss'
})
export class ProductsComponent implements OnInit {
  // In-memory array seeded directly from your provided image
  products: Product[] = [
    { id: '1', name: 'BLACK BACK', particular: 'Standard Flex', isDimensionBased: true, customerRate: 12, agentRate: 10 },
    { id: '2', name: 'VINAYAL + SUN BOARD', particular: '5 mm', isDimensionBased: true, customerRate: 95, agentRate: 85 },
    { id: '3', name: 'STAR', particular: 'new Standy 6*2.5', isDimensionBased: false, customerRate: 1600, agentRate: 1400 },
    { id: '4', name: 'CERTIFICATE', particular: 'Print run', isDimensionBased: false, customerRate: 14, agentRate: 10 },
    { id: '5', name: 'DELEVERY', particular: 'Logistics Fee', isDimensionBased: false, customerRate: 70, agentRate: 70 }
  ];

  // Form Binding Object
  newProduct: Partial<Product> = { isDimensionBased: true };

  ngOnInit(): void {}

  onAddProduct(): void {
    if(!this.newProduct.name || this.newProduct.customerRate === undefined) return;

    const entry: Product = {
      id: (this.products.length + 1).toString(),
      name: this.newProduct.name.toUpperCase(),
      particular: this.newProduct.particular || '',
      isDimensionBased: !!this.newProduct.isDimensionBased,
      customerRate: this.newProduct.customerRate,
      agentRate: this.newProduct.agentRate || this.newProduct.customerRate
    };

    this.products.push(entry);
    this.newProduct = { isDimensionBased: true }; // reset form fields
  }
}