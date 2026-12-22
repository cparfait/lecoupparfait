CREATE TABLE "puzzle_duels" (
	"slug" varchar(12) PRIMARY KEY NOT NULL,
	"host_id" uuid NOT NULL,
	"guest_id" uuid NOT NULL,
	"status" varchar(12) DEFAULT 'pending' NOT NULL,
	"puzzles" jsonb NOT NULL,
	"starts_at" timestamp with time zone,
	"host_answered" smallint DEFAULT 0 NOT NULL,
	"host_solved" smallint DEFAULT 0 NOT NULL,
	"host_errors" smallint DEFAULT 0 NOT NULL,
	"host_seen_at" timestamp with time zone,
	"host_finished_at" timestamp with time zone,
	"guest_answered" smallint DEFAULT 0 NOT NULL,
	"guest_solved" smallint DEFAULT 0 NOT NULL,
	"guest_errors" smallint DEFAULT 0 NOT NULL,
	"guest_seen_at" timestamp with time zone,
	"guest_finished_at" timestamp with time zone,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"expires_at" timestamp with time zone NOT NULL
);
--> statement-breakpoint
ALTER TABLE "puzzle_duels" ADD CONSTRAINT "puzzle_duels_host_id_users_id_fk" FOREIGN KEY ("host_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "puzzle_duels" ADD CONSTRAINT "puzzle_duels_guest_id_users_id_fk" FOREIGN KEY ("guest_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "puzzle_duels_host_idx" ON "puzzle_duels" USING btree ("host_id","expires_at");--> statement-breakpoint
CREATE INDEX "puzzle_duels_guest_idx" ON "puzzle_duels" USING btree ("guest_id","expires_at");