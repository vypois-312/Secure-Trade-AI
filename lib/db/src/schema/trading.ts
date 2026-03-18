import { pgTable, serial, integer, text, boolean, numeric, timestamp, pgEnum } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";
import { usersTable } from "./users";

export const orderTypeEnum = pgEnum("order_type", ["buy", "sell"]);
export const orderModeEnum = pgEnum("order_mode", ["market", "limit"]);
export const orderStatusEnum = pgEnum("order_status", ["pending", "filled", "cancelled", "rejected"]);

export const tradingOrdersTable = pgTable("trading_orders", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull().references(() => usersTable.id),
  symbol: text("symbol").notNull(),
  orderType: orderTypeEnum("order_type").notNull(),
  orderMode: orderModeEnum("order_mode").notNull(),
  quantity: numeric("quantity", { precision: 12, scale: 4 }).notNull(),
  limitPrice: numeric("limit_price", { precision: 12, scale: 2 }),
  stopLoss: numeric("stop_loss", { precision: 12, scale: 2 }).notNull(),
  status: orderStatusEnum("status").notNull().default("pending"),
  filledPrice: numeric("filled_price", { precision: 12, scale: 2 }),
  totalValue: numeric("total_value", { precision: 14, scale: 2 }),
  brokerFirm: text("broker_firm").notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const watchlistTable = pgTable("watchlist", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull().references(() => usersTable.id),
  symbol: text("symbol").notNull(),
  addedAt: timestamp("added_at").notNull().defaultNow(),
});

export const insertTradingOrderSchema = createInsertSchema(tradingOrdersTable).omit({ id: true, createdAt: true, status: true });
export type InsertTradingOrder = z.infer<typeof insertTradingOrderSchema>;
export type TradingOrder = typeof tradingOrdersTable.$inferSelect;
