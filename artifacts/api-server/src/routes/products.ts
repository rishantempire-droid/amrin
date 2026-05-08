import { Router, type IRouter } from "express";
import { db, productsTable } from "@workspace/db";
import { CreateProductBody } from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/products", async (_req, res): Promise<void> => {
  const products = await db.select().from(productsTable).orderBy(productsTable.createdAt);
  res.json(products.map(p => ({
    ...p,
    unitPrice: p.unitPrice != null ? Number(p.unitPrice) : undefined,
  })));
});

router.post("/products", async (req, res): Promise<void> => {
  const parsed = CreateProductBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const [product] = await db.insert(productsTable).values({
    name: parsed.data.name,
    category: parsed.data.category,
    description: parsed.data.description ?? null,
    moq: parsed.data.moq ?? 1,
    unitPrice: parsed.data.unitPrice != null ? String(parsed.data.unitPrice) : null,
    currency: parsed.data.currency ?? "USD",
    supplierId: parsed.data.supplierId ?? null,
    originCity: parsed.data.originCity ?? null,
    leadTimeDays: parsed.data.leadTimeDays ?? null,
    status: "active",
  }).returning();
  req.log.info({ productId: product.id }, "Product created");
  res.status(201).json({ ...product, unitPrice: product.unitPrice != null ? Number(product.unitPrice) : undefined });
});

export default router;
