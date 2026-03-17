import type * as runtime from "@prisma/client/runtime/library";
import type * as Prisma from "../internal/prismaNamespace.js";
/**
 * Model lugar_conexion
 *
 */
export type lugar_conexionModel = runtime.Types.Result.DefaultSelection<Prisma.$lugar_conexionPayload>;
export type AggregateLugar_conexion = {
    _count: Lugar_conexionCountAggregateOutputType | null;
    _avg: Lugar_conexionAvgAggregateOutputType | null;
    _sum: Lugar_conexionSumAggregateOutputType | null;
    _min: Lugar_conexionMinAggregateOutputType | null;
    _max: Lugar_conexionMaxAggregateOutputType | null;
};
export type Lugar_conexionAvgAggregateOutputType = {
    id_Lconexion: number | null;
    id_eps: number | null;
};
export type Lugar_conexionSumAggregateOutputType = {
    id_Lconexion: number | null;
    id_eps: number | null;
};
export type Lugar_conexionMinAggregateOutputType = {
    id_Lconexion: number | null;
    nombre_Lconexion: string | null;
    evidencia_Lconexion: string | null;
    id_eps: number | null;
};
export type Lugar_conexionMaxAggregateOutputType = {
    id_Lconexion: number | null;
    nombre_Lconexion: string | null;
    evidencia_Lconexion: string | null;
    id_eps: number | null;
};
export type Lugar_conexionCountAggregateOutputType = {
    id_Lconexion: number;
    nombre_Lconexion: number;
    evidencia_Lconexion: number;
    id_eps: number;
    _all: number;
};
export type Lugar_conexionAvgAggregateInputType = {
    id_Lconexion?: true;
    id_eps?: true;
};
export type Lugar_conexionSumAggregateInputType = {
    id_Lconexion?: true;
    id_eps?: true;
};
export type Lugar_conexionMinAggregateInputType = {
    id_Lconexion?: true;
    nombre_Lconexion?: true;
    evidencia_Lconexion?: true;
    id_eps?: true;
};
export type Lugar_conexionMaxAggregateInputType = {
    id_Lconexion?: true;
    nombre_Lconexion?: true;
    evidencia_Lconexion?: true;
    id_eps?: true;
};
export type Lugar_conexionCountAggregateInputType = {
    id_Lconexion?: true;
    nombre_Lconexion?: true;
    evidencia_Lconexion?: true;
    id_eps?: true;
    _all?: true;
};
export type Lugar_conexionAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which lugar_conexion to aggregate.
     */
    where?: Prisma.lugar_conexionWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of lugar_conexions to fetch.
     */
    orderBy?: Prisma.lugar_conexionOrderByWithRelationInput | Prisma.lugar_conexionOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.lugar_conexionWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` lugar_conexions from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` lugar_conexions.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned lugar_conexions
    **/
    _count?: true | Lugar_conexionCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
    **/
    _avg?: Lugar_conexionAvgAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
    **/
    _sum?: Lugar_conexionSumAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: Lugar_conexionMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: Lugar_conexionMaxAggregateInputType;
};
export type GetLugar_conexionAggregateType<T extends Lugar_conexionAggregateArgs> = {
    [P in keyof T & keyof AggregateLugar_conexion]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateLugar_conexion[P]> : Prisma.GetScalarType<T[P], AggregateLugar_conexion[P]>;
};
export type lugar_conexionGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.lugar_conexionWhereInput;
    orderBy?: Prisma.lugar_conexionOrderByWithAggregationInput | Prisma.lugar_conexionOrderByWithAggregationInput[];
    by: Prisma.Lugar_conexionScalarFieldEnum[] | Prisma.Lugar_conexionScalarFieldEnum;
    having?: Prisma.lugar_conexionScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: Lugar_conexionCountAggregateInputType | true;
    _avg?: Lugar_conexionAvgAggregateInputType;
    _sum?: Lugar_conexionSumAggregateInputType;
    _min?: Lugar_conexionMinAggregateInputType;
    _max?: Lugar_conexionMaxAggregateInputType;
};
export type Lugar_conexionGroupByOutputType = {
    id_Lconexion: number;
    nombre_Lconexion: string | null;
    evidencia_Lconexion: string | null;
    id_eps: number | null;
    _count: Lugar_conexionCountAggregateOutputType | null;
    _avg: Lugar_conexionAvgAggregateOutputType | null;
    _sum: Lugar_conexionSumAggregateOutputType | null;
    _min: Lugar_conexionMinAggregateOutputType | null;
    _max: Lugar_conexionMaxAggregateOutputType | null;
};
type GetLugar_conexionGroupByPayload<T extends lugar_conexionGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<Lugar_conexionGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof Lugar_conexionGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], Lugar_conexionGroupByOutputType[P]> : Prisma.GetScalarType<T[P], Lugar_conexionGroupByOutputType[P]>;
}>>;
export type lugar_conexionWhereInput = {
    AND?: Prisma.lugar_conexionWhereInput | Prisma.lugar_conexionWhereInput[];
    OR?: Prisma.lugar_conexionWhereInput[];
    NOT?: Prisma.lugar_conexionWhereInput | Prisma.lugar_conexionWhereInput[];
    id_Lconexion?: Prisma.IntFilter<"lugar_conexion"> | number;
    nombre_Lconexion?: Prisma.StringNullableFilter<"lugar_conexion"> | string | null;
    evidencia_Lconexion?: Prisma.StringNullableFilter<"lugar_conexion"> | string | null;
    id_eps?: Prisma.IntNullableFilter<"lugar_conexion"> | number | null;
    eps?: Prisma.XOR<Prisma.EpsNullableScalarRelationFilter, Prisma.epsWhereInput> | null;
    conexiones?: Prisma.Conexion_agua_predioListRelationFilter;
};
export type lugar_conexionOrderByWithRelationInput = {
    id_Lconexion?: Prisma.SortOrder;
    nombre_Lconexion?: Prisma.SortOrderInput | Prisma.SortOrder;
    evidencia_Lconexion?: Prisma.SortOrderInput | Prisma.SortOrder;
    id_eps?: Prisma.SortOrderInput | Prisma.SortOrder;
    eps?: Prisma.epsOrderByWithRelationInput;
    conexiones?: Prisma.conexion_agua_predioOrderByRelationAggregateInput;
};
export type lugar_conexionWhereUniqueInput = Prisma.AtLeast<{
    id_Lconexion?: number;
    AND?: Prisma.lugar_conexionWhereInput | Prisma.lugar_conexionWhereInput[];
    OR?: Prisma.lugar_conexionWhereInput[];
    NOT?: Prisma.lugar_conexionWhereInput | Prisma.lugar_conexionWhereInput[];
    nombre_Lconexion?: Prisma.StringNullableFilter<"lugar_conexion"> | string | null;
    evidencia_Lconexion?: Prisma.StringNullableFilter<"lugar_conexion"> | string | null;
    id_eps?: Prisma.IntNullableFilter<"lugar_conexion"> | number | null;
    eps?: Prisma.XOR<Prisma.EpsNullableScalarRelationFilter, Prisma.epsWhereInput> | null;
    conexiones?: Prisma.Conexion_agua_predioListRelationFilter;
}, "id_Lconexion">;
export type lugar_conexionOrderByWithAggregationInput = {
    id_Lconexion?: Prisma.SortOrder;
    nombre_Lconexion?: Prisma.SortOrderInput | Prisma.SortOrder;
    evidencia_Lconexion?: Prisma.SortOrderInput | Prisma.SortOrder;
    id_eps?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.lugar_conexionCountOrderByAggregateInput;
    _avg?: Prisma.lugar_conexionAvgOrderByAggregateInput;
    _max?: Prisma.lugar_conexionMaxOrderByAggregateInput;
    _min?: Prisma.lugar_conexionMinOrderByAggregateInput;
    _sum?: Prisma.lugar_conexionSumOrderByAggregateInput;
};
export type lugar_conexionScalarWhereWithAggregatesInput = {
    AND?: Prisma.lugar_conexionScalarWhereWithAggregatesInput | Prisma.lugar_conexionScalarWhereWithAggregatesInput[];
    OR?: Prisma.lugar_conexionScalarWhereWithAggregatesInput[];
    NOT?: Prisma.lugar_conexionScalarWhereWithAggregatesInput | Prisma.lugar_conexionScalarWhereWithAggregatesInput[];
    id_Lconexion?: Prisma.IntWithAggregatesFilter<"lugar_conexion"> | number;
    nombre_Lconexion?: Prisma.StringNullableWithAggregatesFilter<"lugar_conexion"> | string | null;
    evidencia_Lconexion?: Prisma.StringNullableWithAggregatesFilter<"lugar_conexion"> | string | null;
    id_eps?: Prisma.IntNullableWithAggregatesFilter<"lugar_conexion"> | number | null;
};
export type lugar_conexionCreateInput = {
    nombre_Lconexion?: string | null;
    evidencia_Lconexion?: string | null;
    eps?: Prisma.epsCreateNestedOneWithoutLugarConexionsInput;
    conexiones?: Prisma.conexion_agua_predioCreateNestedManyWithoutLugarInput;
};
export type lugar_conexionUncheckedCreateInput = {
    id_Lconexion?: number;
    nombre_Lconexion?: string | null;
    evidencia_Lconexion?: string | null;
    id_eps?: number | null;
    conexiones?: Prisma.conexion_agua_predioUncheckedCreateNestedManyWithoutLugarInput;
};
export type lugar_conexionUpdateInput = {
    nombre_Lconexion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    evidencia_Lconexion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    eps?: Prisma.epsUpdateOneWithoutLugarConexionsNestedInput;
    conexiones?: Prisma.conexion_agua_predioUpdateManyWithoutLugarNestedInput;
};
export type lugar_conexionUncheckedUpdateInput = {
    id_Lconexion?: Prisma.IntFieldUpdateOperationsInput | number;
    nombre_Lconexion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    evidencia_Lconexion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    conexiones?: Prisma.conexion_agua_predioUncheckedUpdateManyWithoutLugarNestedInput;
};
export type lugar_conexionCreateManyInput = {
    id_Lconexion?: number;
    nombre_Lconexion?: string | null;
    evidencia_Lconexion?: string | null;
    id_eps?: number | null;
};
export type lugar_conexionUpdateManyMutationInput = {
    nombre_Lconexion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    evidencia_Lconexion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type lugar_conexionUncheckedUpdateManyInput = {
    id_Lconexion?: Prisma.IntFieldUpdateOperationsInput | number;
    nombre_Lconexion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    evidencia_Lconexion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type Lugar_conexionListRelationFilter = {
    every?: Prisma.lugar_conexionWhereInput;
    some?: Prisma.lugar_conexionWhereInput;
    none?: Prisma.lugar_conexionWhereInput;
};
export type lugar_conexionOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type lugar_conexionCountOrderByAggregateInput = {
    id_Lconexion?: Prisma.SortOrder;
    nombre_Lconexion?: Prisma.SortOrder;
    evidencia_Lconexion?: Prisma.SortOrder;
    id_eps?: Prisma.SortOrder;
};
export type lugar_conexionAvgOrderByAggregateInput = {
    id_Lconexion?: Prisma.SortOrder;
    id_eps?: Prisma.SortOrder;
};
export type lugar_conexionMaxOrderByAggregateInput = {
    id_Lconexion?: Prisma.SortOrder;
    nombre_Lconexion?: Prisma.SortOrder;
    evidencia_Lconexion?: Prisma.SortOrder;
    id_eps?: Prisma.SortOrder;
};
export type lugar_conexionMinOrderByAggregateInput = {
    id_Lconexion?: Prisma.SortOrder;
    nombre_Lconexion?: Prisma.SortOrder;
    evidencia_Lconexion?: Prisma.SortOrder;
    id_eps?: Prisma.SortOrder;
};
export type lugar_conexionSumOrderByAggregateInput = {
    id_Lconexion?: Prisma.SortOrder;
    id_eps?: Prisma.SortOrder;
};
export type Lugar_conexionNullableScalarRelationFilter = {
    is?: Prisma.lugar_conexionWhereInput | null;
    isNot?: Prisma.lugar_conexionWhereInput | null;
};
export type lugar_conexionCreateNestedManyWithoutEpsInput = {
    create?: Prisma.XOR<Prisma.lugar_conexionCreateWithoutEpsInput, Prisma.lugar_conexionUncheckedCreateWithoutEpsInput> | Prisma.lugar_conexionCreateWithoutEpsInput[] | Prisma.lugar_conexionUncheckedCreateWithoutEpsInput[];
    connectOrCreate?: Prisma.lugar_conexionCreateOrConnectWithoutEpsInput | Prisma.lugar_conexionCreateOrConnectWithoutEpsInput[];
    createMany?: Prisma.lugar_conexionCreateManyEpsInputEnvelope;
    connect?: Prisma.lugar_conexionWhereUniqueInput | Prisma.lugar_conexionWhereUniqueInput[];
};
export type lugar_conexionUncheckedCreateNestedManyWithoutEpsInput = {
    create?: Prisma.XOR<Prisma.lugar_conexionCreateWithoutEpsInput, Prisma.lugar_conexionUncheckedCreateWithoutEpsInput> | Prisma.lugar_conexionCreateWithoutEpsInput[] | Prisma.lugar_conexionUncheckedCreateWithoutEpsInput[];
    connectOrCreate?: Prisma.lugar_conexionCreateOrConnectWithoutEpsInput | Prisma.lugar_conexionCreateOrConnectWithoutEpsInput[];
    createMany?: Prisma.lugar_conexionCreateManyEpsInputEnvelope;
    connect?: Prisma.lugar_conexionWhereUniqueInput | Prisma.lugar_conexionWhereUniqueInput[];
};
export type lugar_conexionUpdateManyWithoutEpsNestedInput = {
    create?: Prisma.XOR<Prisma.lugar_conexionCreateWithoutEpsInput, Prisma.lugar_conexionUncheckedCreateWithoutEpsInput> | Prisma.lugar_conexionCreateWithoutEpsInput[] | Prisma.lugar_conexionUncheckedCreateWithoutEpsInput[];
    connectOrCreate?: Prisma.lugar_conexionCreateOrConnectWithoutEpsInput | Prisma.lugar_conexionCreateOrConnectWithoutEpsInput[];
    upsert?: Prisma.lugar_conexionUpsertWithWhereUniqueWithoutEpsInput | Prisma.lugar_conexionUpsertWithWhereUniqueWithoutEpsInput[];
    createMany?: Prisma.lugar_conexionCreateManyEpsInputEnvelope;
    set?: Prisma.lugar_conexionWhereUniqueInput | Prisma.lugar_conexionWhereUniqueInput[];
    disconnect?: Prisma.lugar_conexionWhereUniqueInput | Prisma.lugar_conexionWhereUniqueInput[];
    delete?: Prisma.lugar_conexionWhereUniqueInput | Prisma.lugar_conexionWhereUniqueInput[];
    connect?: Prisma.lugar_conexionWhereUniqueInput | Prisma.lugar_conexionWhereUniqueInput[];
    update?: Prisma.lugar_conexionUpdateWithWhereUniqueWithoutEpsInput | Prisma.lugar_conexionUpdateWithWhereUniqueWithoutEpsInput[];
    updateMany?: Prisma.lugar_conexionUpdateManyWithWhereWithoutEpsInput | Prisma.lugar_conexionUpdateManyWithWhereWithoutEpsInput[];
    deleteMany?: Prisma.lugar_conexionScalarWhereInput | Prisma.lugar_conexionScalarWhereInput[];
};
export type lugar_conexionUncheckedUpdateManyWithoutEpsNestedInput = {
    create?: Prisma.XOR<Prisma.lugar_conexionCreateWithoutEpsInput, Prisma.lugar_conexionUncheckedCreateWithoutEpsInput> | Prisma.lugar_conexionCreateWithoutEpsInput[] | Prisma.lugar_conexionUncheckedCreateWithoutEpsInput[];
    connectOrCreate?: Prisma.lugar_conexionCreateOrConnectWithoutEpsInput | Prisma.lugar_conexionCreateOrConnectWithoutEpsInput[];
    upsert?: Prisma.lugar_conexionUpsertWithWhereUniqueWithoutEpsInput | Prisma.lugar_conexionUpsertWithWhereUniqueWithoutEpsInput[];
    createMany?: Prisma.lugar_conexionCreateManyEpsInputEnvelope;
    set?: Prisma.lugar_conexionWhereUniqueInput | Prisma.lugar_conexionWhereUniqueInput[];
    disconnect?: Prisma.lugar_conexionWhereUniqueInput | Prisma.lugar_conexionWhereUniqueInput[];
    delete?: Prisma.lugar_conexionWhereUniqueInput | Prisma.lugar_conexionWhereUniqueInput[];
    connect?: Prisma.lugar_conexionWhereUniqueInput | Prisma.lugar_conexionWhereUniqueInput[];
    update?: Prisma.lugar_conexionUpdateWithWhereUniqueWithoutEpsInput | Prisma.lugar_conexionUpdateWithWhereUniqueWithoutEpsInput[];
    updateMany?: Prisma.lugar_conexionUpdateManyWithWhereWithoutEpsInput | Prisma.lugar_conexionUpdateManyWithWhereWithoutEpsInput[];
    deleteMany?: Prisma.lugar_conexionScalarWhereInput | Prisma.lugar_conexionScalarWhereInput[];
};
export type lugar_conexionCreateNestedOneWithoutConexionesInput = {
    create?: Prisma.XOR<Prisma.lugar_conexionCreateWithoutConexionesInput, Prisma.lugar_conexionUncheckedCreateWithoutConexionesInput>;
    connectOrCreate?: Prisma.lugar_conexionCreateOrConnectWithoutConexionesInput;
    connect?: Prisma.lugar_conexionWhereUniqueInput;
};
export type lugar_conexionUpdateOneWithoutConexionesNestedInput = {
    create?: Prisma.XOR<Prisma.lugar_conexionCreateWithoutConexionesInput, Prisma.lugar_conexionUncheckedCreateWithoutConexionesInput>;
    connectOrCreate?: Prisma.lugar_conexionCreateOrConnectWithoutConexionesInput;
    upsert?: Prisma.lugar_conexionUpsertWithoutConexionesInput;
    disconnect?: Prisma.lugar_conexionWhereInput | boolean;
    delete?: Prisma.lugar_conexionWhereInput | boolean;
    connect?: Prisma.lugar_conexionWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.lugar_conexionUpdateToOneWithWhereWithoutConexionesInput, Prisma.lugar_conexionUpdateWithoutConexionesInput>, Prisma.lugar_conexionUncheckedUpdateWithoutConexionesInput>;
};
export type lugar_conexionCreateWithoutEpsInput = {
    nombre_Lconexion?: string | null;
    evidencia_Lconexion?: string | null;
    conexiones?: Prisma.conexion_agua_predioCreateNestedManyWithoutLugarInput;
};
export type lugar_conexionUncheckedCreateWithoutEpsInput = {
    id_Lconexion?: number;
    nombre_Lconexion?: string | null;
    evidencia_Lconexion?: string | null;
    conexiones?: Prisma.conexion_agua_predioUncheckedCreateNestedManyWithoutLugarInput;
};
export type lugar_conexionCreateOrConnectWithoutEpsInput = {
    where: Prisma.lugar_conexionWhereUniqueInput;
    create: Prisma.XOR<Prisma.lugar_conexionCreateWithoutEpsInput, Prisma.lugar_conexionUncheckedCreateWithoutEpsInput>;
};
export type lugar_conexionCreateManyEpsInputEnvelope = {
    data: Prisma.lugar_conexionCreateManyEpsInput | Prisma.lugar_conexionCreateManyEpsInput[];
    skipDuplicates?: boolean;
};
export type lugar_conexionUpsertWithWhereUniqueWithoutEpsInput = {
    where: Prisma.lugar_conexionWhereUniqueInput;
    update: Prisma.XOR<Prisma.lugar_conexionUpdateWithoutEpsInput, Prisma.lugar_conexionUncheckedUpdateWithoutEpsInput>;
    create: Prisma.XOR<Prisma.lugar_conexionCreateWithoutEpsInput, Prisma.lugar_conexionUncheckedCreateWithoutEpsInput>;
};
export type lugar_conexionUpdateWithWhereUniqueWithoutEpsInput = {
    where: Prisma.lugar_conexionWhereUniqueInput;
    data: Prisma.XOR<Prisma.lugar_conexionUpdateWithoutEpsInput, Prisma.lugar_conexionUncheckedUpdateWithoutEpsInput>;
};
export type lugar_conexionUpdateManyWithWhereWithoutEpsInput = {
    where: Prisma.lugar_conexionScalarWhereInput;
    data: Prisma.XOR<Prisma.lugar_conexionUpdateManyMutationInput, Prisma.lugar_conexionUncheckedUpdateManyWithoutEpsInput>;
};
export type lugar_conexionScalarWhereInput = {
    AND?: Prisma.lugar_conexionScalarWhereInput | Prisma.lugar_conexionScalarWhereInput[];
    OR?: Prisma.lugar_conexionScalarWhereInput[];
    NOT?: Prisma.lugar_conexionScalarWhereInput | Prisma.lugar_conexionScalarWhereInput[];
    id_Lconexion?: Prisma.IntFilter<"lugar_conexion"> | number;
    nombre_Lconexion?: Prisma.StringNullableFilter<"lugar_conexion"> | string | null;
    evidencia_Lconexion?: Prisma.StringNullableFilter<"lugar_conexion"> | string | null;
    id_eps?: Prisma.IntNullableFilter<"lugar_conexion"> | number | null;
};
export type lugar_conexionCreateWithoutConexionesInput = {
    nombre_Lconexion?: string | null;
    evidencia_Lconexion?: string | null;
    eps?: Prisma.epsCreateNestedOneWithoutLugarConexionsInput;
};
export type lugar_conexionUncheckedCreateWithoutConexionesInput = {
    id_Lconexion?: number;
    nombre_Lconexion?: string | null;
    evidencia_Lconexion?: string | null;
    id_eps?: number | null;
};
export type lugar_conexionCreateOrConnectWithoutConexionesInput = {
    where: Prisma.lugar_conexionWhereUniqueInput;
    create: Prisma.XOR<Prisma.lugar_conexionCreateWithoutConexionesInput, Prisma.lugar_conexionUncheckedCreateWithoutConexionesInput>;
};
export type lugar_conexionUpsertWithoutConexionesInput = {
    update: Prisma.XOR<Prisma.lugar_conexionUpdateWithoutConexionesInput, Prisma.lugar_conexionUncheckedUpdateWithoutConexionesInput>;
    create: Prisma.XOR<Prisma.lugar_conexionCreateWithoutConexionesInput, Prisma.lugar_conexionUncheckedCreateWithoutConexionesInput>;
    where?: Prisma.lugar_conexionWhereInput;
};
export type lugar_conexionUpdateToOneWithWhereWithoutConexionesInput = {
    where?: Prisma.lugar_conexionWhereInput;
    data: Prisma.XOR<Prisma.lugar_conexionUpdateWithoutConexionesInput, Prisma.lugar_conexionUncheckedUpdateWithoutConexionesInput>;
};
export type lugar_conexionUpdateWithoutConexionesInput = {
    nombre_Lconexion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    evidencia_Lconexion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    eps?: Prisma.epsUpdateOneWithoutLugarConexionsNestedInput;
};
export type lugar_conexionUncheckedUpdateWithoutConexionesInput = {
    id_Lconexion?: Prisma.IntFieldUpdateOperationsInput | number;
    nombre_Lconexion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    evidencia_Lconexion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type lugar_conexionCreateManyEpsInput = {
    id_Lconexion?: number;
    nombre_Lconexion?: string | null;
    evidencia_Lconexion?: string | null;
};
export type lugar_conexionUpdateWithoutEpsInput = {
    nombre_Lconexion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    evidencia_Lconexion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    conexiones?: Prisma.conexion_agua_predioUpdateManyWithoutLugarNestedInput;
};
export type lugar_conexionUncheckedUpdateWithoutEpsInput = {
    id_Lconexion?: Prisma.IntFieldUpdateOperationsInput | number;
    nombre_Lconexion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    evidencia_Lconexion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    conexiones?: Prisma.conexion_agua_predioUncheckedUpdateManyWithoutLugarNestedInput;
};
export type lugar_conexionUncheckedUpdateManyWithoutEpsInput = {
    id_Lconexion?: Prisma.IntFieldUpdateOperationsInput | number;
    nombre_Lconexion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    evidencia_Lconexion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
/**
 * Count Type Lugar_conexionCountOutputType
 */
export type Lugar_conexionCountOutputType = {
    conexiones: number;
};
export type Lugar_conexionCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    conexiones?: boolean | Lugar_conexionCountOutputTypeCountConexionesArgs;
};
/**
 * Lugar_conexionCountOutputType without action
 */
export type Lugar_conexionCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Lugar_conexionCountOutputType
     */
    select?: Prisma.Lugar_conexionCountOutputTypeSelect<ExtArgs> | null;
};
/**
 * Lugar_conexionCountOutputType without action
 */
export type Lugar_conexionCountOutputTypeCountConexionesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.conexion_agua_predioWhereInput;
};
export type lugar_conexionSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id_Lconexion?: boolean;
    nombre_Lconexion?: boolean;
    evidencia_Lconexion?: boolean;
    id_eps?: boolean;
    eps?: boolean | Prisma.lugar_conexion$epsArgs<ExtArgs>;
    conexiones?: boolean | Prisma.lugar_conexion$conexionesArgs<ExtArgs>;
    _count?: boolean | Prisma.Lugar_conexionCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["lugar_conexion"]>;
export type lugar_conexionSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id_Lconexion?: boolean;
    nombre_Lconexion?: boolean;
    evidencia_Lconexion?: boolean;
    id_eps?: boolean;
    eps?: boolean | Prisma.lugar_conexion$epsArgs<ExtArgs>;
}, ExtArgs["result"]["lugar_conexion"]>;
export type lugar_conexionSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id_Lconexion?: boolean;
    nombre_Lconexion?: boolean;
    evidencia_Lconexion?: boolean;
    id_eps?: boolean;
    eps?: boolean | Prisma.lugar_conexion$epsArgs<ExtArgs>;
}, ExtArgs["result"]["lugar_conexion"]>;
export type lugar_conexionSelectScalar = {
    id_Lconexion?: boolean;
    nombre_Lconexion?: boolean;
    evidencia_Lconexion?: boolean;
    id_eps?: boolean;
};
export type lugar_conexionOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id_Lconexion" | "nombre_Lconexion" | "evidencia_Lconexion" | "id_eps", ExtArgs["result"]["lugar_conexion"]>;
export type lugar_conexionInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    eps?: boolean | Prisma.lugar_conexion$epsArgs<ExtArgs>;
    conexiones?: boolean | Prisma.lugar_conexion$conexionesArgs<ExtArgs>;
    _count?: boolean | Prisma.Lugar_conexionCountOutputTypeDefaultArgs<ExtArgs>;
};
export type lugar_conexionIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    eps?: boolean | Prisma.lugar_conexion$epsArgs<ExtArgs>;
};
export type lugar_conexionIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    eps?: boolean | Prisma.lugar_conexion$epsArgs<ExtArgs>;
};
export type $lugar_conexionPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "lugar_conexion";
    objects: {
        eps: Prisma.$epsPayload<ExtArgs> | null;
        conexiones: Prisma.$conexion_agua_predioPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id_Lconexion: number;
        nombre_Lconexion: string | null;
        evidencia_Lconexion: string | null;
        id_eps: number | null;
    }, ExtArgs["result"]["lugar_conexion"]>;
    composites: {};
};
export type lugar_conexionGetPayload<S extends boolean | null | undefined | lugar_conexionDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$lugar_conexionPayload, S>;
export type lugar_conexionCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<lugar_conexionFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: Lugar_conexionCountAggregateInputType | true;
};
export interface lugar_conexionDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['lugar_conexion'];
        meta: {
            name: 'lugar_conexion';
        };
    };
    /**
     * Find zero or one Lugar_conexion that matches the filter.
     * @param {lugar_conexionFindUniqueArgs} args - Arguments to find a Lugar_conexion
     * @example
     * // Get one Lugar_conexion
     * const lugar_conexion = await prisma.lugar_conexion.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends lugar_conexionFindUniqueArgs>(args: Prisma.SelectSubset<T, lugar_conexionFindUniqueArgs<ExtArgs>>): Prisma.Prisma__lugar_conexionClient<runtime.Types.Result.GetResult<Prisma.$lugar_conexionPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one Lugar_conexion that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {lugar_conexionFindUniqueOrThrowArgs} args - Arguments to find a Lugar_conexion
     * @example
     * // Get one Lugar_conexion
     * const lugar_conexion = await prisma.lugar_conexion.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends lugar_conexionFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, lugar_conexionFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__lugar_conexionClient<runtime.Types.Result.GetResult<Prisma.$lugar_conexionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Lugar_conexion that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {lugar_conexionFindFirstArgs} args - Arguments to find a Lugar_conexion
     * @example
     * // Get one Lugar_conexion
     * const lugar_conexion = await prisma.lugar_conexion.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends lugar_conexionFindFirstArgs>(args?: Prisma.SelectSubset<T, lugar_conexionFindFirstArgs<ExtArgs>>): Prisma.Prisma__lugar_conexionClient<runtime.Types.Result.GetResult<Prisma.$lugar_conexionPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Lugar_conexion that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {lugar_conexionFindFirstOrThrowArgs} args - Arguments to find a Lugar_conexion
     * @example
     * // Get one Lugar_conexion
     * const lugar_conexion = await prisma.lugar_conexion.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends lugar_conexionFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, lugar_conexionFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__lugar_conexionClient<runtime.Types.Result.GetResult<Prisma.$lugar_conexionPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more Lugar_conexions that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {lugar_conexionFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Lugar_conexions
     * const lugar_conexions = await prisma.lugar_conexion.findMany()
     *
     * // Get first 10 Lugar_conexions
     * const lugar_conexions = await prisma.lugar_conexion.findMany({ take: 10 })
     *
     * // Only select the `id_Lconexion`
     * const lugar_conexionWithId_LconexionOnly = await prisma.lugar_conexion.findMany({ select: { id_Lconexion: true } })
     *
     */
    findMany<T extends lugar_conexionFindManyArgs>(args?: Prisma.SelectSubset<T, lugar_conexionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$lugar_conexionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a Lugar_conexion.
     * @param {lugar_conexionCreateArgs} args - Arguments to create a Lugar_conexion.
     * @example
     * // Create one Lugar_conexion
     * const Lugar_conexion = await prisma.lugar_conexion.create({
     *   data: {
     *     // ... data to create a Lugar_conexion
     *   }
     * })
     *
     */
    create<T extends lugar_conexionCreateArgs>(args: Prisma.SelectSubset<T, lugar_conexionCreateArgs<ExtArgs>>): Prisma.Prisma__lugar_conexionClient<runtime.Types.Result.GetResult<Prisma.$lugar_conexionPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many Lugar_conexions.
     * @param {lugar_conexionCreateManyArgs} args - Arguments to create many Lugar_conexions.
     * @example
     * // Create many Lugar_conexions
     * const lugar_conexion = await prisma.lugar_conexion.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends lugar_conexionCreateManyArgs>(args?: Prisma.SelectSubset<T, lugar_conexionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create many Lugar_conexions and returns the data saved in the database.
     * @param {lugar_conexionCreateManyAndReturnArgs} args - Arguments to create many Lugar_conexions.
     * @example
     * // Create many Lugar_conexions
     * const lugar_conexion = await prisma.lugar_conexion.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many Lugar_conexions and only return the `id_Lconexion`
     * const lugar_conexionWithId_LconexionOnly = await prisma.lugar_conexion.createManyAndReturn({
     *   select: { id_Lconexion: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends lugar_conexionCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, lugar_conexionCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$lugar_conexionPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    /**
     * Delete a Lugar_conexion.
     * @param {lugar_conexionDeleteArgs} args - Arguments to delete one Lugar_conexion.
     * @example
     * // Delete one Lugar_conexion
     * const Lugar_conexion = await prisma.lugar_conexion.delete({
     *   where: {
     *     // ... filter to delete one Lugar_conexion
     *   }
     * })
     *
     */
    delete<T extends lugar_conexionDeleteArgs>(args: Prisma.SelectSubset<T, lugar_conexionDeleteArgs<ExtArgs>>): Prisma.Prisma__lugar_conexionClient<runtime.Types.Result.GetResult<Prisma.$lugar_conexionPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one Lugar_conexion.
     * @param {lugar_conexionUpdateArgs} args - Arguments to update one Lugar_conexion.
     * @example
     * // Update one Lugar_conexion
     * const lugar_conexion = await prisma.lugar_conexion.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends lugar_conexionUpdateArgs>(args: Prisma.SelectSubset<T, lugar_conexionUpdateArgs<ExtArgs>>): Prisma.Prisma__lugar_conexionClient<runtime.Types.Result.GetResult<Prisma.$lugar_conexionPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more Lugar_conexions.
     * @param {lugar_conexionDeleteManyArgs} args - Arguments to filter Lugar_conexions to delete.
     * @example
     * // Delete a few Lugar_conexions
     * const { count } = await prisma.lugar_conexion.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends lugar_conexionDeleteManyArgs>(args?: Prisma.SelectSubset<T, lugar_conexionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Lugar_conexions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {lugar_conexionUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Lugar_conexions
     * const lugar_conexion = await prisma.lugar_conexion.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends lugar_conexionUpdateManyArgs>(args: Prisma.SelectSubset<T, lugar_conexionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Lugar_conexions and returns the data updated in the database.
     * @param {lugar_conexionUpdateManyAndReturnArgs} args - Arguments to update many Lugar_conexions.
     * @example
     * // Update many Lugar_conexions
     * const lugar_conexion = await prisma.lugar_conexion.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more Lugar_conexions and only return the `id_Lconexion`
     * const lugar_conexionWithId_LconexionOnly = await prisma.lugar_conexion.updateManyAndReturn({
     *   select: { id_Lconexion: true },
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
    updateManyAndReturn<T extends lugar_conexionUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, lugar_conexionUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$lugar_conexionPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    /**
     * Create or update one Lugar_conexion.
     * @param {lugar_conexionUpsertArgs} args - Arguments to update or create a Lugar_conexion.
     * @example
     * // Update or create a Lugar_conexion
     * const lugar_conexion = await prisma.lugar_conexion.upsert({
     *   create: {
     *     // ... data to create a Lugar_conexion
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Lugar_conexion we want to update
     *   }
     * })
     */
    upsert<T extends lugar_conexionUpsertArgs>(args: Prisma.SelectSubset<T, lugar_conexionUpsertArgs<ExtArgs>>): Prisma.Prisma__lugar_conexionClient<runtime.Types.Result.GetResult<Prisma.$lugar_conexionPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of Lugar_conexions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {lugar_conexionCountArgs} args - Arguments to filter Lugar_conexions to count.
     * @example
     * // Count the number of Lugar_conexions
     * const count = await prisma.lugar_conexion.count({
     *   where: {
     *     // ... the filter for the Lugar_conexions we want to count
     *   }
     * })
    **/
    count<T extends lugar_conexionCountArgs>(args?: Prisma.Subset<T, lugar_conexionCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], Lugar_conexionCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a Lugar_conexion.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Lugar_conexionAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends Lugar_conexionAggregateArgs>(args: Prisma.Subset<T, Lugar_conexionAggregateArgs>): Prisma.PrismaPromise<GetLugar_conexionAggregateType<T>>;
    /**
     * Group by Lugar_conexion.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {lugar_conexionGroupByArgs} args - Group by arguments.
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
    groupBy<T extends lugar_conexionGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: lugar_conexionGroupByArgs['orderBy'];
    } : {
        orderBy?: lugar_conexionGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, lugar_conexionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetLugar_conexionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the lugar_conexion model
     */
    readonly fields: lugar_conexionFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for lugar_conexion.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__lugar_conexionClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    eps<T extends Prisma.lugar_conexion$epsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.lugar_conexion$epsArgs<ExtArgs>>): Prisma.Prisma__epsClient<runtime.Types.Result.GetResult<Prisma.$epsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    conexiones<T extends Prisma.lugar_conexion$conexionesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.lugar_conexion$conexionesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$conexion_agua_predioPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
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
 * Fields of the lugar_conexion model
 */
export interface lugar_conexionFieldRefs {
    readonly id_Lconexion: Prisma.FieldRef<"lugar_conexion", 'Int'>;
    readonly nombre_Lconexion: Prisma.FieldRef<"lugar_conexion", 'String'>;
    readonly evidencia_Lconexion: Prisma.FieldRef<"lugar_conexion", 'String'>;
    readonly id_eps: Prisma.FieldRef<"lugar_conexion", 'Int'>;
}
/**
 * lugar_conexion findUnique
 */
export type lugar_conexionFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the lugar_conexion
     */
    select?: Prisma.lugar_conexionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the lugar_conexion
     */
    omit?: Prisma.lugar_conexionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.lugar_conexionInclude<ExtArgs> | null;
    /**
     * Filter, which lugar_conexion to fetch.
     */
    where: Prisma.lugar_conexionWhereUniqueInput;
};
/**
 * lugar_conexion findUniqueOrThrow
 */
export type lugar_conexionFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the lugar_conexion
     */
    select?: Prisma.lugar_conexionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the lugar_conexion
     */
    omit?: Prisma.lugar_conexionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.lugar_conexionInclude<ExtArgs> | null;
    /**
     * Filter, which lugar_conexion to fetch.
     */
    where: Prisma.lugar_conexionWhereUniqueInput;
};
/**
 * lugar_conexion findFirst
 */
export type lugar_conexionFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the lugar_conexion
     */
    select?: Prisma.lugar_conexionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the lugar_conexion
     */
    omit?: Prisma.lugar_conexionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.lugar_conexionInclude<ExtArgs> | null;
    /**
     * Filter, which lugar_conexion to fetch.
     */
    where?: Prisma.lugar_conexionWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of lugar_conexions to fetch.
     */
    orderBy?: Prisma.lugar_conexionOrderByWithRelationInput | Prisma.lugar_conexionOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for lugar_conexions.
     */
    cursor?: Prisma.lugar_conexionWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` lugar_conexions from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` lugar_conexions.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of lugar_conexions.
     */
    distinct?: Prisma.Lugar_conexionScalarFieldEnum | Prisma.Lugar_conexionScalarFieldEnum[];
};
/**
 * lugar_conexion findFirstOrThrow
 */
export type lugar_conexionFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the lugar_conexion
     */
    select?: Prisma.lugar_conexionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the lugar_conexion
     */
    omit?: Prisma.lugar_conexionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.lugar_conexionInclude<ExtArgs> | null;
    /**
     * Filter, which lugar_conexion to fetch.
     */
    where?: Prisma.lugar_conexionWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of lugar_conexions to fetch.
     */
    orderBy?: Prisma.lugar_conexionOrderByWithRelationInput | Prisma.lugar_conexionOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for lugar_conexions.
     */
    cursor?: Prisma.lugar_conexionWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` lugar_conexions from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` lugar_conexions.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of lugar_conexions.
     */
    distinct?: Prisma.Lugar_conexionScalarFieldEnum | Prisma.Lugar_conexionScalarFieldEnum[];
};
/**
 * lugar_conexion findMany
 */
export type lugar_conexionFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the lugar_conexion
     */
    select?: Prisma.lugar_conexionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the lugar_conexion
     */
    omit?: Prisma.lugar_conexionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.lugar_conexionInclude<ExtArgs> | null;
    /**
     * Filter, which lugar_conexions to fetch.
     */
    where?: Prisma.lugar_conexionWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of lugar_conexions to fetch.
     */
    orderBy?: Prisma.lugar_conexionOrderByWithRelationInput | Prisma.lugar_conexionOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing lugar_conexions.
     */
    cursor?: Prisma.lugar_conexionWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` lugar_conexions from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` lugar_conexions.
     */
    skip?: number;
    distinct?: Prisma.Lugar_conexionScalarFieldEnum | Prisma.Lugar_conexionScalarFieldEnum[];
};
/**
 * lugar_conexion create
 */
export type lugar_conexionCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the lugar_conexion
     */
    select?: Prisma.lugar_conexionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the lugar_conexion
     */
    omit?: Prisma.lugar_conexionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.lugar_conexionInclude<ExtArgs> | null;
    /**
     * The data needed to create a lugar_conexion.
     */
    data?: Prisma.XOR<Prisma.lugar_conexionCreateInput, Prisma.lugar_conexionUncheckedCreateInput>;
};
/**
 * lugar_conexion createMany
 */
export type lugar_conexionCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many lugar_conexions.
     */
    data: Prisma.lugar_conexionCreateManyInput | Prisma.lugar_conexionCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * lugar_conexion createManyAndReturn
 */
export type lugar_conexionCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the lugar_conexion
     */
    select?: Prisma.lugar_conexionSelectCreateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the lugar_conexion
     */
    omit?: Prisma.lugar_conexionOmit<ExtArgs> | null;
    /**
     * The data used to create many lugar_conexions.
     */
    data: Prisma.lugar_conexionCreateManyInput | Prisma.lugar_conexionCreateManyInput[];
    skipDuplicates?: boolean;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.lugar_conexionIncludeCreateManyAndReturn<ExtArgs> | null;
};
/**
 * lugar_conexion update
 */
export type lugar_conexionUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the lugar_conexion
     */
    select?: Prisma.lugar_conexionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the lugar_conexion
     */
    omit?: Prisma.lugar_conexionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.lugar_conexionInclude<ExtArgs> | null;
    /**
     * The data needed to update a lugar_conexion.
     */
    data: Prisma.XOR<Prisma.lugar_conexionUpdateInput, Prisma.lugar_conexionUncheckedUpdateInput>;
    /**
     * Choose, which lugar_conexion to update.
     */
    where: Prisma.lugar_conexionWhereUniqueInput;
};
/**
 * lugar_conexion updateMany
 */
export type lugar_conexionUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update lugar_conexions.
     */
    data: Prisma.XOR<Prisma.lugar_conexionUpdateManyMutationInput, Prisma.lugar_conexionUncheckedUpdateManyInput>;
    /**
     * Filter which lugar_conexions to update
     */
    where?: Prisma.lugar_conexionWhereInput;
    /**
     * Limit how many lugar_conexions to update.
     */
    limit?: number;
};
/**
 * lugar_conexion updateManyAndReturn
 */
export type lugar_conexionUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the lugar_conexion
     */
    select?: Prisma.lugar_conexionSelectUpdateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the lugar_conexion
     */
    omit?: Prisma.lugar_conexionOmit<ExtArgs> | null;
    /**
     * The data used to update lugar_conexions.
     */
    data: Prisma.XOR<Prisma.lugar_conexionUpdateManyMutationInput, Prisma.lugar_conexionUncheckedUpdateManyInput>;
    /**
     * Filter which lugar_conexions to update
     */
    where?: Prisma.lugar_conexionWhereInput;
    /**
     * Limit how many lugar_conexions to update.
     */
    limit?: number;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.lugar_conexionIncludeUpdateManyAndReturn<ExtArgs> | null;
};
/**
 * lugar_conexion upsert
 */
export type lugar_conexionUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the lugar_conexion
     */
    select?: Prisma.lugar_conexionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the lugar_conexion
     */
    omit?: Prisma.lugar_conexionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.lugar_conexionInclude<ExtArgs> | null;
    /**
     * The filter to search for the lugar_conexion to update in case it exists.
     */
    where: Prisma.lugar_conexionWhereUniqueInput;
    /**
     * In case the lugar_conexion found by the `where` argument doesn't exist, create a new lugar_conexion with this data.
     */
    create: Prisma.XOR<Prisma.lugar_conexionCreateInput, Prisma.lugar_conexionUncheckedCreateInput>;
    /**
     * In case the lugar_conexion was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.lugar_conexionUpdateInput, Prisma.lugar_conexionUncheckedUpdateInput>;
};
/**
 * lugar_conexion delete
 */
export type lugar_conexionDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the lugar_conexion
     */
    select?: Prisma.lugar_conexionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the lugar_conexion
     */
    omit?: Prisma.lugar_conexionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.lugar_conexionInclude<ExtArgs> | null;
    /**
     * Filter which lugar_conexion to delete.
     */
    where: Prisma.lugar_conexionWhereUniqueInput;
};
/**
 * lugar_conexion deleteMany
 */
export type lugar_conexionDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which lugar_conexions to delete
     */
    where?: Prisma.lugar_conexionWhereInput;
    /**
     * Limit how many lugar_conexions to delete.
     */
    limit?: number;
};
/**
 * lugar_conexion.eps
 */
export type lugar_conexion$epsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * lugar_conexion.conexiones
 */
export type lugar_conexion$conexionesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * lugar_conexion without action
 */
export type lugar_conexionDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the lugar_conexion
     */
    select?: Prisma.lugar_conexionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the lugar_conexion
     */
    omit?: Prisma.lugar_conexionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.lugar_conexionInclude<ExtArgs> | null;
};
export {};
//# sourceMappingURL=lugar_conexion.d.ts.map