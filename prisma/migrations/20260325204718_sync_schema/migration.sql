-- CreateTable
CREATE TABLE "otro" (
    "id_otro" SERIAL NOT NULL,
    "tipo_otro" VARCHAR(100) NOT NULL,
    "texto_otro" VARCHAR(100) NOT NULL,
    "id_ficha" INTEGER NOT NULL,

    CONSTRAINT "otro_pkey" PRIMARY KEY ("id_otro")
);

-- AddForeignKey
ALTER TABLE "otro" ADD CONSTRAINT "otro_id_ficha_fkey" FOREIGN KEY ("id_ficha") REFERENCES "ficha"("id_ficha") ON DELETE RESTRICT ON UPDATE CASCADE;
