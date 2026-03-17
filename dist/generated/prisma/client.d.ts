import * as runtime from "@prisma/client/runtime/library";
import * as $Class from "./internal/class.js";
import * as Prisma from "./internal/prismaNamespace.js";
export * as $Enums from './enums.js';
export * from "./enums.js";
/**
 * ## Prisma Client
 *
 * Type-safe database client for TypeScript
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more Pais
 * const pais = await prisma.pais.findMany()
 * ```
 *
 * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
 */
export declare const PrismaClient: $Class.PrismaClientConstructor;
export type PrismaClient<LogOpts extends Prisma.LogLevel = never, OmitOpts extends Prisma.PrismaClientOptions["omit"] = Prisma.PrismaClientOptions["omit"], ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = $Class.PrismaClient<LogOpts, OmitOpts, ExtArgs>;
export { Prisma };
/**
 * Model pais
 *
 */
export type pais = Prisma.paisModel;
/**
 * Model region
 *
 */
export type region = Prisma.regionModel;
/**
 * Model eps
 *
 */
export type eps = Prisma.epsModel;
/**
 * Model localidad
 *
 */
export type localidad = Prisma.localidadModel;
/**
 * Model ruta
 *
 */
export type ruta = Prisma.rutaModel;
/**
 * Model suministro
 *
 */
export type suministro = Prisma.suministroModel;
/**
 * Model conexion_agua
 *
 */
export type conexion_agua = Prisma.conexion_aguaModel;
/**
 * Model conexion_desague
 *
 */
export type conexion_desague = Prisma.conexion_desagueModel;
/**
 * Model medidor
 *
 */
export type medidor = Prisma.medidorModel;
/**
 * Model proceso
 *
 */
export type proceso = Prisma.procesoModel;
/**
 * Model actividad
 *
 */
export type actividad = Prisma.actividadModel;
/**
 * Model orden_trabajo
 *
 */
export type orden_trabajo = Prisma.orden_trabajoModel;
/**
 * Model ejecucion
 *
 */
export type ejecucion = Prisma.ejecucionModel;
/**
 * Model evidencia
 *
 */
export type evidencia = Prisma.evidenciaModel;
/**
 * Model impedimento
 *
 */
export type impedimento = Prisma.impedimentoModel;
/**
 * Model ejecucion_impedimento
 *
 */
export type ejecucion_impedimento = Prisma.ejecucion_impedimentoModel;
/**
 * Model verificacion
 *
 */
export type verificacion = Prisma.verificacionModel;
/**
 * Model perspectiva_bsc
 *
 */
export type perspectiva_bsc = Prisma.perspectiva_bscModel;
/**
 * Model indicador
 *
 */
export type indicador = Prisma.indicadorModel;
/**
 * Model meta_mensual
 *
 */
export type meta_mensual = Prisma.meta_mensualModel;
/**
 * Model medicion_indicador
 *
 */
export type medicion_indicador = Prisma.medicion_indicadorModel;
/**
 * Model resultado_incentivo
 *
 */
export type resultado_incentivo = Prisma.resultado_incentivoModel;
/**
 * Model usuario
 *
 */
export type usuario = Prisma.usuarioModel;
/**
 * Model ficha
 *
 */
export type ficha = Prisma.fichaModel;
/**
 * Model tipo_predio
 *
 */
export type tipo_predio = Prisma.tipo_predioModel;
/**
 * Model actividad_del_predio
 *
 */
export type actividad_del_predio = Prisma.actividad_del_predioModel;
/**
 * Model georeferencia_predio
 *
 */
export type georeferencia_predio = Prisma.georeferencia_predioModel;
/**
 * Model condicion_del_predio
 *
 */
export type condicion_del_predio = Prisma.condicion_del_predioModel;
/**
 * Model medidor_predio
 *
 */
export type medidor_predio = Prisma.medidor_predioModel;
/**
 * Model ubicacion_conexion
 *
 */
export type ubicacion_conexion = Prisma.ubicacion_conexionModel;
/**
 * Model georeferencia_conexion
 *
 */
export type georeferencia_conexion = Prisma.georeferencia_conexionModel;
/**
 * Model situacion_conexion
 *
 */
export type situacion_conexion = Prisma.situacion_conexionModel;
/**
 * Model estado_caja
 *
 */
export type estado_caja = Prisma.estado_cajaModel;
/**
 * Model lugar_conexion
 *
 */
export type lugar_conexion = Prisma.lugar_conexionModel;
/**
 * Model datos_conexion_impedimentos
 *
 */
export type datos_conexion_impedimentos = Prisma.datos_conexion_impedimentosModel;
/**
 * Model conexion_agua_predio
 *
 */
export type conexion_agua_predio = Prisma.conexion_agua_predioModel;
/**
 * Model estado_caja_desague
 *
 */
export type estado_caja_desague = Prisma.estado_caja_desagueModel;
/**
 * Model ubicacion_conexion_desague
 *
 */
export type ubicacion_conexion_desague = Prisma.ubicacion_conexion_desagueModel;
/**
 * Model georreferencia_desague
 *
 */
export type georreferencia_desague = Prisma.georreferencia_desagueModel;
/**
 * Model uso_desague
 *
 */
export type uso_desague = Prisma.uso_desagueModel;
/**
 * Model inspeccion_desague
 *
 */
export type inspeccion_desague = Prisma.inspeccion_desagueModel;
/**
 * Model verificado
 *
 */
export type verificado = Prisma.verificadoModel;
//# sourceMappingURL=client.d.ts.map