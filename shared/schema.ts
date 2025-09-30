import { sql } from "drizzle-orm";
import { pgTable, text, varchar, decimal, timestamp, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export type UserRole = "normal" | "reseller" | "api";
export type UserStatus = "active" | "suspended";
export type TransactionStatus = "success" | "pending" | "failed";
export type ServiceType = "airtime" | "data" | "tv" | "electricity" | "others";
export type PaymentMethod = "paystack" | "flutterwave" | "monnify" | "manual";
export type TicketStatus = "open" | "in_progress" | "resolved" | "closed";
