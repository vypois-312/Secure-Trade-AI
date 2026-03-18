import { pgTable, serial, integer, text, boolean, numeric, timestamp, json } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";
import { usersTable } from "./users";

export const brokerProfilesTable = pgTable("broker_profiles", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull().references(() => usersTable.id),
  firm: text("firm").notNull(),
  certificationNumber: text("certification_number").notNull(),
  specialization: json("specialization").notNull().default([]),
  rating: numeric("rating", { precision: 3, scale: 2 }).notNull().default("0"),
  totalFollowers: integer("total_followers").notNull().default(0),
  successRate: numeric("success_rate", { precision: 5, scale: 2 }).notNull().default("0"),
  isVerified: boolean("is_verified").notNull().default(false),
  bio: text("bio").notNull().default(""),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const chatRoomsTable = pgTable("chat_rooms", {
  id: serial("id").primaryKey(),
  brokerId: integer("broker_id").notNull().references(() => brokerProfilesTable.id),
  name: text("name").notNull(),
  description: text("description").notNull(),
  monthlyFee: numeric("monthly_fee", { precision: 8, scale: 2 }).notNull(),
  memberCount: integer("member_count").notNull().default(0),
  isLiveNow: boolean("is_live_now").notNull().default(false),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const chatRoomMembersTable = pgTable("chat_room_members", {
  id: serial("id").primaryKey(),
  roomId: integer("room_id").notNull().references(() => chatRoomsTable.id),
  userId: integer("user_id").notNull().references(() => usersTable.id),
  joinedAt: timestamp("joined_at").notNull().defaultNow(),
  expiresAt: timestamp("expires_at"),
});

export const chatMessagesTable = pgTable("chat_messages", {
  id: serial("id").primaryKey(),
  roomId: integer("room_id").notNull().references(() => chatRoomsTable.id),
  authorId: integer("author_id").notNull().references(() => usersTable.id),
  content: text("content").notNull(),
  ticker: text("ticker"),
  attachedChart: boolean("attached_chart").notNull().default(false),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const insertBrokerProfileSchema = createInsertSchema(brokerProfilesTable).omit({ id: true, createdAt: true });
export type InsertBrokerProfile = z.infer<typeof insertBrokerProfileSchema>;
export type BrokerProfile = typeof brokerProfilesTable.$inferSelect;
