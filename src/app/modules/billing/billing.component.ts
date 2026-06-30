import { Component, OnInit } from '@angular/core';
import { Product, InvoiceItem } from '../../core/models/billing-model';

@Component({
  selector: 'app-billing',
  templateUrl: './billing.component.html',
  styleUrl: './billing.component.scss'
})
export class BillingComponent implements OnInit {
  // Hardcoded references mirroring matching inventory states
  productsList: Product[] = [
    { id: '1', name: 'BLACK BACK', particular: 'Standard Flex', isDimensionBased: true, customerRate: 12, agentRate: 10 },
    { id: '2', name: 'VINAYAL + SUN BOARD', particular: '5 mm', isDimensionBased: true, customerRate: 95, agentRate: 85 },
    { id: '3', name: 'STAR', particular: 'new Standy 6*2.5', isDimensionBased: false, customerRate: 1600, agentRate: 1400 },
    { id: '4', name: 'CERTIFICATE', particular: 'Print run', isDimensionBased: false, customerRate: 14, agentRate: 10 },
    { id: '5', name: 'DELEVERY', particular: 'Logistics Fee', isDimensionBased: false, customerRate: 70, agentRate: 70 }
  ];

  // Active Working Session Invoice Meta Context
  customerName = '';
  invoiceDate = new Date().toISOString().split('T')[0];
  currentInvoiceItems: InvoiceItem[] = [];

  // Active Form Entry Item Context
  selectedProduct: Product | null = null;
  height = 0;
  width = 0;
  qty = 1;

  grandTotal = 0;
  totalCommissions = 0;

  ngOnInit(): void { }

  onProductSelect(): void {
    if (!this.selectedProduct) return;
    // Reset properties based on product layout configuration rules
    if (!this.selectedProduct.isDimensionBased) {
      this.height = 0;
      this.width = 0;
    }
  }

  addItemToInvoice(): void {
    if (!this.selectedProduct) return;

    let computedArea = this.qty; // Fallback unit value
    if (this.selectedProduct.isDimensionBased) {
      computedArea = this.height * this.width * this.qty;
    }

    const customerAmount = computedArea * this.selectedProduct.customerRate;
    const agentExpectedAmount = computedArea * this.selectedProduct.agentRate;
    const totalCommissionMargin = customerAmount - agentExpectedAmount;

    const item: InvoiceItem = {
      productId: this.selectedProduct.id,
      productName: this.selectedProduct.name,
      particular: this.selectedProduct.particular || '',
      height: this.height,
      width: this.width,
      qty: this.qty,
      totalArea: computedArea,
      rate: this.selectedProduct.customerRate,
      amount: customerAmount,
      agentRate: this.selectedProduct.agentRate,
      agentAmount: agentExpectedAmount,
      commissionEarned: totalCommissionMargin
    };

    this.currentInvoiceItems.push(item);
    this.updateInvoiceTotals();
    this.resetItemForm();
  }

  removeItem(index: number): void {
    this.currentInvoiceItems.splice(index, 1);
    this.updateInvoiceTotals();
  }

  updateInvoiceTotals(): void {
    this.grandTotal = this.currentInvoiceItems.reduce((acc, curr) => acc + curr.amount, 0);
    this.totalCommissions = this.currentInvoiceItems.reduce((acc, curr) => acc + curr.commissionEarned, 0);
  }

  resetItemForm(): void {
    this.selectedProduct = null;
    this.height = 0;
    this.width = 0;
    this.qty = 1;
  }

  saveFullOrder(): void {
    if (!this.customerName || this.currentInvoiceItems.length === 0) return;

    alert(`Invoice Successfully Saved for ${this.customerName}! Grand Total: ₹${this.grandTotal}`);
    // Clear out session memory structures
    this.customerName = '';
    this.currentInvoiceItems = [];
    this.grandTotal = 0;
    this.totalCommissions = 0;
  }
}
