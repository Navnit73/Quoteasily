import { getTenant } from "@/server/tenant";
import { priceBookRepo } from "@/server/repositories/priceBook";
import { fromMinor } from "@/lib/money";

const cell = (v: unknown) => {
  const s = v == null ? "" : String(v);
  // Quote fields and neutralize spreadsheet formula injection.
  const safe = /^[=+\-@\t\r]/.test(s) ? `'${s}` : s;
  return /[",\n]/.test(safe) ? `"${safe.replace(/"/g, '""')}"` : safe;
};

export async function GET() {
  const t = await getTenant();
  const items = await priceBookRepo.all(t);
  const header = ["name", "description", "unit", "unitCost", "unitPrice", "taxable", "category", "sku"];
  const rows = items.map((i) => [i.name, i.description, i.unit, fromMinor(i.unitCost).toFixed(2), fromMinor(i.unitPrice).toFixed(2), i.taxable ? "yes" : "no", i.category, i.sku].map(cell).join(","));
  return new Response([header.join(","), ...rows].join("\n"), {
    headers: { "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": `attachment; filename="price-book.csv"` },
  });
}
