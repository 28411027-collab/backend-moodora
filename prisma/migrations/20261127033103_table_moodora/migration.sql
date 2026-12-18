-- AlterTable
ALTER TABLE "users" ADD COLUMN     "profile_image" TEXT;

-- CreateTable
CREATE TABLE "moods" (
    "id" SERIAL NOT NULL,
    "emotion" VARCHAR(50) NOT NULL,
    "emoji" VARCHAR(20) NOT NULL,
    "description" TEXT,

    CONSTRAINT "moods_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "mood_entries" (
    "id" SERIAL NOT NULL,
    "user_id" INTEGER NOT NULL,
    "mood_id" INTEGER NOT NULL,
    "notes" TEXT,
    "date" DATE NOT NULL,
    "created_at" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "mood_entries_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "self_care_activities" (
    "id" SERIAL NOT NULL,
    "activity_title" VARCHAR(150) NOT NULL,
    "description" TEXT,
    "category" VARCHAR(50) NOT NULL,
    "duration" INTEGER NOT NULL,
    "image" TEXT,

    CONSTRAINT "self_care_activities_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "self_care_history" (
    "id" SERIAL NOT NULL,
    "user_id" INTEGER NOT NULL,
    "activity_id" INTEGER NOT NULL,
    "completed_date" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "status" VARCHAR(30) NOT NULL DEFAULT 'completed',

    CONSTRAINT "self_care_history_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "articles" (
    "id" SERIAL NOT NULL,
    "title" VARCHAR(200) NOT NULL,
    "content" TEXT NOT NULL,
    "category" VARCHAR(100) NOT NULL,
    "image" TEXT,
    "created_at" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "articles_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "mood_entries_user_id_idx" ON "mood_entries"("user_id");

-- CreateIndex
CREATE INDEX "mood_entries_mood_id_idx" ON "mood_entries"("mood_id");

-- CreateIndex
CREATE INDEX "self_care_history_user_id_idx" ON "self_care_history"("user_id");

-- CreateIndex
CREATE INDEX "self_care_history_activity_id_idx" ON "self_care_history"("activity_id");

-- AddForeignKey
ALTER TABLE "mood_entries" ADD CONSTRAINT "mood_entries_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "mood_entries" ADD CONSTRAINT "mood_entries_mood_id_fkey" FOREIGN KEY ("mood_id") REFERENCES "moods"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "self_care_history" ADD CONSTRAINT "self_care_history_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "self_care_history" ADD CONSTRAINT "self_care_history_activity_id_fkey" FOREIGN KEY ("activity_id") REFERENCES "self_care_activities"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
