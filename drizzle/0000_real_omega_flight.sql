CREATE TYPE "public"."Role" AS ENUM('CUSTOMER', 'TECHNICIAN', 'ADMIN');--> statement-breakpoint
CREATE TABLE "users" (
	"id" serial PRIMARY KEY NOT NULL,
	"email" text NOT NULL,
	"name" text,
	"image_url" text,
	"kinde_id" text NOT NULL,
	"role" "Role" DEFAULT 'CUSTOMER',
	"created_at" timestamp DEFAULT now(),
	CONSTRAINT "users_email_unique" UNIQUE("email"),
	CONSTRAINT "users_kinde_id_unique" UNIQUE("kinde_id")
);
