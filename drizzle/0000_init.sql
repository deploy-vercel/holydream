CREATE TYPE "public"."application_status" AS ENUM('new', 'contacted', 'admitted', 'rejected');--> statement-breakpoint
CREATE TYPE "public"."notice_category" AS ENUM('general', 'admission', 'exam', 'holiday', 'event', 'result', 'important');--> statement-breakpoint
CREATE TABLE "admins" (
	"id" serial PRIMARY KEY NOT NULL,
	"name" varchar(120) NOT NULL,
	"email" varchar(160) NOT NULL,
	"password_hash" text NOT NULL,
	"last_login_at" timestamp with time zone,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "admins_email_unique" UNIQUE("email")
);
--> statement-breakpoint
CREATE TABLE "admission_applications" (
	"id" serial PRIMARY KEY NOT NULL,
	"student_name" varchar(120) NOT NULL,
	"class_name" varchar(40) NOT NULL,
	"mobile" varchar(20) NOT NULL,
	"father_name" varchar(120) NOT NULL,
	"mother_name" varchar(120) NOT NULL,
	"status" "application_status" DEFAULT 'new' NOT NULL,
	"note" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "contact_messages" (
	"id" serial PRIMARY KEY NOT NULL,
	"topic" varchar(60),
	"full_name" varchar(120) NOT NULL,
	"email" varchar(160) NOT NULL,
	"phone" varchar(30),
	"subject" varchar(200),
	"message" text NOT NULL,
	"is_read" boolean DEFAULT false NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "gallery_items" (
	"id" serial PRIMARY KEY NOT NULL,
	"title" varchar(160) NOT NULL,
	"category" varchar(60) NOT NULL,
	"src" varchar(300) NOT NULL,
	"sort_order" integer DEFAULT 0 NOT NULL,
	"published" boolean DEFAULT true NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "notices" (
	"id" varchar(32) PRIMARY KEY NOT NULL,
	"title" varchar(200) NOT NULL,
	"category" "notice_category" DEFAULT 'general' NOT NULL,
	"summary" varchar(500) DEFAULT '' NOT NULL,
	"body" text DEFAULT '' NOT NULL,
	"image" varchar(300),
	"attachment" varchar(300),
	"attachment_label" varchar(120),
	"pinned" boolean DEFAULT false NOT NULL,
	"published" boolean DEFAULT true NOT NULL,
	"date" timestamp with time zone DEFAULT now() NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE INDEX "gallery_sort_idx" ON "gallery_items" USING btree ("published","sort_order");--> statement-breakpoint
CREATE INDEX "notices_published_date_idx" ON "notices" USING btree ("published","date");