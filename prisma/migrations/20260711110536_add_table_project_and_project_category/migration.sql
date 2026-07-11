/*
  Warnings:

  - You are about to drop the column `buildingFloors` on the `projects` table. All the data in the column will be lost.
  - You are about to drop the column `category` on the `projects` table. All the data in the column will be lost.
  - You are about to drop the column `landArea` on the `projects` table. All the data in the column will be lost.
  - You are about to drop the column `location` on the `projects` table. All the data in the column will be lost.
  - You are about to drop the column `statusNote` on the `projects` table. All the data in the column will be lost.
  - You are about to drop the column `units` on the `projects` table. All the data in the column will be lost.
  - The `status` column on the `projects` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - Added the required column `categoryId` to the `projects` table without a default value. This is not possible if the table is not empty.
  - Made the column `imageUrl` on table `projects` required. This step will fail if there are existing NULL values in that column.
  - Made the column `features` on table `projects` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "projects" DROP COLUMN "buildingFloors",
DROP COLUMN "category",
DROP COLUMN "landArea",
DROP COLUMN "location",
DROP COLUMN "statusNote",
DROP COLUMN "units",
ADD COLUMN     "categoryId" TEXT NOT NULL,
ADD COLUMN     "client" TEXT NOT NULL DEFAULT '',
ADD COLUMN     "isFeatured" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "siteArea" TEXT NOT NULL DEFAULT '',
ADD COLUMN     "siteLocation" TEXT NOT NULL DEFAULT '',
ADD COLUMN     "sortOrder" INTEGER NOT NULL DEFAULT 0,
DROP COLUMN "status",
ADD COLUMN     "status" TEXT NOT NULL DEFAULT '',
ALTER COLUMN "imageUrl" SET NOT NULL,
ALTER COLUMN "imageUrl" SET DEFAULT '',
ALTER COLUMN "description" SET DEFAULT '',
ALTER COLUMN "features" SET NOT NULL,
ALTER COLUMN "features" SET DEFAULT '';

-- DropEnum
DROP TYPE "project_status";

-- CreateTable
CREATE TABLE "project_categories" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "project_categories_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "project_categories_sortOrder_idx" ON "project_categories"("sortOrder");

-- CreateIndex
CREATE INDEX "projects_categoryId_idx" ON "projects"("categoryId");

-- CreateIndex
CREATE INDEX "projects_isFeatured_sortOrder_idx" ON "projects"("isFeatured", "sortOrder");

-- CreateIndex
CREATE INDEX "projects_sortOrder_idx" ON "projects"("sortOrder");

-- AddForeignKey
ALTER TABLE "projects" ADD CONSTRAINT "projects_categoryId_fkey" FOREIGN KEY ("categoryId") REFERENCES "project_categories"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
