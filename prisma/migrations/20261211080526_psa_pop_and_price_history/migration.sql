-- CreateTable
CREATE TABLE "PsaPop" (
    "id" SERIAL NOT NULL,
    "cardId" INTEGER NOT NULL,
    "grade" TEXT NOT NULL,
    "count" INTEGER NOT NULL,

    CONSTRAINT "PsaPop_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "PriceHistory" (
    "id" SERIAL NOT NULL,
    "cardId" INTEGER NOT NULL,
    "month" TEXT NOT NULL,
    "priceCents" INTEGER NOT NULL,

    CONSTRAINT "PriceHistory_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "PsaPop_cardId_grade_key" ON "PsaPop"("cardId", "grade");

-- CreateIndex
CREATE UNIQUE INDEX "PriceHistory_cardId_month_key" ON "PriceHistory"("cardId", "month");

-- AddForeignKey
ALTER TABLE "PsaPop" ADD CONSTRAINT "PsaPop_cardId_fkey" FOREIGN KEY ("cardId") REFERENCES "Card"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PriceHistory" ADD CONSTRAINT "PriceHistory_cardId_fkey" FOREIGN KEY ("cardId") REFERENCES "Card"("id") ON DELETE CASCADE ON UPDATE CASCADE;
