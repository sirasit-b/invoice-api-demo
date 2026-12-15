import type { Invoice } from "../invoices/invoice";

const VAT_PERCENT = 7;

export interface Totals {
  subtotal: number;
  discount: number;
  vat: number;
  total: number;
}

/** All amounts are in satang. */
export function calculateTotals(invoice: Invoice): Totals {
  const subtotal = invoice.items.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0);
  const bulk = subtotal > 100000 ? Math.round(subtotal * 0.05) : 0;
  const discount = Math.min(invoice.discount + bulk, subtotal);
  const vat = Math.round(((subtotal - discount) * VAT_PERCENT) / 100);
  return { subtotal, discount, vat, total: subtotal - discount + vat };
}
