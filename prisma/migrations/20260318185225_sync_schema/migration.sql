/*
  Warnings:

  - The primary key for the `condicion_del_predio` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `id_condicion_predio` on the `condicion_del_predio` table. All the data in the column will be lost.
  - The primary key for the `conexion_agua_predio` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `id_conexion_agua` on the `conexion_agua_predio` table. All the data in the column will be lost.
  - The primary key for the `inspeccion_desague` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `id_inspeccion_desague` on the `inspeccion_desague` table. All the data in the column will be lost.
  - The primary key for the `medidor_predio` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `id_condicion_predio` on the `medidor_predio` table. All the data in the column will be lost.
  - You are about to drop the column `id_medidor_predio` on the `medidor_predio` table. All the data in the column will be lost.
  - Made the column `id_ficha` on table `condicion_del_predio` required. This step will fail if there are existing NULL values in that column.
  - Made the column `id_ficha` on table `conexion_agua_predio` required. This step will fail if there are existing NULL values in that column.
  - Made the column `id_ficha` on table `inspeccion_desague` required. This step will fail if there are existing NULL values in that column.
  - Added the required column `id_ficha` to the `medidor_predio` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "condicion_del_predio" DROP CONSTRAINT "condicion_del_predio_id_ficha_fkey";

-- DropForeignKey
ALTER TABLE "conexion_agua_predio" DROP CONSTRAINT "conexion_agua_predio_id_ficha_fkey";

-- DropForeignKey
ALTER TABLE "inspeccion_desague" DROP CONSTRAINT "inspeccion_desague_id_ficha_fkey";

-- DropForeignKey
ALTER TABLE "medidor_predio" DROP CONSTRAINT "medidor_predio_id_condicion_predio_fkey";

-- AlterTable
ALTER TABLE "condicion_del_predio" DROP CONSTRAINT "condicion_del_predio_pkey",
DROP COLUMN "id_condicion_predio",
ALTER COLUMN "id_ficha" SET NOT NULL,
ADD CONSTRAINT "condicion_del_predio_pkey" PRIMARY KEY ("id_ficha");

-- AlterTable
ALTER TABLE "conexion_agua_predio" DROP CONSTRAINT "conexion_agua_predio_pkey",
DROP COLUMN "id_conexion_agua",
ALTER COLUMN "id_ficha" SET NOT NULL,
ADD CONSTRAINT "conexion_agua_predio_pkey" PRIMARY KEY ("id_ficha");

-- AlterTable
ALTER TABLE "inspeccion_desague" DROP CONSTRAINT "inspeccion_desague_pkey",
DROP COLUMN "id_inspeccion_desague",
ALTER COLUMN "id_ficha" SET NOT NULL,
ADD CONSTRAINT "inspeccion_desague_pkey" PRIMARY KEY ("id_ficha");

-- AlterTable
ALTER TABLE "medidor_predio" DROP CONSTRAINT "medidor_predio_pkey",
DROP COLUMN "id_condicion_predio",
DROP COLUMN "id_medidor_predio",
ADD COLUMN     "id_ficha" INTEGER NOT NULL,
ADD CONSTRAINT "medidor_predio_pkey" PRIMARY KEY ("id_ficha");

-- AlterTable
ALTER TABLE "usuario" ALTER COLUMN "codigo_usuario" SET DATA TYPE VARCHAR(20);

-- AlterTable
ALTER TABLE "verificado" ALTER COLUMN "id_ficha" DROP DEFAULT;
DROP SEQUENCE "verificado_id_ficha_seq";

-- AddForeignKey
ALTER TABLE "condicion_del_predio" ADD CONSTRAINT "condicion_del_predio_id_ficha_fkey" FOREIGN KEY ("id_ficha") REFERENCES "ficha"("id_ficha") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "medidor_predio" ADD CONSTRAINT "medidor_predio_id_ficha_fkey" FOREIGN KEY ("id_ficha") REFERENCES "ficha"("id_ficha") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "conexion_agua_predio" ADD CONSTRAINT "conexion_agua_predio_id_ficha_fkey" FOREIGN KEY ("id_ficha") REFERENCES "ficha"("id_ficha") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "inspeccion_desague" ADD CONSTRAINT "inspeccion_desague_id_ficha_fkey" FOREIGN KEY ("id_ficha") REFERENCES "ficha"("id_ficha") ON DELETE RESTRICT ON UPDATE CASCADE;
