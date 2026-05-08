import { Router, type IRouter } from "express";
import { db, shipmentsTable } from "@workspace/db";
import { eq, desc, ne } from "drizzle-orm";
import { CreateShipmentBody, UpdateShipmentStatusBody } from "@workspace/api-zod";

const router: IRouter = Router();

function serializeShipment(s: typeof shipmentsTable.$inferSelect) {
  return {
    trackingNumber: s.trackingNumber,
    product: s.product,
    status: s.status,
    currentLocation: s.currentLocation,
    origin: s.origin,
    destination: s.destination,
    estimatedDelivery: s.estimatedDelivery,
    events: s.events,
  };
}

router.get("/tracking/:trackingNumber", async (req, res): Promise<void> => {
  const raw = Array.isArray(req.params.trackingNumber) ? req.params.trackingNumber[0] : req.params.trackingNumber;
  const [shipment] = await db.select().from(shipmentsTable).where(eq(shipmentsTable.trackingNumber, raw));
  if (!shipment) {
    res.status(404).json({ error: "Tracking number not found" });
    return;
  }
  res.json(serializeShipment(shipment));
});

router.get("/shipments", async (_req, res): Promise<void> => {
  const shipments = await db.select().from(shipmentsTable).orderBy(desc(shipmentsTable.createdAt));
  res.json(shipments.map(serializeShipment));
});

router.post("/shipments", async (req, res): Promise<void> => {
  const parsed = CreateShipmentBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const [shipment] = await db.insert(shipmentsTable).values({
    trackingNumber: parsed.data.trackingNumber,
    product: parsed.data.product,
    origin: parsed.data.origin,
    destination: parsed.data.destination,
    currentLocation: parsed.data.origin,
    status: "order_placed",
    estimatedDelivery: new Date(parsed.data.estimatedDelivery),
    events: [{
      timestamp: new Date().toISOString(),
      location: parsed.data.origin,
      description: "Shipment order placed and confirmed",
      completed: true,
    }],
  }).returning();
  req.log.info({ trackingNumber: shipment.trackingNumber }, "Shipment created");
  res.status(201).json(serializeShipment(shipment));
});

router.patch("/shipments/:trackingNumber/status", async (req, res): Promise<void> => {
  const raw = Array.isArray(req.params.trackingNumber) ? req.params.trackingNumber[0] : req.params.trackingNumber;
  const parsed = UpdateShipmentStatusBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const [existing] = await db.select().from(shipmentsTable).where(eq(shipmentsTable.trackingNumber, raw));
  if (!existing) {
    res.status(404).json({ error: "Shipment not found" });
    return;
  }
  const existingEvents = Array.isArray(existing.events) ? existing.events as object[] : [];
  const newEvent = {
    timestamp: new Date().toISOString(),
    location: parsed.data.currentLocation,
    description: parsed.data.note ?? `Status updated to ${parsed.data.status}`,
    completed: true,
  };
  const [shipment] = await db.update(shipmentsTable)
    .set({ status: parsed.data.status, currentLocation: parsed.data.currentLocation, events: [...existingEvents, newEvent] })
    .where(eq(shipmentsTable.trackingNumber, raw))
    .returning();
  res.json(serializeShipment(shipment));
});

export default router;
