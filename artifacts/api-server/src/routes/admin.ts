import { Router, type IRouter } from "express";
import { db, quotesTable, inquiriesTable, shipmentsTable, suppliersTable, clientsTable, blogPostsTable } from "@workspace/db";
import { eq, count, ne } from "drizzle-orm";

const router: IRouter = Router();

router.get("/stats/admin", async (_req, res): Promise<void> => {
  const [totalQuotes] = await db.select({ count: count() }).from(quotesTable);
  const [pendingQuotes] = await db.select({ count: count() }).from(quotesTable).where(eq(quotesTable.status, "pending"));
  const [totalInquiries] = await db.select({ count: count() }).from(inquiriesTable);
  const [newInquiries] = await db.select({ count: count() }).from(inquiriesTable).where(eq(inquiriesTable.status, "new"));
  const [totalShipments] = await db.select({ count: count() }).from(shipmentsTable);
  const [activeShipments] = await db.select({ count: count() }).from(shipmentsTable).where(ne(shipmentsTable.status, "delivered"));
  const [totalSuppliers] = await db.select({ count: count() }).from(suppliersTable);
  const [totalClients] = await db.select({ count: count() }).from(clientsTable);
  const [totalBlogPosts] = await db.select({ count: count() }).from(blogPostsTable);

  res.json({
    totalQuotes: Number(totalQuotes.count),
    pendingQuotes: Number(pendingQuotes.count),
    totalInquiries: Number(totalInquiries.count),
    newInquiries: Number(newInquiries.count),
    totalShipments: Number(totalShipments.count),
    activeShipments: Number(activeShipments.count),
    totalSuppliers: Number(totalSuppliers.count),
    totalClients: Number(totalClients.count),
    totalBlogPosts: Number(totalBlogPosts.count),
  });
});

export default router;
