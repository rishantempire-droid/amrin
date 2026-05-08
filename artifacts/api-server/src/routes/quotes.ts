import { Router, type IRouter } from "express";
import { db, quotesTable } from "@workspace/db";
import {
  CreateQuoteBody,
  HealthCheckResponse,
} from "@workspace/api-zod";
import { desc } from "drizzle-orm";

const router: IRouter = Router();

function estimateCost(quantity: number, weight: number | null, shippingMethod: string): { cost: number; days: number; duty: number } {
  const baseRates: Record<string, number> = { sea: 0.8, air: 4.5, express: 8.0 };
  const baseDays: Record<string, number> = { sea: 25, air: 7, express: 3 };
  const rate = baseRates[shippingMethod] ?? 1.5;
  const days = baseDays[shippingMethod] ?? 14;
  const effectiveWeight = weight ?? quantity * 0.5;
  const cost = Math.round(effectiveWeight * rate * 100 + quantity * 15) / 100;
  const duty = Math.round(cost * 0.185 * 100) / 100;
  return { cost, days, duty };
}

router.get("/quotes", async (req, res): Promise<void> => {
  const quotes = await db.select().from(quotesTable).orderBy(desc(quotesTable.createdAt));
  res.json(quotes.map(q => ({
    ...q,
    quantity: Number(q.quantity),
    weight: q.weight != null ? Number(q.weight) : undefined,
    estimatedCost: Number(q.estimatedCost),
    estimatedDays: q.estimatedDays,
    importDutyEstimate: Number(q.importDutyEstimate),
  })));
});

router.post("/quotes", async (req, res): Promise<void> => {
  const parsed = CreateQuoteBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const { product, quantity, originCountry, destinationCountry, weight, shippingMethod, contactEmail, contactName } = parsed.data;
  const { cost, days, duty } = estimateCost(quantity, weight ?? null, shippingMethod);

  const [quote] = await db.insert(quotesTable).values({
    product,
    quantity: String(quantity),
    originCountry,
    destinationCountry,
    weight: weight != null ? String(weight) : null,
    shippingMethod,
    contactEmail,
    contactName,
    estimatedCost: String(cost),
    estimatedDays: days,
    importDutyEstimate: String(duty),
    status: "pending",
  }).returning();

  req.log.info({ quoteId: quote.id }, "Quote created");

  res.status(201).json({
    ...quote,
    quantity: Number(quote.quantity),
    weight: quote.weight != null ? Number(quote.weight) : undefined,
    estimatedCost: Number(quote.estimatedCost),
    estimatedDays: quote.estimatedDays,
    importDutyEstimate: Number(quote.importDutyEstimate),
  });
});

export default router;
