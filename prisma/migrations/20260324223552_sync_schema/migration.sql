/*
  Warnings:

  - You are about to drop the column `epsId_eps` on the `actividad_del_predio` table. All the data in the column will be lost.
  - You are about to drop the column `epsId_eps` on the `datos_conexion_impedimentos` table. All the data in the column will be lost.
  - You are about to drop the column `epsId_eps` on the `lugar_conexion` table. All the data in the column will be lost.
  - You are about to drop the column `epsId_eps` on the `situacion_conexion` table. All the data in the column will be lost.
  - You are about to drop the column `epsId_eps` on the `tipo_predio` table. All the data in the column will be lost.
  - You are about to drop the column `epsId_eps` on the `ubicacion_conexion` table. All the data in the column will be lost.
  - You are about to drop the column `epsId_eps` on the `ubicacion_conexion_desague` table. All the data in the column will be lost.
  - You are about to drop the column `id_eps` on the `ubicacion_conexion_desague` table. All the data in the column will be lost.
  - You are about to drop the column `epsId_eps` on the `uso_desague` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE "actividad_del_predio" DROP CONSTRAINT "actividad_del_predio_epsId_eps_fkey";

-- DropForeignKey
ALTER TABLE "datos_conexion_impedimentos" DROP CONSTRAINT "datos_conexion_impedimentos_epsId_eps_fkey";

-- DropForeignKey
ALTER TABLE "lugar_conexion" DROP CONSTRAINT "lugar_conexion_epsId_eps_fkey";

-- DropForeignKey
ALTER TABLE "situacion_conexion" DROP CONSTRAINT "situacion_conexion_epsId_eps_fkey";

-- DropForeignKey
ALTER TABLE "tipo_predio" DROP CONSTRAINT "tipo_predio_epsId_eps_fkey";

-- DropForeignKey
ALTER TABLE "ubicacion_conexion" DROP CONSTRAINT "ubicacion_conexion_epsId_eps_fkey";

-- DropForeignKey
ALTER TABLE "ubicacion_conexion_desague" DROP CONSTRAINT "ubicacion_conexion_desague_epsId_eps_fkey";

-- DropForeignKey
ALTER TABLE "uso_desague" DROP CONSTRAINT "uso_desague_epsId_eps_fkey";

-- AlterTable
ALTER TABLE "actividad_del_predio" DROP COLUMN "epsId_eps";

-- AlterTable
ALTER TABLE "datos_conexion_impedimentos" DROP COLUMN "epsId_eps";

-- AlterTable
ALTER TABLE "lugar_conexion" DROP COLUMN "epsId_eps";

-- AlterTable
ALTER TABLE "situacion_conexion" DROP COLUMN "epsId_eps";

-- AlterTable
ALTER TABLE "tipo_predio" DROP COLUMN "epsId_eps";

-- AlterTable
ALTER TABLE "ubicacion_conexion" DROP COLUMN "epsId_eps";

-- AlterTable
ALTER TABLE "ubicacion_conexion_desague" DROP COLUMN "epsId_eps",
DROP COLUMN "id_eps";

-- AlterTable
ALTER TABLE "uso_desague" DROP COLUMN "epsId_eps";
