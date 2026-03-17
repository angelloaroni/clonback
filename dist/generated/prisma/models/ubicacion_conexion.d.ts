import type * as runtime from "@prisma/client/runtime/library";
import type * as Prisma from "../internal/prismaNamespace.js";
/**
 * Model ubicacion_conexion
 *
 */
export type ubicacion_conexionModel = runtime.Types.Result.DefaultSelection<Prisma.$ubicacion_conexionPayload>;
export type AggregateUbicacion_conexion = {
    _count: Ubicacion_conexionCountAggregateOutputType | null;
    _avg: Ubicacion_conexionAvgAggregateOutputType | null;
    _sum: Ubicacion_conexionSumAggregateOutputType | null;
    _min: Ubicacion_conexionMinAggregateOutputType | null;
    _max: Ubicacion_conexionMaxAggregateOutputType | null;
};
export type Ubicacion_conexionAvgAggregateOutputType = {
    id_Uconexion: number | null;
    id_eps: number | null;
};
export type Ubicacion_conexionSumAggregateOutputType = {
    id_Uconexion: number | null;
    id_eps: number | null;
};
export type Ubicacion_conexionMinAggregateOutputType = {
    id_Uconexion: number | null;
    nombre_Uconexion: string | null;
    id_eps: number | null;
};
export type Ubicacion_conexionMaxAggregateOutputType = {
    id_Uconexion: number | null;
    nombre_Uconexion: string | null;
    id_eps: number | null;
};
export type Ubicacion_conexionCountAggregateOutputType = {
    id_Uconexion: number;
    nombre_Uconexion: number;
    id_eps: number;
    _all: number;
};
export type Ubicacion_conexionAvgAggregateInputType = {
    id_Uconexion?: true;
    id_eps?: true;
};
export type Ubicacion_conexionSumAggregateInputType = {
    id_Uconexion?: true;
    id_eps?: true;
};
export type Ubicacion_conexionMinAggregateInputType = {
    id_Uconexion?: true;
    nombre_Uconexion?: true;
    id_eps?: true;
};
export type Ubicacion_conexionMaxAggregateInputType = {
    id_Uconexion?: true;
    nombre_Uconexion?: true;
    id_eps?: true;
};
export type Ubicacion_conexionCountAggregateInputType = {
    id_Uconexion?: true;
    nombre_Uconexion?: true;
    id_eps?: true;
    _all?: true;
};
export type Ubicacion_conexionAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which ubicacion_conexion to aggregate.
     */
    where?: Prisma.ubicacion_conexionWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of ubicacion_conexions to fetch.
     */
    orderBy?: Prisma.ubicacion_conexionOrderByWithRelationInput | Prisma.ubicacion_conexionOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.ubicacion_conexionWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` ubicacion_conexions from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` ubicacion_conexions.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned ubicacion_conexions
    **/
    _count?: true | Ubicacion_conexionCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
    **/
    _avg?: Ubicacion_conexionAvgAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
    **/
    _sum?: Ubicacion_conexionSumAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: Ubicacion_conexionMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: Ubicacion_conexionMaxAggregateInputType;
};
export type GetUbicacion_conexionAggregateType<T extends Ubicacion_conexionAggregateArgs> = {
    [P in keyof T & keyof AggregateUbicacion_conexion]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateUbicacion_conexion[P]> : Prisma.GetScalarType<T[P], AggregateUbicacion_conexion[P]>;
};
export type ubicacion_conexionGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ubicacion_conexionWhereInput;
    orderBy?: Prisma.ubicacion_conexionOrderByWithAggregationInput | Prisma.ubicacion_conexionOrderByWithAggregationInput[];
    by: Prisma.Ubicacion_conexionScalarFieldEnum[] | Prisma.Ubicacion_conexionScalarFieldEnum;
    having?: Prisma.ubicacion_conexionScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: Ubicacion_conexionCountAggregateInputType | true;
    _avg?: Ubicacion_conexionAvgAggregateInputType;
    _sum?: Ubicacion_conexionSumAggregateInputType;
    _min?: Ubicacion_conexionMinAggregateInputType;
    _max?: Ubicacion_conexionMaxAggregateInputType;
};
export type Ubicacion_conexionGroupByOutputType = {
    id_Uconexion: number;
    nombre_Uconexion: string | null;
    id_eps: number | null;
    _count: Ubicacion_conexionCountAggregateOutputType | null;
    _avg: Ubicacion_conexionAvgAggregateOutputType | null;
    _sum: Ubicacion_conexionSumAggregateOutputType | null;
    _min: Ubicacion_conexionMinAggregateOutputType | null;
    _max: Ubicacion_conexionMaxAggregateOutputType | null;
};
type GetUbicacion_conexionGroupByPayload<T extends ubicacion_conexionGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<Ubicacion_conexionGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof Ubicacion_conexionGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], Ubicacion_conexionGroupByOutputType[P]> : Prisma.GetScalarType<T[P], Ubicacion_conexionGroupByOutputType[P]>;
}>>;
export type ubicacion_conexionWhereInput = {
    AND?: Prisma.ubicacion_conexionWhereInput | Prisma.ubicacion_conexionWhereInput[];
    OR?: Prisma.ubicacion_conexionWhereInput[];
    NOT?: Prisma.ubicacion_conexionWhereInput | Prisma.ubicacion_conexionWhereInput[];
    id_Uconexion?: Prisma.IntFilter<"ubicacion_conexion"> | number;
    nombre_Uconexion?: Prisma.StringNullableFilter<"ubicacion_conexion"> | string | null;
    id_eps?: Prisma.IntNullableFilter<"ubicacion_conexion"> | number | null;
    eps?: Prisma.XOR<Prisma.EpsNullableScalarRelationFilter, Prisma.epsWhereInput> | null;
    conexiones?: Prisma.Conexion_agua_predioListRelationFilter;
};
export type ubicacion_conexionOrderByWithRelationInput = {
    id_Uconexion?: Prisma.SortOrder;
    nombre_Uconexion?: Prisma.SortOrderInput | Prisma.SortOrder;
    id_eps?: Prisma.SortOrderInput | Prisma.SortOrder;
    eps?: Prisma.epsOrderByWithRelationInput;
    conexiones?: Prisma.conexion_agua_predioOrderByRelationAggregateInput;
};
export type ubicacion_conexionWhereUniqueInput = Prisma.AtLeast<{
    id_Uconexion?: number;
    AND?: Prisma.ubicacion_conexionWhereInput | Prisma.ubicacion_conexionWhereInput[];
    OR?: Prisma.ubicacion_conexionWhereInput[];
    NOT?: Prisma.ubicacion_conexionWhereInput | Prisma.ubicacion_conexionWhereInput[];
    nombre_Uconexion?: Prisma.StringNullableFilter<"ubicacion_conexion"> | string | null;
    id_eps?: Prisma.IntNullableFilter<"ubicacion_conexion"> | number | null;
    eps?: Prisma.XOR<Prisma.EpsNullableScalarRelationFilter, Prisma.epsWhereInput> | null;
    conexiones?: Prisma.Conexion_agua_predioListRelationFilter;
}, "id_Uconexion">;
export type ubicacion_conexionOrderByWithAggregationInput = {
    id_Uconexion?: Prisma.SortOrder;
    nombre_Uconexion?: Prisma.SortOrderInput | Prisma.SortOrder;
    id_eps?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.ubicacion_conexionCountOrderByAggregateInput;
    _avg?: Prisma.ubicacion_conexionAvgOrderByAggregateInput;
    _max?: Prisma.ubicacion_conexionMaxOrderByAggregateInput;
    _min?: Prisma.ubicacion_conexionMinOrderByAggregateInput;
    _sum?: Prisma.ubicacion_conexionSumOrderByAggregateInput;
};
export type ubicacion_conexionScalarWhereWithAggregatesInput = {
    AND?: Prisma.ubicacion_conexionScalarWhereWithAggregatesInput | Prisma.ubicacion_conexionScalarWhereWithAggregatesInput[];
    OR?: Prisma.ubicacion_conexionScalarWhereWithAggregatesInput[];
    NOT?: Prisma.ubicacion_conexionScalarWhereWithAggregatesInput | Prisma.ubicacion_conexionScalarWhereWithAggregatesInput[];
    id_Uconexion?: Prisma.IntWithAggregatesFilter<"ubicacion_conexion"> | number;
    nombre_Uconexion?: Prisma.StringNullableWithAggregatesFilter<"ubicacion_conexion"> | string | null;
    id_eps?: Prisma.IntNullableWithAggregatesFilter<"ubicacion_conexion"> | number | null;
};
export type ubicacion_conexionCreateInput = {
    nombre_Uconexion?: string | null;
    eps?: Prisma.epsCreateNestedOneWithoutUbicacionConexionsInput;
    conexiones?: Prisma.conexion_agua_predioCreateNestedManyWithoutUbicacionInput;
};
export type ubicacion_conexionUncheckedCreateInput = {
    id_Uconexion?: number;
    nombre_Uconexion?: string | null;
    id_eps?: number | null;
    conexiones?: Prisma.conexion_agua_predioUncheckedCreateNestedManyWithoutUbicacionInput;
};
export type ubicacion_conexionUpdateInput = {
    nombre_Uconexion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    eps?: Prisma.epsUpdateOneWithoutUbicacionConexionsNestedInput;
    conexiones?: Prisma.conexion_agua_predioUpdateManyWithoutUbicacionNestedInput;
};
export type ubicacion_conexionUncheckedUpdateInput = {
    id_Uconexion?: Prisma.IntFieldUpdateOperationsInput | number;
    nombre_Uconexion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    conexiones?: Prisma.conexion_agua_predioUncheckedUpdateManyWithoutUbicacionNestedInput;
};
export type ubicacion_conexionCreateManyInput = {
    id_Uconexion?: number;
    nombre_Uconexion?: string | null;
    id_eps?: number | null;
};
export type ubicacion_conexionUpdateManyMutationInput = {
    nombre_Uconexion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type ubicacion_conexionUncheckedUpdateManyInput = {
    id_Uconexion?: Prisma.IntFieldUpdateOperationsInput | number;
    nombre_Uconexion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type Ubicacion_conexionListRelationFilter = {
    every?: Prisma.ubicacion_conexionWhereInput;
    some?: Prisma.ubicacion_conexionWhereInput;
    none?: Prisma.ubicacion_conexionWhereInput;
};
export type ubicacion_conexionOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type ubicacion_conexionCountOrderByAggregateInput = {
    id_Uconexion?: Prisma.SortOrder;
    nombre_Uconexion?: Prisma.SortOrder;
    id_eps?: Prisma.SortOrder;
};
export type ubicacion_conexionAvgOrderByAggregateInput = {
    id_Uconexion?: Prisma.SortOrder;
    id_eps?: Prisma.SortOrder;
};
export type ubicacion_conexionMaxOrderByAggregateInput = {
    id_Uconexion?: Prisma.SortOrder;
    nombre_Uconexion?: Prisma.SortOrder;
    id_eps?: Prisma.SortOrder;
};
export type ubicacion_conexionMinOrderByAggregateInput = {
    id_Uconexion?: Prisma.SortOrder;
    nombre_Uconexion?: Prisma.SortOrder;
    id_eps?: Prisma.SortOrder;
};
export type ubicacion_conexionSumOrderByAggregateInput = {
    id_Uconexion?: Prisma.SortOrder;
    id_eps?: Prisma.SortOrder;
};
export type Ubicacion_conexionNullableScalarRelationFilter = {
    is?: Prisma.ubicacion_conexionWhereInput | null;
    isNot?: Prisma.ubicacion_conexionWhereInput | null;
};
export type ubicacion_conexionCreateNestedManyWithoutEpsInput = {
    create?: Prisma.XOR<Prisma.ubicacion_conexionCreateWithoutEpsInput, Prisma.ubicacion_conexionUncheckedCreateWithoutEpsInput> | Prisma.ubicacion_conexionCreateWithoutEpsInput[] | Prisma.ubicacion_conexionUncheckedCreateWithoutEpsInput[];
    connectOrCreate?: Prisma.ubicacion_conexionCreateOrConnectWithoutEpsInput | Prisma.ubicacion_conexionCreateOrConnectWithoutEpsInput[];
    createMany?: Prisma.ubicacion_conexionCreateManyEpsInputEnvelope;
    connect?: Prisma.ubicacion_conexionWhereUniqueInput | Prisma.ubicacion_conexionWhereUniqueInput[];
};
export type ubicacion_conexionUncheckedCreateNestedManyWithoutEpsInput = {
    create?: Prisma.XOR<Prisma.ubicacion_conexionCreateWithoutEpsInput, Prisma.ubicacion_conexionUncheckedCreateWithoutEpsInput> | Prisma.ubicacion_conexionCreateWithoutEpsInput[] | Prisma.ubicacion_conexionUncheckedCreateWithoutEpsInput[];
    connectOrCreate?: Prisma.ubicacion_conexionCreateOrConnectWithoutEpsInput | Prisma.ubicacion_conexionCreateOrConnectWithoutEpsInput[];
    createMany?: Prisma.ubicacion_conexionCreateManyEpsInputEnvelope;
    connect?: Prisma.ubicacion_conexionWhereUniqueInput | Prisma.ubicacion_conexionWhereUniqueInput[];
};
export type ubicacion_conexionUpdateManyWithoutEpsNestedInput = {
    create?: Prisma.XOR<Prisma.ubicacion_conexionCreateWithoutEpsInput, Prisma.ubicacion_conexionUncheckedCreateWithoutEpsInput> | Prisma.ubicacion_conexionCreateWithoutEpsInput[] | Prisma.ubicacion_conexionUncheckedCreateWithoutEpsInput[];
    connectOrCreate?: Prisma.ubicacion_conexionCreateOrConnectWithoutEpsInput | Prisma.ubicacion_conexionCreateOrConnectWithoutEpsInput[];
    upsert?: Prisma.ubicacion_conexionUpsertWithWhereUniqueWithoutEpsInput | Prisma.ubicacion_conexionUpsertWithWhereUniqueWithoutEpsInput[];
    createMany?: Prisma.ubicacion_conexionCreateManyEpsInputEnvelope;
    set?: Prisma.ubicacion_conexionWhereUniqueInput | Prisma.ubicacion_conexionWhereUniqueInput[];
    disconnect?: Prisma.ubicacion_conexionWhereUniqueInput | Prisma.ubicacion_conexionWhereUniqueInput[];
    delete?: Prisma.ubicacion_conexionWhereUniqueInput | Prisma.ubicacion_conexionWhereUniqueInput[];
    connect?: Prisma.ubicacion_conexionWhereUniqueInput | Prisma.ubicacion_conexionWhereUniqueInput[];
    update?: Prisma.ubicacion_conexionUpdateWithWhereUniqueWithoutEpsInput | Prisma.ubicacion_conexionUpdateWithWhereUniqueWithoutEpsInput[];
    updateMany?: Prisma.ubicacion_conexionUpdateManyWithWhereWithoutEpsInput | Prisma.ubicacion_conexionUpdateManyWithWhereWithoutEpsInput[];
    deleteMany?: Prisma.ubicacion_conexionScalarWhereInput | Prisma.ubicacion_conexionScalarWhereInput[];
};
export type ubicacion_conexionUncheckedUpdateManyWithoutEpsNestedInput = {
    create?: Prisma.XOR<Prisma.ubicacion_conexionCreateWithoutEpsInput, Prisma.ubicacion_conexionUncheckedCreateWithoutEpsInput> | Prisma.ubicacion_conexionCreateWithoutEpsInput[] | Prisma.ubicacion_conexionUncheckedCreateWithoutEpsInput[];
    connectOrCreate?: Prisma.ubicacion_conexionCreateOrConnectWithoutEpsInput | Prisma.ubicacion_conexionCreateOrConnectWithoutEpsInput[];
    upsert?: Prisma.ubicacion_conexionUpsertWithWhereUniqueWithoutEpsInput | Prisma.ubicacion_conexionUpsertWithWhereUniqueWithoutEpsInput[];
    createMany?: Prisma.ubicacion_conexionCreateManyEpsInputEnvelope;
    set?: Prisma.ubicacion_conexionWhereUniqueInput | Prisma.ubicacion_conexionWhereUniqueInput[];
    disconnect?: Prisma.ubicacion_conexionWhereUniqueInput | Prisma.ubicacion_conexionWhereUniqueInput[];
    delete?: Prisma.ubicacion_conexionWhereUniqueInput | Prisma.ubicacion_conexionWhereUniqueInput[];
    connect?: Prisma.ubicacion_conexionWhereUniqueInput | Prisma.ubicacion_conexionWhereUniqueInput[];
    update?: Prisma.ubicacion_conexionUpdateWithWhereUniqueWithoutEpsInput | Prisma.ubicacion_conexionUpdateWithWhereUniqueWithoutEpsInput[];
    updateMany?: Prisma.ubicacion_conexionUpdateManyWithWhereWithoutEpsInput | Prisma.ubicacion_conexionUpdateManyWithWhereWithoutEpsInput[];
    deleteMany?: Prisma.ubicacion_conexionScalarWhereInput | Prisma.ubicacion_conexionScalarWhereInput[];
};
export type ubicacion_conexionCreateNestedOneWithoutConexionesInput = {
    create?: Prisma.XOR<Prisma.ubicacion_conexionCreateWithoutConexionesInput, Prisma.ubicacion_conexionUncheckedCreateWithoutConexionesInput>;
    connectOrCreate?: Prisma.ubicacion_conexionCreateOrConnectWithoutConexionesInput;
    connect?: Prisma.ubicacion_conexionWhereUniqueInput;
};
export type ubicacion_conexionUpdateOneWithoutConexionesNestedInput = {
    create?: Prisma.XOR<Prisma.ubicacion_conexionCreateWithoutConexionesInput, Prisma.ubicacion_conexionUncheckedCreateWithoutConexionesInput>;
    connectOrCreate?: Prisma.ubicacion_conexionCreateOrConnectWithoutConexionesInput;
    upsert?: Prisma.ubicacion_conexionUpsertWithoutConexionesInput;
    disconnect?: Prisma.ubicacion_conexionWhereInput | boolean;
    delete?: Prisma.ubicacion_conexionWhereInput | boolean;
    connect?: Prisma.ubicacion_conexionWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.ubicacion_conexionUpdateToOneWithWhereWithoutConexionesInput, Prisma.ubicacion_conexionUpdateWithoutConexionesInput>, Prisma.ubicacion_conexionUncheckedUpdateWithoutConexionesInput>;
};
export type ubicacion_conexionCreateWithoutEpsInput = {
    nombre_Uconexion?: string | null;
    conexiones?: Prisma.conexion_agua_predioCreateNestedManyWithoutUbicacionInput;
};
export type ubicacion_conexionUncheckedCreateWithoutEpsInput = {
    id_Uconexion?: number;
    nombre_Uconexion?: string | null;
    conexiones?: Prisma.conexion_agua_predioUncheckedCreateNestedManyWithoutUbicacionInput;
};
export type ubicacion_conexionCreateOrConnectWithoutEpsInput = {
    where: Prisma.ubicacion_conexionWhereUniqueInput;
    create: Prisma.XOR<Prisma.ubicacion_conexionCreateWithoutEpsInput, Prisma.ubicacion_conexionUncheckedCreateWithoutEpsInput>;
};
export type ubicacion_conexionCreateManyEpsInputEnvelope = {
    data: Prisma.ubicacion_conexionCreateManyEpsInput | Prisma.ubicacion_conexionCreateManyEpsInput[];
    skipDuplicates?: boolean;
};
export type ubicacion_conexionUpsertWithWhereUniqueWithoutEpsInput = {
    where: Prisma.ubicacion_conexionWhereUniqueInput;
    update: Prisma.XOR<Prisma.ubicacion_conexionUpdateWithoutEpsInput, Prisma.ubicacion_conexionUncheckedUpdateWithoutEpsInput>;
    create: Prisma.XOR<Prisma.ubicacion_conexionCreateWithoutEpsInput, Prisma.ubicacion_conexionUncheckedCreateWithoutEpsInput>;
};
export type ubicacion_conexionUpdateWithWhereUniqueWithoutEpsInput = {
    where: Prisma.ubicacion_conexionWhereUniqueInput;
    data: Prisma.XOR<Prisma.ubicacion_conexionUpdateWithoutEpsInput, Prisma.ubicacion_conexionUncheckedUpdateWithoutEpsInput>;
};
export type ubicacion_conexionUpdateManyWithWhereWithoutEpsInput = {
    where: Prisma.ubicacion_conexionScalarWhereInput;
    data: Prisma.XOR<Prisma.ubicacion_conexionUpdateManyMutationInput, Prisma.ubicacion_conexionUncheckedUpdateManyWithoutEpsInput>;
};
export type ubicacion_conexionScalarWhereInput = {
    AND?: Prisma.ubicacion_conexionScalarWhereInput | Prisma.ubicacion_conexionScalarWhereInput[];
    OR?: Prisma.ubicacion_conexionScalarWhereInput[];
    NOT?: Prisma.ubicacion_conexionScalarWhereInput | Prisma.ubicacion_conexionScalarWhereInput[];
    id_Uconexion?: Prisma.IntFilter<"ubicacion_conexion"> | number;
    nombre_Uconexion?: Prisma.StringNullableFilter<"ubicacion_conexion"> | string | null;
    id_eps?: Prisma.IntNullableFilter<"ubicacion_conexion"> | number | null;
};
export type ubicacion_conexionCreateWithoutConexionesInput = {
    nombre_Uconexion?: string | null;
    eps?: Prisma.epsCreateNestedOneWithoutUbicacionConexionsInput;
};
export type ubicacion_conexionUncheckedCreateWithoutConexionesInput = {
    id_Uconexion?: number;
    nombre_Uconexion?: string | null;
    id_eps?: number | null;
};
export type ubicacion_conexionCreateOrConnectWithoutConexionesInput = {
    where: Prisma.ubicacion_conexionWhereUniqueInput;
    create: Prisma.XOR<Prisma.ubicacion_conexionCreateWithoutConexionesInput, Prisma.ubicacion_conexionUncheckedCreateWithoutConexionesInput>;
};
export type ubicacion_conexionUpsertWithoutConexionesInput = {
    update: Prisma.XOR<Prisma.ubicacion_conexionUpdateWithoutConexionesInput, Prisma.ubicacion_conexionUncheckedUpdateWithoutConexionesInput>;
    create: Prisma.XOR<Prisma.ubicacion_conexionCreateWithoutConexionesInput, Prisma.ubicacion_conexionUncheckedCreateWithoutConexionesInput>;
    where?: Prisma.ubicacion_conexionWhereInput;
};
export type ubicacion_conexionUpdateToOneWithWhereWithoutConexionesInput = {
    where?: Prisma.ubicacion_conexionWhereInput;
    data: Prisma.XOR<Prisma.ubicacion_conexionUpdateWithoutConexionesInput, Prisma.ubicacion_conexionUncheckedUpdateWithoutConexionesInput>;
};
export type ubicacion_conexionUpdateWithoutConexionesInput = {
    nombre_Uconexion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    eps?: Prisma.epsUpdateOneWithoutUbicacionConexionsNestedInput;
};
export type ubicacion_conexionUncheckedUpdateWithoutConexionesInput = {
    id_Uconexion?: Prisma.IntFieldUpdateOperationsInput | number;
    nombre_Uconexion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type ubicacion_conexionCreateManyEpsInput = {
    id_Uconexion?: number;
    nombre_Uconexion?: string | null;
};
export type ubicacion_conexionUpdateWithoutEpsInput = {
    nombre_Uconexion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    conexiones?: Prisma.conexion_agua_predioUpdateManyWithoutUbicacionNestedInput;
};
export type ubicacion_conexionUncheckedUpdateWithoutEpsInput = {
    id_Uconexion?: Prisma.IntFieldUpdateOperationsInput | number;
    nombre_Uconexion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    conexiones?: Prisma.conexion_agua_predioUncheckedUpdateManyWithoutUbicacionNestedInput;
};
export type ubicacion_conexionUncheckedUpdateManyWithoutEpsInput = {
    id_Uconexion?: Prisma.IntFieldUpdateOperationsInput | number;
    nombre_Uconexion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
/**
 * Count Type Ubicacion_conexionCountOutputType
 */
export type Ubicacion_conexionCountOutputType = {
    conexiones: number;
};
export type Ubicacion_conexionCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    conexiones?: boolean | Ubicacion_conexionCountOutputTypeCountConexionesArgs;
};
/**
 * Ubicacion_conexionCountOutputType without action
 */
export type Ubicacion_conexionCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Ubicacion_conexionCountOutputType
     */
    select?: Prisma.Ubicacion_conexionCountOutputTypeSelect<ExtArgs> | null;
};
/**
 * Ubicacion_conexionCountOutputType without action
 */
export type Ubicacion_conexionCountOutputTypeCountConexionesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.conexion_agua_predioWhereInput;
};
export type ubicacion_conexionSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id_Uconexion?: boolean;
    nombre_Uconexion?: boolean;
    id_eps?: boolean;
    eps?: boolean | Prisma.ubicacion_conexion$epsArgs<ExtArgs>;
    conexiones?: boolean | Prisma.ubicacion_conexion$conexionesArgs<ExtArgs>;
    _count?: boolean | Prisma.Ubicacion_conexionCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["ubicacion_conexion"]>;
export type ubicacion_conexionSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id_Uconexion?: boolean;
    nombre_Uconexion?: boolean;
    id_eps?: boolean;
    eps?: boolean | Prisma.ubicacion_conexion$epsArgs<ExtArgs>;
}, ExtArgs["result"]["ubicacion_conexion"]>;
export type ubicacion_conexionSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id_Uconexion?: boolean;
    nombre_Uconexion?: boolean;
    id_eps?: boolean;
    eps?: boolean | Prisma.ubicacion_conexion$epsArgs<ExtArgs>;
}, ExtArgs["result"]["ubicacion_conexion"]>;
export type ubicacion_conexionSelectScalar = {
    id_Uconexion?: boolean;
    nombre_Uconexion?: boolean;
    id_eps?: boolean;
};
export type ubicacion_conexionOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id_Uconexion" | "nombre_Uconexion" | "id_eps", ExtArgs["result"]["ubicacion_conexion"]>;
export type ubicacion_conexionInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    eps?: boolean | Prisma.ubicacion_conexion$epsArgs<ExtArgs>;
    conexiones?: boolean | Prisma.ubicacion_conexion$conexionesArgs<ExtArgs>;
    _count?: boolean | Prisma.Ubicacion_conexionCountOutputTypeDefaultArgs<ExtArgs>;
};
export type ubicacion_conexionIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    eps?: boolean | Prisma.ubicacion_conexion$epsArgs<ExtArgs>;
};
export type ubicacion_conexionIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    eps?: boolean | Prisma.ubicacion_conexion$epsArgs<ExtArgs>;
};
export type $ubicacion_conexionPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "ubicacion_conexion";
    objects: {
        eps: Prisma.$epsPayload<ExtArgs> | null;
        conexiones: Prisma.$conexion_agua_predioPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id_Uconexion: number;
        nombre_Uconexion: string | null;
        id_eps: number | null;
    }, ExtArgs["result"]["ubicacion_conexion"]>;
    composites: {};
};
export type ubicacion_conexionGetPayload<S extends boolean | null | undefined | ubicacion_conexionDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$ubicacion_conexionPayload, S>;
export type ubicacion_conexionCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<ubicacion_conexionFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: Ubicacion_conexionCountAggregateInputType | true;
};
export interface ubicacion_conexionDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['ubicacion_conexion'];
        meta: {
            name: 'ubicacion_conexion';
        };
    };
    /**
     * Find zero or one Ubicacion_conexion that matches the filter.
     * @param {ubicacion_conexionFindUniqueArgs} args - Arguments to find a Ubicacion_conexion
     * @example
     * // Get one Ubicacion_conexion
     * const ubicacion_conexion = await prisma.ubicacion_conexion.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ubicacion_conexionFindUniqueArgs>(args: Prisma.SelectSubset<T, ubicacion_conexionFindUniqueArgs<ExtArgs>>): Prisma.Prisma__ubicacion_conexionClient<runtime.Types.Result.GetResult<Prisma.$ubicacion_conexionPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one Ubicacion_conexion that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ubicacion_conexionFindUniqueOrThrowArgs} args - Arguments to find a Ubicacion_conexion
     * @example
     * // Get one Ubicacion_conexion
     * const ubicacion_conexion = await prisma.ubicacion_conexion.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ubicacion_conexionFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, ubicacion_conexionFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__ubicacion_conexionClient<runtime.Types.Result.GetResult<Prisma.$ubicacion_conexionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Ubicacion_conexion that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ubicacion_conexionFindFirstArgs} args - Arguments to find a Ubicacion_conexion
     * @example
     * // Get one Ubicacion_conexion
     * const ubicacion_conexion = await prisma.ubicacion_conexion.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ubicacion_conexionFindFirstArgs>(args?: Prisma.SelectSubset<T, ubicacion_conexionFindFirstArgs<ExtArgs>>): Prisma.Prisma__ubicacion_conexionClient<runtime.Types.Result.GetResult<Prisma.$ubicacion_conexionPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Ubicacion_conexion that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ubicacion_conexionFindFirstOrThrowArgs} args - Arguments to find a Ubicacion_conexion
     * @example
     * // Get one Ubicacion_conexion
     * const ubicacion_conexion = await prisma.ubicacion_conexion.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ubicacion_conexionFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, ubicacion_conexionFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__ubicacion_conexionClient<runtime.Types.Result.GetResult<Prisma.$ubicacion_conexionPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more Ubicacion_conexions that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ubicacion_conexionFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Ubicacion_conexions
     * const ubicacion_conexions = await prisma.ubicacion_conexion.findMany()
     *
     * // Get first 10 Ubicacion_conexions
     * const ubicacion_conexions = await prisma.ubicacion_conexion.findMany({ take: 10 })
     *
     * // Only select the `id_Uconexion`
     * const ubicacion_conexionWithId_UconexionOnly = await prisma.ubicacion_conexion.findMany({ select: { id_Uconexion: true } })
     *
     */
    findMany<T extends ubicacion_conexionFindManyArgs>(args?: Prisma.SelectSubset<T, ubicacion_conexionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ubicacion_conexionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a Ubicacion_conexion.
     * @param {ubicacion_conexionCreateArgs} args - Arguments to create a Ubicacion_conexion.
     * @example
     * // Create one Ubicacion_conexion
     * const Ubicacion_conexion = await prisma.ubicacion_conexion.create({
     *   data: {
     *     // ... data to create a Ubicacion_conexion
     *   }
     * })
     *
     */
    create<T extends ubicacion_conexionCreateArgs>(args: Prisma.SelectSubset<T, ubicacion_conexionCreateArgs<ExtArgs>>): Prisma.Prisma__ubicacion_conexionClient<runtime.Types.Result.GetResult<Prisma.$ubicacion_conexionPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many Ubicacion_conexions.
     * @param {ubicacion_conexionCreateManyArgs} args - Arguments to create many Ubicacion_conexions.
     * @example
     * // Create many Ubicacion_conexions
     * const ubicacion_conexion = await prisma.ubicacion_conexion.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends ubicacion_conexionCreateManyArgs>(args?: Prisma.SelectSubset<T, ubicacion_conexionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create many Ubicacion_conexions and returns the data saved in the database.
     * @param {ubicacion_conexionCreateManyAndReturnArgs} args - Arguments to create many Ubicacion_conexions.
     * @example
     * // Create many Ubicacion_conexions
     * const ubicacion_conexion = await prisma.ubicacion_conexion.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many Ubicacion_conexions and only return the `id_Uconexion`
     * const ubicacion_conexionWithId_UconexionOnly = await prisma.ubicacion_conexion.createManyAndReturn({
     *   select: { id_Uconexion: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends ubicacion_conexionCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, ubicacion_conexionCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ubicacion_conexionPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    /**
     * Delete a Ubicacion_conexion.
     * @param {ubicacion_conexionDeleteArgs} args - Arguments to delete one Ubicacion_conexion.
     * @example
     * // Delete one Ubicacion_conexion
     * const Ubicacion_conexion = await prisma.ubicacion_conexion.delete({
     *   where: {
     *     // ... filter to delete one Ubicacion_conexion
     *   }
     * })
     *
     */
    delete<T extends ubicacion_conexionDeleteArgs>(args: Prisma.SelectSubset<T, ubicacion_conexionDeleteArgs<ExtArgs>>): Prisma.Prisma__ubicacion_conexionClient<runtime.Types.Result.GetResult<Prisma.$ubicacion_conexionPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one Ubicacion_conexion.
     * @param {ubicacion_conexionUpdateArgs} args - Arguments to update one Ubicacion_conexion.
     * @example
     * // Update one Ubicacion_conexion
     * const ubicacion_conexion = await prisma.ubicacion_conexion.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends ubicacion_conexionUpdateArgs>(args: Prisma.SelectSubset<T, ubicacion_conexionUpdateArgs<ExtArgs>>): Prisma.Prisma__ubicacion_conexionClient<runtime.Types.Result.GetResult<Prisma.$ubicacion_conexionPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more Ubicacion_conexions.
     * @param {ubicacion_conexionDeleteManyArgs} args - Arguments to filter Ubicacion_conexions to delete.
     * @example
     * // Delete a few Ubicacion_conexions
     * const { count } = await prisma.ubicacion_conexion.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends ubicacion_conexionDeleteManyArgs>(args?: Prisma.SelectSubset<T, ubicacion_conexionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Ubicacion_conexions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ubicacion_conexionUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Ubicacion_conexions
     * const ubicacion_conexion = await prisma.ubicacion_conexion.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends ubicacion_conexionUpdateManyArgs>(args: Prisma.SelectSubset<T, ubicacion_conexionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Ubicacion_conexions and returns the data updated in the database.
     * @param {ubicacion_conexionUpdateManyAndReturnArgs} args - Arguments to update many Ubicacion_conexions.
     * @example
     * // Update many Ubicacion_conexions
     * const ubicacion_conexion = await prisma.ubicacion_conexion.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more Ubicacion_conexions and only return the `id_Uconexion`
     * const ubicacion_conexionWithId_UconexionOnly = await prisma.ubicacion_conexion.updateManyAndReturn({
     *   select: { id_Uconexion: true },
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
    updateManyAndReturn<T extends ubicacion_conexionUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, ubicacion_conexionUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ubicacion_conexionPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    /**
     * Create or update one Ubicacion_conexion.
     * @param {ubicacion_conexionUpsertArgs} args - Arguments to update or create a Ubicacion_conexion.
     * @example
     * // Update or create a Ubicacion_conexion
     * const ubicacion_conexion = await prisma.ubicacion_conexion.upsert({
     *   create: {
     *     // ... data to create a Ubicacion_conexion
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Ubicacion_conexion we want to update
     *   }
     * })
     */
    upsert<T extends ubicacion_conexionUpsertArgs>(args: Prisma.SelectSubset<T, ubicacion_conexionUpsertArgs<ExtArgs>>): Prisma.Prisma__ubicacion_conexionClient<runtime.Types.Result.GetResult<Prisma.$ubicacion_conexionPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of Ubicacion_conexions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ubicacion_conexionCountArgs} args - Arguments to filter Ubicacion_conexions to count.
     * @example
     * // Count the number of Ubicacion_conexions
     * const count = await prisma.ubicacion_conexion.count({
     *   where: {
     *     // ... the filter for the Ubicacion_conexions we want to count
     *   }
     * })
    **/
    count<T extends ubicacion_conexionCountArgs>(args?: Prisma.Subset<T, ubicacion_conexionCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], Ubicacion_conexionCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a Ubicacion_conexion.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Ubicacion_conexionAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends Ubicacion_conexionAggregateArgs>(args: Prisma.Subset<T, Ubicacion_conexionAggregateArgs>): Prisma.PrismaPromise<GetUbicacion_conexionAggregateType<T>>;
    /**
     * Group by Ubicacion_conexion.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ubicacion_conexionGroupByArgs} args - Group by arguments.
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
    groupBy<T extends ubicacion_conexionGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: ubicacion_conexionGroupByArgs['orderBy'];
    } : {
        orderBy?: ubicacion_conexionGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, ubicacion_conexionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUbicacion_conexionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the ubicacion_conexion model
     */
    readonly fields: ubicacion_conexionFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for ubicacion_conexion.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__ubicacion_conexionClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    eps<T extends Prisma.ubicacion_conexion$epsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.ubicacion_conexion$epsArgs<ExtArgs>>): Prisma.Prisma__epsClient<runtime.Types.Result.GetResult<Prisma.$epsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    conexiones<T extends Prisma.ubicacion_conexion$conexionesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.ubicacion_conexion$conexionesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$conexion_agua_predioPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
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
 * Fields of the ubicacion_conexion model
 */
export interface ubicacion_conexionFieldRefs {
    readonly id_Uconexion: Prisma.FieldRef<"ubicacion_conexion", 'Int'>;
    readonly nombre_Uconexion: Prisma.FieldRef<"ubicacion_conexion", 'String'>;
    readonly id_eps: Prisma.FieldRef<"ubicacion_conexion", 'Int'>;
}
/**
 * ubicacion_conexion findUnique
 */
export type ubicacion_conexionFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ubicacion_conexion
     */
    select?: Prisma.ubicacion_conexionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ubicacion_conexion
     */
    omit?: Prisma.ubicacion_conexionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ubicacion_conexionInclude<ExtArgs> | null;
    /**
     * Filter, which ubicacion_conexion to fetch.
     */
    where: Prisma.ubicacion_conexionWhereUniqueInput;
};
/**
 * ubicacion_conexion findUniqueOrThrow
 */
export type ubicacion_conexionFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ubicacion_conexion
     */
    select?: Prisma.ubicacion_conexionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ubicacion_conexion
     */
    omit?: Prisma.ubicacion_conexionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ubicacion_conexionInclude<ExtArgs> | null;
    /**
     * Filter, which ubicacion_conexion to fetch.
     */
    where: Prisma.ubicacion_conexionWhereUniqueInput;
};
/**
 * ubicacion_conexion findFirst
 */
export type ubicacion_conexionFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ubicacion_conexion
     */
    select?: Prisma.ubicacion_conexionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ubicacion_conexion
     */
    omit?: Prisma.ubicacion_conexionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ubicacion_conexionInclude<ExtArgs> | null;
    /**
     * Filter, which ubicacion_conexion to fetch.
     */
    where?: Prisma.ubicacion_conexionWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of ubicacion_conexions to fetch.
     */
    orderBy?: Prisma.ubicacion_conexionOrderByWithRelationInput | Prisma.ubicacion_conexionOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for ubicacion_conexions.
     */
    cursor?: Prisma.ubicacion_conexionWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` ubicacion_conexions from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` ubicacion_conexions.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of ubicacion_conexions.
     */
    distinct?: Prisma.Ubicacion_conexionScalarFieldEnum | Prisma.Ubicacion_conexionScalarFieldEnum[];
};
/**
 * ubicacion_conexion findFirstOrThrow
 */
export type ubicacion_conexionFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ubicacion_conexion
     */
    select?: Prisma.ubicacion_conexionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ubicacion_conexion
     */
    omit?: Prisma.ubicacion_conexionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ubicacion_conexionInclude<ExtArgs> | null;
    /**
     * Filter, which ubicacion_conexion to fetch.
     */
    where?: Prisma.ubicacion_conexionWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of ubicacion_conexions to fetch.
     */
    orderBy?: Prisma.ubicacion_conexionOrderByWithRelationInput | Prisma.ubicacion_conexionOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for ubicacion_conexions.
     */
    cursor?: Prisma.ubicacion_conexionWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` ubicacion_conexions from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` ubicacion_conexions.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of ubicacion_conexions.
     */
    distinct?: Prisma.Ubicacion_conexionScalarFieldEnum | Prisma.Ubicacion_conexionScalarFieldEnum[];
};
/**
 * ubicacion_conexion findMany
 */
export type ubicacion_conexionFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ubicacion_conexion
     */
    select?: Prisma.ubicacion_conexionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ubicacion_conexion
     */
    omit?: Prisma.ubicacion_conexionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ubicacion_conexionInclude<ExtArgs> | null;
    /**
     * Filter, which ubicacion_conexions to fetch.
     */
    where?: Prisma.ubicacion_conexionWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of ubicacion_conexions to fetch.
     */
    orderBy?: Prisma.ubicacion_conexionOrderByWithRelationInput | Prisma.ubicacion_conexionOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing ubicacion_conexions.
     */
    cursor?: Prisma.ubicacion_conexionWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` ubicacion_conexions from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` ubicacion_conexions.
     */
    skip?: number;
    distinct?: Prisma.Ubicacion_conexionScalarFieldEnum | Prisma.Ubicacion_conexionScalarFieldEnum[];
};
/**
 * ubicacion_conexion create
 */
export type ubicacion_conexionCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ubicacion_conexion
     */
    select?: Prisma.ubicacion_conexionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ubicacion_conexion
     */
    omit?: Prisma.ubicacion_conexionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ubicacion_conexionInclude<ExtArgs> | null;
    /**
     * The data needed to create a ubicacion_conexion.
     */
    data?: Prisma.XOR<Prisma.ubicacion_conexionCreateInput, Prisma.ubicacion_conexionUncheckedCreateInput>;
};
/**
 * ubicacion_conexion createMany
 */
export type ubicacion_conexionCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many ubicacion_conexions.
     */
    data: Prisma.ubicacion_conexionCreateManyInput | Prisma.ubicacion_conexionCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * ubicacion_conexion createManyAndReturn
 */
export type ubicacion_conexionCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ubicacion_conexion
     */
    select?: Prisma.ubicacion_conexionSelectCreateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the ubicacion_conexion
     */
    omit?: Prisma.ubicacion_conexionOmit<ExtArgs> | null;
    /**
     * The data used to create many ubicacion_conexions.
     */
    data: Prisma.ubicacion_conexionCreateManyInput | Prisma.ubicacion_conexionCreateManyInput[];
    skipDuplicates?: boolean;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ubicacion_conexionIncludeCreateManyAndReturn<ExtArgs> | null;
};
/**
 * ubicacion_conexion update
 */
export type ubicacion_conexionUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ubicacion_conexion
     */
    select?: Prisma.ubicacion_conexionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ubicacion_conexion
     */
    omit?: Prisma.ubicacion_conexionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ubicacion_conexionInclude<ExtArgs> | null;
    /**
     * The data needed to update a ubicacion_conexion.
     */
    data: Prisma.XOR<Prisma.ubicacion_conexionUpdateInput, Prisma.ubicacion_conexionUncheckedUpdateInput>;
    /**
     * Choose, which ubicacion_conexion to update.
     */
    where: Prisma.ubicacion_conexionWhereUniqueInput;
};
/**
 * ubicacion_conexion updateMany
 */
export type ubicacion_conexionUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update ubicacion_conexions.
     */
    data: Prisma.XOR<Prisma.ubicacion_conexionUpdateManyMutationInput, Prisma.ubicacion_conexionUncheckedUpdateManyInput>;
    /**
     * Filter which ubicacion_conexions to update
     */
    where?: Prisma.ubicacion_conexionWhereInput;
    /**
     * Limit how many ubicacion_conexions to update.
     */
    limit?: number;
};
/**
 * ubicacion_conexion updateManyAndReturn
 */
export type ubicacion_conexionUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ubicacion_conexion
     */
    select?: Prisma.ubicacion_conexionSelectUpdateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the ubicacion_conexion
     */
    omit?: Prisma.ubicacion_conexionOmit<ExtArgs> | null;
    /**
     * The data used to update ubicacion_conexions.
     */
    data: Prisma.XOR<Prisma.ubicacion_conexionUpdateManyMutationInput, Prisma.ubicacion_conexionUncheckedUpdateManyInput>;
    /**
     * Filter which ubicacion_conexions to update
     */
    where?: Prisma.ubicacion_conexionWhereInput;
    /**
     * Limit how many ubicacion_conexions to update.
     */
    limit?: number;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ubicacion_conexionIncludeUpdateManyAndReturn<ExtArgs> | null;
};
/**
 * ubicacion_conexion upsert
 */
export type ubicacion_conexionUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ubicacion_conexion
     */
    select?: Prisma.ubicacion_conexionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ubicacion_conexion
     */
    omit?: Prisma.ubicacion_conexionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ubicacion_conexionInclude<ExtArgs> | null;
    /**
     * The filter to search for the ubicacion_conexion to update in case it exists.
     */
    where: Prisma.ubicacion_conexionWhereUniqueInput;
    /**
     * In case the ubicacion_conexion found by the `where` argument doesn't exist, create a new ubicacion_conexion with this data.
     */
    create: Prisma.XOR<Prisma.ubicacion_conexionCreateInput, Prisma.ubicacion_conexionUncheckedCreateInput>;
    /**
     * In case the ubicacion_conexion was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.ubicacion_conexionUpdateInput, Prisma.ubicacion_conexionUncheckedUpdateInput>;
};
/**
 * ubicacion_conexion delete
 */
export type ubicacion_conexionDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ubicacion_conexion
     */
    select?: Prisma.ubicacion_conexionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ubicacion_conexion
     */
    omit?: Prisma.ubicacion_conexionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ubicacion_conexionInclude<ExtArgs> | null;
    /**
     * Filter which ubicacion_conexion to delete.
     */
    where: Prisma.ubicacion_conexionWhereUniqueInput;
};
/**
 * ubicacion_conexion deleteMany
 */
export type ubicacion_conexionDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which ubicacion_conexions to delete
     */
    where?: Prisma.ubicacion_conexionWhereInput;
    /**
     * Limit how many ubicacion_conexions to delete.
     */
    limit?: number;
};
/**
 * ubicacion_conexion.eps
 */
export type ubicacion_conexion$epsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * ubicacion_conexion.conexiones
 */
export type ubicacion_conexion$conexionesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * ubicacion_conexion without action
 */
export type ubicacion_conexionDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ubicacion_conexion
     */
    select?: Prisma.ubicacion_conexionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ubicacion_conexion
     */
    omit?: Prisma.ubicacion_conexionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ubicacion_conexionInclude<ExtArgs> | null;
};
export {};
//# sourceMappingURL=ubicacion_conexion.d.ts.map