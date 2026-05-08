import { Router, type IRouter } from "express";

const router: IRouter = Router();

router.get("/stats/overview", async (_req, res): Promise<void> => {
  res.json({
    countriesServed: 42,
    shipmentsDelivered: 15800,
    containersManaged: 4200,
    trustedSuppliers: 850,
    clientSatisfactionPercent: 98.6,
    yearsOfExperience: 12,
  });
});

export default router;
