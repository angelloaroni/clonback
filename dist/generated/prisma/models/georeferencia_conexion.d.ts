import type * as runtime from "@prisma/client/runtime/library";
import type * as Prisma from "../internal/prismaNamespace.js";
/**
 * Model georeferencia_conexion
 *
 */
export type georeferencia_conexionModel = runtime.Types.Result.DefaultSelection<Prisma.$georeferencia_conexionPayload>;
export type AggregateGeoreferencia_conexion = {
    _count: Georeferencia_conexionCountAggregateOutputType | null;
    _avg: Georeferencia_conexionAvgAggregateOutputType | null;
    _sum: Georeferencia_conexionSumAggregateOutputType | null;
    _min: Georeferencia_conexionMinAggregateOutputType | null;
    _max: Georeferencia_conexionMaxAggregateOutputType | null;
};
export type Georeferencia_conexionAvgAggregateOutputType = {
    id_geoConexion: number | null;
    latitud_conexion: runtime.Decimal | null;
    longitud_conexion: runtime.Decimal | null;
    id_eps: number | null;
};
export type Georeferencia_conexionSumAggregateOutputType = {
    id_geoConexion: number | null;
    latitud_conexion: runtime.Decimal | null;
    longitud_conexion: runtime.Decimal | null;
    id_eps: number | null;
};
export type Georeferencia_conexionMinAggregateOutputType = {
    id_geoConexion: number | null;
    latitud_conexion: runtime.Decimal | null;
    longitud_conexion: runtime.Decimal | null;
    id_eps: number | null;
};
export type Georeferencia_conexionMaxAggregateOutputType = {
    id_geoConexion: number | null;
    latitud_conexion: runtime.Decimal | null;
    longitud_conexion: runtime.Decimal | null;
    id_eps: number | null;
};
export type Georeferencia_conexionCountAggregateOutputType = {
    id_geoConexion: number;
    latitud_conexion: number;
    longitud_conexion: number;
    id_eps: number;
    _all: number;
};
export type Georeferencia_conexionAvgAggregateInputType = {
    id_geoConexion?: true;
    latitud_conexion?: true;
    longitud_conexion?: true;
    id_eps?: true;
};
export type Georeferencia_conexionSumAggregateInputType = {
    id_geoConexion?: true;
    latitud_conexion?: true;
    longitud_conexion?: true;
    id_eps?: true;
};
export type Georeferencia_conexionMinAggregateInputType = {
    id_geoConexion?: true;
    latitud_conexion?: true;
    longitud_conexion?: true;
    id_eps?: true;
};
export type Georeferencia_conexionMaxAggregateInputType = {
    id_geoConexion?: true;
    latitud_conexion?: true;
    longitud_conexion?: true;
    id_eps?: true;
};
export type Georeferencia_conexionCountAggregateInputType = {
    id_geoConexion?: true;
    latitud_conexion?: true;
    longitud_conexion?: true;
    id_eps?: true;
    _all?: true;
};
export type Georeferencia_conexionAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which georeferencia_conexion to aggregate.
     */
    where?: Prisma.georeferencia_conexionWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of georeferencia_conexions to fetch.
     */
    orderBy?: Prisma.georeferencia_conexionOrderByWithRelationInput | Prisma.georeferencia_conexionOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.georeferencia_conexionWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` georeferencia_conexions from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` georeferencia_conexions.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned georeferencia_conexions
    **/
    _count?: true | Georeferencia_conexionCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
    **/
    _avg?: Georeferencia_conexionAvgAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
    **/
    _sum?: Georeferencia_conexionSumAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: Georeferencia_conexionMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: Georeferencia_conexionMaxAggregateInputType;
};
export type GetGeoreferencia_conexionAggregateType<T extends Georeferencia_conexionAggregateArgs> = {
    [P in keyof T & keyof AggregateGeoreferencia_conexion]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateGeoreferencia_conexion[P]> : Prisma.GetScalarType<T[P], AggregateGeoreferencia_conexion[P]>;
};
export type georeferencia_conexionGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.georeferencia_conexionWhereInput;
    orderBy?: Prisma.georeferencia_conexionOrderByWithAggregationInput | Prisma.georeferencia_conexionOrderByWithAggregationInput[];
    by: Prisma.Georeferencia_conexionScalarFieldEnum[] | Prisma.Georeferencia_conexionScalarFieldEnum;
    having?: Prisma.georeferencia_conexionScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: Georeferencia_conexionCountAggregateInputType | true;
    _avg?: Georeferencia_conexionAvgAggregateInputType;
    _sum?: Georeferencia_conexionSumAggregateInputType;
    _min?: Georeferencia_conexionMinAggregateInputType;
    _max?: Georeferencia_conexionMaxAggregateInputType;
};
export type Georeferencia_conexionGroupByOutputType = {
    id_geoConexion: number;
    latitud_conexion: runtime.Decimal | null;
    longitud_conexion: runtime.Decimal | null;
    id_eps: number | null;
    _count: Georeferencia_conexionCountAggregateOutputType | null;
    _avg: Georeferencia_conexionAvgAggregateOutputType | null;
    _sum: Georeferencia_conexionSumAggregateOutputType | null;
    _min: Georeferencia_conexionMinAggregateOutputType | null;
    _max: Georeferencia_conexionMaxAggregateOutputType | null;
};
type GetGeoreferencia_conexionGroupByPayload<T extends georeferencia_conexionGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<Georeferencia_conexionGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof Georeferencia_conexionGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], Georeferencia_conexionGroupByOutputType[P]> : Prisma.GetScalarType<T[P], Georeferencia_conexionGroupByOutputType[P]>;
}>>;
export type georeferencia_conexionWhereInput = {
    AND?: Prisma.georeferencia_conexionWhereInput | Prisma.georeferencia_conexionWhereInput[];
    OR?: Prisma.georeferencia_conexionWhereInput[];
    NOT?: Prisma.georeferencia_conexionWhereInput | Prisma.georeferencia_conexionWhereInput[];
    id_geoConexion?: Prisma.IntFilter<"georeferencia_conexion"> | number;
    latitud_conexion?: Prisma.DecimalNullableFilter<"georeferencia_conexion"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    longitud_conexion?: Prisma.DecimalNullableFilter<"georeferencia_conexion"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    id_eps?: Prisma.IntNullableFilter<"georeferencia_conexion"> | number | null;
    eps?: Prisma.XOR<Prisma.EpsNullableScalarRelationFilter, Prisma.epsWhereInput> | null;
    conexiones?: Prisma.Conexion_agua_predioListRelationFilter;
};
export type georeferencia_conexionOrderByWithRelationInput = {
    id_geoConexion?: Prisma.SortOrder;
    latitud_conexion?: Prisma.SortOrderInput | Prisma.SortOrder;
    longitud_conexion?: Prisma.SortOrderInput | Prisma.SortOrder;
    id_eps?: Prisma.SortOrderInput | Prisma.SortOrder;
    eps?: Prisma.epsOrderByWithRelationInput;
    conexiones?: Prisma.conexion_agua_predioOrderByRelationAggregateInput;
};
export type georeferencia_conexionWhereUniqueInput = Prisma.AtLeast<{
    id_geoConexion?: number;
    AND?: Prisma.georeferencia_conexionWhereInput | Prisma.georeferencia_conexionWhereInput[];
    OR?: Prisma.georeferencia_conexionWhereInput[];
    NOT?: Prisma.georeferencia_conexionWhereInput | Prisma.georeferencia_conexionWhereInput[];
    latitud_conexion?: Prisma.DecimalNullableFilter<"georeferencia_conexion"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    longitud_conexion?: Prisma.DecimalNullableFilter<"georeferencia_conexion"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    id_eps?: Prisma.IntNullableFilter<"georeferencia_conexion"> | number | null;
    eps?: Prisma.XOR<Prisma.EpsNullableScalarRelationFilter, Prisma.epsWhereInput> | null;
    conexiones?: Prisma.Conexion_agua_predioListRelationFilter;
}, "id_geoConexion">;
export type georeferencia_conexionOrderByWithAggregationInput = {
    id_geoConexion?: Prisma.SortOrder;
    latitud_conexion?: Prisma.SortOrderInput | Prisma.SortOrder;
    longitud_conexion?: Prisma.SortOrderInput | Prisma.SortOrder;
    id_eps?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.georeferencia_conexionCountOrderByAggregateInput;
    _avg?: Prisma.georeferencia_conexionAvgOrderByAggregateInput;
    _max?: Prisma.georeferencia_conexionMaxOrderByAggregateInput;
    _min?: Prisma.georeferencia_conexionMinOrderByAggregateInput;
    _sum?: Prisma.georeferencia_conexionSumOrderByAggregateInput;
};
export type georeferencia_conexionScalarWhereWithAggregatesInput = {
    AND?: Prisma.georeferencia_conexionScalarWhereWithAggregatesInput | Prisma.georeferencia_conexionScalarWhereWithAggregatesInput[];
    OR?: Prisma.georeferencia_conexionScalarWhereWithAggregatesInput[];
    NOT?: Prisma.georeferencia_conexionScalarWhereWithAggregatesInput | Prisma.georeferencia_conexionScalarWhereWithAggregatesInput[];
    id_geoConexion?: Prisma.IntWithAggregatesFilter<"georeferencia_conexion"> | number;
    latitud_conexion?: Prisma.DecimalNullableWithAggregatesFilter<"georeferencia_conexion"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    longitud_conexion?: Prisma.DecimalNullableWithAggregatesFilter<"georeferencia_conexion"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    id_eps?: Prisma.IntNullableWithAggregatesFilter<"georeferencia_conexion"> | number | null;
};
export type georeferencia_conexionCreateInput = {
    latitud_conexion?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    longitud_conexion?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    eps?: Prisma.epsCreateNestedOneWithoutGeoreferenciaConexionsInput;
    conexiones?: Prisma.conexion_agua_predioCreateNestedManyWithoutGeorefInput;
};
export type georeferencia_conexionUncheckedCreateInput = {
    id_geoConexion?: number;
    latitud_conexion?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    longitud_conexion?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    id_eps?: number | null;
    conexiones?: Prisma.conexion_agua_predioUncheckedCreateNestedManyWithoutGeorefInput;
};
export type georeferencia_conexionUpdateInput = {
    latitud_conexion?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    longitud_conexion?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    eps?: Prisma.epsUpdateOneWithoutGeoreferenciaConexionsNestedInput;
    conexiones?: Prisma.conexion_agua_predioUpdateManyWithoutGeorefNestedInput;
};
export type georeferencia_conexionUncheckedUpdateInput = {
    id_geoConexion?: Prisma.IntFieldUpdateOperationsInput | number;
    latitud_conexion?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    longitud_conexion?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    conexiones?: Prisma.conexion_agua_predioUncheckedUpdateManyWithoutGeorefNestedInput;
};
export type georeferencia_conexionCreateManyInput = {
    id_geoConexion?: number;
    latitud_conexion?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    longitud_conexion?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    id_eps?: number | null;
};
export type georeferencia_conexionUpdateManyMutationInput = {
    latitud_conexion?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    longitud_conexion?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
};
export type georeferencia_conexionUncheckedUpdateManyInput = {
    id_geoConexion?: Prisma.IntFieldUpdateOperationsInput | number;
    latitud_conexion?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    longitud_conexion?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type Georeferencia_conexionListRelationFilter = {
    every?: Prisma.georeferencia_conexionWhereInput;
    some?: Prisma.georeferencia_conexionWhereInput;
    none?: Prisma.georeferencia_conexionWhereInput;
};
export type georeferencia_conexionOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type georeferencia_conexionCountOrderByAggregateInput = {
    id_geoConexion?: Prisma.SortOrder;
    latitud_conexion?: Prisma.SortOrder;
    longitud_conexion?: Prisma.SortOrder;
    id_eps?: Prisma.SortOrder;
};
export type georeferencia_conexionAvgOrderByAggregateInput = {
    id_geoConexion?: Prisma.SortOrder;
    latitud_conexion?: Prisma.SortOrder;
    longitud_conexion?: Prisma.SortOrder;
    id_eps?: Prisma.SortOrder;
};
export type georeferencia_conexionMaxOrderByAggregateInput = {
    id_geoConexion?: Prisma.SortOrder;
    latitud_conexion?: Prisma.SortOrder;
    longitud_conexion?: Prisma.SortOrder;
    id_eps?: Prisma.SortOrder;
};
export type georeferencia_conexionMinOrderByAggregateInput = {
    id_geoConexion?: Prisma.SortOrder;
    latitud_conexion?: Prisma.SortOrder;
    longitud_conexion?: Prisma.SortOrder;
    id_eps?: Prisma.SortOrder;
};
export type georeferencia_conexionSumOrderByAggregateInput = {
    id_geoConexion?: Prisma.SortOrder;
    latitud_conexion?: Prisma.SortOrder;
    longitud_conexion?: Prisma.SortOrder;
    id_eps?: Prisma.SortOrder;
};
export type Georeferencia_conexionNullableScalarRelationFilter = {
    is?: Prisma.georeferencia_conexionWhereInput | null;
    isNot?: Prisma.georeferencia_conexionWhereInput | null;
};
export type georeferencia_conexionCreateNestedManyWithoutEpsInput = {
    create?: Prisma.XOR<Prisma.georeferencia_conexionCreateWithoutEpsInput, Prisma.georeferencia_conexionUncheckedCreateWithoutEpsInput> | Prisma.georeferencia_conexionCreateWithoutEpsInput[] | Prisma.georeferencia_conexionUncheckedCreateWithoutEpsInput[];
    connectOrCreate?: Prisma.georeferencia_conexionCreateOrConnectWithoutEpsInput | Prisma.georeferencia_conexionCreateOrConnectWithoutEpsInput[];
    createMany?: Prisma.georeferencia_conexionCreateManyEpsInputEnvelope;
    connect?: Prisma.georeferencia_conexionWhereUniqueInput | Prisma.georeferencia_conexionWhereUniqueInput[];
};
export type georeferencia_conexionUncheckedCreateNestedManyWithoutEpsInput = {
    create?: Prisma.XOR<Prisma.georeferencia_conexionCreateWithoutEpsInput, Prisma.georeferencia_conexionUncheckedCreateWithoutEpsInput> | Prisma.georeferencia_conexionCreateWithoutEpsInput[] | Prisma.georeferencia_conexionUncheckedCreateWithoutEpsInput[];
    connectOrCreate?: Prisma.georeferencia_conexionCreateOrConnectWithoutEpsInput | Prisma.georeferencia_conexionCreateOrConnectWithoutEpsInput[];
    createMany?: Prisma.georeferencia_conexionCreateManyEpsInputEnvelope;
    connect?: Prisma.georeferencia_conexionWhereUniqueInput | Prisma.georeferencia_conexionWhereUniqueInput[];
};
export type georeferencia_conexionUpdateManyWithoutEpsNestedInput = {
    create?: Prisma.XOR<Prisma.georeferencia_conexionCreateWithoutEpsInput, Prisma.georeferencia_conexionUncheckedCreateWithoutEpsInput> | Prisma.georeferencia_conexionCreateWithoutEpsInput[] | Prisma.georeferencia_conexionUncheckedCreateWithoutEpsInput[];
    connectOrCreate?: Prisma.georeferencia_conexionCreateOrConnectWithoutEpsInput | Prisma.georeferencia_conexionCreateOrConnectWithoutEpsInput[];
    upsert?: Prisma.georeferencia_conexionUpsertWithWhereUniqueWithoutEpsInput | Prisma.georeferencia_conexionUpsertWithWhereUniqueWithoutEpsInput[];
    createMany?: Prisma.georeferencia_conexionCreateManyEpsInputEnvelope;
    set?: Prisma.georeferencia_conexionWhereUniqueInput | Prisma.georeferencia_conexionWhereUniqueInput[];
    disconnect?: Prisma.georeferencia_conexionWhereUniqueInput | Prisma.georeferencia_conexionWhereUniqueInput[];
    delete?: Prisma.georeferencia_conexionWhereUniqueInput | Prisma.georeferencia_conexionWhereUniqueInput[];
    connect?: Prisma.georeferencia_conexionWhereUniqueInput | Prisma.georeferencia_conexionWhereUniqueInput[];
    update?: Prisma.georeferencia_conexionUpdateWithWhereUniqueWithoutEpsInput | Prisma.georeferencia_conexionUpdateWithWhereUniqueWithoutEpsInput[];
    updateMany?: Prisma.georeferencia_conexionUpdateManyWithWhereWithoutEpsInput | Prisma.georeferencia_conexionUpdateManyWithWhereWithoutEpsInput[];
    deleteMany?: Prisma.georeferencia_conexionScalarWhereInput | Prisma.georeferencia_conexionScalarWhereInput[];
};
export type georeferencia_conexionUncheckedUpdateManyWithoutEpsNestedInput = {
    create?: Prisma.XOR<Prisma.georeferencia_conexionCreateWithoutEpsInput, Prisma.georeferencia_conexionUncheckedCreateWithoutEpsInput> | Prisma.georeferencia_conexionCreateWithoutEpsInput[] | Prisma.georeferencia_conexionUncheckedCreateWithoutEpsInput[];
    connectOrCreate?: Prisma.georeferencia_conexionCreateOrConnectWithoutEpsInput | Prisma.georeferencia_conexionCreateOrConnectWithoutEpsInput[];
    upsert?: Prisma.georeferencia_conexionUpsertWithWhereUniqueWithoutEpsInput | Prisma.georeferencia_conexionUpsertWithWhereUniqueWithoutEpsInput[];
    createMany?: Prisma.georeferencia_conexionCreateManyEpsInputEnvelope;
    set?: Prisma.georeferencia_conexionWhereUniqueInput | Prisma.georeferencia_conexionWhereUniqueInput[];
    disconnect?: Prisma.georeferencia_conexionWhereUniqueInput | Prisma.georeferencia_conexionWhereUniqueInput[];
    delete?: Prisma.georeferencia_conexionWhereUniqueInput | Prisma.georeferencia_conexionWhereUniqueInput[];
    connect?: Prisma.georeferencia_conexionWhereUniqueInput | Prisma.georeferencia_conexionWhereUniqueInput[];
    update?: Prisma.georeferencia_conexionUpdateWithWhereUniqueWithoutEpsInput | Prisma.georeferencia_conexionUpdateWithWhereUniqueWithoutEpsInput[];
    updateMany?: Prisma.georeferencia_conexionUpdateManyWithWhereWithoutEpsInput | Prisma.georeferencia_conexionUpdateManyWithWhereWithoutEpsInput[];
    deleteMany?: Prisma.georeferencia_conexionScalarWhereInput | Prisma.georeferencia_conexionScalarWhereInput[];
};
export type georeferencia_conexionCreateNestedOneWithoutConexionesInput = {
    create?: Prisma.XOR<Prisma.georeferencia_conexionCreateWithoutConexionesInput, Prisma.georeferencia_conexionUncheckedCreateWithoutConexionesInput>;
    connectOrCreate?: Prisma.georeferencia_conexionCreateOrConnectWithoutConexionesInput;
    connect?: Prisma.georeferencia_conexionWhereUniqueInput;
};
export type georeferencia_conexionUpdateOneWithoutConexionesNestedInput = {
    create?: Prisma.XOR<Prisma.georeferencia_conexionCreateWithoutConexionesInput, Prisma.georeferencia_conexionUncheckedCreateWithoutConexionesInput>;
    connectOrCreate?: Prisma.georeferencia_conexionCreateOrConnectWithoutConexionesInput;
    upsert?: Prisma.georeferencia_conexionUpsertWithoutConexionesInput;
    disconnect?: Prisma.georeferencia_conexionWhereInput | boolean;
    delete?: Prisma.georeferencia_conexionWhereInput | boolean;
    connect?: Prisma.georeferencia_conexionWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.georeferencia_conexionUpdateToOneWithWhereWithoutConexionesInput, Prisma.georeferencia_conexionUpdateWithoutConexionesInput>, Prisma.georeferencia_conexionUncheckedUpdateWithoutConexionesInput>;
};
export type georeferencia_conexionCreateWithoutEpsInput = {
    latitud_conexion?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    longitud_conexion?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    conexiones?: Prisma.conexion_agua_predioCreateNestedManyWithoutGeorefInput;
};
export type georeferencia_conexionUncheckedCreateWithoutEpsInput = {
    id_geoConexion?: number;
    latitud_conexion?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    longitud_conexion?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    conexiones?: Prisma.conexion_agua_predioUncheckedCreateNestedManyWithoutGeorefInput;
};
export type georeferencia_conexionCreateOrConnectWithoutEpsInput = {
    where: Prisma.georeferencia_conexionWhereUniqueInput;
    create: Prisma.XOR<Prisma.georeferencia_conexionCreateWithoutEpsInput, Prisma.georeferencia_conexionUncheckedCreateWithoutEpsInput>;
};
export type georeferencia_conexionCreateManyEpsInputEnvelope = {
    data: Prisma.georeferencia_conexionCreateManyEpsInput | Prisma.georeferencia_conexionCreateManyEpsInput[];
    skipDuplicates?: boolean;
};
export type georeferencia_conexionUpsertWithWhereUniqueWithoutEpsInput = {
    where: Prisma.georeferencia_conexionWhereUniqueInput;
    update: Prisma.XOR<Prisma.georeferencia_conexionUpdateWithoutEpsInput, Prisma.georeferencia_conexionUncheckedUpdateWithoutEpsInput>;
    create: Prisma.XOR<Prisma.georeferencia_conexionCreateWithoutEpsInput, Prisma.georeferencia_conexionUncheckedCreateWithoutEpsInput>;
};
export type georeferencia_conexionUpdateWithWhereUniqueWithoutEpsInput = {
    where: Prisma.georeferencia_conexionWhereUniqueInput;
    data: Prisma.XOR<Prisma.georeferencia_conexionUpdateWithoutEpsInput, Prisma.georeferencia_conexionUncheckedUpdateWithoutEpsInput>;
};
export type georeferencia_conexionUpdateManyWithWhereWithoutEpsInput = {
    where: Prisma.georeferencia_conexionScalarWhereInput;
    data: Prisma.XOR<Prisma.georeferencia_conexionUpdateManyMutationInput, Prisma.georeferencia_conexionUncheckedUpdateManyWithoutEpsInput>;
};
export type georeferencia_conexionScalarWhereInput = {
    AND?: Prisma.georeferencia_conexionScalarWhereInput | Prisma.georeferencia_conexionScalarWhereInput[];
    OR?: Prisma.georeferencia_conexionScalarWhereInput[];
    NOT?: Prisma.georeferencia_conexionScalarWhereInput | Prisma.georeferencia_conexionScalarWhereInput[];
    id_geoConexion?: Prisma.IntFilter<"georeferencia_conexion"> | number;
    latitud_conexion?: Prisma.DecimalNullableFilter<"georeferencia_conexion"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    longitud_conexion?: Prisma.DecimalNullableFilter<"georeferencia_conexion"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    id_eps?: Prisma.IntNullableFilter<"georeferencia_conexion"> | number | null;
};
export type georeferencia_conexionCreateWithoutConexionesInput = {
    latitud_conexion?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    longitud_conexion?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    eps?: Prisma.epsCreateNestedOneWithoutGeoreferenciaConexionsInput;
};
export type georeferencia_conexionUncheckedCreateWithoutConexionesInput = {
    id_geoConexion?: number;
    latitud_conexion?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    longitud_conexion?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    id_eps?: number | null;
};
export type georeferencia_conexionCreateOrConnectWithoutConexionesInput = {
    where: Prisma.georeferencia_conexionWhereUniqueInput;
    create: Prisma.XOR<Prisma.georeferencia_conexionCreateWithoutConexionesInput, Prisma.georeferencia_conexionUncheckedCreateWithoutConexionesInput>;
};
export type georeferencia_conexionUpsertWithoutConexionesInput = {
    update: Prisma.XOR<Prisma.georeferencia_conexionUpdateWithoutConexionesInput, Prisma.georeferencia_conexionUncheckedUpdateWithoutConexionesInput>;
    create: Prisma.XOR<Prisma.georeferencia_conexionCreateWithoutConexionesInput, Prisma.georeferencia_conexionUncheckedCreateWithoutConexionesInput>;
    where?: Prisma.georeferencia_conexionWhereInput;
};
export type georeferencia_conexionUpdateToOneWithWhereWithoutConexionesInput = {
    where?: Prisma.georeferencia_conexionWhereInput;
    data: Prisma.XOR<Prisma.georeferencia_conexionUpdateWithoutConexionesInput, Prisma.georeferencia_conexionUncheckedUpdateWithoutConexionesInput>;
};
export type georeferencia_conexionUpdateWithoutConexionesInput = {
    latitud_conexion?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    longitud_conexion?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    eps?: Prisma.epsUpdateOneWithoutGeoreferenciaConexionsNestedInput;
};
export type georeferencia_conexionUncheckedUpdateWithoutConexionesInput = {
    id_geoConexion?: Prisma.IntFieldUpdateOperationsInput | number;
    latitud_conexion?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    longitud_conexion?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type georeferencia_conexionCreateManyEpsInput = {
    id_geoConexion?: number;
    latitud_conexion?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    longitud_conexion?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
};
export type georeferencia_conexionUpdateWithoutEpsInput = {
    latitud_conexion?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    longitud_conexion?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    conexiones?: Prisma.conexion_agua_predioUpdateManyWithoutGeorefNestedInput;
};
export type georeferencia_conexionUncheckedUpdateWithoutEpsInput = {
    id_geoConexion?: Prisma.IntFieldUpdateOperationsInput | number;
    latitud_conexion?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    longitud_conexion?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    conexiones?: Prisma.conexion_agua_predioUncheckedUpdateManyWithoutGeorefNestedInput;
};
export type georeferencia_conexionUncheckedUpdateManyWithoutEpsInput = {
    id_geoConexion?: Prisma.IntFieldUpdateOperationsInput | number;
    latitud_conexion?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    longitud_conexion?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
};
/**
 * Count Type Georeferencia_conexionCountOutputType
 */
export type Georeferencia_conexionCountOutputType = {
    conexiones: number;
};
export type Georeferencia_conexionCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    conexiones?: boolean | Georeferencia_conexionCountOutputTypeCountConexionesArgs;
};
/**
 * Georeferencia_conexionCountOutputType without action
 */
export type Georeferencia_conexionCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Georeferencia_conexionCountOutputType
     */
    select?: Prisma.Georeferencia_conexionCountOutputTypeSelect<ExtArgs> | null;
};
/**
 * Georeferencia_conexionCountOutputType without action
 */
export type Georeferencia_conexionCountOutputTypeCountConexionesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.conexion_agua_predioWhereInput;
};
export type georeferencia_conexionSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id_geoConexion?: boolean;
    latitud_conexion?: boolean;
    longitud_conexion?: boolean;
    id_eps?: boolean;
    eps?: boolean | Prisma.georeferencia_conexion$epsArgs<ExtArgs>;
    conexiones?: boolean | Prisma.georeferencia_conexion$conexionesArgs<ExtArgs>;
    _count?: boolean | Prisma.Georeferencia_conexionCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["georeferencia_conexion"]>;
export type georeferencia_conexionSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id_geoConexion?: boolean;
    latitud_conexion?: boolean;
    longitud_conexion?: boolean;
    id_eps?: boolean;
    eps?: boolean | Prisma.georeferencia_conexion$epsArgs<ExtArgs>;
}, ExtArgs["result"]["georeferencia_conexion"]>;
export type georeferencia_conexionSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id_geoConexion?: boolean;
    latitud_conexion?: boolean;
    longitud_conexion?: boolean;
    id_eps?: boolean;
    eps?: boolean | Prisma.georeferencia_conexion$epsArgs<ExtArgs>;
}, ExtArgs["result"]["georeferencia_conexion"]>;
export type georeferencia_conexionSelectScalar = {
    id_geoConexion?: boolean;
    latitud_conexion?: boolean;
    longitud_conexion?: boolean;
    id_eps?: boolean;
};
export type georeferencia_conexionOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id_geoConexion" | "latitud_conexion" | "longitud_conexion" | "id_eps", ExtArgs["result"]["georeferencia_conexion"]>;
export type georeferencia_conexionInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    eps?: boolean | Prisma.georeferencia_conexion$epsArgs<ExtArgs>;
    conexiones?: boolean | Prisma.georeferencia_conexion$conexionesArgs<ExtArgs>;
    _count?: boolean | Prisma.Georeferencia_conexionCountOutputTypeDefaultArgs<ExtArgs>;
};
export type georeferencia_conexionIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    eps?: boolean | Prisma.georeferencia_conexion$epsArgs<ExtArgs>;
};
export type georeferencia_conexionIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    eps?: boolean | Prisma.georeferencia_conexion$epsArgs<ExtArgs>;
};
export type $georeferencia_conexionPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "georeferencia_conexion";
    objects: {
        eps: Prisma.$epsPayload<ExtArgs> | null;
        conexiones: Prisma.$conexion_agua_predioPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id_geoConexion: number;
        latitud_conexion: runtime.Decimal | null;
        longitud_conexion: runtime.Decimal | null;
        id_eps: number | null;
    }, ExtArgs["result"]["georeferencia_conexion"]>;
    composites: {};
};
export type georeferencia_conexionGetPayload<S extends boolean | null | undefined | georeferencia_conexionDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$georeferencia_conexionPayload, S>;
export type georeferencia_conexionCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<georeferencia_conexionFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: Georeferencia_conexionCountAggregateInputType | true;
};
export interface georeferencia_conexionDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['georeferencia_conexion'];
        meta: {
            name: 'georeferencia_conexion';
        };
    };
    /**
     * Find zero or one Georeferencia_conexion that matches the filter.
     * @param {georeferencia_conexionFindUniqueArgs} args - Arguments to find a Georeferencia_conexion
     * @example
     * // Get one Georeferencia_conexion
     * const georeferencia_conexion = await prisma.georeferencia_conexion.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends georeferencia_conexionFindUniqueArgs>(args: Prisma.SelectSubset<T, georeferencia_conexionFindUniqueArgs<ExtArgs>>): Prisma.Prisma__georeferencia_conexionClient<runtime.Types.Result.GetResult<Prisma.$georeferencia_conexionPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one Georeferencia_conexion that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {georeferencia_conexionFindUniqueOrThrowArgs} args - Arguments to find a Georeferencia_conexion
     * @example
     * // Get one Georeferencia_conexion
     * const georeferencia_conexion = await prisma.georeferencia_conexion.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends georeferencia_conexionFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, georeferencia_conexionFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__georeferencia_conexionClient<runtime.Types.Result.GetResult<Prisma.$georeferencia_conexionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Georeferencia_conexion that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {georeferencia_conexionFindFirstArgs} args - Arguments to find a Georeferencia_conexion
     * @example
     * // Get one Georeferencia_conexion
     * const georeferencia_conexion = await prisma.georeferencia_conexion.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends georeferencia_conexionFindFirstArgs>(args?: Prisma.SelectSubset<T, georeferencia_conexionFindFirstArgs<ExtArgs>>): Prisma.Prisma__georeferencia_conexionClient<runtime.Types.Result.GetResult<Prisma.$georeferencia_conexionPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Georeferencia_conexion that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {georeferencia_conexionFindFirstOrThrowArgs} args - Arguments to find a Georeferencia_conexion
     * @example
     * // Get one Georeferencia_conexion
     * const georeferencia_conexion = await prisma.georeferencia_conexion.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends georeferencia_conexionFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, georeferencia_conexionFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__georeferencia_conexionClient<runtime.Types.Result.GetResult<Prisma.$georeferencia_conexionPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more Georeferencia_conexions that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {georeferencia_conexionFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Georeferencia_conexions
     * const georeferencia_conexions = await prisma.georeferencia_conexion.findMany()
     *
     * // Get first 10 Georeferencia_conexions
     * const georeferencia_conexions = await prisma.georeferencia_conexion.findMany({ take: 10 })
     *
     * // Only select the `id_geoConexion`
     * const georeferencia_conexionWithId_geoConexionOnly = await prisma.georeferencia_conexion.findMany({ select: { id_geoConexion: true } })
     *
     */
    findMany<T extends georeferencia_conexionFindManyArgs>(args?: Prisma.SelectSubset<T, georeferencia_conexionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$georeferencia_conexionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a Georeferencia_conexion.
     * @param {georeferencia_conexionCreateArgs} args - Arguments to create a Georeferencia_conexion.
     * @example
     * // Create one Georeferencia_conexion
     * const Georeferencia_conexion = await prisma.georeferencia_conexion.create({
     *   data: {
     *     // ... data to create a Georeferencia_conexion
     *   }
     * })
     *
     */
    create<T extends georeferencia_conexionCreateArgs>(args: Prisma.SelectSubset<T, georeferencia_conexionCreateArgs<ExtArgs>>): Prisma.Prisma__georeferencia_conexionClient<runtime.Types.Result.GetResult<Prisma.$georeferencia_conexionPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many Georeferencia_conexions.
     * @param {georeferencia_conexionCreateManyArgs} args - Arguments to create many Georeferencia_conexions.
     * @example
     * // Create many Georeferencia_conexions
     * const georeferencia_conexion = await prisma.georeferencia_conexion.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends georeferencia_conexionCreateManyArgs>(args?: Prisma.SelectSubset<T, georeferencia_conexionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create many Georeferencia_conexions and returns the data saved in the database.
     * @param {georeferencia_conexionCreateManyAndReturnArgs} args - Arguments to create many Georeferencia_conexions.
     * @example
     * // Create many Georeferencia_conexions
     * const georeferencia_conexion = await prisma.georeferencia_conexion.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many Georeferencia_conexions and only return the `id_geoConexion`
     * const georeferencia_conexionWithId_geoConexionOnly = await prisma.georeferencia_conexion.createManyAndReturn({
     *   select: { id_geoConexion: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends georeferencia_conexionCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, georeferencia_conexionCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$georeferencia_conexionPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    /**
     * Delete a Georeferencia_conexion.
     * @param {georeferencia_conexionDeleteArgs} args - Arguments to delete one Georeferencia_conexion.
     * @example
     * // Delete one Georeferencia_conexion
     * const Georeferencia_conexion = await prisma.georeferencia_conexion.delete({
     *   where: {
     *     // ... filter to delete one Georeferencia_conexion
     *   }
     * })
     *
     */
    delete<T extends georeferencia_conexionDeleteArgs>(args: Prisma.SelectSubset<T, georeferencia_conexionDeleteArgs<ExtArgs>>): Prisma.Prisma__georeferencia_conexionClient<runtime.Types.Result.GetResult<Prisma.$georeferencia_conexionPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one Georeferencia_conexion.
     * @param {georeferencia_conexionUpdateArgs} args - Arguments to update one Georeferencia_conexion.
     * @example
     * // Update one Georeferencia_conexion
     * const georeferencia_conexion = await prisma.georeferencia_conexion.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends georeferencia_conexionUpdateArgs>(args: Prisma.SelectSubset<T, georeferencia_conexionUpdateArgs<ExtArgs>>): Prisma.Prisma__georeferencia_conexionClient<runtime.Types.Result.GetResult<Prisma.$georeferencia_conexionPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more Georeferencia_conexions.
     * @param {georeferencia_conexionDeleteManyArgs} args - Arguments to filter Georeferencia_conexions to delete.
     * @example
     * // Delete a few Georeferencia_conexions
     * const { count } = await prisma.georeferencia_conexion.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends georeferencia_conexionDeleteManyArgs>(args?: Prisma.SelectSubset<T, georeferencia_conexionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Georeferencia_conexions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {georeferencia_conexionUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Georeferencia_conexions
     * const georeferencia_conexion = await prisma.georeferencia_conexion.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends georeferencia_conexionUpdateManyArgs>(args: Prisma.SelectSubset<T, georeferencia_conexionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Georeferencia_conexions and returns the data updated in the database.
     * @param {georeferencia_conexionUpdateManyAndReturnArgs} args - Arguments to update many Georeferencia_conexions.
     * @example
     * // Update many Georeferencia_conexions
     * const georeferencia_conexion = await prisma.georeferencia_conexion.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more Georeferencia_conexions and only return the `id_geoConexion`
     * const georeferencia_conexionWithId_geoConexionOnly = await prisma.georeferencia_conexion.updateManyAndReturn({
     *   select: { id_geoConexion: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    updateManyAndReturn<T extends georeferencia_conexionUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, georeferencia_conexionUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$georeferencia_conexionPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    /**
     * Create or update one Georeferencia_conexion.
     * @param {georeferencia_conexionUpsertArgs} args - Arguments to update or create a Georeferencia_conexion.
     * @example
     * // Update or create a Georeferencia_conexion
     * const georeferencia_conexion = await prisma.georeferencia_conexion.upsert({
     *   create: {
     *     // ... data to create a Georeferencia_conexion
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Georeferencia_conexion we want to update
     *   }
     * })
     */
    upsert<T extends georeferencia_conexionUpsertArgs>(args: Prisma.SelectSubset<T, georeferencia_conexionUpsertArgs<ExtArgs>>): Prisma.Prisma__georeferencia_conexionClient<runtime.Types.Result.GetResult<Prisma.$georeferencia_conexionPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of Georeferencia_conexions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {georeferencia_conexionCountArgs} args - Arguments to filter Georeferencia_conexions to count.
     * @example
     * // Count the number of Georeferencia_conexions
     * const count = await prisma.georeferencia_conexion.count({
     *   where: {
     *     // ... the filter for the Georeferencia_conexions we want to count
     *   }
     * })
    **/
    count<T extends georeferencia_conexionCountArgs>(args?: Prisma.Subset<T, georeferencia_conexionCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], Georeferencia_conexionCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a Georeferencia_conexion.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Georeferencia_conexionAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends Georeferencia_conexionAggregateArgs>(args: Prisma.Subset<T, Georeferencia_conexionAggregateArgs>): Prisma.PrismaPromise<GetGeoreferencia_conexionAggregateType<T>>;
    /**
     * Group by Georeferencia_conexion.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {georeferencia_conexionGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     *
    **/
    groupBy<T extends georeferencia_conexionGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: georeferencia_conexionGroupByArgs['orderBy'];
    } : {
        orderBy?: georeferencia_conexionGroupByArgs['orderBy'];
    }, OrderFields extends Prisma.ExcludeUnderscoreKeys<Prisma.Keys<Prisma.MaybeTupleToUnion<T['orderBy']>>>, ByFields extends Prisma.MaybeTupleToUnion<T['by']>, ByValid extends Prisma.Has<ByFields, OrderFields>, HavingFields extends Prisma.GetHavingFields<T['having']>, HavingValid extends Prisma.Has<ByFields, HavingFields>, ByEmpty extends T['by'] extends never[] ? Prisma.True : Prisma.False, InputErrors extends ByEmpty extends Prisma.True ? `Error: "by" must not be empty.` : HavingValid extends Prisma.False ? {
        [P in HavingFields]: P extends ByFields ? never : P extends string ? `Error: Field "${P}" used in "having" needs to be provided in "by".` : [
            Error,
            'Field ',
            P,
            ` in "having" needs to be provided in "by"`
        ];
    }[HavingFields] : 'take' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "take", you also need to provide "orderBy"' : 'skip' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "skip", you also need to provide "orderBy"' : ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, georeferencia_conexionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetGeoreferencia_conexionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the georeferencia_conexion model
     */
    readonly fields: georeferencia_conexionFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for georeferencia_conexion.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__georeferencia_conexionClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    eps<T extends Prisma.georeferencia_conexion$epsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.georeferencia_conexion$epsArgs<ExtArgs>>): Prisma.Prisma__epsClient<runtime.Types.Result.GetResult<Prisma.$epsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    conexiones<T extends Prisma.georeferencia_conexion$conexionesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.georeferencia_conexion$conexionesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$conexion_agua_predioPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
/**
 * Fields of the georeferencia_conexion model
 */
export interface georeferencia_conexionFieldRefs {
    readonly id_geoConexion: Prisma.FieldRef<"georeferencia_conexion", 'Int'>;
    readonly latitud_conexion: Prisma.FieldRef<"georeferencia_conexion", 'Decimal'>;
    readonly longitud_conexion: Prisma.FieldRef<"georeferencia_conexion", 'Decimal'>;
    readonly id_eps: Prisma.FieldRef<"georeferencia_conexion", 'Int'>;
}
/**
 * georeferencia_conexion findUnique
 */
export type georeferencia_conexionFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the georeferencia_conexion
     */
    select?: Prisma.georeferencia_conexionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the georeferencia_conexion
     */
    omit?: Prisma.georeferencia_conexionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.georeferencia_conexionInclude<ExtArgs> | null;
    /**
     * Filter, which georeferencia_conexion to fetch.
     */
    where: Prisma.georeferencia_conexionWhereUniqueInput;
};
/**
 * georeferencia_conexion findUniqueOrThrow
 */
export type georeferencia_conexionFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the georeferencia_conexion
     */
    select?: Prisma.georeferencia_conexionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the georeferencia_conexion
     */
    omit?: Prisma.georeferencia_conexionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.georeferencia_conexionInclude<ExtArgs> | null;
    /**
     * Filter, which georeferencia_conexion to fetch.
     */
    where: Prisma.georeferencia_conexionWhereUniqueInput;
};
/**
 * georeferencia_conexion findFirst
 */
export type georeferencia_conexionFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the georeferencia_conexion
     */
    select?: Prisma.georeferencia_conexionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the georeferencia_conexion
     */
    omit?: Prisma.georeferencia_conexionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.georeferencia_conexionInclude<ExtArgs> | null;
    /**
     * Filter, which georeferencia_conexion to fetch.
     */
    where?: Prisma.georeferencia_conexionWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of georeferencia_conexions to fetch.
     */
    orderBy?: Prisma.georeferencia_conexionOrderByWithRelationInput | Prisma.georeferencia_conexionOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for georeferencia_conexions.
     */
    cursor?: Prisma.georeferencia_conexionWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` georeferencia_conexions from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` georeferencia_conexions.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of georeferencia_conexions.
     */
    distinct?: Prisma.Georeferencia_conexionScalarFieldEnum | Prisma.Georeferencia_conexionScalarFieldEnum[];
};
/**
 * georeferencia_conexion findFirstOrThrow
 */
export type georeferencia_conexionFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the georeferencia_conexion
     */
    select?: Prisma.georeferencia_conexionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the georeferencia_conexion
     */
    omit?: Prisma.georeferencia_conexionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.georeferencia_conexionInclude<ExtArgs> | null;
    /**
     * Filter, which georeferencia_conexion to fetch.
     */
    where?: Prisma.georeferencia_conexionWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of georeferencia_conexions to fetch.
     */
    orderBy?: Prisma.georeferencia_conexionOrderByWithRelationInput | Prisma.georeferencia_conexionOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for georeferencia_conexions.
     */
    cursor?: Prisma.georeferencia_conexionWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` georeferencia_conexions from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` georeferencia_conexions.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of georeferencia_conexions.
     */
    distinct?: Prisma.Georeferencia_conexionScalarFieldEnum | Prisma.Georeferencia_conexionScalarFieldEnum[];
};
/**
 * georeferencia_conexion findMany
 */
export type georeferencia_conexionFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the georeferencia_conexion
     */
    select?: Prisma.georeferencia_conexionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the georeferencia_conexion
     */
    omit?: Prisma.georeferencia_conexionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.georeferencia_conexionInclude<ExtArgs> | null;
    /**
     * Filter, which georeferencia_conexions to fetch.
     */
    where?: Prisma.georeferencia_conexionWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of georeferencia_conexions to fetch.
     */
    orderBy?: Prisma.georeferencia_conexionOrderByWithRelationInput | Prisma.georeferencia_conexionOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing georeferencia_conexions.
     */
    cursor?: Prisma.georeferencia_conexionWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` georeferencia_conexions from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` georeferencia_conexions.
     */
    skip?: number;
    distinct?: Prisma.Georeferencia_conexionScalarFieldEnum | Prisma.Georeferencia_conexionScalarFieldEnum[];
};
/**
 * georeferencia_conexion create
 */
export type georeferencia_conexionCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the georeferencia_conexion
     */
    select?: Prisma.georeferencia_conexionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the georeferencia_conexion
     */
    omit?: Prisma.georeferencia_conexionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.georeferencia_conexionInclude<ExtArgs> | null;
    /**
     * The data needed to create a georeferencia_conexion.
     */
    data?: Prisma.XOR<Prisma.georeferencia_conexionCreateInput, Prisma.georeferencia_conexionUncheckedCreateInput>;
};
/**
 * georeferencia_conexion createMany
 */
export type georeferencia_conexionCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many georeferencia_conexions.
     */
    data: Prisma.georeferencia_conexionCreateManyInput | Prisma.georeferencia_conexionCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * georeferencia_conexion createManyAndReturn
 */
export type georeferencia_conexionCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the georeferencia_conexion
     */
    select?: Prisma.georeferencia_conexionSelectCreateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the georeferencia_conexion
     */
    omit?: Prisma.georeferencia_conexionOmit<ExtArgs> | null;
    /**
     * The data used to create many georeferencia_conexions.
     */
    data: Prisma.georeferencia_conexionCreateManyInput | Prisma.georeferencia_conexionCreateManyInput[];
    skipDuplicates?: boolean;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.georeferencia_conexionIncludeCreateManyAndReturn<ExtArgs> | null;
};
/**
 * georeferencia_conexion update
 */
export type georeferencia_conexionUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the georeferencia_conexion
     */
    select?: Prisma.georeferencia_conexionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the georeferencia_conexion
     */
    omit?: Prisma.georeferencia_conexionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.georeferencia_conexionInclude<ExtArgs> | null;
    /**
     * The data needed to update a georeferencia_conexion.
     */
    data: Prisma.XOR<Prisma.georeferencia_conexionUpdateInput, Prisma.georeferencia_conexionUncheckedUpdateInput>;
    /**
     * Choose, which georeferencia_conexion to update.
     */
    where: Prisma.georeferencia_conexionWhereUniqueInput;
};
/**
 * georeferencia_conexion updateMany
 */
export type georeferencia_conexionUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update georeferencia_conexions.
     */
    data: Prisma.XOR<Prisma.georeferencia_conexionUpdateManyMutationInput, Prisma.georeferencia_conexionUncheckedUpdateManyInput>;
    /**
     * Filter which georeferencia_conexions to update
     */
    where?: Prisma.georeferencia_conexionWhereInput;
    /**
     * Limit how many georeferencia_conexions to update.
     */
    limit?: number;
};
/**
 * georeferencia_conexion updateManyAndReturn
 */
export type georeferencia_conexionUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the georeferencia_conexion
     */
    select?: Prisma.georeferencia_conexionSelectUpdateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the georeferencia_conexion
     */
    omit?: Prisma.georeferencia_conexionOmit<ExtArgs> | null;
    /**
     * The data used to update georeferencia_conexions.
     */
    data: Prisma.XOR<Prisma.georeferencia_conexionUpdateManyMutationInput, Prisma.georeferencia_conexionUncheckedUpdateManyInput>;
    /**
     * Filter which georeferencia_conexions to update
     */
    where?: Prisma.georeferencia_conexionWhereInput;
    /**
     * Limit how many georeferencia_conexions to update.
     */
    limit?: number;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.georeferencia_conexionIncludeUpdateManyAndReturn<ExtArgs> | null;
};
/**
 * georeferencia_conexion upsert
 */
export type georeferencia_conexionUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the georeferencia_conexion
     */
    select?: Prisma.georeferencia_conexionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the georeferencia_conexion
     */
    omit?: Prisma.georeferencia_conexionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.georeferencia_conexionInclude<ExtArgs> | null;
    /**
     * The filter to search for the georeferencia_conexion to update in case it exists.
     */
    where: Prisma.georeferencia_conexionWhereUniqueInput;
    /**
     * In case the georeferencia_conexion found by the `where` argument doesn't exist, create a new georeferencia_conexion with this data.
     */
    create: Prisma.XOR<Prisma.georeferencia_conexionCreateInput, Prisma.georeferencia_conexionUncheckedCreateInput>;
    /**
     * In case the georeferencia_conexion was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.georeferencia_conexionUpdateInput, Prisma.georeferencia_conexionUncheckedUpdateInput>;
};
/**
 * georeferencia_conexion delete
 */
export type georeferencia_conexionDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the georeferencia_conexion
     */
    select?: Prisma.georeferencia_conexionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the georeferencia_conexion
     */
    omit?: Prisma.georeferencia_conexionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.georeferencia_conexionInclude<ExtArgs> | null;
    /**
     * Filter which georeferencia_conexion to delete.
     */
    where: Prisma.georeferencia_conexionWhereUniqueInput;
};
/**
 * georeferencia_conexion deleteMany
 */
export type georeferencia_conexionDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which georeferencia_conexions to delete
     */
    where?: Prisma.georeferencia_conexionWhereInput;
    /**
     * Limit how many georeferencia_conexions to delete.
     */
    limit?: number;
};
/**
 * georeferencia_conexion.eps
 */
export type georeferencia_conexion$epsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the eps
     */
    select?: Prisma.epsSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the eps
     */
    omit?: Prisma.epsOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.epsInclude<ExtArgs> | null;
    where?: Prisma.epsWhereInput;
};
/**
 * georeferencia_conexion.conexiones
 */
export type georeferencia_conexion$conexionesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the conexion_agua_predio
     */
    select?: Prisma.conexion_agua_predioSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the conexion_agua_predio
     */
    omit?: Prisma.conexion_agua_predioOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.conexion_agua_predioInclude<ExtArgs> | null;
    where?: Prisma.conexion_agua_predioWhereInput;
    orderBy?: Prisma.conexion_agua_predioOrderByWithRelationInput | Prisma.conexion_agua_predioOrderByWithRelationInput[];
    cursor?: Prisma.conexion_agua_predioWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.Conexion_agua_predioScalarFieldEnum | Prisma.Conexion_agua_predioScalarFieldEnum[];
};
/**
 * georeferencia_conexion without action
 */
export type georeferencia_conexionDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the georeferencia_conexion
     */
    select?: Prisma.georeferencia_conexionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the georeferencia_conexion
     */
    omit?: Prisma.georeferencia_conexionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.georeferencia_conexionInclude<ExtArgs> | null;
};
export {};
//# sourceMappingURL=georeferencia_conexion.d.ts.map