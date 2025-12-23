CREATE TYPE "public"."TicketPriority" AS ENUM('LOW', 'MEDIUM', 'HIGH');--> statement-breakpoint
CREATE TYPE "public"."TicketStatus" AS ENUM('OPEN', 'IN_PROGRESS', 'CLOSED');--> statement-breakpoint
CREATE TABLE "tickets" (
	"id" serial PRIMARY KEY NOT NULL,
	"title" text NOT NULL,
	"description" text NOT NULL,
	"status" "TicketStatus" DEFAULT 'OPEN',
	"priority" "TicketPriority" DEFAULT 'MEDIUM',
	"customer_id" text,
	"customer_address" text,
	"customer_zip" text,
	"customer_phone" text,
	"customer_notes" text,
	"assigned_technician_id" text,
	"shop_notes" text,
	"created_at" timestamp DEFAULT now(),
	"updated_at" timestamp DEFAULT now()
);
--> statement-breakpoint
ALTER TABLE "tickets" ADD CONSTRAINT "tickets_customer_id_users_kinde_id_fk" FOREIGN KEY ("customer_id") REFERENCES "public"."users"("kinde_id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "tickets" ADD CONSTRAINT "tickets_assigned_technician_id_users_kinde_id_fk" FOREIGN KEY ("assigned_technician_id") REFERENCES "public"."users"("kinde_id") ON DELETE no action ON UPDATE no action;