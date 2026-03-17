import * as runtime from "@prisma/client/runtime/library";
import type * as Prisma from "../models.js";
import { type PrismaClient } from "./class.js";
export type * from '../models.js';
export type DMMF = typeof runtime.DMMF;
export type PrismaPromise<T> = runtime.Types.Public.PrismaPromise<T>;
/**
 * Prisma Errors
 */
export declare const PrismaClientKnownRequestError: typeof runtime.PrismaClientKnownRequestError;
export type PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError;
export declare const PrismaClientUnknownRequestError: typeof runtime.PrismaClientUnknownRequestError;
export type PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError;
export declare const PrismaClientRustPanicError: typeof runtime.PrismaClientRustPanicError;
export type PrismaClientRustPanicError = runtime.PrismaClientRustPanicError;
export declare const PrismaClientInitializationError: typeof runtime.PrismaClientInitializationError;
export type PrismaClientInitializationError = runtime.PrismaClientInitializationError;
export declare const PrismaClientValidationError: typeof runtime.PrismaClientValidationError;
export type PrismaClientValidationError = runtime.PrismaClientValidationError;
/**
 * Re-export of sql-template-tag
 */
export declare const sql: typeof runtime.sqltag;
export declare const empty: runtime.Sql;
export declare const join: typeof runtime.join;
export declare const raw: typeof runtime.raw;
export declare const Sql: typeof runtime.Sql;
export type Sql = runtime.Sql;
/**
 * Decimal.js
 */
export declare const Decimal: typeof runtime.Decimal;
export type Decimal = runtime.Decimal;
export type DecimalJsLike = runtime.DecimalJsLike;
/**
 * Metrics
 */
export type Metrics = runtime.Metrics;
export type Metric<T> = runtime.Metric<T>;
export type MetricHistogram = runtime.MetricHistogram;
export type MetricHistogramBucket = runtime.MetricHistogramBucket;
/**
* Extensions
*/
export type Extension = runtime.Types.Extensions.UserArgs;
export declare const getExtensionContext: typeof runtime.Extensions.getExtensionContext;
export type Args<T, F extends runtime.Operation> = runtime.Types.Public.Args<T, F>;
export type Payload<T, F extends runtime.Operation = never> = runtime.Types.Public.Payload<T, F>;
export type Result<T, A, F extends runtime.Operation> = runtime.Types.Public.Result<T, A, F>;
export type Exact<A, W> = runtime.Types.Public.Exact<A, W>;
export type PrismaVersion = {
    client: string;
    engine: string;
};
/**
 * Prisma Client JS version: 6.19.2
 * Query Engine version: c2990dca591cba766e3b7ef5d9e8a84796e47ab7
 */
export declare const prismaVersion: PrismaVersion;
/**
 * Utility Types
 */
export type Bytes = runtime.Bytes;
export type JsonObject = runtime.JsonObject;
export type JsonArray = runtime.JsonArray;
export type JsonValue = runtime.JsonValue;
export type InputJsonObject = runtime.InputJsonObject;
export type InputJsonArray = runtime.InputJsonArray;
export type InputJsonValue = runtime.InputJsonValue;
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
type SelectAndInclude = {
    select: any;
    include: any;
};
type SelectAndOmit = {
    select: any;
    omit: any;
};
/**
 * From T, pick a set of properties whose keys are in the union K
 */
type Prisma__Pick<T, K extends keyof T> = {
    [P in K]: T[P];
};
export type Enumerable<T> = T | Array<T>;
/**
 * Subset
 * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
 */
export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
};
/**
 * SelectSubset
 * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
 * Additionally, it validates, if both select and include are present. If the case, it errors.
 */
export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
} & (T extends SelectAndInclude ? 'Please either choose `select` or `include`.' : T extends SelectAndOmit ? 'Please either choose `select` or `omit`.' : {});
/**
 * Subset + Intersection
 * @desc From `T` pick properties that exist in `U` and intersect `K`
 */
export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
} & K;
type Without<T, U> = {
    [P in Exclude<keyof T, keyof U>]?: never;
};
/**
 * XOR is needed to have a real mutually exclusive union type
 * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
 */
export type XOR<T, U> = T extends object ? U extends object ? (Without<T, U> & U) | (Without<U, T> & T) : U : T;
/**
 * Is T a Record?
 */
type IsObject<T extends any> = T extends Array<any> ? False : T extends Date ? False : T extends Uint8Array ? False : T extends BigInt ? False : T extends object ? True : False;
/**
 * If it's T[], return T
 */
export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T;
/**
 * From ts-toolbelt
 */
type __Either<O extends object, K extends Key> = Omit<O, K> & {
    [P in K]: Prisma__Pick<O, P & keyof O>;
}[K];
type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>;
type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>;
type _Either<O extends object, K extends Key, strict extends Boolean> = {
    1: EitherStrict<O, K>;
    0: EitherLoose<O, K>;
}[strict];
export type Either<O extends object, K extends Key, strict extends Boolean = 1> = O extends unknown ? _Either<O, K, strict> : never;
export type Union = any;
export type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K];
} & {};
/** Helper Types for "Merge" **/
export type IntersectOf<U extends Union> = (U extends unknown ? (k: U) => void : never) extends (k: infer I) => void ? I : never;
export type Overwrite<O extends object, O1 extends object> = {
    [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
} & {};
type _Merge<U extends object> = IntersectOf<Overwrite<U, {
    [K in keyof U]-?: At<U, K>;
}>>;
type Key = string | number | symbol;
type AtStrict<O extends object, K extends Key> = O[K & keyof O];
type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
    1: AtStrict<O, K>;
    0: AtLoose<O, K>;
}[strict];
export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
} & {};
export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
} & {};
type _Record<K extends keyof any, T> = {
    [P in K]: T;
};
type NoExpand<T> = T extends unknown ? T : never;
export type AtLeast<O extends object, K extends string> = NoExpand<O extends unknown ? (K extends keyof O ? {
    [P in K]: O[P];
} & O : O) | {
    [P in keyof O as P extends K ? P : never]-?: O[P];
} & O : never>;
type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;
export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
/** End Helper Types for "Merge" **/
export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;
export type Boolean = True | False;
export type True = 1;
export type False = 0;
export type Not<B extends Boolean> = {
    0: 1;
    1: 0;
}[B];
export type Extends<A1 extends any, A2 extends any> = [A1] extends [never] ? 0 : A1 extends A2 ? 1 : 0;
export type Has<U extends Union, U1 extends Union> = Not<Extends<Exclude<U1, U>, U1>>;
export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
        0: 0;
        1: 1;
    };
    1: {
        0: 1;
        1: 1;
    };
}[B1][B2];
export type Keys<U extends Union> = U extends unknown ? keyof U : never;
export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O ? O[P] : never;
} : never;
type FieldPaths<T, U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>> = IsObject<T> extends True ? U : T;
export type GetHavingFields<T> = {
    [K in keyof T]: Or<Or<Extends<'OR', K>, Extends<'AND', K>>, Extends<'NOT', K>> extends True ? T[K] extends infer TK ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never> : never : {} extends FieldPaths<T[K]> ? never : K;
}[keyof T];
/**
 * Convert tuple to union
 */
type _TupleToUnion<T> = T extends (infer E)[] ? E : never;
type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>;
export type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T;
/**
 * Like `Pick`, but additionally can also accept an array of keys
 */
export type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>;
/**
 * Exclude all keys with underscores
 */
export type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T;
export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>;
type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>;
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
export interface TypeMapCb<GlobalOmitOptions = {}> extends runtime.Types.Utils.Fn<{
    extArgs: runtime.Types.Extensions.InternalArgs;
}, runtime.Types.Utils.Record<string, any>> {
    returns: TypeMap<this['params']['extArgs'], GlobalOmitOptions>;
}
export type TypeMap<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
        omit: GlobalOmitOptions;
    };
    meta: {
        modelProps: "pais" | "region" | "eps" | "localidad" | "ruta" | "suministro" | "conexion_agua" | "conexion_desague" | "medidor" | "proceso" | "actividad" | "orden_trabajo" | "ejecucion" | "evidencia" | "impedimento" | "ejecucion_impedimento" | "verificacion" | "perspectiva_bsc" | "indicador" | "meta_mensual" | "medicion_indicador" | "resultado_incentivo" | "usuario" | "ficha" | "tipo_predio" | "actividad_del_predio" | "georeferencia_predio" | "condicion_del_predio" | "medidor_predio" | "ubicacion_conexion" | "georeferencia_conexion" | "situacion_conexion" | "estado_caja" | "lugar_conexion" | "datos_conexion_impedimentos" | "conexion_agua_predio" | "estado_caja_desague" | "ubicacion_conexion_desague" | "georreferencia_desague" | "uso_desague" | "inspeccion_desague" | "verificado";
        txIsolationLevel: TransactionIsolationLevel;
    };
    model: {
        pais: {
            payload: Prisma.$paisPayload<ExtArgs>;
            fields: Prisma.paisFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.paisFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$paisPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.paisFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$paisPayload>;
                };
                findFirst: {
                    args: Prisma.paisFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$paisPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.paisFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$paisPayload>;
                };
                findMany: {
                    args: Prisma.paisFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$paisPayload>[];
                };
                create: {
                    args: Prisma.paisCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$paisPayload>;
                };
                createMany: {
                    args: Prisma.paisCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.paisCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$paisPayload>[];
                };
                delete: {
                    args: Prisma.paisDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$paisPayload>;
                };
                update: {
                    args: Prisma.paisUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$paisPayload>;
                };
                deleteMany: {
                    args: Prisma.paisDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.paisUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.paisUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$paisPayload>[];
                };
                upsert: {
                    args: Prisma.paisUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$paisPayload>;
                };
                aggregate: {
                    args: Prisma.PaisAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregatePais>;
                };
                groupBy: {
                    args: Prisma.paisGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.PaisGroupByOutputType>[];
                };
                count: {
                    args: Prisma.paisCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.PaisCountAggregateOutputType> | number;
                };
            };
        };
        region: {
            payload: Prisma.$regionPayload<ExtArgs>;
            fields: Prisma.regionFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.regionFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$regionPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.regionFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$regionPayload>;
                };
                findFirst: {
                    args: Prisma.regionFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$regionPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.regionFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$regionPayload>;
                };
                findMany: {
                    args: Prisma.regionFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$regionPayload>[];
                };
                create: {
                    args: Prisma.regionCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$regionPayload>;
                };
                createMany: {
                    args: Prisma.regionCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.regionCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$regionPayload>[];
                };
                delete: {
                    args: Prisma.regionDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$regionPayload>;
                };
                update: {
                    args: Prisma.regionUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$regionPayload>;
                };
                deleteMany: {
                    args: Prisma.regionDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.regionUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.regionUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$regionPayload>[];
                };
                upsert: {
                    args: Prisma.regionUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$regionPayload>;
                };
                aggregate: {
                    args: Prisma.RegionAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateRegion>;
                };
                groupBy: {
                    args: Prisma.regionGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.RegionGroupByOutputType>[];
                };
                count: {
                    args: Prisma.regionCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.RegionCountAggregateOutputType> | number;
                };
            };
        };
        eps: {
            payload: Prisma.$epsPayload<ExtArgs>;
            fields: Prisma.epsFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.epsFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$epsPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.epsFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$epsPayload>;
                };
                findFirst: {
                    args: Prisma.epsFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$epsPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.epsFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$epsPayload>;
                };
                findMany: {
                    args: Prisma.epsFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$epsPayload>[];
                };
                create: {
                    args: Prisma.epsCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$epsPayload>;
                };
                createMany: {
                    args: Prisma.epsCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.epsCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$epsPayload>[];
                };
                delete: {
                    args: Prisma.epsDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$epsPayload>;
                };
                update: {
                    args: Prisma.epsUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$epsPayload>;
                };
                deleteMany: {
                    args: Prisma.epsDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.epsUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.epsUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$epsPayload>[];
                };
                upsert: {
                    args: Prisma.epsUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$epsPayload>;
                };
                aggregate: {
                    args: Prisma.EpsAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateEps>;
                };
                groupBy: {
                    args: Prisma.epsGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.EpsGroupByOutputType>[];
                };
                count: {
                    args: Prisma.epsCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.EpsCountAggregateOutputType> | number;
                };
            };
        };
        localidad: {
            payload: Prisma.$localidadPayload<ExtArgs>;
            fields: Prisma.localidadFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.localidadFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$localidadPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.localidadFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$localidadPayload>;
                };
                findFirst: {
                    args: Prisma.localidadFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$localidadPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.localidadFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$localidadPayload>;
                };
                findMany: {
                    args: Prisma.localidadFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$localidadPayload>[];
                };
                create: {
                    args: Prisma.localidadCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$localidadPayload>;
                };
                createMany: {
                    args: Prisma.localidadCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.localidadCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$localidadPayload>[];
                };
                delete: {
                    args: Prisma.localidadDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$localidadPayload>;
                };
                update: {
                    args: Prisma.localidadUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$localidadPayload>;
                };
                deleteMany: {
                    args: Prisma.localidadDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.localidadUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.localidadUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$localidadPayload>[];
                };
                upsert: {
                    args: Prisma.localidadUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$localidadPayload>;
                };
                aggregate: {
                    args: Prisma.LocalidadAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateLocalidad>;
                };
                groupBy: {
                    args: Prisma.localidadGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.LocalidadGroupByOutputType>[];
                };
                count: {
                    args: Prisma.localidadCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.LocalidadCountAggregateOutputType> | number;
                };
            };
        };
        ruta: {
            payload: Prisma.$rutaPayload<ExtArgs>;
            fields: Prisma.rutaFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.rutaFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$rutaPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.rutaFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$rutaPayload>;
                };
                findFirst: {
                    args: Prisma.rutaFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$rutaPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.rutaFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$rutaPayload>;
                };
                findMany: {
                    args: Prisma.rutaFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$rutaPayload>[];
                };
                create: {
                    args: Prisma.rutaCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$rutaPayload>;
                };
                createMany: {
                    args: Prisma.rutaCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.rutaCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$rutaPayload>[];
                };
                delete: {
                    args: Prisma.rutaDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$rutaPayload>;
                };
                update: {
                    args: Prisma.rutaUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$rutaPayload>;
                };
                deleteMany: {
                    args: Prisma.rutaDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.rutaUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.rutaUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$rutaPayload>[];
                };
                upsert: {
                    args: Prisma.rutaUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$rutaPayload>;
                };
                aggregate: {
                    args: Prisma.RutaAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateRuta>;
                };
                groupBy: {
                    args: Prisma.rutaGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.RutaGroupByOutputType>[];
                };
                count: {
                    args: Prisma.rutaCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.RutaCountAggregateOutputType> | number;
                };
            };
        };
        suministro: {
            payload: Prisma.$suministroPayload<ExtArgs>;
            fields: Prisma.suministroFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.suministroFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$suministroPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.suministroFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$suministroPayload>;
                };
                findFirst: {
                    args: Prisma.suministroFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$suministroPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.suministroFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$suministroPayload>;
                };
                findMany: {
                    args: Prisma.suministroFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$suministroPayload>[];
                };
                create: {
                    args: Prisma.suministroCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$suministroPayload>;
                };
                createMany: {
                    args: Prisma.suministroCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.suministroCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$suministroPayload>[];
                };
                delete: {
                    args: Prisma.suministroDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$suministroPayload>;
                };
                update: {
                    args: Prisma.suministroUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$suministroPayload>;
                };
                deleteMany: {
                    args: Prisma.suministroDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.suministroUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.suministroUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$suministroPayload>[];
                };
                upsert: {
                    args: Prisma.suministroUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$suministroPayload>;
                };
                aggregate: {
                    args: Prisma.SuministroAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateSuministro>;
                };
                groupBy: {
                    args: Prisma.suministroGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.SuministroGroupByOutputType>[];
                };
                count: {
                    args: Prisma.suministroCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.SuministroCountAggregateOutputType> | number;
                };
            };
        };
        conexion_agua: {
            payload: Prisma.$conexion_aguaPayload<ExtArgs>;
            fields: Prisma.conexion_aguaFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.conexion_aguaFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$conexion_aguaPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.conexion_aguaFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$conexion_aguaPayload>;
                };
                findFirst: {
                    args: Prisma.conexion_aguaFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$conexion_aguaPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.conexion_aguaFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$conexion_aguaPayload>;
                };
                findMany: {
                    args: Prisma.conexion_aguaFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$conexion_aguaPayload>[];
                };
                create: {
                    args: Prisma.conexion_aguaCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$conexion_aguaPayload>;
                };
                createMany: {
                    args: Prisma.conexion_aguaCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.conexion_aguaCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$conexion_aguaPayload>[];
                };
                delete: {
                    args: Prisma.conexion_aguaDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$conexion_aguaPayload>;
                };
                update: {
                    args: Prisma.conexion_aguaUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$conexion_aguaPayload>;
                };
                deleteMany: {
                    args: Prisma.conexion_aguaDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.conexion_aguaUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.conexion_aguaUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$conexion_aguaPayload>[];
                };
                upsert: {
                    args: Prisma.conexion_aguaUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$conexion_aguaPayload>;
                };
                aggregate: {
                    args: Prisma.Conexion_aguaAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateConexion_agua>;
                };
                groupBy: {
                    args: Prisma.conexion_aguaGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.Conexion_aguaGroupByOutputType>[];
                };
                count: {
                    args: Prisma.conexion_aguaCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.Conexion_aguaCountAggregateOutputType> | number;
                };
            };
        };
        conexion_desague: {
            payload: Prisma.$conexion_desaguePayload<ExtArgs>;
            fields: Prisma.conexion_desagueFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.conexion_desagueFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$conexion_desaguePayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.conexion_desagueFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$conexion_desaguePayload>;
                };
                findFirst: {
                    args: Prisma.conexion_desagueFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$conexion_desaguePayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.conexion_desagueFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$conexion_desaguePayload>;
                };
                findMany: {
                    args: Prisma.conexion_desagueFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$conexion_desaguePayload>[];
                };
                create: {
                    args: Prisma.conexion_desagueCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$conexion_desaguePayload>;
                };
                createMany: {
                    args: Prisma.conexion_desagueCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.conexion_desagueCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$conexion_desaguePayload>[];
                };
                delete: {
                    args: Prisma.conexion_desagueDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$conexion_desaguePayload>;
                };
                update: {
                    args: Prisma.conexion_desagueUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$conexion_desaguePayload>;
                };
                deleteMany: {
                    args: Prisma.conexion_desagueDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.conexion_desagueUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.conexion_desagueUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$conexion_desaguePayload>[];
                };
                upsert: {
                    args: Prisma.conexion_desagueUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$conexion_desaguePayload>;
                };
                aggregate: {
                    args: Prisma.Conexion_desagueAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateConexion_desague>;
                };
                groupBy: {
                    args: Prisma.conexion_desagueGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.Conexion_desagueGroupByOutputType>[];
                };
                count: {
                    args: Prisma.conexion_desagueCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.Conexion_desagueCountAggregateOutputType> | number;
                };
            };
        };
        medidor: {
            payload: Prisma.$medidorPayload<ExtArgs>;
            fields: Prisma.medidorFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.medidorFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$medidorPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.medidorFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$medidorPayload>;
                };
                findFirst: {
                    args: Prisma.medidorFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$medidorPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.medidorFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$medidorPayload>;
                };
                findMany: {
                    args: Prisma.medidorFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$medidorPayload>[];
                };
                create: {
                    args: Prisma.medidorCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$medidorPayload>;
                };
                createMany: {
                    args: Prisma.medidorCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.medidorCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$medidorPayload>[];
                };
                delete: {
                    args: Prisma.medidorDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$medidorPayload>;
                };
                update: {
                    args: Prisma.medidorUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$medidorPayload>;
                };
                deleteMany: {
                    args: Prisma.medidorDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.medidorUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.medidorUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$medidorPayload>[];
                };
                upsert: {
                    args: Prisma.medidorUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$medidorPayload>;
                };
                aggregate: {
                    args: Prisma.MedidorAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateMedidor>;
                };
                groupBy: {
                    args: Prisma.medidorGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.MedidorGroupByOutputType>[];
                };
                count: {
                    args: Prisma.medidorCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.MedidorCountAggregateOutputType> | number;
                };
            };
        };
        proceso: {
            payload: Prisma.$procesoPayload<ExtArgs>;
            fields: Prisma.procesoFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.procesoFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$procesoPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.procesoFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$procesoPayload>;
                };
                findFirst: {
                    args: Prisma.procesoFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$procesoPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.procesoFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$procesoPayload>;
                };
                findMany: {
                    args: Prisma.procesoFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$procesoPayload>[];
                };
                create: {
                    args: Prisma.procesoCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$procesoPayload>;
                };
                createMany: {
                    args: Prisma.procesoCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.procesoCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$procesoPayload>[];
                };
                delete: {
                    args: Prisma.procesoDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$procesoPayload>;
                };
                update: {
                    args: Prisma.procesoUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$procesoPayload>;
                };
                deleteMany: {
                    args: Prisma.procesoDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.procesoUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.procesoUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$procesoPayload>[];
                };
                upsert: {
                    args: Prisma.procesoUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$procesoPayload>;
                };
                aggregate: {
                    args: Prisma.ProcesoAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateProceso>;
                };
                groupBy: {
                    args: Prisma.procesoGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.ProcesoGroupByOutputType>[];
                };
                count: {
                    args: Prisma.procesoCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.ProcesoCountAggregateOutputType> | number;
                };
            };
        };
        actividad: {
            payload: Prisma.$actividadPayload<ExtArgs>;
            fields: Prisma.actividadFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.actividadFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$actividadPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.actividadFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$actividadPayload>;
                };
                findFirst: {
                    args: Prisma.actividadFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$actividadPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.actividadFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$actividadPayload>;
                };
                findMany: {
                    args: Prisma.actividadFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$actividadPayload>[];
                };
                create: {
                    args: Prisma.actividadCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$actividadPayload>;
                };
                createMany: {
                    args: Prisma.actividadCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.actividadCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$actividadPayload>[];
                };
                delete: {
                    args: Prisma.actividadDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$actividadPayload>;
                };
                update: {
                    args: Prisma.actividadUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$actividadPayload>;
                };
                deleteMany: {
                    args: Prisma.actividadDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.actividadUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.actividadUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$actividadPayload>[];
                };
                upsert: {
                    args: Prisma.actividadUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$actividadPayload>;
                };
                aggregate: {
                    args: Prisma.ActividadAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateActividad>;
                };
                groupBy: {
                    args: Prisma.actividadGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.ActividadGroupByOutputType>[];
                };
                count: {
                    args: Prisma.actividadCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.ActividadCountAggregateOutputType> | number;
                };
            };
        };
        orden_trabajo: {
            payload: Prisma.$orden_trabajoPayload<ExtArgs>;
            fields: Prisma.orden_trabajoFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.orden_trabajoFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$orden_trabajoPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.orden_trabajoFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$orden_trabajoPayload>;
                };
                findFirst: {
                    args: Prisma.orden_trabajoFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$orden_trabajoPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.orden_trabajoFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$orden_trabajoPayload>;
                };
                findMany: {
                    args: Prisma.orden_trabajoFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$orden_trabajoPayload>[];
                };
                create: {
                    args: Prisma.orden_trabajoCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$orden_trabajoPayload>;
                };
                createMany: {
                    args: Prisma.orden_trabajoCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.orden_trabajoCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$orden_trabajoPayload>[];
                };
                delete: {
                    args: Prisma.orden_trabajoDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$orden_trabajoPayload>;
                };
                update: {
                    args: Prisma.orden_trabajoUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$orden_trabajoPayload>;
                };
                deleteMany: {
                    args: Prisma.orden_trabajoDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.orden_trabajoUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.orden_trabajoUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$orden_trabajoPayload>[];
                };
                upsert: {
                    args: Prisma.orden_trabajoUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$orden_trabajoPayload>;
                };
                aggregate: {
                    args: Prisma.Orden_trabajoAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateOrden_trabajo>;
                };
                groupBy: {
                    args: Prisma.orden_trabajoGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.Orden_trabajoGroupByOutputType>[];
                };
                count: {
                    args: Prisma.orden_trabajoCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.Orden_trabajoCountAggregateOutputType> | number;
                };
            };
        };
        ejecucion: {
            payload: Prisma.$ejecucionPayload<ExtArgs>;
            fields: Prisma.ejecucionFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.ejecucionFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ejecucionPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.ejecucionFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ejecucionPayload>;
                };
                findFirst: {
                    args: Prisma.ejecucionFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ejecucionPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.ejecucionFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ejecucionPayload>;
                };
                findMany: {
                    args: Prisma.ejecucionFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ejecucionPayload>[];
                };
                create: {
                    args: Prisma.ejecucionCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ejecucionPayload>;
                };
                createMany: {
                    args: Prisma.ejecucionCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.ejecucionCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ejecucionPayload>[];
                };
                delete: {
                    args: Prisma.ejecucionDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ejecucionPayload>;
                };
                update: {
                    args: Prisma.ejecucionUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ejecucionPayload>;
                };
                deleteMany: {
                    args: Prisma.ejecucionDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.ejecucionUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.ejecucionUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ejecucionPayload>[];
                };
                upsert: {
                    args: Prisma.ejecucionUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ejecucionPayload>;
                };
                aggregate: {
                    args: Prisma.EjecucionAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateEjecucion>;
                };
                groupBy: {
                    args: Prisma.ejecucionGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.EjecucionGroupByOutputType>[];
                };
                count: {
                    args: Prisma.ejecucionCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.EjecucionCountAggregateOutputType> | number;
                };
            };
        };
        evidencia: {
            payload: Prisma.$evidenciaPayload<ExtArgs>;
            fields: Prisma.evidenciaFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.evidenciaFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$evidenciaPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.evidenciaFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$evidenciaPayload>;
                };
                findFirst: {
                    args: Prisma.evidenciaFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$evidenciaPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.evidenciaFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$evidenciaPayload>;
                };
                findMany: {
                    args: Prisma.evidenciaFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$evidenciaPayload>[];
                };
                create: {
                    args: Prisma.evidenciaCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$evidenciaPayload>;
                };
                createMany: {
                    args: Prisma.evidenciaCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.evidenciaCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$evidenciaPayload>[];
                };
                delete: {
                    args: Prisma.evidenciaDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$evidenciaPayload>;
                };
                update: {
                    args: Prisma.evidenciaUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$evidenciaPayload>;
                };
                deleteMany: {
                    args: Prisma.evidenciaDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.evidenciaUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.evidenciaUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$evidenciaPayload>[];
                };
                upsert: {
                    args: Prisma.evidenciaUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$evidenciaPayload>;
                };
                aggregate: {
                    args: Prisma.EvidenciaAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateEvidencia>;
                };
                groupBy: {
                    args: Prisma.evidenciaGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.EvidenciaGroupByOutputType>[];
                };
                count: {
                    args: Prisma.evidenciaCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.EvidenciaCountAggregateOutputType> | number;
                };
            };
        };
        impedimento: {
            payload: Prisma.$impedimentoPayload<ExtArgs>;
            fields: Prisma.impedimentoFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.impedimentoFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$impedimentoPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.impedimentoFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$impedimentoPayload>;
                };
                findFirst: {
                    args: Prisma.impedimentoFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$impedimentoPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.impedimentoFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$impedimentoPayload>;
                };
                findMany: {
                    args: Prisma.impedimentoFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$impedimentoPayload>[];
                };
                create: {
                    args: Prisma.impedimentoCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$impedimentoPayload>;
                };
                createMany: {
                    args: Prisma.impedimentoCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.impedimentoCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$impedimentoPayload>[];
                };
                delete: {
                    args: Prisma.impedimentoDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$impedimentoPayload>;
                };
                update: {
                    args: Prisma.impedimentoUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$impedimentoPayload>;
                };
                deleteMany: {
                    args: Prisma.impedimentoDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.impedimentoUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.impedimentoUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$impedimentoPayload>[];
                };
                upsert: {
                    args: Prisma.impedimentoUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$impedimentoPayload>;
                };
                aggregate: {
                    args: Prisma.ImpedimentoAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateImpedimento>;
                };
                groupBy: {
                    args: Prisma.impedimentoGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.ImpedimentoGroupByOutputType>[];
                };
                count: {
                    args: Prisma.impedimentoCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.ImpedimentoCountAggregateOutputType> | number;
                };
            };
        };
        ejecucion_impedimento: {
            payload: Prisma.$ejecucion_impedimentoPayload<ExtArgs>;
            fields: Prisma.ejecucion_impedimentoFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.ejecucion_impedimentoFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ejecucion_impedimentoPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.ejecucion_impedimentoFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ejecucion_impedimentoPayload>;
                };
                findFirst: {
                    args: Prisma.ejecucion_impedimentoFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ejecucion_impedimentoPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.ejecucion_impedimentoFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ejecucion_impedimentoPayload>;
                };
                findMany: {
                    args: Prisma.ejecucion_impedimentoFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ejecucion_impedimentoPayload>[];
                };
                create: {
                    args: Prisma.ejecucion_impedimentoCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ejecucion_impedimentoPayload>;
                };
                createMany: {
                    args: Prisma.ejecucion_impedimentoCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.ejecucion_impedimentoCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ejecucion_impedimentoPayload>[];
                };
                delete: {
                    args: Prisma.ejecucion_impedimentoDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ejecucion_impedimentoPayload>;
                };
                update: {
                    args: Prisma.ejecucion_impedimentoUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ejecucion_impedimentoPayload>;
                };
                deleteMany: {
                    args: Prisma.ejecucion_impedimentoDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.ejecucion_impedimentoUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.ejecucion_impedimentoUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ejecucion_impedimentoPayload>[];
                };
                upsert: {
                    args: Prisma.ejecucion_impedimentoUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ejecucion_impedimentoPayload>;
                };
                aggregate: {
                    args: Prisma.Ejecucion_impedimentoAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateEjecucion_impedimento>;
                };
                groupBy: {
                    args: Prisma.ejecucion_impedimentoGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.Ejecucion_impedimentoGroupByOutputType>[];
                };
                count: {
                    args: Prisma.ejecucion_impedimentoCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.Ejecucion_impedimentoCountAggregateOutputType> | number;
                };
            };
        };
        verificacion: {
            payload: Prisma.$verificacionPayload<ExtArgs>;
            fields: Prisma.verificacionFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.verificacionFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$verificacionPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.verificacionFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$verificacionPayload>;
                };
                findFirst: {
                    args: Prisma.verificacionFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$verificacionPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.verificacionFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$verificacionPayload>;
                };
                findMany: {
                    args: Prisma.verificacionFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$verificacionPayload>[];
                };
                create: {
                    args: Prisma.verificacionCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$verificacionPayload>;
                };
                createMany: {
                    args: Prisma.verificacionCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.verificacionCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$verificacionPayload>[];
                };
                delete: {
                    args: Prisma.verificacionDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$verificacionPayload>;
                };
                update: {
                    args: Prisma.verificacionUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$verificacionPayload>;
                };
                deleteMany: {
                    args: Prisma.verificacionDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.verificacionUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.verificacionUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$verificacionPayload>[];
                };
                upsert: {
                    args: Prisma.verificacionUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$verificacionPayload>;
                };
                aggregate: {
                    args: Prisma.VerificacionAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateVerificacion>;
                };
                groupBy: {
                    args: Prisma.verificacionGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.VerificacionGroupByOutputType>[];
                };
                count: {
                    args: Prisma.verificacionCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.VerificacionCountAggregateOutputType> | number;
                };
            };
        };
        perspectiva_bsc: {
            payload: Prisma.$perspectiva_bscPayload<ExtArgs>;
            fields: Prisma.perspectiva_bscFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.perspectiva_bscFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$perspectiva_bscPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.perspectiva_bscFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$perspectiva_bscPayload>;
                };
                findFirst: {
                    args: Prisma.perspectiva_bscFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$perspectiva_bscPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.perspectiva_bscFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$perspectiva_bscPayload>;
                };
                findMany: {
                    args: Prisma.perspectiva_bscFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$perspectiva_bscPayload>[];
                };
                create: {
                    args: Prisma.perspectiva_bscCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$perspectiva_bscPayload>;
                };
                createMany: {
                    args: Prisma.perspectiva_bscCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.perspectiva_bscCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$perspectiva_bscPayload>[];
                };
                delete: {
                    args: Prisma.perspectiva_bscDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$perspectiva_bscPayload>;
                };
                update: {
                    args: Prisma.perspectiva_bscUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$perspectiva_bscPayload>;
                };
                deleteMany: {
                    args: Prisma.perspectiva_bscDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.perspectiva_bscUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.perspectiva_bscUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$perspectiva_bscPayload>[];
                };
                upsert: {
                    args: Prisma.perspectiva_bscUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$perspectiva_bscPayload>;
                };
                aggregate: {
                    args: Prisma.Perspectiva_bscAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregatePerspectiva_bsc>;
                };
                groupBy: {
                    args: Prisma.perspectiva_bscGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.Perspectiva_bscGroupByOutputType>[];
                };
                count: {
                    args: Prisma.perspectiva_bscCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.Perspectiva_bscCountAggregateOutputType> | number;
                };
            };
        };
        indicador: {
            payload: Prisma.$indicadorPayload<ExtArgs>;
            fields: Prisma.indicadorFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.indicadorFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$indicadorPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.indicadorFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$indicadorPayload>;
                };
                findFirst: {
                    args: Prisma.indicadorFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$indicadorPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.indicadorFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$indicadorPayload>;
                };
                findMany: {
                    args: Prisma.indicadorFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$indicadorPayload>[];
                };
                create: {
                    args: Prisma.indicadorCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$indicadorPayload>;
                };
                createMany: {
                    args: Prisma.indicadorCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.indicadorCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$indicadorPayload>[];
                };
                delete: {
                    args: Prisma.indicadorDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$indicadorPayload>;
                };
                update: {
                    args: Prisma.indicadorUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$indicadorPayload>;
                };
                deleteMany: {
                    args: Prisma.indicadorDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.indicadorUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.indicadorUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$indicadorPayload>[];
                };
                upsert: {
                    args: Prisma.indicadorUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$indicadorPayload>;
                };
                aggregate: {
                    args: Prisma.IndicadorAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateIndicador>;
                };
                groupBy: {
                    args: Prisma.indicadorGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.IndicadorGroupByOutputType>[];
                };
                count: {
                    args: Prisma.indicadorCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.IndicadorCountAggregateOutputType> | number;
                };
            };
        };
        meta_mensual: {
            payload: Prisma.$meta_mensualPayload<ExtArgs>;
            fields: Prisma.meta_mensualFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.meta_mensualFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$meta_mensualPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.meta_mensualFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$meta_mensualPayload>;
                };
                findFirst: {
                    args: Prisma.meta_mensualFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$meta_mensualPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.meta_mensualFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$meta_mensualPayload>;
                };
                findMany: {
                    args: Prisma.meta_mensualFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$meta_mensualPayload>[];
                };
                create: {
                    args: Prisma.meta_mensualCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$meta_mensualPayload>;
                };
                createMany: {
                    args: Prisma.meta_mensualCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.meta_mensualCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$meta_mensualPayload>[];
                };
                delete: {
                    args: Prisma.meta_mensualDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$meta_mensualPayload>;
                };
                update: {
                    args: Prisma.meta_mensualUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$meta_mensualPayload>;
                };
                deleteMany: {
                    args: Prisma.meta_mensualDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.meta_mensualUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.meta_mensualUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$meta_mensualPayload>[];
                };
                upsert: {
                    args: Prisma.meta_mensualUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$meta_mensualPayload>;
                };
                aggregate: {
                    args: Prisma.Meta_mensualAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateMeta_mensual>;
                };
                groupBy: {
                    args: Prisma.meta_mensualGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.Meta_mensualGroupByOutputType>[];
                };
                count: {
                    args: Prisma.meta_mensualCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.Meta_mensualCountAggregateOutputType> | number;
                };
            };
        };
        medicion_indicador: {
            payload: Prisma.$medicion_indicadorPayload<ExtArgs>;
            fields: Prisma.medicion_indicadorFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.medicion_indicadorFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$medicion_indicadorPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.medicion_indicadorFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$medicion_indicadorPayload>;
                };
                findFirst: {
                    args: Prisma.medicion_indicadorFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$medicion_indicadorPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.medicion_indicadorFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$medicion_indicadorPayload>;
                };
                findMany: {
                    args: Prisma.medicion_indicadorFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$medicion_indicadorPayload>[];
                };
                create: {
                    args: Prisma.medicion_indicadorCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$medicion_indicadorPayload>;
                };
                createMany: {
                    args: Prisma.medicion_indicadorCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.medicion_indicadorCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$medicion_indicadorPayload>[];
                };
                delete: {
                    args: Prisma.medicion_indicadorDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$medicion_indicadorPayload>;
                };
                update: {
                    args: Prisma.medicion_indicadorUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$medicion_indicadorPayload>;
                };
                deleteMany: {
                    args: Prisma.medicion_indicadorDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.medicion_indicadorUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.medicion_indicadorUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$medicion_indicadorPayload>[];
                };
                upsert: {
                    args: Prisma.medicion_indicadorUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$medicion_indicadorPayload>;
                };
                aggregate: {
                    args: Prisma.Medicion_indicadorAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateMedicion_indicador>;
                };
                groupBy: {
                    args: Prisma.medicion_indicadorGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.Medicion_indicadorGroupByOutputType>[];
                };
                count: {
                    args: Prisma.medicion_indicadorCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.Medicion_indicadorCountAggregateOutputType> | number;
                };
            };
        };
        resultado_incentivo: {
            payload: Prisma.$resultado_incentivoPayload<ExtArgs>;
            fields: Prisma.resultado_incentivoFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.resultado_incentivoFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$resultado_incentivoPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.resultado_incentivoFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$resultado_incentivoPayload>;
                };
                findFirst: {
                    args: Prisma.resultado_incentivoFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$resultado_incentivoPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.resultado_incentivoFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$resultado_incentivoPayload>;
                };
                findMany: {
                    args: Prisma.resultado_incentivoFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$resultado_incentivoPayload>[];
                };
                create: {
                    args: Prisma.resultado_incentivoCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$resultado_incentivoPayload>;
                };
                createMany: {
                    args: Prisma.resultado_incentivoCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.resultado_incentivoCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$resultado_incentivoPayload>[];
                };
                delete: {
                    args: Prisma.resultado_incentivoDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$resultado_incentivoPayload>;
                };
                update: {
                    args: Prisma.resultado_incentivoUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$resultado_incentivoPayload>;
                };
                deleteMany: {
                    args: Prisma.resultado_incentivoDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.resultado_incentivoUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.resultado_incentivoUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$resultado_incentivoPayload>[];
                };
                upsert: {
                    args: Prisma.resultado_incentivoUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$resultado_incentivoPayload>;
                };
                aggregate: {
                    args: Prisma.Resultado_incentivoAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateResultado_incentivo>;
                };
                groupBy: {
                    args: Prisma.resultado_incentivoGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.Resultado_incentivoGroupByOutputType>[];
                };
                count: {
                    args: Prisma.resultado_incentivoCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.Resultado_incentivoCountAggregateOutputType> | number;
                };
            };
        };
        usuario: {
            payload: Prisma.$usuarioPayload<ExtArgs>;
            fields: Prisma.usuarioFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.usuarioFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$usuarioPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.usuarioFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$usuarioPayload>;
                };
                findFirst: {
                    args: Prisma.usuarioFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$usuarioPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.usuarioFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$usuarioPayload>;
                };
                findMany: {
                    args: Prisma.usuarioFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$usuarioPayload>[];
                };
                create: {
                    args: Prisma.usuarioCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$usuarioPayload>;
                };
                createMany: {
                    args: Prisma.usuarioCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.usuarioCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$usuarioPayload>[];
                };
                delete: {
                    args: Prisma.usuarioDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$usuarioPayload>;
                };
                update: {
                    args: Prisma.usuarioUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$usuarioPayload>;
                };
                deleteMany: {
                    args: Prisma.usuarioDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.usuarioUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.usuarioUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$usuarioPayload>[];
                };
                upsert: {
                    args: Prisma.usuarioUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$usuarioPayload>;
                };
                aggregate: {
                    args: Prisma.UsuarioAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateUsuario>;
                };
                groupBy: {
                    args: Prisma.usuarioGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.UsuarioGroupByOutputType>[];
                };
                count: {
                    args: Prisma.usuarioCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.UsuarioCountAggregateOutputType> | number;
                };
            };
        };
        ficha: {
            payload: Prisma.$fichaPayload<ExtArgs>;
            fields: Prisma.fichaFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.fichaFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$fichaPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.fichaFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$fichaPayload>;
                };
                findFirst: {
                    args: Prisma.fichaFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$fichaPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.fichaFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$fichaPayload>;
                };
                findMany: {
                    args: Prisma.fichaFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$fichaPayload>[];
                };
                create: {
                    args: Prisma.fichaCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$fichaPayload>;
                };
                createMany: {
                    args: Prisma.fichaCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.fichaCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$fichaPayload>[];
                };
                delete: {
                    args: Prisma.fichaDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$fichaPayload>;
                };
                update: {
                    args: Prisma.fichaUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$fichaPayload>;
                };
                deleteMany: {
                    args: Prisma.fichaDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.fichaUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.fichaUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$fichaPayload>[];
                };
                upsert: {
                    args: Prisma.fichaUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$fichaPayload>;
                };
                aggregate: {
                    args: Prisma.FichaAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateFicha>;
                };
                groupBy: {
                    args: Prisma.fichaGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.FichaGroupByOutputType>[];
                };
                count: {
                    args: Prisma.fichaCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.FichaCountAggregateOutputType> | number;
                };
            };
        };
        tipo_predio: {
            payload: Prisma.$tipo_predioPayload<ExtArgs>;
            fields: Prisma.tipo_predioFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.tipo_predioFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$tipo_predioPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.tipo_predioFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$tipo_predioPayload>;
                };
                findFirst: {
                    args: Prisma.tipo_predioFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$tipo_predioPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.tipo_predioFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$tipo_predioPayload>;
                };
                findMany: {
                    args: Prisma.tipo_predioFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$tipo_predioPayload>[];
                };
                create: {
                    args: Prisma.tipo_predioCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$tipo_predioPayload>;
                };
                createMany: {
                    args: Prisma.tipo_predioCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.tipo_predioCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$tipo_predioPayload>[];
                };
                delete: {
                    args: Prisma.tipo_predioDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$tipo_predioPayload>;
                };
                update: {
                    args: Prisma.tipo_predioUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$tipo_predioPayload>;
                };
                deleteMany: {
                    args: Prisma.tipo_predioDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.tipo_predioUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.tipo_predioUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$tipo_predioPayload>[];
                };
                upsert: {
                    args: Prisma.tipo_predioUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$tipo_predioPayload>;
                };
                aggregate: {
                    args: Prisma.Tipo_predioAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateTipo_predio>;
                };
                groupBy: {
                    args: Prisma.tipo_predioGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.Tipo_predioGroupByOutputType>[];
                };
                count: {
                    args: Prisma.tipo_predioCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.Tipo_predioCountAggregateOutputType> | number;
                };
            };
        };
        actividad_del_predio: {
            payload: Prisma.$actividad_del_predioPayload<ExtArgs>;
            fields: Prisma.actividad_del_predioFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.actividad_del_predioFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$actividad_del_predioPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.actividad_del_predioFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$actividad_del_predioPayload>;
                };
                findFirst: {
                    args: Prisma.actividad_del_predioFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$actividad_del_predioPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.actividad_del_predioFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$actividad_del_predioPayload>;
                };
                findMany: {
                    args: Prisma.actividad_del_predioFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$actividad_del_predioPayload>[];
                };
                create: {
                    args: Prisma.actividad_del_predioCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$actividad_del_predioPayload>;
                };
                createMany: {
                    args: Prisma.actividad_del_predioCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.actividad_del_predioCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$actividad_del_predioPayload>[];
                };
                delete: {
                    args: Prisma.actividad_del_predioDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$actividad_del_predioPayload>;
                };
                update: {
                    args: Prisma.actividad_del_predioUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$actividad_del_predioPayload>;
                };
                deleteMany: {
                    args: Prisma.actividad_del_predioDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.actividad_del_predioUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.actividad_del_predioUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$actividad_del_predioPayload>[];
                };
                upsert: {
                    args: Prisma.actividad_del_predioUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$actividad_del_predioPayload>;
                };
                aggregate: {
                    args: Prisma.Actividad_del_predioAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateActividad_del_predio>;
                };
                groupBy: {
                    args: Prisma.actividad_del_predioGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.Actividad_del_predioGroupByOutputType>[];
                };
                count: {
                    args: Prisma.actividad_del_predioCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.Actividad_del_predioCountAggregateOutputType> | number;
                };
            };
        };
        georeferencia_predio: {
            payload: Prisma.$georeferencia_predioPayload<ExtArgs>;
            fields: Prisma.georeferencia_predioFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.georeferencia_predioFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$georeferencia_predioPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.georeferencia_predioFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$georeferencia_predioPayload>;
                };
                findFirst: {
                    args: Prisma.georeferencia_predioFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$georeferencia_predioPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.georeferencia_predioFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$georeferencia_predioPayload>;
                };
                findMany: {
                    args: Prisma.georeferencia_predioFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$georeferencia_predioPayload>[];
                };
                create: {
                    args: Prisma.georeferencia_predioCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$georeferencia_predioPayload>;
                };
                createMany: {
                    args: Prisma.georeferencia_predioCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.georeferencia_predioCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$georeferencia_predioPayload>[];
                };
                delete: {
                    args: Prisma.georeferencia_predioDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$georeferencia_predioPayload>;
                };
                update: {
                    args: Prisma.georeferencia_predioUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$georeferencia_predioPayload>;
                };
                deleteMany: {
                    args: Prisma.georeferencia_predioDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.georeferencia_predioUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.georeferencia_predioUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$georeferencia_predioPayload>[];
                };
                upsert: {
                    args: Prisma.georeferencia_predioUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$georeferencia_predioPayload>;
                };
                aggregate: {
                    args: Prisma.Georeferencia_predioAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateGeoreferencia_predio>;
                };
                groupBy: {
                    args: Prisma.georeferencia_predioGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.Georeferencia_predioGroupByOutputType>[];
                };
                count: {
                    args: Prisma.georeferencia_predioCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.Georeferencia_predioCountAggregateOutputType> | number;
                };
            };
        };
        condicion_del_predio: {
            payload: Prisma.$condicion_del_predioPayload<ExtArgs>;
            fields: Prisma.condicion_del_predioFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.condicion_del_predioFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$condicion_del_predioPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.condicion_del_predioFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$condicion_del_predioPayload>;
                };
                findFirst: {
                    args: Prisma.condicion_del_predioFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$condicion_del_predioPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.condicion_del_predioFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$condicion_del_predioPayload>;
                };
                findMany: {
                    args: Prisma.condicion_del_predioFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$condicion_del_predioPayload>[];
                };
                create: {
                    args: Prisma.condicion_del_predioCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$condicion_del_predioPayload>;
                };
                createMany: {
                    args: Prisma.condicion_del_predioCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.condicion_del_predioCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$condicion_del_predioPayload>[];
                };
                delete: {
                    args: Prisma.condicion_del_predioDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$condicion_del_predioPayload>;
                };
                update: {
                    args: Prisma.condicion_del_predioUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$condicion_del_predioPayload>;
                };
                deleteMany: {
                    args: Prisma.condicion_del_predioDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.condicion_del_predioUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.condicion_del_predioUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$condicion_del_predioPayload>[];
                };
                upsert: {
                    args: Prisma.condicion_del_predioUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$condicion_del_predioPayload>;
                };
                aggregate: {
                    args: Prisma.Condicion_del_predioAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateCondicion_del_predio>;
                };
                groupBy: {
                    args: Prisma.condicion_del_predioGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.Condicion_del_predioGroupByOutputType>[];
                };
                count: {
                    args: Prisma.condicion_del_predioCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.Condicion_del_predioCountAggregateOutputType> | number;
                };
            };
        };
        medidor_predio: {
            payload: Prisma.$medidor_predioPayload<ExtArgs>;
            fields: Prisma.medidor_predioFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.medidor_predioFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$medidor_predioPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.medidor_predioFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$medidor_predioPayload>;
                };
                findFirst: {
                    args: Prisma.medidor_predioFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$medidor_predioPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.medidor_predioFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$medidor_predioPayload>;
                };
                findMany: {
                    args: Prisma.medidor_predioFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$medidor_predioPayload>[];
                };
                create: {
                    args: Prisma.medidor_predioCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$medidor_predioPayload>;
                };
                createMany: {
                    args: Prisma.medidor_predioCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.medidor_predioCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$medidor_predioPayload>[];
                };
                delete: {
                    args: Prisma.medidor_predioDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$medidor_predioPayload>;
                };
                update: {
                    args: Prisma.medidor_predioUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$medidor_predioPayload>;
                };
                deleteMany: {
                    args: Prisma.medidor_predioDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.medidor_predioUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.medidor_predioUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$medidor_predioPayload>[];
                };
                upsert: {
                    args: Prisma.medidor_predioUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$medidor_predioPayload>;
                };
                aggregate: {
                    args: Prisma.Medidor_predioAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateMedidor_predio>;
                };
                groupBy: {
                    args: Prisma.medidor_predioGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.Medidor_predioGroupByOutputType>[];
                };
                count: {
                    args: Prisma.medidor_predioCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.Medidor_predioCountAggregateOutputType> | number;
                };
            };
        };
        ubicacion_conexion: {
            payload: Prisma.$ubicacion_conexionPayload<ExtArgs>;
            fields: Prisma.ubicacion_conexionFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.ubicacion_conexionFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ubicacion_conexionPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.ubicacion_conexionFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ubicacion_conexionPayload>;
                };
                findFirst: {
                    args: Prisma.ubicacion_conexionFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ubicacion_conexionPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.ubicacion_conexionFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ubicacion_conexionPayload>;
                };
                findMany: {
                    args: Prisma.ubicacion_conexionFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ubicacion_conexionPayload>[];
                };
                create: {
                    args: Prisma.ubicacion_conexionCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ubicacion_conexionPayload>;
                };
                createMany: {
                    args: Prisma.ubicacion_conexionCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.ubicacion_conexionCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ubicacion_conexionPayload>[];
                };
                delete: {
                    args: Prisma.ubicacion_conexionDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ubicacion_conexionPayload>;
                };
                update: {
                    args: Prisma.ubicacion_conexionUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ubicacion_conexionPayload>;
                };
                deleteMany: {
                    args: Prisma.ubicacion_conexionDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.ubicacion_conexionUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.ubicacion_conexionUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ubicacion_conexionPayload>[];
                };
                upsert: {
                    args: Prisma.ubicacion_conexionUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ubicacion_conexionPayload>;
                };
                aggregate: {
                    args: Prisma.Ubicacion_conexionAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateUbicacion_conexion>;
                };
                groupBy: {
                    args: Prisma.ubicacion_conexionGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.Ubicacion_conexionGroupByOutputType>[];
                };
                count: {
                    args: Prisma.ubicacion_conexionCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.Ubicacion_conexionCountAggregateOutputType> | number;
                };
            };
        };
        georeferencia_conexion: {
            payload: Prisma.$georeferencia_conexionPayload<ExtArgs>;
            fields: Prisma.georeferencia_conexionFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.georeferencia_conexionFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$georeferencia_conexionPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.georeferencia_conexionFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$georeferencia_conexionPayload>;
                };
                findFirst: {
                    args: Prisma.georeferencia_conexionFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$georeferencia_conexionPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.georeferencia_conexionFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$georeferencia_conexionPayload>;
                };
                findMany: {
                    args: Prisma.georeferencia_conexionFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$georeferencia_conexionPayload>[];
                };
                create: {
                    args: Prisma.georeferencia_conexionCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$georeferencia_conexionPayload>;
                };
                createMany: {
                    args: Prisma.georeferencia_conexionCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.georeferencia_conexionCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$georeferencia_conexionPayload>[];
                };
                delete: {
                    args: Prisma.georeferencia_conexionDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$georeferencia_conexionPayload>;
                };
                update: {
                    args: Prisma.georeferencia_conexionUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$georeferencia_conexionPayload>;
                };
                deleteMany: {
                    args: Prisma.georeferencia_conexionDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.georeferencia_conexionUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.georeferencia_conexionUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$georeferencia_conexionPayload>[];
                };
                upsert: {
                    args: Prisma.georeferencia_conexionUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$georeferencia_conexionPayload>;
                };
                aggregate: {
                    args: Prisma.Georeferencia_conexionAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateGeoreferencia_conexion>;
                };
                groupBy: {
                    args: Prisma.georeferencia_conexionGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.Georeferencia_conexionGroupByOutputType>[];
                };
                count: {
                    args: Prisma.georeferencia_conexionCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.Georeferencia_conexionCountAggregateOutputType> | number;
                };
            };
        };
        situacion_conexion: {
            payload: Prisma.$situacion_conexionPayload<ExtArgs>;
            fields: Prisma.situacion_conexionFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.situacion_conexionFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$situacion_conexionPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.situacion_conexionFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$situacion_conexionPayload>;
                };
                findFirst: {
                    args: Prisma.situacion_conexionFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$situacion_conexionPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.situacion_conexionFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$situacion_conexionPayload>;
                };
                findMany: {
                    args: Prisma.situacion_conexionFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$situacion_conexionPayload>[];
                };
                create: {
                    args: Prisma.situacion_conexionCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$situacion_conexionPayload>;
                };
                createMany: {
                    args: Prisma.situacion_conexionCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.situacion_conexionCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$situacion_conexionPayload>[];
                };
                delete: {
                    args: Prisma.situacion_conexionDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$situacion_conexionPayload>;
                };
                update: {
                    args: Prisma.situacion_conexionUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$situacion_conexionPayload>;
                };
                deleteMany: {
                    args: Prisma.situacion_conexionDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.situacion_conexionUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.situacion_conexionUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$situacion_conexionPayload>[];
                };
                upsert: {
                    args: Prisma.situacion_conexionUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$situacion_conexionPayload>;
                };
                aggregate: {
                    args: Prisma.Situacion_conexionAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateSituacion_conexion>;
                };
                groupBy: {
                    args: Prisma.situacion_conexionGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.Situacion_conexionGroupByOutputType>[];
                };
                count: {
                    args: Prisma.situacion_conexionCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.Situacion_conexionCountAggregateOutputType> | number;
                };
            };
        };
        estado_caja: {
            payload: Prisma.$estado_cajaPayload<ExtArgs>;
            fields: Prisma.estado_cajaFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.estado_cajaFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$estado_cajaPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.estado_cajaFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$estado_cajaPayload>;
                };
                findFirst: {
                    args: Prisma.estado_cajaFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$estado_cajaPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.estado_cajaFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$estado_cajaPayload>;
                };
                findMany: {
                    args: Prisma.estado_cajaFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$estado_cajaPayload>[];
                };
                create: {
                    args: Prisma.estado_cajaCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$estado_cajaPayload>;
                };
                createMany: {
                    args: Prisma.estado_cajaCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.estado_cajaCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$estado_cajaPayload>[];
                };
                delete: {
                    args: Prisma.estado_cajaDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$estado_cajaPayload>;
                };
                update: {
                    args: Prisma.estado_cajaUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$estado_cajaPayload>;
                };
                deleteMany: {
                    args: Prisma.estado_cajaDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.estado_cajaUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.estado_cajaUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$estado_cajaPayload>[];
                };
                upsert: {
                    args: Prisma.estado_cajaUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$estado_cajaPayload>;
                };
                aggregate: {
                    args: Prisma.Estado_cajaAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateEstado_caja>;
                };
                groupBy: {
                    args: Prisma.estado_cajaGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.Estado_cajaGroupByOutputType>[];
                };
                count: {
                    args: Prisma.estado_cajaCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.Estado_cajaCountAggregateOutputType> | number;
                };
            };
        };
        lugar_conexion: {
            payload: Prisma.$lugar_conexionPayload<ExtArgs>;
            fields: Prisma.lugar_conexionFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.lugar_conexionFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$lugar_conexionPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.lugar_conexionFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$lugar_conexionPayload>;
                };
                findFirst: {
                    args: Prisma.lugar_conexionFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$lugar_conexionPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.lugar_conexionFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$lugar_conexionPayload>;
                };
                findMany: {
                    args: Prisma.lugar_conexionFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$lugar_conexionPayload>[];
                };
                create: {
                    args: Prisma.lugar_conexionCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$lugar_conexionPayload>;
                };
                createMany: {
                    args: Prisma.lugar_conexionCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.lugar_conexionCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$lugar_conexionPayload>[];
                };
                delete: {
                    args: Prisma.lugar_conexionDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$lugar_conexionPayload>;
                };
                update: {
                    args: Prisma.lugar_conexionUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$lugar_conexionPayload>;
                };
                deleteMany: {
                    args: Prisma.lugar_conexionDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.lugar_conexionUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.lugar_conexionUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$lugar_conexionPayload>[];
                };
                upsert: {
                    args: Prisma.lugar_conexionUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$lugar_conexionPayload>;
                };
                aggregate: {
                    args: Prisma.Lugar_conexionAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateLugar_conexion>;
                };
                groupBy: {
                    args: Prisma.lugar_conexionGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.Lugar_conexionGroupByOutputType>[];
                };
                count: {
                    args: Prisma.lugar_conexionCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.Lugar_conexionCountAggregateOutputType> | number;
                };
            };
        };
        datos_conexion_impedimentos: {
            payload: Prisma.$datos_conexion_impedimentosPayload<ExtArgs>;
            fields: Prisma.datos_conexion_impedimentosFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.datos_conexion_impedimentosFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$datos_conexion_impedimentosPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.datos_conexion_impedimentosFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$datos_conexion_impedimentosPayload>;
                };
                findFirst: {
                    args: Prisma.datos_conexion_impedimentosFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$datos_conexion_impedimentosPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.datos_conexion_impedimentosFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$datos_conexion_impedimentosPayload>;
                };
                findMany: {
                    args: Prisma.datos_conexion_impedimentosFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$datos_conexion_impedimentosPayload>[];
                };
                create: {
                    args: Prisma.datos_conexion_impedimentosCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$datos_conexion_impedimentosPayload>;
                };
                createMany: {
                    args: Prisma.datos_conexion_impedimentosCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.datos_conexion_impedimentosCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$datos_conexion_impedimentosPayload>[];
                };
                delete: {
                    args: Prisma.datos_conexion_impedimentosDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$datos_conexion_impedimentosPayload>;
                };
                update: {
                    args: Prisma.datos_conexion_impedimentosUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$datos_conexion_impedimentosPayload>;
                };
                deleteMany: {
                    args: Prisma.datos_conexion_impedimentosDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.datos_conexion_impedimentosUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.datos_conexion_impedimentosUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$datos_conexion_impedimentosPayload>[];
                };
                upsert: {
                    args: Prisma.datos_conexion_impedimentosUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$datos_conexion_impedimentosPayload>;
                };
                aggregate: {
                    args: Prisma.Datos_conexion_impedimentosAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateDatos_conexion_impedimentos>;
                };
                groupBy: {
                    args: Prisma.datos_conexion_impedimentosGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.Datos_conexion_impedimentosGroupByOutputType>[];
                };
                count: {
                    args: Prisma.datos_conexion_impedimentosCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.Datos_conexion_impedimentosCountAggregateOutputType> | number;
                };
            };
        };
        conexion_agua_predio: {
            payload: Prisma.$conexion_agua_predioPayload<ExtArgs>;
            fields: Prisma.conexion_agua_predioFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.conexion_agua_predioFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$conexion_agua_predioPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.conexion_agua_predioFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$conexion_agua_predioPayload>;
                };
                findFirst: {
                    args: Prisma.conexion_agua_predioFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$conexion_agua_predioPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.conexion_agua_predioFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$conexion_agua_predioPayload>;
                };
                findMany: {
                    args: Prisma.conexion_agua_predioFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$conexion_agua_predioPayload>[];
                };
                create: {
                    args: Prisma.conexion_agua_predioCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$conexion_agua_predioPayload>;
                };
                createMany: {
                    args: Prisma.conexion_agua_predioCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.conexion_agua_predioCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$conexion_agua_predioPayload>[];
                };
                delete: {
                    args: Prisma.conexion_agua_predioDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$conexion_agua_predioPayload>;
                };
                update: {
                    args: Prisma.conexion_agua_predioUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$conexion_agua_predioPayload>;
                };
                deleteMany: {
                    args: Prisma.conexion_agua_predioDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.conexion_agua_predioUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.conexion_agua_predioUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$conexion_agua_predioPayload>[];
                };
                upsert: {
                    args: Prisma.conexion_agua_predioUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$conexion_agua_predioPayload>;
                };
                aggregate: {
                    args: Prisma.Conexion_agua_predioAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateConexion_agua_predio>;
                };
                groupBy: {
                    args: Prisma.conexion_agua_predioGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.Conexion_agua_predioGroupByOutputType>[];
                };
                count: {
                    args: Prisma.conexion_agua_predioCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.Conexion_agua_predioCountAggregateOutputType> | number;
                };
            };
        };
        estado_caja_desague: {
            payload: Prisma.$estado_caja_desaguePayload<ExtArgs>;
            fields: Prisma.estado_caja_desagueFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.estado_caja_desagueFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$estado_caja_desaguePayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.estado_caja_desagueFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$estado_caja_desaguePayload>;
                };
                findFirst: {
                    args: Prisma.estado_caja_desagueFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$estado_caja_desaguePayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.estado_caja_desagueFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$estado_caja_desaguePayload>;
                };
                findMany: {
                    args: Prisma.estado_caja_desagueFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$estado_caja_desaguePayload>[];
                };
                create: {
                    args: Prisma.estado_caja_desagueCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$estado_caja_desaguePayload>;
                };
                createMany: {
                    args: Prisma.estado_caja_desagueCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.estado_caja_desagueCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$estado_caja_desaguePayload>[];
                };
                delete: {
                    args: Prisma.estado_caja_desagueDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$estado_caja_desaguePayload>;
                };
                update: {
                    args: Prisma.estado_caja_desagueUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$estado_caja_desaguePayload>;
                };
                deleteMany: {
                    args: Prisma.estado_caja_desagueDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.estado_caja_desagueUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.estado_caja_desagueUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$estado_caja_desaguePayload>[];
                };
                upsert: {
                    args: Prisma.estado_caja_desagueUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$estado_caja_desaguePayload>;
                };
                aggregate: {
                    args: Prisma.Estado_caja_desagueAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateEstado_caja_desague>;
                };
                groupBy: {
                    args: Prisma.estado_caja_desagueGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.Estado_caja_desagueGroupByOutputType>[];
                };
                count: {
                    args: Prisma.estado_caja_desagueCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.Estado_caja_desagueCountAggregateOutputType> | number;
                };
            };
        };
        ubicacion_conexion_desague: {
            payload: Prisma.$ubicacion_conexion_desaguePayload<ExtArgs>;
            fields: Prisma.ubicacion_conexion_desagueFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.ubicacion_conexion_desagueFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ubicacion_conexion_desaguePayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.ubicacion_conexion_desagueFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ubicacion_conexion_desaguePayload>;
                };
                findFirst: {
                    args: Prisma.ubicacion_conexion_desagueFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ubicacion_conexion_desaguePayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.ubicacion_conexion_desagueFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ubicacion_conexion_desaguePayload>;
                };
                findMany: {
                    args: Prisma.ubicacion_conexion_desagueFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ubicacion_conexion_desaguePayload>[];
                };
                create: {
                    args: Prisma.ubicacion_conexion_desagueCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ubicacion_conexion_desaguePayload>;
                };
                createMany: {
                    args: Prisma.ubicacion_conexion_desagueCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.ubicacion_conexion_desagueCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ubicacion_conexion_desaguePayload>[];
                };
                delete: {
                    args: Prisma.ubicacion_conexion_desagueDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ubicacion_conexion_desaguePayload>;
                };
                update: {
                    args: Prisma.ubicacion_conexion_desagueUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ubicacion_conexion_desaguePayload>;
                };
                deleteMany: {
                    args: Prisma.ubicacion_conexion_desagueDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.ubicacion_conexion_desagueUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.ubicacion_conexion_desagueUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ubicacion_conexion_desaguePayload>[];
                };
                upsert: {
                    args: Prisma.ubicacion_conexion_desagueUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ubicacion_conexion_desaguePayload>;
                };
                aggregate: {
                    args: Prisma.Ubicacion_conexion_desagueAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateUbicacion_conexion_desague>;
                };
                groupBy: {
                    args: Prisma.ubicacion_conexion_desagueGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.Ubicacion_conexion_desagueGroupByOutputType>[];
                };
                count: {
                    args: Prisma.ubicacion_conexion_desagueCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.Ubicacion_conexion_desagueCountAggregateOutputType> | number;
                };
            };
        };
        georreferencia_desague: {
            payload: Prisma.$georreferencia_desaguePayload<ExtArgs>;
            fields: Prisma.georreferencia_desagueFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.georreferencia_desagueFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$georreferencia_desaguePayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.georreferencia_desagueFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$georreferencia_desaguePayload>;
                };
                findFirst: {
                    args: Prisma.georreferencia_desagueFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$georreferencia_desaguePayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.georreferencia_desagueFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$georreferencia_desaguePayload>;
                };
                findMany: {
                    args: Prisma.georreferencia_desagueFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$georreferencia_desaguePayload>[];
                };
                create: {
                    args: Prisma.georreferencia_desagueCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$georreferencia_desaguePayload>;
                };
                createMany: {
                    args: Prisma.georreferencia_desagueCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.georreferencia_desagueCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$georreferencia_desaguePayload>[];
                };
                delete: {
                    args: Prisma.georreferencia_desagueDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$georreferencia_desaguePayload>;
                };
                update: {
                    args: Prisma.georreferencia_desagueUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$georreferencia_desaguePayload>;
                };
                deleteMany: {
                    args: Prisma.georreferencia_desagueDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.georreferencia_desagueUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.georreferencia_desagueUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$georreferencia_desaguePayload>[];
                };
                upsert: {
                    args: Prisma.georreferencia_desagueUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$georreferencia_desaguePayload>;
                };
                aggregate: {
                    args: Prisma.Georreferencia_desagueAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateGeorreferencia_desague>;
                };
                groupBy: {
                    args: Prisma.georreferencia_desagueGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.Georreferencia_desagueGroupByOutputType>[];
                };
                count: {
                    args: Prisma.georreferencia_desagueCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.Georreferencia_desagueCountAggregateOutputType> | number;
                };
            };
        };
        uso_desague: {
            payload: Prisma.$uso_desaguePayload<ExtArgs>;
            fields: Prisma.uso_desagueFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.uso_desagueFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$uso_desaguePayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.uso_desagueFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$uso_desaguePayload>;
                };
                findFirst: {
                    args: Prisma.uso_desagueFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$uso_desaguePayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.uso_desagueFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$uso_desaguePayload>;
                };
                findMany: {
                    args: Prisma.uso_desagueFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$uso_desaguePayload>[];
                };
                create: {
                    args: Prisma.uso_desagueCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$uso_desaguePayload>;
                };
                createMany: {
                    args: Prisma.uso_desagueCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.uso_desagueCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$uso_desaguePayload>[];
                };
                delete: {
                    args: Prisma.uso_desagueDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$uso_desaguePayload>;
                };
                update: {
                    args: Prisma.uso_desagueUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$uso_desaguePayload>;
                };
                deleteMany: {
                    args: Prisma.uso_desagueDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.uso_desagueUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.uso_desagueUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$uso_desaguePayload>[];
                };
                upsert: {
                    args: Prisma.uso_desagueUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$uso_desaguePayload>;
                };
                aggregate: {
                    args: Prisma.Uso_desagueAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateUso_desague>;
                };
                groupBy: {
                    args: Prisma.uso_desagueGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.Uso_desagueGroupByOutputType>[];
                };
                count: {
                    args: Prisma.uso_desagueCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.Uso_desagueCountAggregateOutputType> | number;
                };
            };
        };
        inspeccion_desague: {
            payload: Prisma.$inspeccion_desaguePayload<ExtArgs>;
            fields: Prisma.inspeccion_desagueFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.inspeccion_desagueFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$inspeccion_desaguePayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.inspeccion_desagueFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$inspeccion_desaguePayload>;
                };
                findFirst: {
                    args: Prisma.inspeccion_desagueFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$inspeccion_desaguePayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.inspeccion_desagueFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$inspeccion_desaguePayload>;
                };
                findMany: {
                    args: Prisma.inspeccion_desagueFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$inspeccion_desaguePayload>[];
                };
                create: {
                    args: Prisma.inspeccion_desagueCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$inspeccion_desaguePayload>;
                };
                createMany: {
                    args: Prisma.inspeccion_desagueCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.inspeccion_desagueCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$inspeccion_desaguePayload>[];
                };
                delete: {
                    args: Prisma.inspeccion_desagueDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$inspeccion_desaguePayload>;
                };
                update: {
                    args: Prisma.inspeccion_desagueUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$inspeccion_desaguePayload>;
                };
                deleteMany: {
                    args: Prisma.inspeccion_desagueDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.inspeccion_desagueUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.inspeccion_desagueUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$inspeccion_desaguePayload>[];
                };
                upsert: {
                    args: Prisma.inspeccion_desagueUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$inspeccion_desaguePayload>;
                };
                aggregate: {
                    args: Prisma.Inspeccion_desagueAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateInspeccion_desague>;
                };
                groupBy: {
                    args: Prisma.inspeccion_desagueGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.Inspeccion_desagueGroupByOutputType>[];
                };
                count: {
                    args: Prisma.inspeccion_desagueCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.Inspeccion_desagueCountAggregateOutputType> | number;
                };
            };
        };
        verificado: {
            payload: Prisma.$verificadoPayload<ExtArgs>;
            fields: Prisma.verificadoFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.verificadoFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$verificadoPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.verificadoFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$verificadoPayload>;
                };
                findFirst: {
                    args: Prisma.verificadoFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$verificadoPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.verificadoFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$verificadoPayload>;
                };
                findMany: {
                    args: Prisma.verificadoFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$verificadoPayload>[];
                };
                create: {
                    args: Prisma.verificadoCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$verificadoPayload>;
                };
                createMany: {
                    args: Prisma.verificadoCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.verificadoCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$verificadoPayload>[];
                };
                delete: {
                    args: Prisma.verificadoDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$verificadoPayload>;
                };
                update: {
                    args: Prisma.verificadoUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$verificadoPayload>;
                };
                deleteMany: {
                    args: Prisma.verificadoDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.verificadoUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.verificadoUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$verificadoPayload>[];
                };
                upsert: {
                    args: Prisma.verificadoUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$verificadoPayload>;
                };
                aggregate: {
                    args: Prisma.VerificadoAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateVerificado>;
                };
                groupBy: {
                    args: Prisma.verificadoGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.VerificadoGroupByOutputType>[];
                };
                count: {
                    args: Prisma.verificadoCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.VerificadoCountAggregateOutputType> | number;
                };
            };
        };
    };
} & {
    other: {
        payload: any;
        operations: {
            $executeRaw: {
                args: [query: TemplateStringsArray | Sql, ...values: any[]];
                result: any;
            };
            $executeRawUnsafe: {
                args: [query: string, ...values: any[]];
                result: any;
            };
            $queryRaw: {
                args: [query: TemplateStringsArray | Sql, ...values: any[]];
                result: any;
            };
            $queryRawUnsafe: {
                args: [query: string, ...values: any[]];
                result: any;
            };
        };
    };
};
/**
 * Enums
 */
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
/**
 * Field references
 */
/**
 * Reference to a field of type 'Int'
 */
export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>;
/**
 * Reference to a field of type 'Int[]'
 */
export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>;
/**
 * Reference to a field of type 'String'
 */
export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>;
/**
 * Reference to a field of type 'String[]'
 */
export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>;
/**
 * Reference to a field of type 'Decimal'
 */
export type DecimalFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Decimal'>;
/**
 * Reference to a field of type 'Decimal[]'
 */
export type ListDecimalFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Decimal[]'>;
/**
 * Reference to a field of type 'DateTime'
 */
export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>;
/**
 * Reference to a field of type 'DateTime[]'
 */
export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>;
/**
 * Reference to a field of type 'Boolean'
 */
export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>;
/**
 * Reference to a field of type 'Float'
 */
export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>;
/**
 * Reference to a field of type 'Float[]'
 */
export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>;
/**
 * Batch Payload for updateMany & deleteMany & createMany
 */
export type BatchPayload = {
    count: number;
};
export type Datasource = {
    url?: string;
};
export type Datasources = {
    db?: Datasource;
};
export declare const defineExtension: runtime.Types.Extensions.ExtendsHook<"define", TypeMapCb, runtime.Types.Extensions.DefaultArgs>;
export type DefaultPrismaClient = PrismaClient;
export type ErrorFormat = 'pretty' | 'colorless' | 'minimal';
export interface PrismaClientOptions {
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasources?: Datasources;
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasourceUrl?: string;
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat;
    /**
     * @example
     * ```
     * // Shorthand for `emit: 'stdout'`
     * log: ['query', 'info', 'warn', 'error']
     *
     * // Emit as events only
     * log: [
     *   { emit: 'event', level: 'query' },
     *   { emit: 'event', level: 'info' },
     *   { emit: 'event', level: 'warn' }
     *   { emit: 'event', level: 'error' }
     * ]
     *
     * / Emit as events and log to stdout
     * og: [
     *  { emit: 'stdout', level: 'query' },
     *  { emit: 'stdout', level: 'info' },
     *  { emit: 'stdout', level: 'warn' }
     *  { emit: 'stdout', level: 'error' }
     *
     * ```
     * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/logging#the-log-option).
     */
    log?: (LogLevel | LogDefinition)[];
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
        maxWait?: number;
        timeout?: number;
        isolationLevel?: TransactionIsolationLevel;
    };
    /**
     * Instance of a Driver Adapter, e.g., like one provided by `@prisma/adapter-planetscale`
     */
    adapter?: runtime.SqlDriverAdapterFactory | null;
    /**
     * Global configuration for omitting model fields by default.
     *
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: GlobalOmitConfig;
}
export type GlobalOmitConfig = {
    pais?: Prisma.paisOmit;
    region?: Prisma.regionOmit;
    eps?: Prisma.epsOmit;
    localidad?: Prisma.localidadOmit;
    ruta?: Prisma.rutaOmit;
    suministro?: Prisma.suministroOmit;
    conexion_agua?: Prisma.conexion_aguaOmit;
    conexion_desague?: Prisma.conexion_desagueOmit;
    medidor?: Prisma.medidorOmit;
    proceso?: Prisma.procesoOmit;
    actividad?: Prisma.actividadOmit;
    orden_trabajo?: Prisma.orden_trabajoOmit;
    ejecucion?: Prisma.ejecucionOmit;
    evidencia?: Prisma.evidenciaOmit;
    impedimento?: Prisma.impedimentoOmit;
    ejecucion_impedimento?: Prisma.ejecucion_impedimentoOmit;
    verificacion?: Prisma.verificacionOmit;
    perspectiva_bsc?: Prisma.perspectiva_bscOmit;
    indicador?: Prisma.indicadorOmit;
    meta_mensual?: Prisma.meta_mensualOmit;
    medicion_indicador?: Prisma.medicion_indicadorOmit;
    resultado_incentivo?: Prisma.resultado_incentivoOmit;
    usuario?: Prisma.usuarioOmit;
    ficha?: Prisma.fichaOmit;
    tipo_predio?: Prisma.tipo_predioOmit;
    actividad_del_predio?: Prisma.actividad_del_predioOmit;
    georeferencia_predio?: Prisma.georeferencia_predioOmit;
    condicion_del_predio?: Prisma.condicion_del_predioOmit;
    medidor_predio?: Prisma.medidor_predioOmit;
    ubicacion_conexion?: Prisma.ubicacion_conexionOmit;
    georeferencia_conexion?: Prisma.georeferencia_conexionOmit;
    situacion_conexion?: Prisma.situacion_conexionOmit;
    estado_caja?: Prisma.estado_cajaOmit;
    lugar_conexion?: Prisma.lugar_conexionOmit;
    datos_conexion_impedimentos?: Prisma.datos_conexion_impedimentosOmit;
    conexion_agua_predio?: Prisma.conexion_agua_predioOmit;
    estado_caja_desague?: Prisma.estado_caja_desagueOmit;
    ubicacion_conexion_desague?: Prisma.ubicacion_conexion_desagueOmit;
    georreferencia_desague?: Prisma.georreferencia_desagueOmit;
    uso_desague?: Prisma.uso_desagueOmit;
    inspeccion_desague?: Prisma.inspeccion_desagueOmit;
    verificado?: Prisma.verificadoOmit;
};
export type LogLevel = 'info' | 'query' | 'warn' | 'error';
export type LogDefinition = {
    level: LogLevel;
    emit: 'stdout' | 'event';
};
export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;
export type GetLogType<T> = CheckIsLogLevel<T extends LogDefinition ? T['level'] : T>;
export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition> ? GetLogType<T[number]> : never;
export type QueryEvent = {
    timestamp: Date;
    query: string;
    params: string;
    duration: number;
    target: string;
};
export type LogEvent = {
    timestamp: Date;
    message: string;
    target: string;
};
export type PrismaAction = 'findUnique' | 'findUniqueOrThrow' | 'findMany' | 'findFirst' | 'findFirstOrThrow' | 'create' | 'createMany' | 'createManyAndReturn' | 'update' | 'updateMany' | 'updateManyAndReturn' | 'upsert' | 'delete' | 'deleteMany' | 'executeRaw' | 'queryRaw' | 'aggregate' | 'count' | 'runCommandRaw' | 'findRaw' | 'groupBy';
/**
 * `PrismaClient` proxy available in interactive transactions.
 */
export type TransactionClient = Omit<DefaultPrismaClient, runtime.ITXClientDenyList>;
//# sourceMappingURL=prismaNamespace.d.ts.map