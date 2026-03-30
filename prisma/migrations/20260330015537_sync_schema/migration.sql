/*
  Warnings:

  - The primary key for the `medidor_predio` table will be changed. If it partially fails, the table could be left without primary key constraint.

*/
-- DropForeignKey
ALTER TABLE "medidor_predio" DROP CONSTRAINT "medidor_predio_id_ficha_fkey";

-- AlterTable
ALTER TABLE "medidor_predio" DROP CONSTRAINT "medidor_predio_pkey",
ADD COLUMN     "id_medidorP" SERIAL NOT NULL,
ADD COLUMN     "tipo_medidor" VARCHAR(50),
ALTER COLUMN "id_ficha" DROP NOT NULL,
ADD CONSTRAINT "medidor_predio_pkey" PRIMARY KEY ("id_medidorP");

-- AddForeignKey
ALTER TABLE "medidor_predio" ADD CONSTRAINT "medidor_predio_id_ficha_fkey" FOREIGN KEY ("id_ficha") REFERENCES "ficha"("id_ficha") ON DELETE SET NULL ON UPDATE CASCADE;
