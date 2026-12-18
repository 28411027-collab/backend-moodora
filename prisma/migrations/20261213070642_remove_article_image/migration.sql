/*
  Warnings:

  - You are about to drop the column `image` on the `articles` table. All the data in the column will be lost.
  - Added the required column `intensity` to the `mood_entries` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "articles" DROP COLUMN "image";

-- AlterTable
ALTER TABLE "mood_entries" ADD COLUMN     "intensity" INTEGER NOT NULL;

-- AlterTable
ALTER TABLE "users" ADD COLUMN     "preferred_language" VARCHAR(5) NOT NULL DEFAULT 'id';
