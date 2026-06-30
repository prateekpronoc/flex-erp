export interface Product {
    id: string;
    name: string;          // e.g., 'BLACK BACK', 'VINAYAL', 'STAR'
    particular?: string;    // e.g., 'with pesting', '5mm sun board'
    isDimensionBased: boolean; // true = height*width*qty calculation, false = qty direct unit rate
    customerRate: number;   // Main baseline selling price
    agentRate: number;      // Wholesale / target baseline calculation for agent markup splits
}

export interface InvoiceItem {
    productId: string;
    productName: string;
    particular: string;
    height: number;
    width: number;
    qty: number;
    totalArea: number;
    rate: number;
    amount: number;
    agentRate: number;
    agentAmount: number;
    commissionEarned: number; // Formula: amount - agentAmount
}

export interface Invoice {
    invoiceNumber: string;
    customerName: string;
    date: string;
    items: InvoiceItem[];
    subTotal: number;
    gstAmount: number;    // 18% Standard GST for printing
    grandTotal: number;
    totalAgentCommission: number;
    paymentStatus: 'Pending' | 'Paid';
}