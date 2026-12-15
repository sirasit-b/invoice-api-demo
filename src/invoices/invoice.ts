export type PaymentStatus = "unpaid" | "paid" | "refunded";

export interface LineItem {
  description: string;
  quantity: number;
  /** Price per unit in satang. */
  unitPrice: number;
}

export interface Invoice {
  id: string;
  tenantId: string;
  customer: string;
  items: LineItem[];
  /** Discount in satang. */
  discount: number;
  status: PaymentStatus;
}
