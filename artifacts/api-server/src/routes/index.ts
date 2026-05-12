import { Router, type IRouter } from "express";
import healthRouter from "./health";
import quotesRouter from "./quotes";
import inquiriesRouter from "./inquiries";
import trackingRouter from "./tracking";
import statsRouter from "./stats";
import servicesRouter from "./services";
import suppliersRouter from "./suppliers";
import productsRouter from "./products";
import blogRouter from "./blog";
import clientsRouter from "./clients";
import adminRouter from "./admin";
import currencyRouter from "./currency";
import openaiRouter from "./openai";

const router: IRouter = Router();

router.use(healthRouter);
router.use(quotesRouter);
router.use(inquiriesRouter);
router.use(trackingRouter);
router.use(statsRouter);
router.use(servicesRouter);
router.use(suppliersRouter);
router.use(productsRouter);
router.use(blogRouter);
router.use(clientsRouter);
router.use(adminRouter);
router.use(currencyRouter);
router.use(openaiRouter);

export default router;
