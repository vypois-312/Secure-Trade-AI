import { pgTable, serial, integer, text, boolean, numeric, timestamp, pgEnum, json } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";
import { usersTable } from "./users";

export const recommendationTypeEnum = pgEnum("recommendation_type", ["stock", "etf"]);
export const riskLevelEnum = pgEnum("risk_level", ["low", "medium", "high"]);
export const recommendationStatusEnum = pgEnum("recommendation_status", ["upcoming", "active", "closed"]);

export const recommendationsTable = pgTable("recommendations", {
  id: serial("id").primaryKey(),
  type: recommendationTypeEnum("type").notNull(),
  hiddenCode: text("hidden_code").notNull(),
  description: text("description").notNull(),
  expectedReturn: numeric("expected_return", { precision: 5, scale: 2 }).notNull(),
  riskLevel: riskLevelEnum("risk_level").notNull(),
  insuranceFeePercent: numeric("insurance_fee_percent", { precision: 4, scale: 2 }).notNull().default("3"),
  minInvestment: numeric("min_investment", { precision: 10, scale: 2 }).notNull(),
  maxInvestment: numeric("max_investment", { precision: 10, scale: 2 }).notNull(),
  tradeDate: timestamp("trade_date").notNull(),
  isGuaranteed: boolean("is_guaranteed").notNull().default(true),
  aiConfidenceScore: numeric("ai_confidence_score", { precision: 4, scale: 2 }).notNull(),
  chartData: json("chart_data").notNull().default([]),
  sourceFirms: json("source_firms").notNull().default([]),
  status: recommendationStatusEnum("status").notNull().default("upcoming"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const investmentStatusEnum = pgEnum("investment_status", ["active", "completed", "insured"]);

export const investmentsTable = pgTable("investments", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull().references(() => usersTable.id),
  recommendationId: integer("recommendation_id").notNull().references(() => recommendationsTable.id),
  amount: numeric("amount", { precision: 12, scale: 2 }).notNull(),
  insuranceFee: numeric("insurance_fee", { precision: 10, scale: 2 }).notNull(),
  currentValue: numeric("current_value", { precision: 12, scale: 2 }).notNull(),
  status: investmentStatusEnum("status").notNull().default("active"),
  investedAt: timestamp("invested_at").notNull().defaultNow(),
});

export const insertRecommendationSchema = createInsertSchema(recommendationsTable).omit({ id: true, createdAt: true });
export type InsertRecommendation = z.infer<typeof insertRecommendationSchema>;
export type Recommendation = typeof recommendationsTable.$inferSelect;
