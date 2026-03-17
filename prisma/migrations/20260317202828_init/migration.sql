-- AlterTable
ALTER TABLE "ficha" ADD COLUMN     "esCorrecto" BOOLEAN;

-- CreateTable
CREATE TABLE "verificado" (
    "id_ficha" SERIAL NOT NULL,
    "id_usuario" INTEGER,
    "id_eps" INTEGER,
    "informacion" VARCHAR(600),

    CONSTRAINT "verificado_pkey" PRIMARY KEY ("id_ficha")
);

-- AddForeignKey
ALTER TABLE "verificado" ADD CONSTRAINT "verificado_id_ficha_fkey" FOREIGN KEY ("id_ficha") REFERENCES "ficha"("id_ficha") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "verificado" ADD CONSTRAINT "verificado_id_usuario_fkey" FOREIGN KEY ("id_usuario") REFERENCES "usuario"("id_usuario") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "verificado" ADD CONSTRAINT "verificado_id_eps_fkey" FOREIGN KEY ("id_eps") REFERENCES "eps"("id_eps") ON DELETE SET NULL ON UPDATE CASCADE;
