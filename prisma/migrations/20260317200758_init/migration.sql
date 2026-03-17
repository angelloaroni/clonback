-- CreateTable
CREATE TABLE "pais" (
    "id_pais" SERIAL NOT NULL,
    "codigo_iso" VARCHAR(5) NOT NULL,
    "nombre_pais" VARCHAR(100) NOT NULL,
    "moneda_oficial" VARCHAR(5),
    "zona_horaria" VARCHAR(50),
    "idioma_principal" VARCHAR(50),
    "estado" VARCHAR(10),

    CONSTRAINT "pais_pkey" PRIMARY KEY ("id_pais")
);

-- CreateTable
CREATE TABLE "region" (
    "id_region" SERIAL NOT NULL,
    "id_pais" INTEGER,
    "nombre_region" VARCHAR(100),
    "codigo_region" VARCHAR(20),
    "estado" VARCHAR(10),

    CONSTRAINT "region_pkey" PRIMARY KEY ("id_region")
);

-- CreateTable
CREATE TABLE "eps" (
    "id_eps" SERIAL NOT NULL,
    "id_pais" INTEGER,
    "id_region" INTEGER,
    "codigo_eps" VARCHAR(20),
    "nombre_eps" VARCHAR(150),
    "regulador_local" VARCHAR(100),
    "esquema_tarifario" VARCHAR(100),
    "ruc_equivalente" VARCHAR(20),
    "estado" VARCHAR(10),

    CONSTRAINT "eps_pkey" PRIMARY KEY ("id_eps")
);

-- CreateTable
CREATE TABLE "localidad" (
    "id_localidad" SERIAL NOT NULL,
    "id_eps" INTEGER,
    "nombre_localidad" VARCHAR(100),
    "tipo_localidad" VARCHAR(20),
    "estado" VARCHAR(10),

    CONSTRAINT "localidad_pkey" PRIMARY KEY ("id_localidad")
);

-- CreateTable
CREATE TABLE "ruta" (
    "id_ruta" SERIAL NOT NULL,
    "id_pais" INTEGER,
    "id_eps" INTEGER,
    "id_localidad" INTEGER,
    "codigo_ruta" VARCHAR(20),
    "tipo_ruta" VARCHAR(20),
    "zona_operativa" VARCHAR(100),
    "estado" VARCHAR(10),

    CONSTRAINT "ruta_pkey" PRIMARY KEY ("id_ruta")
);

-- CreateTable
CREATE TABLE "suministro" (
    "id_suministro" SERIAL NOT NULL,
    "id_pais" INTEGER,
    "id_eps" INTEGER,
    "id_ruta" INTEGER,
    "codigo_usuario" VARCHAR(30),
    "nombre_titular" VARCHAR(150),
    "documento_titular" VARCHAR(20),
    "direccion" VARCHAR(200),
    "referencia_direccion" VARCHAR(200),
    "lat_predio" DECIMAL(10,6),
    "lon_predio" DECIMAL(10,6),
    "categoria_servicio" VARCHAR(20),
    "estado_operativo_real" VARCHAR(20),
    "fecha_alta" DATE,
    "fecha_baja" DATE,

    CONSTRAINT "suministro_pkey" PRIMARY KEY ("id_suministro")
);

-- CreateTable
CREATE TABLE "conexion_agua" (
    "id_conexion_agua" SERIAL NOT NULL,
    "id_suministro" INTEGER,
    "diametro_tuberia" INTEGER,
    "material_tuberia" VARCHAR(50),
    "ubicacion" VARCHAR(50),
    "lat_conexion" DECIMAL(10,6),
    "lon_conexion" DECIMAL(10,6),
    "estado_caja" VARCHAR(20),
    "situacion_conexion" VARCHAR(20),
    "fecha_inspeccion" DATE,

    CONSTRAINT "conexion_agua_pkey" PRIMARY KEY ("id_conexion_agua")
);

-- CreateTable
CREATE TABLE "conexion_desague" (
    "id_conexion_desague" SERIAL NOT NULL,
    "id_suministro" INTEGER,
    "tipo_descarga" VARCHAR(20),
    "estado_caja" VARCHAR(20),
    "lat_conexion" DECIMAL(10,6),
    "lon_conexion" DECIMAL(10,6),
    "uso_reciente" BOOLEAN,
    "fecha_inspeccion" DATE,

    CONSTRAINT "conexion_desague_pkey" PRIMARY KEY ("id_conexion_desague")
);

-- CreateTable
CREATE TABLE "medidor" (
    "id_medidor" SERIAL NOT NULL,
    "id_suministro" INTEGER,
    "numero_serie" VARCHAR(50),
    "marca" VARCHAR(50),
    "modelo" VARCHAR(50),
    "diametro" INTEGER,
    "lectura_actual" DECIMAL(10,2),
    "fecha_ultima_lectura" DATE,
    "estado_medidor" VARCHAR(20),
    "fecha_instalacion" DATE,

    CONSTRAINT "medidor_pkey" PRIMARY KEY ("id_medidor")
);

-- CreateTable
CREATE TABLE "proceso" (
    "id_proceso" SERIAL NOT NULL,
    "nombre_proceso" VARCHAR(100),
    "descripcion" TEXT,
    "estado" VARCHAR(10),

    CONSTRAINT "proceso_pkey" PRIMARY KEY ("id_proceso")
);

-- CreateTable
CREATE TABLE "actividad" (
    "id_actividad" SERIAL NOT NULL,
    "id_proceso" INTEGER,
    "codigo_actividad" VARCHAR(20),
    "nombre_actividad" VARCHAR(100),
    "requiere_georef" BOOLEAN,
    "requiere_fotografia" BOOLEAN,
    "plazo_maximo_horas" INTEGER,
    "criterio_atendido" VARCHAR(200),
    "impacto_indicador" BOOLEAN,
    "estado" VARCHAR(10),

    CONSTRAINT "actividad_pkey" PRIMARY KEY ("id_actividad")
);

-- CreateTable
CREATE TABLE "orden_trabajo" (
    "id_orden" SERIAL NOT NULL,
    "id_pais" INTEGER,
    "id_eps" INTEGER,
    "id_actividad" INTEGER,
    "id_suministro" INTEGER,
    "prioridad" VARCHAR(10),
    "fecha_asignacion" TIMESTAMP(3),
    "fecha_programada" TIMESTAMP(3),
    "fecha_limite" TIMESTAMP(3),
    "estado_orden" VARCHAR(20),
    "canal_origen" VARCHAR(50),

    CONSTRAINT "orden_trabajo_pkey" PRIMARY KEY ("id_orden")
);

-- CreateTable
CREATE TABLE "ejecucion" (
    "id_ejecucion" SERIAL NOT NULL,
    "id_orden" INTEGER,
    "id_usuario" INTEGER,
    "fecha_inicio" TIMESTAMP(3),
    "fecha_fin" TIMESTAMP(3),
    "lat_ejecucion" DECIMAL(10,6),
    "lon_ejecucion" DECIMAL(10,6),
    "resultado" VARCHAR(20),
    "descripcion_trabajo" TEXT,
    "cumple_plazo" BOOLEAN,
    "requiere_subsanacion" BOOLEAN,
    "estado_validacion" VARCHAR(20),

    CONSTRAINT "ejecucion_pkey" PRIMARY KEY ("id_ejecucion")
);

-- CreateTable
CREATE TABLE "evidencia" (
    "id_evidencia" SERIAL NOT NULL,
    "id_ejecucion" INTEGER,
    "tipo_evidencia" VARCHAR(50),
    "url_archivo" TEXT,
    "peso_archivo_kb" INTEGER,
    "hash_integridad" VARCHAR(100),
    "fecha_registro" TIMESTAMP(3),

    CONSTRAINT "evidencia_pkey" PRIMARY KEY ("id_evidencia")
);

-- CreateTable
CREATE TABLE "impedimento" (
    "id_impedimento" SERIAL NOT NULL,
    "codigo_impedimento" VARCHAR(20),
    "descripcion" TEXT,
    "tipo_impedimento" VARCHAR(20),
    "area_responsable" VARCHAR(100),
    "plazo_subsanacion_horas" INTEGER,
    "afecta_indicador" BOOLEAN,

    CONSTRAINT "impedimento_pkey" PRIMARY KEY ("id_impedimento")
);

-- CreateTable
CREATE TABLE "ejecucion_impedimento" (
    "id_ejec_imp" SERIAL NOT NULL,
    "id_ejecucion" INTEGER,
    "id_impedimento" INTEGER,
    "fecha_registro" TIMESTAMP(3),
    "fecha_derivacion" TIMESTAMP(3),
    "fecha_subsanacion" TIMESTAMP(3),
    "estado_impedimento" VARCHAR(20),

    CONSTRAINT "ejecucion_impedimento_pkey" PRIMARY KEY ("id_ejec_imp")
);

-- CreateTable
CREATE TABLE "verificacion" (
    "id_verificacion" SERIAL NOT NULL,
    "id_ejecucion" INTEGER,
    "tipo_verificacion" VARCHAR(20),
    "resultado_verificacion" VARCHAR(20),
    "inconsistencia_detectada" BOOLEAN,
    "descripcion_inconsistencia" TEXT,
    "fecha_verificacion" TIMESTAMP(3),
    "usuario_verificador" VARCHAR(100),

    CONSTRAINT "verificacion_pkey" PRIMARY KEY ("id_verificacion")
);

-- CreateTable
CREATE TABLE "perspectiva_bsc" (
    "id_perspectiva" SERIAL NOT NULL,
    "nombre_perspectiva" VARCHAR(50),
    "descripcion" TEXT,

    CONSTRAINT "perspectiva_bsc_pkey" PRIMARY KEY ("id_perspectiva")
);

-- CreateTable
CREATE TABLE "indicador" (
    "id_indicador" SERIAL NOT NULL,
    "id_perspectiva" INTEGER,
    "id_pais" INTEGER,
    "id_eps" INTEGER,
    "codigo_indicador" VARCHAR(20),
    "nombre_indicador" VARCHAR(150),
    "formula_calculo" TEXT,
    "tipo_indicador" VARCHAR(50),
    "frecuencia_medicion" VARCHAR(20),
    "unidad_medida" VARCHAR(20),
    "estado" VARCHAR(10),

    CONSTRAINT "indicador_pkey" PRIMARY KEY ("id_indicador")
);

-- CreateTable
CREATE TABLE "meta_mensual" (
    "id_meta" SERIAL NOT NULL,
    "id_indicador" INTEGER,
    "anio" INTEGER,
    "mes" INTEGER,
    "valor_meta" DECIMAL(10,2),
    "rango_tolerancia" DECIMAL(10,2),
    "fecha_registro" DATE,

    CONSTRAINT "meta_mensual_pkey" PRIMARY KEY ("id_meta")
);

-- CreateTable
CREATE TABLE "medicion_indicador" (
    "id_medicion" SERIAL NOT NULL,
    "id_indicador" INTEGER,
    "anio" INTEGER,
    "mes" INTEGER,
    "valor_real" DECIMAL(10,2),
    "porcentaje_cumplimiento" DECIMAL(10,2),
    "fecha_calculo" DATE,

    CONSTRAINT "medicion_indicador_pkey" PRIMARY KEY ("id_medicion")
);

-- CreateTable
CREATE TABLE "resultado_incentivo" (
    "id_resultado" SERIAL NOT NULL,
    "id_medicion" INTEGER,
    "tipo_resultado" VARCHAR(20),
    "monto_calculado" DECIMAL(12,2),
    "estado_aprobacion" VARCHAR(20),
    "fecha_aprobacion" DATE,

    CONSTRAINT "resultado_incentivo_pkey" PRIMARY KEY ("id_resultado")
);

-- CreateTable
CREATE TABLE "usuario" (
    "id_usuario" SERIAL NOT NULL,
    "codigo_usuario" INTEGER,
    "dni_usuario" VARCHAR(9),
    "nombre_completo" VARCHAR(200),
    "id_eps" INTEGER,
    "cargo_usuario" VARCHAR(20),
    "firma" VARCHAR(400),

    CONSTRAINT "usuario_pkey" PRIMARY KEY ("id_usuario")
);

-- CreateTable
CREATE TABLE "ficha" (
    "id_ficha" SERIAL NOT NULL,
    "nombre_inspector" VARCHAR(100),
    "id_inspector" INTEGER,
    "DNI_inspector" VARCHAR(20),
    "firma_inspector" TEXT,
    "id_eps" INTEGER,

    CONSTRAINT "ficha_pkey" PRIMARY KEY ("id_ficha")
);

-- CreateTable
CREATE TABLE "tipo_predio" (
    "id_tPredio" SERIAL NOT NULL,
    "nombre_tPredio" VARCHAR(100),
    "id_eps" INTEGER,

    CONSTRAINT "tipo_predio_pkey" PRIMARY KEY ("id_tPredio")
);

-- CreateTable
CREATE TABLE "actividad_del_predio" (
    "id_acPredio" SERIAL NOT NULL,
    "nombre_acPredio" VARCHAR(100),
    "id_eps" INTEGER,

    CONSTRAINT "actividad_del_predio_pkey" PRIMARY KEY ("id_acPredio")
);

-- CreateTable
CREATE TABLE "georeferencia_predio" (
    "id_geoPredio" SERIAL NOT NULL,
    "latitud_predio" DECIMAL(10,6),
    "longitud_predio" DECIMAL(10,6),
    "id_eps" INTEGER,

    CONSTRAINT "georeferencia_predio_pkey" PRIMARY KEY ("id_geoPredio")
);

-- CreateTable
CREATE TABLE "condicion_del_predio" (
    "id_condicion_predio" SERIAL NOT NULL,
    "id_ficha" INTEGER,
    "id_tPredio" INTEGER,
    "predio_habitado" BOOLEAN,
    "id_acPredio" INTEGER,
    "evidencia_predio" TEXT,
    "id_geoPredio" INTEGER,
    "id_eps" INTEGER,

    CONSTRAINT "condicion_del_predio_pkey" PRIMARY KEY ("id_condicion_predio")
);

-- CreateTable
CREATE TABLE "medidor_predio" (
    "id_medidor_predio" SERIAL NOT NULL,
    "id_condicion_predio" INTEGER,
    "numero_medidor" VARCHAR(50),
    "lectura_medidor" DECIMAL(10,2),
    "evidencia_medidor" TEXT,
    "id_eps" INTEGER,

    CONSTRAINT "medidor_predio_pkey" PRIMARY KEY ("id_medidor_predio")
);

-- CreateTable
CREATE TABLE "ubicacion_conexion" (
    "id_Uconexion" SERIAL NOT NULL,
    "nombre_Uconexion" VARCHAR(100),
    "id_eps" INTEGER,

    CONSTRAINT "ubicacion_conexion_pkey" PRIMARY KEY ("id_Uconexion")
);

-- CreateTable
CREATE TABLE "georeferencia_conexion" (
    "id_geoConexion" SERIAL NOT NULL,
    "latitud_conexion" DECIMAL(10,6),
    "longitud_conexion" DECIMAL(10,6),
    "id_eps" INTEGER,

    CONSTRAINT "georeferencia_conexion_pkey" PRIMARY KEY ("id_geoConexion")
);

-- CreateTable
CREATE TABLE "situacion_conexion" (
    "id_Sconexion" SERIAL NOT NULL,
    "nombre_Sconexion" VARCHAR(100),
    "evidencia_Sconexion" TEXT,
    "id_eps" INTEGER,

    CONSTRAINT "situacion_conexion_pkey" PRIMARY KEY ("id_Sconexion")
);

-- CreateTable
CREATE TABLE "estado_caja" (
    "id_estado_caja" SERIAL NOT NULL,
    "caja" VARCHAR(50),
    "marco_tapa" VARCHAR(50),
    "id_eps" INTEGER,

    CONSTRAINT "estado_caja_pkey" PRIMARY KEY ("id_estado_caja")
);

-- CreateTable
CREATE TABLE "lugar_conexion" (
    "id_Lconexion" SERIAL NOT NULL,
    "nombre_Lconexion" VARCHAR(100),
    "evidencia_Lconexion" TEXT,
    "id_eps" INTEGER,

    CONSTRAINT "lugar_conexion_pkey" PRIMARY KEY ("id_Lconexion")
);

-- CreateTable
CREATE TABLE "datos_conexion_impedimentos" (
    "id_Dconexion" SERIAL NOT NULL,
    "nombre_Dconexion" VARCHAR(100),
    "evidencia_Dconexion" TEXT,
    "id_eps" INTEGER,

    CONSTRAINT "datos_conexion_impedimentos_pkey" PRIMARY KEY ("id_Dconexion")
);

-- CreateTable
CREATE TABLE "conexion_agua_predio" (
    "id_conexion_agua" SERIAL NOT NULL,
    "id_ficha" INTEGER,
    "id_Uconexion" INTEGER,
    "id_geoConexion" INTEGER,
    "evidencia_conexion" TEXT,
    "id_Sconexion" INTEGER,
    "id_estado_caja" INTEGER,
    "id_Lconexion" INTEGER,
    "material_pista" VARCHAR(100),
    "evidencia_material_pista" TEXT,
    "material_vereda" VARCHAR(100),
    "evidencia_material_vereda" TEXT,
    "id_Dconexion" INTEGER,
    "id_eps" INTEGER,

    CONSTRAINT "conexion_agua_predio_pkey" PRIMARY KEY ("id_conexion_agua")
);

-- CreateTable
CREATE TABLE "estado_caja_desague" (
    "id_Cdesague" SERIAL NOT NULL,
    "nombre_Cdesague" VARCHAR(100),
    "evidencia_Cdesague" TEXT,
    "id_eps" INTEGER,

    CONSTRAINT "estado_caja_desague_pkey" PRIMARY KEY ("id_Cdesague")
);

-- CreateTable
CREATE TABLE "ubicacion_conexion_desague" (
    "id_UCdesague" SERIAL NOT NULL,
    "nombre_UCdesague" VARCHAR(100),
    "evidencia_UCdesague" TEXT,
    "id_eps" INTEGER,

    CONSTRAINT "ubicacion_conexion_desague_pkey" PRIMARY KEY ("id_UCdesague")
);

-- CreateTable
CREATE TABLE "georreferencia_desague" (
    "id_geoDesague" SERIAL NOT NULL,
    "latitud_desague" DECIMAL(10,6),
    "longitud_desague" DECIMAL(10,6),
    "id_eps" INTEGER,

    CONSTRAINT "georreferencia_desague_pkey" PRIMARY KEY ("id_geoDesague")
);

-- CreateTable
CREATE TABLE "uso_desague" (
    "id_Udesague" SERIAL NOT NULL,
    "nombre_Udesague" VARCHAR(100),
    "evidencia_Udesague" TEXT,
    "id_eps" INTEGER,

    CONSTRAINT "uso_desague_pkey" PRIMARY KEY ("id_Udesague")
);

-- CreateTable
CREATE TABLE "inspeccion_desague" (
    "id_inspeccion_desague" SERIAL NOT NULL,
    "id_ficha" INTEGER,
    "id_Cdesague" INTEGER,
    "id_UCdesague" INTEGER,
    "id_geoDesague" INTEGER,
    "id_Udesague" INTEGER,
    "id_eps" INTEGER,

    CONSTRAINT "inspeccion_desague_pkey" PRIMARY KEY ("id_inspeccion_desague")
);

-- AddForeignKey
ALTER TABLE "region" ADD CONSTRAINT "region_id_pais_fkey" FOREIGN KEY ("id_pais") REFERENCES "pais"("id_pais") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "eps" ADD CONSTRAINT "eps_id_pais_fkey" FOREIGN KEY ("id_pais") REFERENCES "pais"("id_pais") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "eps" ADD CONSTRAINT "eps_id_region_fkey" FOREIGN KEY ("id_region") REFERENCES "region"("id_region") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "localidad" ADD CONSTRAINT "localidad_id_eps_fkey" FOREIGN KEY ("id_eps") REFERENCES "eps"("id_eps") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ruta" ADD CONSTRAINT "ruta_id_pais_fkey" FOREIGN KEY ("id_pais") REFERENCES "pais"("id_pais") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ruta" ADD CONSTRAINT "ruta_id_eps_fkey" FOREIGN KEY ("id_eps") REFERENCES "eps"("id_eps") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ruta" ADD CONSTRAINT "ruta_id_localidad_fkey" FOREIGN KEY ("id_localidad") REFERENCES "localidad"("id_localidad") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "suministro" ADD CONSTRAINT "suministro_id_pais_fkey" FOREIGN KEY ("id_pais") REFERENCES "pais"("id_pais") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "suministro" ADD CONSTRAINT "suministro_id_eps_fkey" FOREIGN KEY ("id_eps") REFERENCES "eps"("id_eps") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "suministro" ADD CONSTRAINT "suministro_id_ruta_fkey" FOREIGN KEY ("id_ruta") REFERENCES "ruta"("id_ruta") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "conexion_agua" ADD CONSTRAINT "conexion_agua_id_suministro_fkey" FOREIGN KEY ("id_suministro") REFERENCES "suministro"("id_suministro") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "conexion_desague" ADD CONSTRAINT "conexion_desague_id_suministro_fkey" FOREIGN KEY ("id_suministro") REFERENCES "suministro"("id_suministro") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "medidor" ADD CONSTRAINT "medidor_id_suministro_fkey" FOREIGN KEY ("id_suministro") REFERENCES "suministro"("id_suministro") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "actividad" ADD CONSTRAINT "actividad_id_proceso_fkey" FOREIGN KEY ("id_proceso") REFERENCES "proceso"("id_proceso") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "orden_trabajo" ADD CONSTRAINT "orden_trabajo_id_pais_fkey" FOREIGN KEY ("id_pais") REFERENCES "pais"("id_pais") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "orden_trabajo" ADD CONSTRAINT "orden_trabajo_id_eps_fkey" FOREIGN KEY ("id_eps") REFERENCES "eps"("id_eps") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "orden_trabajo" ADD CONSTRAINT "orden_trabajo_id_actividad_fkey" FOREIGN KEY ("id_actividad") REFERENCES "actividad"("id_actividad") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "orden_trabajo" ADD CONSTRAINT "orden_trabajo_id_suministro_fkey" FOREIGN KEY ("id_suministro") REFERENCES "suministro"("id_suministro") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ejecucion" ADD CONSTRAINT "ejecucion_id_orden_fkey" FOREIGN KEY ("id_orden") REFERENCES "orden_trabajo"("id_orden") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "evidencia" ADD CONSTRAINT "evidencia_id_ejecucion_fkey" FOREIGN KEY ("id_ejecucion") REFERENCES "ejecucion"("id_ejecucion") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ejecucion_impedimento" ADD CONSTRAINT "ejecucion_impedimento_id_ejecucion_fkey" FOREIGN KEY ("id_ejecucion") REFERENCES "ejecucion"("id_ejecucion") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ejecucion_impedimento" ADD CONSTRAINT "ejecucion_impedimento_id_impedimento_fkey" FOREIGN KEY ("id_impedimento") REFERENCES "impedimento"("id_impedimento") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "verificacion" ADD CONSTRAINT "verificacion_id_ejecucion_fkey" FOREIGN KEY ("id_ejecucion") REFERENCES "ejecucion"("id_ejecucion") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "indicador" ADD CONSTRAINT "indicador_id_perspectiva_fkey" FOREIGN KEY ("id_perspectiva") REFERENCES "perspectiva_bsc"("id_perspectiva") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "indicador" ADD CONSTRAINT "indicador_id_pais_fkey" FOREIGN KEY ("id_pais") REFERENCES "pais"("id_pais") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "indicador" ADD CONSTRAINT "indicador_id_eps_fkey" FOREIGN KEY ("id_eps") REFERENCES "eps"("id_eps") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "meta_mensual" ADD CONSTRAINT "meta_mensual_id_indicador_fkey" FOREIGN KEY ("id_indicador") REFERENCES "indicador"("id_indicador") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "medicion_indicador" ADD CONSTRAINT "medicion_indicador_id_indicador_fkey" FOREIGN KEY ("id_indicador") REFERENCES "indicador"("id_indicador") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "resultado_incentivo" ADD CONSTRAINT "resultado_incentivo_id_medicion_fkey" FOREIGN KEY ("id_medicion") REFERENCES "medicion_indicador"("id_medicion") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "usuario" ADD CONSTRAINT "usuario_id_eps_fkey" FOREIGN KEY ("id_eps") REFERENCES "eps"("id_eps") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ficha" ADD CONSTRAINT "ficha_id_eps_fkey" FOREIGN KEY ("id_eps") REFERENCES "eps"("id_eps") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tipo_predio" ADD CONSTRAINT "tipo_predio_id_eps_fkey" FOREIGN KEY ("id_eps") REFERENCES "eps"("id_eps") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "actividad_del_predio" ADD CONSTRAINT "actividad_del_predio_id_eps_fkey" FOREIGN KEY ("id_eps") REFERENCES "eps"("id_eps") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "georeferencia_predio" ADD CONSTRAINT "georeferencia_predio_id_eps_fkey" FOREIGN KEY ("id_eps") REFERENCES "eps"("id_eps") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "condicion_del_predio" ADD CONSTRAINT "condicion_del_predio_id_ficha_fkey" FOREIGN KEY ("id_ficha") REFERENCES "ficha"("id_ficha") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "condicion_del_predio" ADD CONSTRAINT "condicion_del_predio_id_tPredio_fkey" FOREIGN KEY ("id_tPredio") REFERENCES "tipo_predio"("id_tPredio") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "condicion_del_predio" ADD CONSTRAINT "condicion_del_predio_id_acPredio_fkey" FOREIGN KEY ("id_acPredio") REFERENCES "actividad_del_predio"("id_acPredio") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "condicion_del_predio" ADD CONSTRAINT "condicion_del_predio_id_geoPredio_fkey" FOREIGN KEY ("id_geoPredio") REFERENCES "georeferencia_predio"("id_geoPredio") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "condicion_del_predio" ADD CONSTRAINT "condicion_del_predio_id_eps_fkey" FOREIGN KEY ("id_eps") REFERENCES "eps"("id_eps") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "medidor_predio" ADD CONSTRAINT "medidor_predio_id_condicion_predio_fkey" FOREIGN KEY ("id_condicion_predio") REFERENCES "condicion_del_predio"("id_condicion_predio") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "medidor_predio" ADD CONSTRAINT "medidor_predio_id_eps_fkey" FOREIGN KEY ("id_eps") REFERENCES "eps"("id_eps") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ubicacion_conexion" ADD CONSTRAINT "ubicacion_conexion_id_eps_fkey" FOREIGN KEY ("id_eps") REFERENCES "eps"("id_eps") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "georeferencia_conexion" ADD CONSTRAINT "georeferencia_conexion_id_eps_fkey" FOREIGN KEY ("id_eps") REFERENCES "eps"("id_eps") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "situacion_conexion" ADD CONSTRAINT "situacion_conexion_id_eps_fkey" FOREIGN KEY ("id_eps") REFERENCES "eps"("id_eps") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "estado_caja" ADD CONSTRAINT "estado_caja_id_eps_fkey" FOREIGN KEY ("id_eps") REFERENCES "eps"("id_eps") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "lugar_conexion" ADD CONSTRAINT "lugar_conexion_id_eps_fkey" FOREIGN KEY ("id_eps") REFERENCES "eps"("id_eps") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "datos_conexion_impedimentos" ADD CONSTRAINT "datos_conexion_impedimentos_id_eps_fkey" FOREIGN KEY ("id_eps") REFERENCES "eps"("id_eps") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "conexion_agua_predio" ADD CONSTRAINT "conexion_agua_predio_id_ficha_fkey" FOREIGN KEY ("id_ficha") REFERENCES "ficha"("id_ficha") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "conexion_agua_predio" ADD CONSTRAINT "conexion_agua_predio_id_Uconexion_fkey" FOREIGN KEY ("id_Uconexion") REFERENCES "ubicacion_conexion"("id_Uconexion") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "conexion_agua_predio" ADD CONSTRAINT "conexion_agua_predio_id_geoConexion_fkey" FOREIGN KEY ("id_geoConexion") REFERENCES "georeferencia_conexion"("id_geoConexion") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "conexion_agua_predio" ADD CONSTRAINT "conexion_agua_predio_id_Sconexion_fkey" FOREIGN KEY ("id_Sconexion") REFERENCES "situacion_conexion"("id_Sconexion") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "conexion_agua_predio" ADD CONSTRAINT "conexion_agua_predio_id_estado_caja_fkey" FOREIGN KEY ("id_estado_caja") REFERENCES "estado_caja"("id_estado_caja") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "conexion_agua_predio" ADD CONSTRAINT "conexion_agua_predio_id_Lconexion_fkey" FOREIGN KEY ("id_Lconexion") REFERENCES "lugar_conexion"("id_Lconexion") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "conexion_agua_predio" ADD CONSTRAINT "conexion_agua_predio_id_Dconexion_fkey" FOREIGN KEY ("id_Dconexion") REFERENCES "datos_conexion_impedimentos"("id_Dconexion") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "conexion_agua_predio" ADD CONSTRAINT "conexion_agua_predio_id_eps_fkey" FOREIGN KEY ("id_eps") REFERENCES "eps"("id_eps") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "estado_caja_desague" ADD CONSTRAINT "estado_caja_desague_id_eps_fkey" FOREIGN KEY ("id_eps") REFERENCES "eps"("id_eps") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ubicacion_conexion_desague" ADD CONSTRAINT "ubicacion_conexion_desague_id_eps_fkey" FOREIGN KEY ("id_eps") REFERENCES "eps"("id_eps") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "georreferencia_desague" ADD CONSTRAINT "georreferencia_desague_id_eps_fkey" FOREIGN KEY ("id_eps") REFERENCES "eps"("id_eps") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "uso_desague" ADD CONSTRAINT "uso_desague_id_eps_fkey" FOREIGN KEY ("id_eps") REFERENCES "eps"("id_eps") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "inspeccion_desague" ADD CONSTRAINT "inspeccion_desague_id_ficha_fkey" FOREIGN KEY ("id_ficha") REFERENCES "ficha"("id_ficha") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "inspeccion_desague" ADD CONSTRAINT "inspeccion_desague_id_Cdesague_fkey" FOREIGN KEY ("id_Cdesague") REFERENCES "estado_caja_desague"("id_Cdesague") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "inspeccion_desague" ADD CONSTRAINT "inspeccion_desague_id_UCdesague_fkey" FOREIGN KEY ("id_UCdesague") REFERENCES "ubicacion_conexion_desague"("id_UCdesague") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "inspeccion_desague" ADD CONSTRAINT "inspeccion_desague_id_geoDesague_fkey" FOREIGN KEY ("id_geoDesague") REFERENCES "georreferencia_desague"("id_geoDesague") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "inspeccion_desague" ADD CONSTRAINT "inspeccion_desague_id_Udesague_fkey" FOREIGN KEY ("id_Udesague") REFERENCES "uso_desague"("id_Udesague") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "inspeccion_desague" ADD CONSTRAINT "inspeccion_desague_id_eps_fkey" FOREIGN KEY ("id_eps") REFERENCES "eps"("id_eps") ON DELETE SET NULL ON UPDATE CASCADE;
