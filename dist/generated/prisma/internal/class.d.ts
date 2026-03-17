import * as runtime from "@prisma/client/runtime/library";
import type * as Prisma from "./prismaNamespace.js";
export type LogOptions<ClientOptions extends Prisma.PrismaClientOptions> = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never;
export interface PrismaClientConstructor {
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
    new <Options extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions, LogOpts extends LogOptions<Options> = LogOptions<Options>, OmitOpts extends Prisma.PrismaClientOptions['omit'] = Options extends {
        omit: infer U;
    } ? U : Prisma.PrismaClientOptions['omit'], ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs>(options?: Prisma.Subset<Options, Prisma.PrismaClientOptions>): PrismaClient<LogOpts, OmitOpts, ExtArgs>;
}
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
export interface PrismaClient<in LogOpts extends Prisma.LogLevel = never, in out OmitOpts extends Prisma.PrismaClientOptions['omit'] = Prisma.PrismaClientOptions['omit'], in out ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['other'];
    };
    $on<V extends LogOpts>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;
    /**
     * Connect with the database
     */
    $connect(): runtime.Types.Utils.JsPromise<void>;
    /**
     * Disconnect from the database
     */
    $disconnect(): runtime.Types.Utils.JsPromise<void>;
    /**
       * Executes a prepared raw query and returns the number of affected rows.
       * @example
       * ```
       * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
       * ```
       *
       * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
       */
    $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;
    /**
     * Executes a raw query and returns the number of affected rows.
     * Susceptible to SQL injections, see documentation.
     * @example
     * ```
     * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
     * ```
     *
     * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
     */
    $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;
    /**
     * Performs a prepared raw query and returns the `SELECT` data.
     * @example
     * ```
     * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
     * ```
     *
     * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
     */
    $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;
    /**
     * Performs a raw query and returns the `SELECT` data.
     * Susceptible to SQL injections, see documentation.
     * @example
     * ```
     * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
     * ```
     *
     * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
     */
    $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;
    /**
     * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
     * @example
     * ```
     * const [george, bob, alice] = await prisma.$transaction([
     *   prisma.user.create({ data: { name: 'George' } }),
     *   prisma.user.create({ data: { name: 'Bob' } }),
     *   prisma.user.create({ data: { name: 'Alice' } }),
     * ])
     * ```
     *
     * Read more in our [docs](https://www.prisma.io/docs/concepts/components/prisma-client/transactions).
     */
    $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: {
        isolationLevel?: Prisma.TransactionIsolationLevel;
    }): runtime.Types.Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>;
    $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => runtime.Types.Utils.JsPromise<R>, options?: {
        maxWait?: number;
        timeout?: number;
        isolationLevel?: Prisma.TransactionIsolationLevel;
    }): runtime.Types.Utils.JsPromise<R>;
    $extends: runtime.Types.Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<OmitOpts>, ExtArgs, runtime.Types.Utils.Call<Prisma.TypeMapCb<OmitOpts>, {
        extArgs: ExtArgs;
    }>>;
    /**
 * `prisma.pais`: Exposes CRUD operations for the **pais** model.
  * Example usage:
  * ```ts
  * // Fetch zero or more Pais
  * const pais = await prisma.pais.findMany()
  * ```
  */
    get pais(): Prisma.paisDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.region`: Exposes CRUD operations for the **region** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more Regions
      * const regions = await prisma.region.findMany()
      * ```
      */
    get region(): Prisma.regionDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.eps`: Exposes CRUD operations for the **eps** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more Eps
      * const eps = await prisma.eps.findMany()
      * ```
      */
    get eps(): Prisma.epsDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.localidad`: Exposes CRUD operations for the **localidad** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more Localidads
      * const localidads = await prisma.localidad.findMany()
      * ```
      */
    get localidad(): Prisma.localidadDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.ruta`: Exposes CRUD operations for the **ruta** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more Rutas
      * const rutas = await prisma.ruta.findMany()
      * ```
      */
    get ruta(): Prisma.rutaDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.suministro`: Exposes CRUD operations for the **suministro** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more Suministros
      * const suministros = await prisma.suministro.findMany()
      * ```
      */
    get suministro(): Prisma.suministroDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.conexion_agua`: Exposes CRUD operations for the **conexion_agua** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more Conexion_aguas
      * const conexion_aguas = await prisma.conexion_agua.findMany()
      * ```
      */
    get conexion_agua(): Prisma.conexion_aguaDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.conexion_desague`: Exposes CRUD operations for the **conexion_desague** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more Conexion_desagues
      * const conexion_desagues = await prisma.conexion_desague.findMany()
      * ```
      */
    get conexion_desague(): Prisma.conexion_desagueDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.medidor`: Exposes CRUD operations for the **medidor** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more Medidors
      * const medidors = await prisma.medidor.findMany()
      * ```
      */
    get medidor(): Prisma.medidorDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.proceso`: Exposes CRUD operations for the **proceso** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more Procesos
      * const procesos = await prisma.proceso.findMany()
      * ```
      */
    get proceso(): Prisma.procesoDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.actividad`: Exposes CRUD operations for the **actividad** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more Actividads
      * const actividads = await prisma.actividad.findMany()
      * ```
      */
    get actividad(): Prisma.actividadDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.orden_trabajo`: Exposes CRUD operations for the **orden_trabajo** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more Orden_trabajos
      * const orden_trabajos = await prisma.orden_trabajo.findMany()
      * ```
      */
    get orden_trabajo(): Prisma.orden_trabajoDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.ejecucion`: Exposes CRUD operations for the **ejecucion** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more Ejecucions
      * const ejecucions = await prisma.ejecucion.findMany()
      * ```
      */
    get ejecucion(): Prisma.ejecucionDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.evidencia`: Exposes CRUD operations for the **evidencia** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more Evidencias
      * const evidencias = await prisma.evidencia.findMany()
      * ```
      */
    get evidencia(): Prisma.evidenciaDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.impedimento`: Exposes CRUD operations for the **impedimento** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more Impedimentos
      * const impedimentos = await prisma.impedimento.findMany()
      * ```
      */
    get impedimento(): Prisma.impedimentoDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.ejecucion_impedimento`: Exposes CRUD operations for the **ejecucion_impedimento** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more Ejecucion_impedimentos
      * const ejecucion_impedimentos = await prisma.ejecucion_impedimento.findMany()
      * ```
      */
    get ejecucion_impedimento(): Prisma.ejecucion_impedimentoDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.verificacion`: Exposes CRUD operations for the **verificacion** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more Verificacions
      * const verificacions = await prisma.verificacion.findMany()
      * ```
      */
    get verificacion(): Prisma.verificacionDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.perspectiva_bsc`: Exposes CRUD operations for the **perspectiva_bsc** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more Perspectiva_bscs
      * const perspectiva_bscs = await prisma.perspectiva_bsc.findMany()
      * ```
      */
    get perspectiva_bsc(): Prisma.perspectiva_bscDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.indicador`: Exposes CRUD operations for the **indicador** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more Indicadors
      * const indicadors = await prisma.indicador.findMany()
      * ```
      */
    get indicador(): Prisma.indicadorDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.meta_mensual`: Exposes CRUD operations for the **meta_mensual** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more Meta_mensuals
      * const meta_mensuals = await prisma.meta_mensual.findMany()
      * ```
      */
    get meta_mensual(): Prisma.meta_mensualDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.medicion_indicador`: Exposes CRUD operations for the **medicion_indicador** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more Medicion_indicadors
      * const medicion_indicadors = await prisma.medicion_indicador.findMany()
      * ```
      */
    get medicion_indicador(): Prisma.medicion_indicadorDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.resultado_incentivo`: Exposes CRUD operations for the **resultado_incentivo** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more Resultado_incentivos
      * const resultado_incentivos = await prisma.resultado_incentivo.findMany()
      * ```
      */
    get resultado_incentivo(): Prisma.resultado_incentivoDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.usuario`: Exposes CRUD operations for the **usuario** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more Usuarios
      * const usuarios = await prisma.usuario.findMany()
      * ```
      */
    get usuario(): Prisma.usuarioDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.ficha`: Exposes CRUD operations for the **ficha** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more Fichas
      * const fichas = await prisma.ficha.findMany()
      * ```
      */
    get ficha(): Prisma.fichaDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.tipo_predio`: Exposes CRUD operations for the **tipo_predio** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more Tipo_predios
      * const tipo_predios = await prisma.tipo_predio.findMany()
      * ```
      */
    get tipo_predio(): Prisma.tipo_predioDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.actividad_del_predio`: Exposes CRUD operations for the **actividad_del_predio** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more Actividad_del_predios
      * const actividad_del_predios = await prisma.actividad_del_predio.findMany()
      * ```
      */
    get actividad_del_predio(): Prisma.actividad_del_predioDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.georeferencia_predio`: Exposes CRUD operations for the **georeferencia_predio** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more Georeferencia_predios
      * const georeferencia_predios = await prisma.georeferencia_predio.findMany()
      * ```
      */
    get georeferencia_predio(): Prisma.georeferencia_predioDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.condicion_del_predio`: Exposes CRUD operations for the **condicion_del_predio** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more Condicion_del_predios
      * const condicion_del_predios = await prisma.condicion_del_predio.findMany()
      * ```
      */
    get condicion_del_predio(): Prisma.condicion_del_predioDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.medidor_predio`: Exposes CRUD operations for the **medidor_predio** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more Medidor_predios
      * const medidor_predios = await prisma.medidor_predio.findMany()
      * ```
      */
    get medidor_predio(): Prisma.medidor_predioDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.ubicacion_conexion`: Exposes CRUD operations for the **ubicacion_conexion** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more Ubicacion_conexions
      * const ubicacion_conexions = await prisma.ubicacion_conexion.findMany()
      * ```
      */
    get ubicacion_conexion(): Prisma.ubicacion_conexionDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.georeferencia_conexion`: Exposes CRUD operations for the **georeferencia_conexion** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more Georeferencia_conexions
      * const georeferencia_conexions = await prisma.georeferencia_conexion.findMany()
      * ```
      */
    get georeferencia_conexion(): Prisma.georeferencia_conexionDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.situacion_conexion`: Exposes CRUD operations for the **situacion_conexion** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more Situacion_conexions
      * const situacion_conexions = await prisma.situacion_conexion.findMany()
      * ```
      */
    get situacion_conexion(): Prisma.situacion_conexionDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.estado_caja`: Exposes CRUD operations for the **estado_caja** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more Estado_cajas
      * const estado_cajas = await prisma.estado_caja.findMany()
      * ```
      */
    get estado_caja(): Prisma.estado_cajaDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.lugar_conexion`: Exposes CRUD operations for the **lugar_conexion** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more Lugar_conexions
      * const lugar_conexions = await prisma.lugar_conexion.findMany()
      * ```
      */
    get lugar_conexion(): Prisma.lugar_conexionDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.datos_conexion_impedimentos`: Exposes CRUD operations for the **datos_conexion_impedimentos** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more Datos_conexion_impedimentos
      * const datos_conexion_impedimentos = await prisma.datos_conexion_impedimentos.findMany()
      * ```
      */
    get datos_conexion_impedimentos(): Prisma.datos_conexion_impedimentosDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.conexion_agua_predio`: Exposes CRUD operations for the **conexion_agua_predio** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more Conexion_agua_predios
      * const conexion_agua_predios = await prisma.conexion_agua_predio.findMany()
      * ```
      */
    get conexion_agua_predio(): Prisma.conexion_agua_predioDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.estado_caja_desague`: Exposes CRUD operations for the **estado_caja_desague** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more Estado_caja_desagues
      * const estado_caja_desagues = await prisma.estado_caja_desague.findMany()
      * ```
      */
    get estado_caja_desague(): Prisma.estado_caja_desagueDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.ubicacion_conexion_desague`: Exposes CRUD operations for the **ubicacion_conexion_desague** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more Ubicacion_conexion_desagues
      * const ubicacion_conexion_desagues = await prisma.ubicacion_conexion_desague.findMany()
      * ```
      */
    get ubicacion_conexion_desague(): Prisma.ubicacion_conexion_desagueDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.georreferencia_desague`: Exposes CRUD operations for the **georreferencia_desague** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more Georreferencia_desagues
      * const georreferencia_desagues = await prisma.georreferencia_desague.findMany()
      * ```
      */
    get georreferencia_desague(): Prisma.georreferencia_desagueDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.uso_desague`: Exposes CRUD operations for the **uso_desague** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more Uso_desagues
      * const uso_desagues = await prisma.uso_desague.findMany()
      * ```
      */
    get uso_desague(): Prisma.uso_desagueDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.inspeccion_desague`: Exposes CRUD operations for the **inspeccion_desague** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more Inspeccion_desagues
      * const inspeccion_desagues = await prisma.inspeccion_desague.findMany()
      * ```
      */
    get inspeccion_desague(): Prisma.inspeccion_desagueDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    /**
     * `prisma.verificado`: Exposes CRUD operations for the **verificado** model.
      * Example usage:
      * ```ts
      * // Fetch zero or more Verificados
      * const verificados = await prisma.verificado.findMany()
      * ```
      */
    get verificado(): Prisma.verificadoDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
}
export declare function getPrismaClientClass(dirname: string): PrismaClientConstructor;
//# sourceMappingURL=class.d.ts.map