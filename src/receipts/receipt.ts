import { calculateTotals } from "../billing/total";
import type { Invoice } from "../invoices/invoice";

const baht = (satang: number) => (satang / 100).toFixed(2);

export function renderReceipt(invoice: Invoice): string {
  const totals = calculateTotals(invoice);
  return [
    `Receipt ${invoice.id}`,
    `Customer: ${invoice.customer}`,
    ...invoice.items.map((i) => `${i.description} x${i.quantity}  ${baht(i.quantity * i.unitPrice)}`),
    `Discount: -${baht(totals.discount)}`,
    `VAT: ${baht(totals.vat)}`,
    `Status: ${invoice.isPaid ? "PAID" : "UNPAID"}`,
    `Total: ${baht(totals.total)} THB`,
  ].join("\n");
}
