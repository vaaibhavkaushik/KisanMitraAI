import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, timestamp, boolean, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: text("email").notNull().unique(),
  name: text("name").notNull(),
  firebaseUid: text("firebase_uid").notNull().unique(),
  phone: text("phone"),
  location: text("location"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const cropListings = pgTable("crop_listings", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  sellerId: varchar("seller_id").references(() => users.id).notNull(),
  cropName: text("crop_name").notNull(),
  category: text("category").notNull(),
  quantity: integer("quantity").notNull(),
  unit: text("unit").notNull().default("kg"),
  pricePerUnit: integer("price_per_unit").notNull(),
  description: text("description"),
  location: text("location").notNull(),
  contactNumber: text("contact_number").notNull(),
  imageUrl: text("image_url"),
  isAvailable: boolean("is_available").default(true),
  createdAt: timestamp("created_at").defaultNow(),
});

export const diseaseAnalyses = pgTable("disease_analyses", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id).notNull(),
  imageUrl: text("image_url").notNull(),
  detectedDisease: text("detected_disease"),
  confidence: integer("confidence"),
  treatment: jsonb("treatment"),
  prevention: jsonb("prevention"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const priceAlerts = pgTable("price_alerts", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id).notNull(),
  cropName: text("crop_name").notNull(),
  targetPrice: integer("target_price").notNull(),
  location: text("location").notNull(),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true,
});

export const insertCropListingSchema = createInsertSchema(cropListings).omit({
  id: true,
  createdAt: true,
});

export const insertDiseaseAnalysisSchema = createInsertSchema(diseaseAnalyses).omit({
  id: true,
  createdAt: true,
});

export const insertPriceAlertSchema = createInsertSchema(priceAlerts).omit({
  id: true,
  createdAt: true,
});

export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;
export type CropListing = typeof cropListings.$inferSelect;
export type InsertCropListing = z.infer<typeof insertCropListingSchema>;
export type DiseaseAnalysis = typeof diseaseAnalyses.$inferSelect;
export type InsertDiseaseAnalysis = z.infer<typeof insertDiseaseAnalysisSchema>;
export type PriceAlert = typeof priceAlerts.$inferSelect;
export type InsertPriceAlert = z.infer<typeof insertPriceAlertSchema>;
