SET LOCAL ROLE rikuj_owner;
--> statement-breakpoint
ALTER TABLE "platform"."identifier_counters" ALTER COLUMN "data_space_id" DROP NOT NULL;
--> statement-breakpoint
RESET ROLE;
