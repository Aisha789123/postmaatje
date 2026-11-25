-- AlterEnum
BEGIN;
CREATE TYPE "Urgency_new" AS ENUM ('calm', 'attention', 'urgent');
ALTER TABLE "Letter" ALTER COLUMN "urgency" TYPE "Urgency_new" USING ("urgency"::text::"Urgency_new");
ALTER TYPE "Urgency" RENAME TO "Urgency_old";
ALTER TYPE "Urgency_new" RENAME TO "Urgency";
DROP TYPE "public"."Urgency_old";
COMMIT;

