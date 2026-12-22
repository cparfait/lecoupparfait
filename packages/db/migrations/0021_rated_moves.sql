ALTER TABLE "rated_intents" ADD COLUMN "id" uuid DEFAULT gen_random_uuid() NOT NULL;--> statement-breakpoint
ALTER TABLE "rated_intents" ADD COLUMN "human" boolean DEFAULT false NOT NULL;--> statement-breakpoint
ALTER TABLE "rated_intents" ADD COLUMN "moves" text DEFAULT '' NOT NULL;
