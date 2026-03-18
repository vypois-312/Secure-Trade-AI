import { pgTable, serial, text, boolean, numeric, integer, pgEnum } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const productCategoryEnum = pgEnum("product_category", ["ecommerce", "delivery", "edtech", "car", "real_estate"]);

export const affiliateProductsTable = pgTable("affiliate_products", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description").notNull(),
  price: numeric("price", { precision: 12, scale: 2 }).notNull(),
  imageUrl: text("image_url").notNull(),
  category: productCategoryEnum("category").notNull(),
  provider: text("provider").notNull(),
  providerLogo: text("provider_logo").notNull(),
  rating: numeric("rating", { precision: 3, scale: 2 }).notNull().default("0"),
  reviewCount: integer("review_count").notNull().default(0),
  affiliateUrl: text("affiliate_url").notNull(),
  isLoanEligible: boolean("is_loan_eligible").notNull().default(false),
});

export const insertAffiliateProductSchema = createInsertSchema(affiliateProductsTable).omit({ id: true });
export type InsertAffiliateProduct = z.infer<typeof insertAffiliateProductSchema>;
export type AffiliateProduct = typeof affiliateProductsTable.$inferSelect;
