import { Component, OnInit } from '@angular/core';
import { Invoice } from '../../core/models/billing-model';

@Component({
  selector: 'app-payment-pending',
  templateUrl: './payment-pending.component.html',
  styleUrl: './payment-pending.component.scss'
})
export class PaymentPendingComponent implements OnInit {
  // Mock ledger collection seeded directly from your historical logs
  pendingInvoices: Invoice[] = [
    {
      invoiceNumber: 'INV-2026-001',
      customerName: 'Suresh Graphics & Media',
      date: '2026-06-25',
      paymentStatus: 'Pending',
      subTotal: 25600,
      gstAmount: 4608,
      grandTotal: 30208,
      totalAgentCommission: 3200,
      items: [
        { productId: '1', productName: 'BLACK BACK', particular: 'new standy 6*3', height: 6, width: 3, qty: 16, totalArea: 288, rate: 1600, amount: 25600, agentRate: 1400, agentAmount: 22400, commissionEarned: 3200 }
      ]
    },
    {
      invoiceNumber: 'INV-2026-002',
      customerName: 'Alpha Ad Agency',
      date: '2026-06-28',
      paymentStatus: 'Pending',
      subTotal: 13680,
      gstAmount: 2462.4,
      grandTotal: 16142.4,
      totalAgentCommission: 1440,
      items: [
        { productId: '2', productName: 'VINAYAL + SUN BOARD 5MM', particular: 'with pesting', height: 4, width: 3, qty: 12, totalArea: 144, rate: 95, amount: 13680, agentRate: 85, agentAmount: 12240, commissionEarned: 1440 }
      ]
    }
  ];

  selectedInvoiceForPrint: Invoice | null = null;

  ngOnInit(): void {}

  markAsSettled(index: number): void {
    this.pendingInvoices.splice(index, 1);
    alert('Payment settlement successfully processed down to ledger accounts.');
  }

  openPrintPreview(invoice: Invoice): void {
    this.selectedInvoiceForPrint = invoice;
  }

  closePrintPreview(): void {
    this.selectedInvoiceForPrint = null;
  }

  triggerBrowserPrint(): void {
    window.print();
  }
}
