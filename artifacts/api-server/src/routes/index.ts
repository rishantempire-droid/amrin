import { Router, type IRouter } from "express";
import healthRouter from "./health";
import quotesRouter from "./quotes";
import inquiriesRouter from "./inquiries";
import trackingRouter from "./tracking";
import statsRouter from "./stats";
import servicesRouter from "./services";

const router: IRouter = Router();

router.use(healthRouter);
router.use(quotesRouter);
router.use(inquiriesRouter);
router.use(trackingRouter);
router.use(statsRouter);
router.use(servicesRouter);

export default router;
