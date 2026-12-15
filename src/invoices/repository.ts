import type { Invoice } from "./invoice";

const invoices: Invoice[] = [
  {
    id: "INV-001",
    tenantId: "acme",
    customer: "Somchai",
    items: [{ description: "Hosting", quantity: 2, unitPrice: 50000 }],
    discount: 10000,
    status: "paid",
  },
  {
    id: "INV-001",
    tenantId: "globex",
    customer: "Suda",
    items: [{ description: "Support", quantity: 1, unitPrice: 120000 }],
    discount: 0,
    status: "unpaid",
  },
];

export function findInvoice(tenantId: string, id: string): Invoice | undefined {
  return invoices.find((i) => i.tenantId === tenantId && i.id === id);
}
