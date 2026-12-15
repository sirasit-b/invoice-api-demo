import assert from "node:assert/strict";
import { test } from "node:test";
import { calculateTotals } from "../src/billing/total";
import { findInvoice } from "../src/invoices/repository";

test("applies the discount before VAT", () => {
  const totals = calculateTotals(findInvoice("acme", "INV-001")!);
  assert.deepEqual(totals, { subtotal: 100000, discount: 10000, vat: 6300, total: 96300 });
});

test("caps the combined discount at the subtotal before calculating VAT", () => {
  const invoice = {
    ...findInvoice("acme", "INV-001")!,
    items: [{ description: "Hosting", quantity: 1, unitPrice: 100011 }],
    discount: 999999,
  };
  assert.deepEqual(calculateTotals(invoice), { subtotal: 100011, discount: 100011, vat: 0, total: 0 });
});

test("rounds the bulk discount to satang", () => {
  const invoice = {
    ...findInvoice("acme", "INV-001")!,
    items: [{ description: "Hosting", quantity: 1, unitPrice: 100011 }],
    discount: 0,
  };
  assert.equal(calculateTotals(invoice).discount, 5001);
});
