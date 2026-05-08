import { Router, type IRouter } from "express";
import { db, inquiriesTable } from "@workspace/db";
import { CreateInquiryBody } from "@workspace/api-zod";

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

export default router;
