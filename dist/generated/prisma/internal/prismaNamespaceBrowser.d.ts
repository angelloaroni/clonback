import * as runtime from "@prisma/client/runtime/index-browser";
export type * from '../models.js';
export type * from './prismaNamespace.js';
export declare const Decimal: typeof runtime.Decimal;
export declare const NullTypes: {
    DbNull: (new (secret: never) => typeof runtime.objectEnumValues.instances.DbNull);
    JsonNull: (new (secret: never) => typeof runtime.objectEnumValues.instances.JsonNull);
    AnyNull: (new (secret: never) => typeof runtime.objectEnumValues.instances.AnyNull);
};
/**
 * Helper for filtering JSON entries that have `null` on the database (empty on the db)
 *
 * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
 */
export declare const DbNull: {
    "__#private@#private": any;
    _getNamespace(): string;
    _getName(): string;
    toString(): string;
};
/**
 * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
 *
 * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
 */
export declare const JsonNull: {
    "__#private@#private": any;
    _getNamespace(): string;
    _getName(): string;
    toString(): string;
};
/**
 * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
 *
 * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
 */
export declare const AnyNull: {
    "__#private@#private": any;
    _getNamespace(): string;
    _getName(): string;
    toString(): string;
};
export declare const ModelName: {
    readonly pais: "pais";
    readonly region: "region";
    readonly eps: "eps";
    readonly localidad: "localidad";
    readonly ruta: "ruta";
    readonly suministro: "suministro";
    readonly conexion_agua: "conexion_agua";
    readonly conexion_desague: "conexion_desague";
    readonly medidor: "medidor";
    readonly proceso: "proceso";
    readonly actividad: "actividad";
    readonly orden_trabajo: "orden_trabajo";
    readonly ejecucion: "ejecucion";
    readonly evidencia: "evidencia";
    readonly impedimento: "impedimento";
    readonly ejecucion_impedimento: "ejecucion_impedimento";
    readonly verificacion: "verificacion";
    readonly perspectiva_bsc: "perspectiva_bsc";
    readonly indicador: "indicador";
    readonly meta_mensual: "meta_mensual";
    readonly medicion_indicador: "medicion_indicador";
    readonly resultado_incentivo: "resultado_incentivo";
    readonly usuario: "usuario";
    readonly ficha: "ficha";
    readonly tipo_predio: "tipo_predio";
    readonly actividad_del_predio: "actividad_del_predio";
    readonly georeferencia_predio: "georeferencia_predio";
    readonly condicion_del_predio: "condicion_del_predio";
    readonly medidor_predio: "medidor_predio";
    readonly ubicacion_conexion: "ubicacion_conexion";
    readonly georeferencia_conexion: "georeferencia_conexion";
    readonly situacion_conexion: "situacion_conexion";
    readonly estado_caja: "estado_caja";
    readonly lugar_conexion: "lugar_conexion";
    readonly datos_conexion_impedimentos: "datos_conexion_impedimentos";
    readonly conexion_agua_predio: "conexion_agua_predio";
    readonly estado_caja_desague: "estado_caja_desague";
    readonly ubicacion_conexion_desague: "ubicacion_conexion_desague";
    readonly georreferencia_desague: "georreferencia_desague";
    readonly uso_desague: "uso_desague";
    readonly inspeccion_desague: "inspeccion_desague";
    readonly verificado: "verificado";
};
export type ModelName = (typeof ModelName)[keyof typeof ModelName];
export declare const TransactionIsolationLevel: {
    readonly ReadUncommitted: "ReadUncommitted";
    readonly ReadCommitted: "ReadCommitted";
    readonly RepeatableRead: "RepeatableRead";
    readonly Serializable: "Serializable";
};
export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel];
export declare const PaisScalarFieldEnum: {
    readonly id_pais: "id_pais";
    readonly codigo_iso: "codigo_iso";
    readonly nombre_pais: "nombre_pais";
    readonly moneda_oficial: "moneda_oficial";
    readonly zona_horaria: "zona_horaria";
    readonly idioma_principal: "idioma_principal";
    readonly estado: "estado";
};
export type PaisScalarFieldEnum = (typeof PaisScalarFieldEnum)[keyof typeof PaisScalarFieldEnum];
export declare const RegionScalarFieldEnum: {
    readonly id_region: "id_region";
    readonly id_pais: "id_pais";
    readonly nombre_region: "nombre_region";
    readonly codigo_region: "codigo_region";
    readonly estado: "estado";
};
export type RegionScalarFieldEnum = (typeof RegionScalarFieldEnum)[keyof typeof RegionScalarFieldEnum];
export declare const EpsScalarFieldEnum: {
    readonly id_eps: "id_eps";
    readonly id_pais: "id_pais";
    readonly id_region: "id_region";
    readonly codigo_eps: "codigo_eps";
    readonly nombre_eps: "nombre_eps";
    readonly regulador_local: "regulador_local";
    readonly esquema_tarifario: "esquema_tarifario";
    readonly ruc_equivalente: "ruc_equivalente";
    readonly estado: "estado";
};
export type EpsScalarFieldEnum = (typeof EpsScalarFieldEnum)[keyof typeof EpsScalarFieldEnum];
export declare const LocalidadScalarFieldEnum: {
    readonly id_localidad: "id_localidad";
    readonly id_eps: "id_eps";
    readonly nombre_localidad: "nombre_localidad";
    readonly tipo_localidad: "tipo_localidad";
    readonly estado: "estado";
};
export type LocalidadScalarFieldEnum = (typeof LocalidadScalarFieldEnum)[keyof typeof LocalidadScalarFieldEnum];
export declare const RutaScalarFieldEnum: {
    readonly id_ruta: "id_ruta";
    readonly id_pais: "id_pais";
    readonly id_eps: "id_eps";
    readonly id_localidad: "id_localidad";
    readonly codigo_ruta: "codigo_ruta";
    readonly tipo_ruta: "tipo_ruta";
    readonly zona_operativa: "zona_operativa";
    readonly estado: "estado";
};
export type RutaScalarFieldEnum = (typeof RutaScalarFieldEnum)[keyof typeof RutaScalarFieldEnum];
export declare const SuministroScalarFieldEnum: {
    readonly id_suministro: "id_suministro";
    readonly id_pais: "id_pais";
    readonly id_eps: "id_eps";
    readonly id_ruta: "id_ruta";
    readonly codigo_usuario: "codigo_usuario";
    readonly nombre_titular: "nombre_titular";
    readonly documento_titular: "documento_titular";
    readonly direccion: "direccion";
    readonly referencia_direccion: "referencia_direccion";
    readonly lat_predio: "lat_predio";
    readonly lon_predio: "lon_predio";
    readonly categoria_servicio: "categoria_servicio";
    readonly estado_operativo_real: "estado_operativo_real";
    readonly fecha_alta: "fecha_alta";
    readonly fecha_baja: "fecha_baja";
};
export type SuministroScalarFieldEnum = (typeof SuministroScalarFieldEnum)[keyof typeof SuministroScalarFieldEnum];
export declare const Conexion_aguaScalarFieldEnum: {
    readonly id_conexion_agua: "id_conexion_agua";
    readonly id_suministro: "id_suministro";
    readonly diametro_tuberia: "diametro_tuberia";
    readonly material_tuberia: "material_tuberia";
    readonly ubicacion: "ubicacion";
    readonly lat_conexion: "lat_conexion";
    readonly lon_conexion: "lon_conexion";
    readonly estado_caja: "estado_caja";
    readonly situacion_conexion: "situacion_conexion";
    readonly fecha_inspeccion: "fecha_inspeccion";
};
export type Conexion_aguaScalarFieldEnum = (typeof Conexion_aguaScalarFieldEnum)[keyof typeof Conexion_aguaScalarFieldEnum];
export declare const Conexion_desagueScalarFieldEnum: {
    readonly id_conexion_desague: "id_conexion_desague";
    readonly id_suministro: "id_suministro";
    readonly tipo_descarga: "tipo_descarga";
    readonly estado_caja: "estado_caja";
    readonly lat_conexion: "lat_conexion";
    readonly lon_conexion: "lon_conexion";
    readonly uso_reciente: "uso_reciente";
    readonly fecha_inspeccion: "fecha_inspeccion";
};
export type Conexion_desagueScalarFieldEnum = (typeof Conexion_desagueScalarFieldEnum)[keyof typeof Conexion_desagueScalarFieldEnum];
export declare const MedidorScalarFieldEnum: {
    readonly id_medidor: "id_medidor";
    readonly id_suministro: "id_suministro";
    readonly numero_serie: "numero_serie";
    readonly marca: "marca";
    readonly modelo: "modelo";
    readonly diametro: "diametro";
    readonly lectura_actual: "lectura_actual";
    readonly fecha_ultima_lectura: "fecha_ultima_lectura";
    readonly estado_medidor: "estado_medidor";
    readonly fecha_instalacion: "fecha_instalacion";
};
export type MedidorScalarFieldEnum = (typeof MedidorScalarFieldEnum)[keyof typeof MedidorScalarFieldEnum];
export declare const ProcesoScalarFieldEnum: {
    readonly id_proceso: "id_proceso";
    readonly nombre_proceso: "nombre_proceso";
    readonly descripcion: "descripcion";
    readonly estado: "estado";
};
export type ProcesoScalarFieldEnum = (typeof ProcesoScalarFieldEnum)[keyof typeof ProcesoScalarFieldEnum];
export declare const ActividadScalarFieldEnum: {
    readonly id_actividad: "id_actividad";
    readonly id_proceso: "id_proceso";
    readonly codigo_actividad: "codigo_actividad";
    readonly nombre_actividad: "nombre_actividad";
    readonly requiere_georef: "requiere_georef";
    readonly requiere_fotografia: "requiere_fotografia";
    readonly plazo_maximo_horas: "plazo_maximo_horas";
    readonly criterio_atendido: "criterio_atendido";
    readonly impacto_indicador: "impacto_indicador";
    readonly estado: "estado";
};
export type ActividadScalarFieldEnum = (typeof ActividadScalarFieldEnum)[keyof typeof ActividadScalarFieldEnum];
export declare const Orden_trabajoScalarFieldEnum: {
    readonly id_orden: "id_orden";
    readonly id_pais: "id_pais";
    readonly id_eps: "id_eps";
    readonly id_actividad: "id_actividad";
    readonly id_suministro: "id_suministro";
    readonly prioridad: "prioridad";
    readonly fecha_asignacion: "fecha_asignacion";
    readonly fecha_programada: "fecha_programada";
    readonly fecha_limite: "fecha_limite";
    readonly estado_orden: "estado_orden";
    readonly canal_origen: "canal_origen";
};
export type Orden_trabajoScalarFieldEnum = (typeof Orden_trabajoScalarFieldEnum)[keyof typeof Orden_trabajoScalarFieldEnum];
export declare const EjecucionScalarFieldEnum: {
    readonly id_ejecucion: "id_ejecucion";
    readonly id_orden: "id_orden";
    readonly id_usuario: "id_usuario";
    readonly fecha_inicio: "fecha_inicio";
    readonly fecha_fin: "fecha_fin";
    readonly lat_ejecucion: "lat_ejecucion";
    readonly lon_ejecucion: "lon_ejecucion";
    readonly resultado: "resultado";
    readonly descripcion_trabajo: "descripcion_trabajo";
    readonly cumple_plazo: "cumple_plazo";
    readonly requiere_subsanacion: "requiere_subsanacion";
    readonly estado_validacion: "estado_validacion";
};
export type EjecucionScalarFieldEnum = (typeof EjecucionScalarFieldEnum)[keyof typeof EjecucionScalarFieldEnum];
export declare const EvidenciaScalarFieldEnum: {
    readonly id_evidencia: "id_evidencia";
    readonly id_ejecucion: "id_ejecucion";
    readonly tipo_evidencia: "tipo_evidencia";
    readonly url_archivo: "url_archivo";
    readonly peso_archivo_kb: "peso_archivo_kb";
    readonly hash_integridad: "hash_integridad";
    readonly fecha_registro: "fecha_registro";
};
export type EvidenciaScalarFieldEnum = (typeof EvidenciaScalarFieldEnum)[keyof typeof EvidenciaScalarFieldEnum];
export declare const ImpedimentoScalarFieldEnum: {
    readonly id_impedimento: "id_impedimento";
    readonly codigo_impedimento: "codigo_impedimento";
    readonly descripcion: "descripcion";
    readonly tipo_impedimento: "tipo_impedimento";
    readonly area_responsable: "area_responsable";
    readonly plazo_subsanacion_horas: "plazo_subsanacion_horas";
    readonly afecta_indicador: "afecta_indicador";
};
export type ImpedimentoScalarFieldEnum = (typeof ImpedimentoScalarFieldEnum)[keyof typeof ImpedimentoScalarFieldEnum];
export declare const Ejecucion_impedimentoScalarFieldEnum: {
    readonly id_ejec_imp: "id_ejec_imp";
    readonly id_ejecucion: "id_ejecucion";
    readonly id_impedimento: "id_impedimento";
    readonly fecha_registro: "fecha_registro";
    readonly fecha_derivacion: "fecha_derivacion";
    readonly fecha_subsanacion: "fecha_subsanacion";
    readonly estado_impedimento: "estado_impedimento";
};
export type Ejecucion_impedimentoScalarFieldEnum = (typeof Ejecucion_impedimentoScalarFieldEnum)[keyof typeof Ejecucion_impedimentoScalarFieldEnum];
export declare const VerificacionScalarFieldEnum: {
    readonly id_verificacion: "id_verificacion";
    readonly id_ejecucion: "id_ejecucion";
    readonly tipo_verificacion: "tipo_verificacion";
    readonly resultado_verificacion: "resultado_verificacion";
    readonly inconsistencia_detectada: "inconsistencia_detectada";
    readonly descripcion_inconsistencia: "descripcion_inconsistencia";
    readonly fecha_verificacion: "fecha_verificacion";
    readonly usuario_verificador: "usuario_verificador";
};
export type VerificacionScalarFieldEnum = (typeof VerificacionScalarFieldEnum)[keyof typeof VerificacionScalarFieldEnum];
export declare const Perspectiva_bscScalarFieldEnum: {
    readonly id_perspectiva: "id_perspectiva";
    readonly nombre_perspectiva: "nombre_perspectiva";
    readonly descripcion: "descripcion";
};
export type Perspectiva_bscScalarFieldEnum = (typeof Perspectiva_bscScalarFieldEnum)[keyof typeof Perspectiva_bscScalarFieldEnum];
export declare const IndicadorScalarFieldEnum: {
    readonly id_indicador: "id_indicador";
    readonly id_perspectiva: "id_perspectiva";
    readonly id_pais: "id_pais";
    readonly id_eps: "id_eps";
    readonly codigo_indicador: "codigo_indicador";
    readonly nombre_indicador: "nombre_indicador";
    readonly formula_calculo: "formula_calculo";
    readonly tipo_indicador: "tipo_indicador";
    readonly frecuencia_medicion: "frecuencia_medicion";
    readonly unidad_medida: "unidad_medida";
    readonly estado: "estado";
};
export type IndicadorScalarFieldEnum = (typeof IndicadorScalarFieldEnum)[keyof typeof IndicadorScalarFieldEnum];
export declare const Meta_mensualScalarFieldEnum: {
    readonly id_meta: "id_meta";
    readonly id_indicador: "id_indicador";
    readonly anio: "anio";
    readonly mes: "mes";
    readonly valor_meta: "valor_meta";
    readonly rango_tolerancia: "rango_tolerancia";
    readonly fecha_registro: "fecha_registro";
};
export type Meta_mensualScalarFieldEnum = (typeof Meta_mensualScalarFieldEnum)[keyof typeof Meta_mensualScalarFieldEnum];
export declare const Medicion_indicadorScalarFieldEnum: {
    readonly id_medicion: "id_medicion";
    readonly id_indicador: "id_indicador";
    readonly anio: "anio";
    readonly mes: "mes";
    readonly valor_real: "valor_real";
    readonly porcentaje_cumplimiento: "porcentaje_cumplimiento";
    readonly fecha_calculo: "fecha_calculo";
};
export type Medicion_indicadorScalarFieldEnum = (typeof Medicion_indicadorScalarFieldEnum)[keyof typeof Medicion_indicadorScalarFieldEnum];
export declare const Resultado_incentivoScalarFieldEnum: {
    readonly id_resultado: "id_resultado";
    readonly id_medicion: "id_medicion";
    readonly tipo_resultado: "tipo_resultado";
    readonly monto_calculado: "monto_calculado";
    readonly estado_aprobacion: "estado_aprobacion";
    readonly fecha_aprobacion: "fecha_aprobacion";
};
export type Resultado_incentivoScalarFieldEnum = (typeof Resultado_incentivoScalarFieldEnum)[keyof typeof Resultado_incentivoScalarFieldEnum];
export declare const UsuarioScalarFieldEnum: {
    readonly id_usuario: "id_usuario";
    readonly codigo_usuario: "codigo_usuario";
    readonly dni_usuario: "dni_usuario";
    readonly nombre_completo: "nombre_completo";
    readonly id_eps: "id_eps";
    readonly cargo_usuario: "cargo_usuario";
    readonly firma: "firma";
};
export type UsuarioScalarFieldEnum = (typeof UsuarioScalarFieldEnum)[keyof typeof UsuarioScalarFieldEnum];
export declare const FichaScalarFieldEnum: {
    readonly id_ficha: "id_ficha";
    readonly nombre_inspector: "nombre_inspector";
    readonly id_inspector: "id_inspector";
    readonly DNI_inspector: "DNI_inspector";
    readonly firma_inspector: "firma_inspector";
    readonly id_eps: "id_eps";
    readonly esCorrecto: "esCorrecto";
};
export type FichaScalarFieldEnum = (typeof FichaScalarFieldEnum)[keyof typeof FichaScalarFieldEnum];
export declare const Tipo_predioScalarFieldEnum: {
    readonly id_tPredio: "id_tPredio";
    readonly nombre_tPredio: "nombre_tPredio";
    readonly id_eps: "id_eps";
};
export type Tipo_predioScalarFieldEnum = (typeof Tipo_predioScalarFieldEnum)[keyof typeof Tipo_predioScalarFieldEnum];
export declare const Actividad_del_predioScalarFieldEnum: {
    readonly id_acPredio: "id_acPredio";
    readonly nombre_acPredio: "nombre_acPredio";
    readonly id_eps: "id_eps";
};
export type Actividad_del_predioScalarFieldEnum = (typeof Actividad_del_predioScalarFieldEnum)[keyof typeof Actividad_del_predioScalarFieldEnum];
export declare const Georeferencia_predioScalarFieldEnum: {
    readonly id_geoPredio: "id_geoPredio";
    readonly latitud_predio: "latitud_predio";
    readonly longitud_predio: "longitud_predio";
    readonly id_eps: "id_eps";
};
export type Georeferencia_predioScalarFieldEnum = (typeof Georeferencia_predioScalarFieldEnum)[keyof typeof Georeferencia_predioScalarFieldEnum];
export declare const Condicion_del_predioScalarFieldEnum: {
    readonly id_condicion_predio: "id_condicion_predio";
    readonly id_ficha: "id_ficha";
    readonly id_tPredio: "id_tPredio";
    readonly predio_habitado: "predio_habitado";
    readonly id_acPredio: "id_acPredio";
    readonly evidencia_predio: "evidencia_predio";
    readonly id_geoPredio: "id_geoPredio";
    readonly id_eps: "id_eps";
};
export type Condicion_del_predioScalarFieldEnum = (typeof Condicion_del_predioScalarFieldEnum)[keyof typeof Condicion_del_predioScalarFieldEnum];
export declare const Medidor_predioScalarFieldEnum: {
    readonly id_medidor_predio: "id_medidor_predio";
    readonly id_condicion_predio: "id_condicion_predio";
    readonly numero_medidor: "numero_medidor";
    readonly lectura_medidor: "lectura_medidor";
    readonly evidencia_medidor: "evidencia_medidor";
    readonly id_eps: "id_eps";
};
export type Medidor_predioScalarFieldEnum = (typeof Medidor_predioScalarFieldEnum)[keyof typeof Medidor_predioScalarFieldEnum];
export declare const Ubicacion_conexionScalarFieldEnum: {
    readonly id_Uconexion: "id_Uconexion";
    readonly nombre_Uconexion: "nombre_Uconexion";
    readonly id_eps: "id_eps";
};
export type Ubicacion_conexionScalarFieldEnum = (typeof Ubicacion_conexionScalarFieldEnum)[keyof typeof Ubicacion_conexionScalarFieldEnum];
export declare const Georeferencia_conexionScalarFieldEnum: {
    readonly id_geoConexion: "id_geoConexion";
    readonly latitud_conexion: "latitud_conexion";
    readonly longitud_conexion: "longitud_conexion";
    readonly id_eps: "id_eps";
};
export type Georeferencia_conexionScalarFieldEnum = (typeof Georeferencia_conexionScalarFieldEnum)[keyof typeof Georeferencia_conexionScalarFieldEnum];
export declare const Situacion_conexionScalarFieldEnum: {
    readonly id_Sconexion: "id_Sconexion";
    readonly nombre_Sconexion: "nombre_Sconexion";
    readonly evidencia_Sconexion: "evidencia_Sconexion";
    readonly id_eps: "id_eps";
};
export type Situacion_conexionScalarFieldEnum = (typeof Situacion_conexionScalarFieldEnum)[keyof typeof Situacion_conexionScalarFieldEnum];
export declare const Estado_cajaScalarFieldEnum: {
    readonly id_estado_caja: "id_estado_caja";
    readonly caja: "caja";
    readonly marco_tapa: "marco_tapa";
    readonly id_eps: "id_eps";
};
export type Estado_cajaScalarFieldEnum = (typeof Estado_cajaScalarFieldEnum)[keyof typeof Estado_cajaScalarFieldEnum];
export declare const Lugar_conexionScalarFieldEnum: {
    readonly id_Lconexion: "id_Lconexion";
    readonly nombre_Lconexion: "nombre_Lconexion";
    readonly evidencia_Lconexion: "evidencia_Lconexion";
    readonly id_eps: "id_eps";
};
export type Lugar_conexionScalarFieldEnum = (typeof Lugar_conexionScalarFieldEnum)[keyof typeof Lugar_conexionScalarFieldEnum];
export declare const Datos_conexion_impedimentosScalarFieldEnum: {
    readonly id_Dconexion: "id_Dconexion";
    readonly nombre_Dconexion: "nombre_Dconexion";
    readonly evidencia_Dconexion: "evidencia_Dconexion";
    readonly id_eps: "id_eps";
};
export type Datos_conexion_impedimentosScalarFieldEnum = (typeof Datos_conexion_impedimentosScalarFieldEnum)[keyof typeof Datos_conexion_impedimentosScalarFieldEnum];
export declare const Conexion_agua_predioScalarFieldEnum: {
    readonly id_conexion_agua: "id_conexion_agua";
    readonly id_ficha: "id_ficha";
    readonly id_Uconexion: "id_Uconexion";
    readonly id_geoConexion: "id_geoConexion";
    readonly evidencia_conexion: "evidencia_conexion";
    readonly id_Sconexion: "id_Sconexion";
    readonly id_estado_caja: "id_estado_caja";
    readonly id_Lconexion: "id_Lconexion";
    readonly material_pista: "material_pista";
    readonly evidencia_material_pista: "evidencia_material_pista";
    readonly material_vereda: "material_vereda";
    readonly evidencia_material_vereda: "evidencia_material_vereda";
    readonly id_Dconexion: "id_Dconexion";
    readonly id_eps: "id_eps";
};
export type Conexion_agua_predioScalarFieldEnum = (typeof Conexion_agua_predioScalarFieldEnum)[keyof typeof Conexion_agua_predioScalarFieldEnum];
export declare const Estado_caja_desagueScalarFieldEnum: {
    readonly id_Cdesague: "id_Cdesague";
    readonly nombre_Cdesague: "nombre_Cdesague";
    readonly evidencia_Cdesague: "evidencia_Cdesague";
    readonly id_eps: "id_eps";
};
export type Estado_caja_desagueScalarFieldEnum = (typeof Estado_caja_desagueScalarFieldEnum)[keyof typeof Estado_caja_desagueScalarFieldEnum];
export declare const Ubicacion_conexion_desagueScalarFieldEnum: {
    readonly id_UCdesague: "id_UCdesague";
    readonly nombre_UCdesague: "nombre_UCdesague";
    readonly evidencia_UCdesague: "evidencia_UCdesague";
    readonly id_eps: "id_eps";
};
export type Ubicacion_conexion_desagueScalarFieldEnum = (typeof Ubicacion_conexion_desagueScalarFieldEnum)[keyof typeof Ubicacion_conexion_desagueScalarFieldEnum];
export declare const Georreferencia_desagueScalarFieldEnum: {
    readonly id_geoDesague: "id_geoDesague";
    readonly latitud_desague: "latitud_desague";
    readonly longitud_desague: "longitud_desague";
    readonly id_eps: "id_eps";
};
export type Georreferencia_desagueScalarFieldEnum = (typeof Georreferencia_desagueScalarFieldEnum)[keyof typeof Georreferencia_desagueScalarFieldEnum];
export declare const Uso_desagueScalarFieldEnum: {
    readonly id_Udesague: "id_Udesague";
    readonly nombre_Udesague: "nombre_Udesague";
    readonly evidencia_Udesague: "evidencia_Udesague";
    readonly id_eps: "id_eps";
};
export type Uso_desagueScalarFieldEnum = (typeof Uso_desagueScalarFieldEnum)[keyof typeof Uso_desagueScalarFieldEnum];
export declare const Inspeccion_desagueScalarFieldEnum: {
    readonly id_inspeccion_desague: "id_inspeccion_desague";
    readonly id_ficha: "id_ficha";
    readonly id_Cdesague: "id_Cdesague";
    readonly id_UCdesague: "id_UCdesague";
    readonly id_geoDesague: "id_geoDesague";
    readonly id_Udesague: "id_Udesague";
    readonly id_eps: "id_eps";
};
export type Inspeccion_desagueScalarFieldEnum = (typeof Inspeccion_desagueScalarFieldEnum)[keyof typeof Inspeccion_desagueScalarFieldEnum];
export declare const VerificadoScalarFieldEnum: {
    readonly id_ficha: "id_ficha";
    readonly id_usuario: "id_usuario";
    readonly id_eps: "id_eps";
    readonly informacion: "informacion";
};
export type VerificadoScalarFieldEnum = (typeof VerificadoScalarFieldEnum)[keyof typeof VerificadoScalarFieldEnum];
export declare const SortOrder: {
    readonly asc: "asc";
    readonly desc: "desc";
};
export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder];
export declare const QueryMode: {
    readonly default: "default";
    readonly insensitive: "insensitive";
};
export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode];
export declare const NullsOrder: {
    readonly first: "first";
    readonly last: "last";
};
export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder];
//# sourceMappingURL=prismaNamespaceBrowser.d.ts.map