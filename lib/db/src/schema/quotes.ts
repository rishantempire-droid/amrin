import { pgTable, text, serial, timestamp, numeric, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const quotesTable = pgTable("quotes", {
  id: serial("id").primaryKey(),
  product: text("product").notNull(),
  quantity: numeric("quantity", { precision: 12, scale: 2 }).notNull(),
  originCountry: text("origin_country").notNull(),
  destinationCountry: text("destination_country").notNull(),
  weight: numeric("weight", { precision: 10, scale: 2 }),
  shippingMethod: text("shipping_method").notNull(),
  contactEmail: text("contact_email").notNull(),
  contactName: text("contact_name").notNull(),
  estimatedCost: numeric("estimated_cost", { precision: 12, scale: 2 }).notNull().default("0"),
  estimatedDays: integer("estimated_days").notNull().default(0),
  importDutyEstimate: numeric("import_duty_estimate", { precision: 12, scale: 2 }).notNull().default("0"),
  status: text("status").notNull().default("pending"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const insertQuoteSchema = createInsertSchema(quotesTable).omit({
  id: true,
  createdAt: true,
  estimatedCost: true,
  estimatedDays: true,
  importDutyEstimate: true,
  status: true,
});
export type InsertQuote = z.infer<typeof insertQuoteSchema>;
export type Quote = typeof quotesTable.$inferSelect;
