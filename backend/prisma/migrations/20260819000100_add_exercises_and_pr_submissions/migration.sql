-- CreateEnum
CREATE TYPE "PRStatus" AS ENUM ('PENDING', 'APPROVED', 'REJECTED');

-- CreateTable
CREATE TABLE "exercises" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "rules" TEXT[],
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "exercises_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "pr_submissions" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "exerciseId" TEXT NOT NULL,
    "weight" DECIMAL(6,2) NOT NULL,
    "reps" INTEGER NOT NULL,
    "videoUrl" TEXT NOT NULL,
    "videoPublicId" TEXT NOT NULL,
    "status" "PRStatus" NOT NULL DEFAULT 'PENDING',
    "bodyWeightAtSubmission" DECIMAL(5,2) NOT NULL,
    "weightCategoryAtSubmission" TEXT NOT NULL,
    "submittedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "pr_submissions_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "exercises_slug_key" ON "exercises"("slug");

-- CreateIndex
CREATE INDEX "pr_submissions_userId_submittedAt_idx" ON "pr_submissions"("userId", "submittedAt");

-- CreateIndex
CREATE INDEX "pr_submissions_exerciseId_status_idx" ON "pr_submissions"("exerciseId", "status");

-- AddForeignKey
ALTER TABLE "pr_submissions" ADD CONSTRAINT "pr_submissions_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "pr_submissions" ADD CONSTRAINT "pr_submissions_exerciseId_fkey" FOREIGN KEY ("exerciseId") REFERENCES "exercises"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- Seed initial exercise catalog
INSERT INTO "exercises" ("id", "name", "slug", "description", "rules", "updatedAt")
VALUES
  (
    'exercise_bench_press',
    'Bench Press',
    'bench-press',
    'A horizontal upper-body press performed with a barbell from the chest to full lockout.',
    ARRAY[
      'Bar must touch the chest.',
      'Full lockout must be visible.',
      'No obvious bouncing.',
      'Full movement must be visible.',
      'Video must clearly show the lifter and barbell.'
    ],
    CURRENT_TIMESTAMP
  ),
  (
    'exercise_squat',
    'Squat',
    'squat',
    'A lower-body barbell lift judged by controlled descent, visible depth, and full lockout.',
    ARRAY[
      'Full controlled descent.',
      'Required depth must be visible.',
      'Full lockout must be completed.',
      'Video must clearly show the lifter and barbell.'
    ],
    CURRENT_TIMESTAMP
  ),
  (
    'exercise_deadlift',
    'Deadlift',
    'deadlift',
    'A pull from the floor to full standing lockout with controlled completion.',
    ARRAY[
      'Weight must start from the floor.',
      'Full lockout must be completed.',
      'Controlled completion of the lift.',
      'Video must clearly show the lifter and barbell.'
    ],
    CURRENT_TIMESTAMP
  ),
  (
    'exercise_overhead_press',
    'Overhead Press',
    'overhead-press',
    'A standing press where the weight travels from the starting position to full overhead extension.',
    ARRAY[
      'Weight must start from the appropriate position.',
      'Full extension must be visible.',
      'Controlled movement.',
      'Video must clearly show the lifter and weight.'
    ],
    CURRENT_TIMESTAMP
  ),
  (
    'exercise_weighted_pull_up',
    'Weighted Pull-Up',
    'weighted-pull-up',
    'A pull-up performed with added external load and a clearly visible full repetition.',
    ARRAY[
      'Required starting position must be visible.',
      'Chin must clearly pass the bar.',
      'Controlled repetition.',
      'Added weight must be clearly visible.'
    ],
    CURRENT_TIMESTAMP
  );
