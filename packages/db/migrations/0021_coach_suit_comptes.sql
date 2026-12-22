CREATE TABLE "coach_follows" (
	"user_id" uuid NOT NULL,
	"source" varchar(16) NOT NULL,
	"username" varchar(30) NOT NULL,
	"last_game_at" timestamp with time zone,
	"last_checked_at" timestamp with time zone,
	"next_check_at" timestamp with time zone DEFAULT now() NOT NULL,
	"pending" smallint DEFAULT 0 NOT NULL,
	"problem" varchar(16),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "coach_follows_user_id_source_pk" PRIMARY KEY("user_id","source")
);
--> statement-breakpoint
ALTER TABLE "saved_analyses" ADD COLUMN "phases" jsonb;--> statement-breakpoint
ALTER TABLE "coach_follows" ADD CONSTRAINT "coach_follows_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "coach_follows_next_idx" ON "coach_follows" USING btree ("next_check_at");