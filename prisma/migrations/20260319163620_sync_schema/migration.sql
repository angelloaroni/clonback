/*
  Warnings:

  - You are about to drop the column `id_conexion_agua_predio` on the `evidencia` table. All the data in the column will be lost.
  - You are about to drop the column `id_inspeccion_desague` on the `evidencia` table. All the data in the column will be lost.
  - You are about to drop the column `id_medidor_predio` on the `evidencia` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "evidencia" DROP COLUMN "id_conexion_agua_predio",
DROP COLUMN "id_inspeccion_desague",
DROP COLUMN "id_medidor_predio";
