/*
  Warnings:

  - You are about to drop the column `evidencia_predio` on the `condicion_del_predio` table. All the data in the column will be lost.
  - You are about to drop the column `evidencia_conexion` on the `conexion_agua_predio` table. All the data in the column will be lost.
  - You are about to drop the column `evidencia_material_pista` on the `conexion_agua_predio` table. All the data in the column will be lost.
  - You are about to drop the column `evidencia_material_vereda` on the `conexion_agua_predio` table. All the data in the column will be lost.
  - You are about to drop the column `evidencia_Dconexion` on the `datos_conexion_impedimentos` table. All the data in the column will be lost.
  - You are about to drop the column `evidencia_Cdesague` on the `estado_caja_desague` table. All the data in the column will be lost.
  - You are about to drop the column `evidencia_Lconexion` on the `lugar_conexion` table. All the data in the column will be lost.
  - You are about to drop the column `evidencia_medidor` on the `medidor_predio` table. All the data in the column will be lost.
  - You are about to drop the column `evidencia_Sconexion` on the `situacion_conexion` table. All the data in the column will be lost.
  - You are about to drop the column `evidencia_UCdesague` on the `ubicacion_conexion_desague` table. All the data in the column will be lost.
  - You are about to drop the column `evidencia_Udesague` on the `uso_desague` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "condicion_del_predio" DROP COLUMN "evidencia_predio";

-- AlterTable
ALTER TABLE "conexion_agua_predio" DROP COLUMN "evidencia_conexion",
DROP COLUMN "evidencia_material_pista",
DROP COLUMN "evidencia_material_vereda";

-- AlterTable
ALTER TABLE "datos_conexion_impedimentos" DROP COLUMN "evidencia_Dconexion";

-- AlterTable
ALTER TABLE "estado_caja_desague" DROP COLUMN "evidencia_Cdesague";

-- AlterTable
ALTER TABLE "evidencia" ADD COLUMN     "id_conexion_agua_predio" INTEGER,
ADD COLUMN     "id_ficha" INTEGER,
ADD COLUMN     "id_inspeccion_desague" INTEGER,
ADD COLUMN     "id_medidor_predio" INTEGER;

-- AlterTable
ALTER TABLE "lugar_conexion" DROP COLUMN "evidencia_Lconexion";

-- AlterTable
ALTER TABLE "medidor_predio" DROP COLUMN "evidencia_medidor";

-- AlterTable
ALTER TABLE "situacion_conexion" DROP COLUMN "evidencia_Sconexion";

-- AlterTable
ALTER TABLE "ubicacion_conexion_desague" DROP COLUMN "evidencia_UCdesague";

-- AlterTable
ALTER TABLE "uso_desague" DROP COLUMN "evidencia_Udesague";

-- AlterTable
ALTER TABLE "usuario" ADD COLUMN     "contrasena" VARCHAR(100);

-- AddForeignKey
ALTER TABLE "evidencia" ADD CONSTRAINT "evidencia_id_ficha_fkey" FOREIGN KEY ("id_ficha") REFERENCES "ficha"("id_ficha") ON DELETE SET NULL ON UPDATE CASCADE;
