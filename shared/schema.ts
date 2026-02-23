import { pgTable, text, serial, integer, boolean, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";
import { relations } from "drizzle-orm";
import { users } from "./models/auth";

export * from "./models/auth";

export const products = pgTable("products", {
  id: text("id").primaryKey(), // Changed to text for Firebase/UUID compatibility
  name: text("name").notNull(),
  description: text("description").notNull(),
  price: integer("price").notNull(), // in cents
  imageUrl: text("image_url").notNull(),
  category: text("category").notNull(),
  available: boolean("available").default(true).notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const orders = pgTable("orders", {
  id: text("id").primaryKey(), // Changed to text
  userId: text("user_id").references(() => users.id).notNull(),
  status: text("status").notNull().default("pending"), // pending, completed, cancelled
  totalAmount: integer("total_amount").notNull(), // in cents
  createdAt: timestamp("created_at").defaultNow(),
});

export const orderItems = pgTable("order_items", {
  id: text("id").primaryKey(), // Changed to text
  orderId: text("order_id").references(() => orders.id).notNull(),
  productId: text("product_id").references(() => products.id).notNull(),
  quantity: integer("quantity").notNull(),
  price: integer("price").notNull(), // price at time of order
});

// Admin roles table - simple way to track admins
export const userRoles = pgTable("user_roles", {
  userId: text("user_id").primaryKey().references(() => users.id),
  role: text("role").notNull().default("user"), // 'admin' or 'user'
});

// Schemas
export const insertProductSchema = createInsertSchema(products).omit({ 
  id: true, 
  createdAt: true 
});

export const insertOrderSchema = createInsertSchema(orders).omit({ 
  id: true, 
  userId: true, 
  createdAt: true,
  totalAmount: true // Calculated on backend
}).extend({
  items: z.array(z.object({
    productId: z.string(), // Changed to string
    quantity: z.number().min(1)
  }))
});

export const insertUserRoleSchema = createInsertSchema(userRoles);

// Types
export type Product = typeof products.$inferSelect;
export type InsertProduct = z.infer<typeof insertProductSchema>;
export type Order = typeof orders.$inferSelect;
export type OrderItem = typeof orderItems.$inferSelect;
export type UserRole = typeof userRoles.$inferSelect;

export type CreateOrderRequest = z.infer<typeof insertOrderSchema>;
