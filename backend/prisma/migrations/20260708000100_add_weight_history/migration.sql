-- CreateTable
CREATE TABLE "weight_history" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "weight" DECIMAL(5,2) NOT NULL,
    "weightCategory" TEXT NOT NULL,
    "verificationVideoUrl" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "weight_history_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "weight_history_userId_createdAt_idx" ON "weight_history"("userId", "createdAt");

-- AddForeignKey
ALTER TABLE "weight_history" ADD CONSTRAINT "weight_history_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;
