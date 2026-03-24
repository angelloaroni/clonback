/*
  Warnings:

  - You are about to drop the column `id_eps` on the `actividad_del_predio` table. All the data in the column will be lost.
  - You are about to drop the column `id_eps` on the `datos_conexion_impedimentos` table. All the data in the column will be lost.
  - You are about to drop the column `id_eps` on the `lugar_conexion` table. All the data in the column will be lost.
  - You are about to drop the column `id_eps` on the `situacion_conexion` table. All the data in the column will be lost.
  - You are about to drop the column `id_eps` on the `tipo_predio` table. All the data in the column will be lost.
  - You are about to drop the column `id_eps` on the `ubicacion_conexion` table. All the data in the column will be lost.
  - You are about to drop the column `id_eps` on the `uso_desague` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE "actividad_del_predio" DROP CONSTRAINT "actividad_del_predio_id_eps_fkey";

-- DropForeignKey
ALTER TABLE "datos_conexion_impedimentos" DROP CONSTRAINT "datos_conexion_impedimentos_id_eps_fkey";

-- DropForeignKey
ALTER TABLE "lugar_conexion" DROP CONSTRAINT "lugar_conexion_id_eps_fkey";

-- DropForeignKey
ALTER TABLE "situacion_conexion" DROP CONSTRAINT "situacion_conexion_id_eps_fkey";

-- DropForeignKey
ALTER TABLE "tipo_predio" DROP CONSTRAINT "tipo_predio_id_eps_fkey";

-- DropForeignKey
ALTER TABLE "ubicacion_conexion" DROP CONSTRAINT "ubicacion_conexion_id_eps_fkey";

-- DropForeignKey
ALTER TABLE "ubicacion_conexion_desague" DROP CONSTRAINT "ubicacion_conexion_desague_id_eps_fkey";

-- DropForeignKey
ALTER TABLE "uso_desague" DROP CONSTRAINT "uso_desague_id_eps_fkey";

-- AlterTable
ALTER TABLE "actividad_del_predio" DROP COLUMN "id_eps",
ADD COLUMN     "epsId_eps" INTEGER;

-- AlterTable
ALTER TABLE "datos_conexion_impedimentos" DROP COLUMN "id_eps",
ADD COLUMN     "epsId_eps" INTEGER;

-- AlterTable
ALTER TABLE "lugar_conexion" DROP COLUMN "id_eps",
ADD COLUMN     "epsId_eps" INTEGER;

-- AlterTable
ALTER TABLE "situacion_conexion" DROP COLUMN "id_eps",
ADD COLUMN     "epsId_eps" INTEGER;

-- AlterTable
ALTER TABLE "tipo_predio" DROP COLUMN "id_eps",
ADD COLUMN     "epsId_eps" INTEGER;

-- AlterTable
ALTER TABLE "ubicacion_conexion" DROP COLUMN "id_eps",
ADD COLUMN     "epsId_eps" INTEGER;

-- AlterTable
ALTER TABLE "ubicacion_conexion_desague" ADD COLUMN     "epsId_eps" INTEGER;

-- AlterTable
ALTER TABLE "uso_desague" DROP COLUMN "id_eps",
ADD COLUMN     "epsId_eps" INTEGER;

-- CreateTable
CREATE TABLE "tipo_predio_eps" (
    "id_tPredio" INTEGER NOT NULL,
    "id_eps" INTEGER NOT NULL,

    CONSTRAINT "tipo_predio_eps_pkey" PRIMARY KEY ("id_tPredio","id_eps")
);

-- CreateTable
CREATE TABLE "actividad_del_predio_eps" (
    "id_acPredio" INTEGER NOT NULL,
    "id_eps" INTEGER NOT NULL,

    CONSTRAINT "actividad_del_predio_eps_pkey" PRIMARY KEY ("id_acPredio","id_eps")
);

-- CreateTable
CREATE TABLE "ubicacion_conexion_eps" (
    "id_Uconexion" INTEGER NOT NULL,
    "id_eps" INTEGER NOT NULL,

    CONSTRAINT "ubicacion_conexion_eps_pkey" PRIMARY KEY ("id_Uconexion","id_eps")
);

-- CreateTable
CREATE TABLE "situacion_conexion_eps" (
    "id_Sconexion" INTEGER NOT NULL,
    "id_eps" INTEGER NOT NULL,

    CONSTRAINT "situacion_conexion_eps_pkey" PRIMARY KEY ("id_Sconexion","id_eps")
);

-- CreateTable
CREATE TABLE "lugar_conexion_eps" (
    "id_Lconexion" INTEGER NOT NULL,
    "id_eps" INTEGER NOT NULL,

    CONSTRAINT "lugar_conexion_eps_pkey" PRIMARY KEY ("id_Lconexion","id_eps")
);

-- CreateTable
CREATE TABLE "datos_conexion_impedimentos_eps" (
    "id_Dconexion" INTEGER NOT NULL,
    "id_eps" INTEGER NOT NULL,

    CONSTRAINT "datos_conexion_impedimentos_eps_pkey" PRIMARY KEY ("id_Dconexion","id_eps")
);

-- CreateTable
CREATE TABLE "ubicacion_conexion_desague_eps" (
    "id_UCdesague" INTEGER NOT NULL,
    "id_eps" INTEGER NOT NULL,

    CONSTRAINT "ubicacion_conexion_desague_eps_pkey" PRIMARY KEY ("id_UCdesague","id_eps")
);

-- CreateTable
CREATE TABLE "uso_desague_eps" (
    "id_Udesague" INTEGER NOT NULL,
    "id_eps" INTEGER NOT NULL,

    CONSTRAINT "uso_desague_eps_pkey" PRIMARY KEY ("id_Udesague","id_eps")
);

-- AddForeignKey
ALTER TABLE "tipo_predio" ADD CONSTRAINT "tipo_predio_epsId_eps_fkey" FOREIGN KEY ("epsId_eps") REFERENCES "eps"("id_eps") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tipo_predio_eps" ADD CONSTRAINT "tipo_predio_eps_id_tPredio_fkey" FOREIGN KEY ("id_tPredio") REFERENCES "tipo_predio"("id_tPredio") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tipo_predio_eps" ADD CONSTRAINT "tipo_predio_eps_id_eps_fkey" FOREIGN KEY ("id_eps") REFERENCES "eps"("id_eps") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "actividad_del_predio" ADD CONSTRAINT "actividad_del_predio_epsId_eps_fkey" FOREIGN KEY ("epsId_eps") REFERENCES "eps"("id_eps") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "actividad_del_predio_eps" ADD CONSTRAINT "actividad_del_predio_eps_id_acPredio_fkey" FOREIGN KEY ("id_acPredio") REFERENCES "actividad_del_predio"("id_acPredio") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "actividad_del_predio_eps" ADD CONSTRAINT "actividad_del_predio_eps_id_eps_fkey" FOREIGN KEY ("id_eps") REFERENCES "eps"("id_eps") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ubicacion_conexion" ADD CONSTRAINT "ubicacion_conexion_epsId_eps_fkey" FOREIGN KEY ("epsId_eps") REFERENCES "eps"("id_eps") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ubicacion_conexion_eps" ADD CONSTRAINT "ubicacion_conexion_eps_id_Uconexion_fkey" FOREIGN KEY ("id_Uconexion") REFERENCES "ubicacion_conexion"("id_Uconexion") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ubicacion_conexion_eps" ADD CONSTRAINT "ubicacion_conexion_eps_id_eps_fkey" FOREIGN KEY ("id_eps") REFERENCES "eps"("id_eps") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "situacion_conexion" ADD CONSTRAINT "situacion_conexion_epsId_eps_fkey" FOREIGN KEY ("epsId_eps") REFERENCES "eps"("id_eps") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "situacion_conexion_eps" ADD CONSTRAINT "situacion_conexion_eps_id_Sconexion_fkey" FOREIGN KEY ("id_Sconexion") REFERENCES "situacion_conexion"("id_Sconexion") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "situacion_conexion_eps" ADD CONSTRAINT "situacion_conexion_eps_id_eps_fkey" FOREIGN KEY ("id_eps") REFERENCES "eps"("id_eps") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "lugar_conexion" ADD CONSTRAINT "lugar_conexion_epsId_eps_fkey" FOREIGN KEY ("epsId_eps") REFERENCES "eps"("id_eps") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "lugar_conexion_eps" ADD CONSTRAINT "lugar_conexion_eps_id_Lconexion_fkey" FOREIGN KEY ("id_Lconexion") REFERENCES "lugar_conexion"("id_Lconexion") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "lugar_conexion_eps" ADD CONSTRAINT "lugar_conexion_eps_id_eps_fkey" FOREIGN KEY ("id_eps") REFERENCES "eps"("id_eps") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "datos_conexion_impedimentos" ADD CONSTRAINT "datos_conexion_impedimentos_epsId_eps_fkey" FOREIGN KEY ("epsId_eps") REFERENCES "eps"("id_eps") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "datos_conexion_impedimentos_eps" ADD CONSTRAINT "datos_conexion_impedimentos_eps_id_Dconexion_fkey" FOREIGN KEY ("id_Dconexion") REFERENCES "datos_conexion_impedimentos"("id_Dconexion") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "datos_conexion_impedimentos_eps" ADD CONSTRAINT "datos_conexion_impedimentos_eps_id_eps_fkey" FOREIGN KEY ("id_eps") REFERENCES "eps"("id_eps") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ubicacion_conexion_desague" ADD CONSTRAINT "ubicacion_conexion_desague_epsId_eps_fkey" FOREIGN KEY ("epsId_eps") REFERENCES "eps"("id_eps") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ubicacion_conexion_desague_eps" ADD CONSTRAINT "ubicacion_conexion_desague_eps_id_UCdesague_fkey" FOREIGN KEY ("id_UCdesague") REFERENCES "ubicacion_conexion_desague"("id_UCdesague") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ubicacion_conexion_desague_eps" ADD CONSTRAINT "ubicacion_conexion_desague_eps_id_eps_fkey" FOREIGN KEY ("id_eps") REFERENCES "eps"("id_eps") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "uso_desague" ADD CONSTRAINT "uso_desague_epsId_eps_fkey" FOREIGN KEY ("epsId_eps") REFERENCES "eps"("id_eps") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "uso_desague_eps" ADD CONSTRAINT "uso_desague_eps_id_Udesague_fkey" FOREIGN KEY ("id_Udesague") REFERENCES "uso_desague"("id_Udesague") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "uso_desague_eps" ADD CONSTRAINT "uso_desague_eps_id_eps_fkey" FOREIGN KEY ("id_eps") REFERENCES "eps"("id_eps") ON DELETE RESTRICT ON UPDATE CASCADE;
