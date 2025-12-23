import { PgTable, serial, text, timestamp, pgEnum, pgTable } from "drizzle-orm/pg-core";

export const RoleEnum = pgEnum("Role", ["CUSTOMER", "TECHNICIAN", "ADMIN"]);

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  email: text("email").notNull().unique(),
  name: text("name"),
  image_url: text("image_url"),
  kindeId: text("kinde_id").notNull().unique(),
  role: RoleEnum("role").default("CUSTOMER"),
  createdAt: timestamp("created_at").defaultNow(),
})

export const TicketStatus = pgEnum("TicketStatus", ["OPEN", "IN_PROGRESS", "CLOSED"]);
export const TicketPriority = pgEnum("TicketPriority", ["LOW", "MEDIUM", "HIGH"]);

export const tickets = pgTable("tickets", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  status: TicketStatus("status").default("OPEN"),
  priority: TicketPriority("priority").default("MEDIUM"),
  customerId: text("customer_id").references(() => users.kindeId),
  customerAddress: text("customer_address"),
  customerZip: text("customer_zip"),
  customerPhone: text("customer_phone"),
  customerNotes: text("customer_notes"),
  assignedTechnicianId: text("assigned_technician_id").references(() => users.kindeId),
  shopNotes: text("shop_notes"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});




