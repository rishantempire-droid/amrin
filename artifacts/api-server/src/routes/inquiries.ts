import { Router, type IRouter } from "express";
import { db, inquiriesTable } from "@workspace/db";
import { eq, desc } from "drizzle-orm";
import { CreateInquiryBody, UpdateInquiryStatusBody } from "@workspace/api-zod";

const router: IRouter = Router();

router.post("/inquiries", async (req, res): Promise<void> => {
  const parsed = CreateInquiryBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const [inquiry] = await db.insert(inquiriesTable).values({
    name: parsed.data.name,
    email: parsed.data.email,
    phone: parsed.data.phone ?? null,
    company: parsed.data.company ?? null,
    service: parsed.data.service ?? null,
    message: parsed.data.message,
    budget: parsed.data.budget ?? null,
    status: "new",
  }).returning();
  req.log.info({ inquiryId: inquiry.id }, "Inquiry submitted");
  res.status(201).json(inquiry);
});

router.get("/inquiries", async (_req, res): Promise<void> => {
  const inquiries = await db.select().from(inquiriesTable).orderBy(desc(inquiriesTable.createdAt));
  res.json(inquiries);
});

router.patch("/inquiries/:id/status", async (req, res): Promise<void> => {
  const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const id = parseInt(raw, 10);
  const parsed = UpdateInquiryStatusBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const [inquiry] = await db.update(inquiriesTable).set({ status: parsed.data.status }).where(eq(inquiriesTable.id, id)).returning();
  if (!inquiry) {
    res.status(404).json({ error: "Inquiry not found" });
    return;
  }
  res.json(inquiry);
});

export default router;
