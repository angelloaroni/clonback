-- AlterTable
ALTER TABLE "ficha" ADD COLUMN     "id_suministro" INTEGER;

-- AddForeignKey
ALTER TABLE "ficha" ADD CONSTRAINT "ficha_id_suministro_fkey" FOREIGN KEY ("id_suministro") REFERENCES "suministro"("id_suministro") ON DELETE SET NULL ON UPDATE CASCADE;
