import { Router, type IRouter } from "express";
import { db, shipmentsTable } from "@workspace/db";
import { eq } from "drizzle-orm";

const router: IRouter = Router();

router.get("/tracking/:trackingNumber", async (req, res): Promise<void> => {
  const raw = Array.isArray(req.params.trackingNumber)
    ? req.params.trackingNumber[0]
    : req.params.trackingNumber;

  const [shipment] = await db
    .select()
    .from(shipmentsTable)
    .where(eq(shipmentsTable.trackingNumber, raw));

  if (!shipment) {
    res.status(404).json({ error: "Tracking number not found" });
    return;
  }

  res.json({
    trackingNumber: shipment.trackingNumber,
    product: shipment.product,
    status: shipment.status,
    currentLocation: shipment.currentLocation,
    origin: shipment.origin,
    destination: shipment.destination,
    estimatedDelivery: shipment.estimatedDelivery,
    events: shipment.events,
  });
});

export default router;
