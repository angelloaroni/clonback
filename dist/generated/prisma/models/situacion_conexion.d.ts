import type * as runtime from "@prisma/client/runtime/library";
import type * as Prisma from "../internal/prismaNamespace.js";
/**
 * Model situacion_conexion
 *
 */
export type situacion_conexionModel = runtime.Types.Result.DefaultSelection<Prisma.$situacion_conexionPayload>;
export type AggregateSituacion_conexion = {
    _count: Situacion_conexionCountAggregateOutputType | null;
    _avg: Situacion_conexionAvgAggregateOutputType | null;
    _sum: Situacion_conexionSumAggregateOutputType | null;
    _min: Situacion_conexionMinAggregateOutputType | null;
    _max: Situacion_conexionMaxAggregateOutputType | null;
};
export type Situacion_conexionAvgAggregateOutputType = {
    id_Sconexion: number | null;
    id_eps: number | null;
};
export type Situacion_conexionSumAggregateOutputType = {
    id_Sconexion: number | null;
    id_eps: number | null;
};
export type Situacion_conexionMinAggregateOutputType = {
    id_Sconexion: number | null;
    nombre_Sconexion: string | null;
    evidencia_Sconexion: string | null;
    id_eps: number | null;
};
export type Situacion_conexionMaxAggregateOutputType = {
    id_Sconexion: number | null;
    nombre_Sconexion: string | null;
    evidencia_Sconexion: string | null;
    id_eps: number | null;
};
export type Situacion_conexionCountAggregateOutputType = {
    id_Sconexion: number;
    nombre_Sconexion: number;
    evidencia_Sconexion: number;
    id_eps: number;
    _all: number;
};
export type Situacion_conexionAvgAggregateInputType = {
    id_Sconexion?: true;
    id_eps?: true;
};
export type Situacion_conexionSumAggregateInputType = {
    id_Sconexion?: true;
    id_eps?: true;
};
export type Situacion_conexionMinAggregateInputType = {
    id_Sconexion?: true;
    nombre_Sconexion?: true;
    evidencia_Sconexion?: true;
    id_eps?: true;
};
export type Situacion_conexionMaxAggregateInputType = {
    id_Sconexion?: true;
    nombre_Sconexion?: true;
    evidencia_Sconexion?: true;
    id_eps?: true;
};
export type Situacion_conexionCountAggregateInputType = {
    id_Sconexion?: true;
    nombre_Sconexion?: true;
    evidencia_Sconexion?: true;
    id_eps?: true;
    _all?: true;
};
export type Situacion_conexionAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which situacion_conexion to aggregate.
     */
    where?: Prisma.situacion_conexionWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of situacion_conexions to fetch.
     */
    orderBy?: Prisma.situacion_conexionOrderByWithRelationInput | Prisma.situacion_conexionOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.situacion_conexionWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` situacion_conexions from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` situacion_conexions.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned situacion_conexions
    **/
    _count?: true | Situacion_conexionCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
    **/
    _avg?: Situacion_conexionAvgAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
    **/
    _sum?: Situacion_conexionSumAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: Situacion_conexionMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: Situacion_conexionMaxAggregateInputType;
};
export type GetSituacion_conexionAggregateType<T extends Situacion_conexionAggregateArgs> = {
    [P in keyof T & keyof AggregateSituacion_conexion]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateSituacion_conexion[P]> : Prisma.GetScalarType<T[P], AggregateSituacion_conexion[P]>;
};
export type situacion_conexionGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.situacion_conexionWhereInput;
    orderBy?: Prisma.situacion_conexionOrderByWithAggregationInput | Prisma.situacion_conexionOrderByWithAggregationInput[];
    by: Prisma.Situacion_conexionScalarFieldEnum[] | Prisma.Situacion_conexionScalarFieldEnum;
    having?: Prisma.situacion_conexionScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: Situacion_conexionCountAggregateInputType | true;
    _avg?: Situacion_conexionAvgAggregateInputType;
    _sum?: Situacion_conexionSumAggregateInputType;
    _min?: Situacion_conexionMinAggregateInputType;
    _max?: Situacion_conexionMaxAggregateInputType;
};
export type Situacion_conexionGroupByOutputType = {
    id_Sconexion: number;
    nombre_Sconexion: string | null;
    evidencia_Sconexion: string | null;
    id_eps: number | null;
    _count: Situacion_conexionCountAggregateOutputType | null;
    _avg: Situacion_conexionAvgAggregateOutputType | null;
    _sum: Situacion_conexionSumAggregateOutputType | null;
    _min: Situacion_conexionMinAggregateOutputType | null;
    _max: Situacion_conexionMaxAggregateOutputType | null;
};
type GetSituacion_conexionGroupByPayload<T extends situacion_conexionGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<Situacion_conexionGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof Situacion_conexionGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], Situacion_conexionGroupByOutputType[P]> : Prisma.GetScalarType<T[P], Situacion_conexionGroupByOutputType[P]>;
}>>;
export type situacion_conexionWhereInput = {
    AND?: Prisma.situacion_conexionWhereInput | Prisma.situacion_conexionWhereInput[];
    OR?: Prisma.situacion_conexionWhereInput[];
    NOT?: Prisma.situacion_conexionWhereInput | Prisma.situacion_conexionWhereInput[];
    id_Sconexion?: Prisma.IntFilter<"situacion_conexion"> | number;
    nombre_Sconexion?: Prisma.StringNullableFilter<"situacion_conexion"> | string | null;
    evidencia_Sconexion?: Prisma.StringNullableFilter<"situacion_conexion"> | string | null;
    id_eps?: Prisma.IntNullableFilter<"situacion_conexion"> | number | null;
    eps?: Prisma.XOR<Prisma.EpsNullableScalarRelationFilter, Prisma.epsWhereInput> | null;
    conexiones?: Prisma.Conexion_agua_predioListRelationFilter;
};
export type situacion_conexionOrderByWithRelationInput = {
    id_Sconexion?: Prisma.SortOrder;
    nombre_Sconexion?: Prisma.SortOrderInput | Prisma.SortOrder;
    evidencia_Sconexion?: Prisma.SortOrderInput | Prisma.SortOrder;
    id_eps?: Prisma.SortOrderInput | Prisma.SortOrder;
    eps?: Prisma.epsOrderByWithRelationInput;
    conexiones?: Prisma.conexion_agua_predioOrderByRelationAggregateInput;
};
export type situacion_conexionWhereUniqueInput = Prisma.AtLeast<{
    id_Sconexion?: number;
    AND?: Prisma.situacion_conexionWhereInput | Prisma.situacion_conexionWhereInput[];
    OR?: Prisma.situacion_conexionWhereInput[];
    NOT?: Prisma.situacion_conexionWhereInput | Prisma.situacion_conexionWhereInput[];
    nombre_Sconexion?: Prisma.StringNullableFilter<"situacion_conexion"> | string | null;
    evidencia_Sconexion?: Prisma.StringNullableFilter<"situacion_conexion"> | string | null;
    id_eps?: Prisma.IntNullableFilter<"situacion_conexion"> | number | null;
    eps?: Prisma.XOR<Prisma.EpsNullableScalarRelationFilter, Prisma.epsWhereInput> | null;
    conexiones?: Prisma.Conexion_agua_predioListRelationFilter;
}, "id_Sconexion">;
export type situacion_conexionOrderByWithAggregationInput = {
    id_Sconexion?: Prisma.SortOrder;
    nombre_Sconexion?: Prisma.SortOrderInput | Prisma.SortOrder;
    evidencia_Sconexion?: Prisma.SortOrderInput | Prisma.SortOrder;
    id_eps?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.situacion_conexionCountOrderByAggregateInput;
    _avg?: Prisma.situacion_conexionAvgOrderByAggregateInput;
    _max?: Prisma.situacion_conexionMaxOrderByAggregateInput;
    _min?: Prisma.situacion_conexionMinOrderByAggregateInput;
    _sum?: Prisma.situacion_conexionSumOrderByAggregateInput;
};
export type situacion_conexionScalarWhereWithAggregatesInput = {
    AND?: Prisma.situacion_conexionScalarWhereWithAggregatesInput | Prisma.situacion_conexionScalarWhereWithAggregatesInput[];
    OR?: Prisma.situacion_conexionScalarWhereWithAggregatesInput[];
    NOT?: Prisma.situacion_conexionScalarWhereWithAggregatesInput | Prisma.situacion_conexionScalarWhereWithAggregatesInput[];
    id_Sconexion?: Prisma.IntWithAggregatesFilter<"situacion_conexion"> | number;
    nombre_Sconexion?: Prisma.StringNullableWithAggregatesFilter<"situacion_conexion"> | string | null;
    evidencia_Sconexion?: Prisma.StringNullableWithAggregatesFilter<"situacion_conexion"> | string | null;
    id_eps?: Prisma.IntNullableWithAggregatesFilter<"situacion_conexion"> | number | null;
};
export type situacion_conexionCreateInput = {
    nombre_Sconexion?: string | null;
    evidencia_Sconexion?: string | null;
    eps?: Prisma.epsCreateNestedOneWithoutSituacionConexionsInput;
    conexiones?: Prisma.conexion_agua_predioCreateNestedManyWithoutSituacionInput;
};
export type situacion_conexionUncheckedCreateInput = {
    id_Sconexion?: number;
    nombre_Sconexion?: string | null;
    evidencia_Sconexion?: string | null;
    id_eps?: number | null;
    conexiones?: Prisma.conexion_agua_predioUncheckedCreateNestedManyWithoutSituacionInput;
};
export type situacion_conexionUpdateInput = {
    nombre_Sconexion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    evidencia_Sconexion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    eps?: Prisma.epsUpdateOneWithoutSituacionConexionsNestedInput;
    conexiones?: Prisma.conexion_agua_predioUpdateManyWithoutSituacionNestedInput;
};
export type situacion_conexionUncheckedUpdateInput = {
    id_Sconexion?: Prisma.IntFieldUpdateOperationsInput | number;
    nombre_Sconexion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    evidencia_Sconexion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    conexiones?: Prisma.conexion_agua_predioUncheckedUpdateManyWithoutSituacionNestedInput;
};
export type situacion_conexionCreateManyInput = {
    id_Sconexion?: number;
    nombre_Sconexion?: string | null;
    evidencia_Sconexion?: string | null;
    id_eps?: number | null;
};
export type situacion_conexionUpdateManyMutationInput = {
    nombre_Sconexion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    evidencia_Sconexion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type situacion_conexionUncheckedUpdateManyInput = {
    id_Sconexion?: Prisma.IntFieldUpdateOperationsInput | number;
    nombre_Sconexion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    evidencia_Sconexion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type Situacion_conexionListRelationFilter = {
    every?: Prisma.situacion_conexionWhereInput;
    some?: Prisma.situacion_conexionWhereInput;
    none?: Prisma.situacion_conexionWhereInput;
};
export type situacion_conexionOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type situacion_conexionCountOrderByAggregateInput = {
    id_Sconexion?: Prisma.SortOrder;
    nombre_Sconexion?: Prisma.SortOrder;
    evidencia_Sconexion?: Prisma.SortOrder;
    id_eps?: Prisma.SortOrder;
};
export type situacion_conexionAvgOrderByAggregateInput = {
    id_Sconexion?: Prisma.SortOrder;
    id_eps?: Prisma.SortOrder;
};
export type situacion_conexionMaxOrderByAggregateInput = {
    id_Sconexion?: Prisma.SortOrder;
    nombre_Sconexion?: Prisma.SortOrder;
    evidencia_Sconexion?: Prisma.SortOrder;
    id_eps?: Prisma.SortOrder;
};
export type situacion_conexionMinOrderByAggregateInput = {
    id_Sconexion?: Prisma.SortOrder;
    nombre_Sconexion?: Prisma.SortOrder;
    evidencia_Sconexion?: Prisma.SortOrder;
    id_eps?: Prisma.SortOrder;
};
export type situacion_conexionSumOrderByAggregateInput = {
    id_Sconexion?: Prisma.SortOrder;
    id_eps?: Prisma.SortOrder;
};
export type Situacion_conexionNullableScalarRelationFilter = {
    is?: Prisma.situacion_conexionWhereInput | null;
    isNot?: Prisma.situacion_conexionWhereInput | null;
};
export type situacion_conexionCreateNestedManyWithoutEpsInput = {
    create?: Prisma.XOR<Prisma.situacion_conexionCreateWithoutEpsInput, Prisma.situacion_conexionUncheckedCreateWithoutEpsInput> | Prisma.situacion_conexionCreateWithoutEpsInput[] | Prisma.situacion_conexionUncheckedCreateWithoutEpsInput[];
    connectOrCreate?: Prisma.situacion_conexionCreateOrConnectWithoutEpsInput | Prisma.situacion_conexionCreateOrConnectWithoutEpsInput[];
    createMany?: Prisma.situacion_conexionCreateManyEpsInputEnvelope;
    connect?: Prisma.situacion_conexionWhereUniqueInput | Prisma.situacion_conexionWhereUniqueInput[];
};
export type situacion_conexionUncheckedCreateNestedManyWithoutEpsInput = {
    create?: Prisma.XOR<Prisma.situacion_conexionCreateWithoutEpsInput, Prisma.situacion_conexionUncheckedCreateWithoutEpsInput> | Prisma.situacion_conexionCreateWithoutEpsInput[] | Prisma.situacion_conexionUncheckedCreateWithoutEpsInput[];
    connectOrCreate?: Prisma.situacion_conexionCreateOrConnectWithoutEpsInput | Prisma.situacion_conexionCreateOrConnectWithoutEpsInput[];
    createMany?: Prisma.situacion_conexionCreateManyEpsInputEnvelope;
    connect?: Prisma.situacion_conexionWhereUniqueInput | Prisma.situacion_conexionWhereUniqueInput[];
};
export type situacion_conexionUpdateManyWithoutEpsNestedInput = {
    create?: Prisma.XOR<Prisma.situacion_conexionCreateWithoutEpsInput, Prisma.situacion_conexionUncheckedCreateWithoutEpsInput> | Prisma.situacion_conexionCreateWithoutEpsInput[] | Prisma.situacion_conexionUncheckedCreateWithoutEpsInput[];
    connectOrCreate?: Prisma.situacion_conexionCreateOrConnectWithoutEpsInput | Prisma.situacion_conexionCreateOrConnectWithoutEpsInput[];
    upsert?: Prisma.situacion_conexionUpsertWithWhereUniqueWithoutEpsInput | Prisma.situacion_conexionUpsertWithWhereUniqueWithoutEpsInput[];
    createMany?: Prisma.situacion_conexionCreateManyEpsInputEnvelope;
    set?: Prisma.situacion_conexionWhereUniqueInput | Prisma.situacion_conexionWhereUniqueInput[];
    disconnect?: Prisma.situacion_conexionWhereUniqueInput | Prisma.situacion_conexionWhereUniqueInput[];
    delete?: Prisma.situacion_conexionWhereUniqueInput | Prisma.situacion_conexionWhereUniqueInput[];
    connect?: Prisma.situacion_conexionWhereUniqueInput | Prisma.situacion_conexionWhereUniqueInput[];
    update?: Prisma.situacion_conexionUpdateWithWhereUniqueWithoutEpsInput | Prisma.situacion_conexionUpdateWithWhereUniqueWithoutEpsInput[];
    updateMany?: Prisma.situacion_conexionUpdateManyWithWhereWithoutEpsInput | Prisma.situacion_conexionUpdateManyWithWhereWithoutEpsInput[];
    deleteMany?: Prisma.situacion_conexionScalarWhereInput | Prisma.situacion_conexionScalarWhereInput[];
};
export type situacion_conexionUncheckedUpdateManyWithoutEpsNestedInput = {
    create?: Prisma.XOR<Prisma.situacion_conexionCreateWithoutEpsInput, Prisma.situacion_conexionUncheckedCreateWithoutEpsInput> | Prisma.situacion_conexionCreateWithoutEpsInput[] | Prisma.situacion_conexionUncheckedCreateWithoutEpsInput[];
    connectOrCreate?: Prisma.situacion_conexionCreateOrConnectWithoutEpsInput | Prisma.situacion_conexionCreateOrConnectWithoutEpsInput[];
    upsert?: Prisma.situacion_conexionUpsertWithWhereUniqueWithoutEpsInput | Prisma.situacion_conexionUpsertWithWhereUniqueWithoutEpsInput[];
    createMany?: Prisma.situacion_conexionCreateManyEpsInputEnvelope;
    set?: Prisma.situacion_conexionWhereUniqueInput | Prisma.situacion_conexionWhereUniqueInput[];
    disconnect?: Prisma.situacion_conexionWhereUniqueInput | Prisma.situacion_conexionWhereUniqueInput[];
    delete?: Prisma.situacion_conexionWhereUniqueInput | Prisma.situacion_conexionWhereUniqueInput[];
    connect?: Prisma.situacion_conexionWhereUniqueInput | Prisma.situacion_conexionWhereUniqueInput[];
    update?: Prisma.situacion_conexionUpdateWithWhereUniqueWithoutEpsInput | Prisma.situacion_conexionUpdateWithWhereUniqueWithoutEpsInput[];
    updateMany?: Prisma.situacion_conexionUpdateManyWithWhereWithoutEpsInput | Prisma.situacion_conexionUpdateManyWithWhereWithoutEpsInput[];
    deleteMany?: Prisma.situacion_conexionScalarWhereInput | Prisma.situacion_conexionScalarWhereInput[];
};
export type situacion_conexionCreateNestedOneWithoutConexionesInput = {
    create?: Prisma.XOR<Prisma.situacion_conexionCreateWithoutConexionesInput, Prisma.situacion_conexionUncheckedCreateWithoutConexionesInput>;
    connectOrCreate?: Prisma.situacion_conexionCreateOrConnectWithoutConexionesInput;
    connect?: Prisma.situacion_conexionWhereUniqueInput;
};
export type situacion_conexionUpdateOneWithoutConexionesNestedInput = {
    create?: Prisma.XOR<Prisma.situacion_conexionCreateWithoutConexionesInput, Prisma.situacion_conexionUncheckedCreateWithoutConexionesInput>;
    connectOrCreate?: Prisma.situacion_conexionCreateOrConnectWithoutConexionesInput;
    upsert?: Prisma.situacion_conexionUpsertWithoutConexionesInput;
    disconnect?: Prisma.situacion_conexionWhereInput | boolean;
    delete?: Prisma.situacion_conexionWhereInput | boolean;
    connect?: Prisma.situacion_conexionWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.situacion_conexionUpdateToOneWithWhereWithoutConexionesInput, Prisma.situacion_conexionUpdateWithoutConexionesInput>, Prisma.situacion_conexionUncheckedUpdateWithoutConexionesInput>;
};
export type situacion_conexionCreateWithoutEpsInput = {
    nombre_Sconexion?: string | null;
    evidencia_Sconexion?: string | null;
    conexiones?: Prisma.conexion_agua_predioCreateNestedManyWithoutSituacionInput;
};
export type situacion_conexionUncheckedCreateWithoutEpsInput = {
    id_Sconexion?: number;
    nombre_Sconexion?: string | null;
    evidencia_Sconexion?: string | null;
    conexiones?: Prisma.conexion_agua_predioUncheckedCreateNestedManyWithoutSituacionInput;
};
export type situacion_conexionCreateOrConnectWithoutEpsInput = {
    where: Prisma.situacion_conexionWhereUniqueInput;
    create: Prisma.XOR<Prisma.situacion_conexionCreateWithoutEpsInput, Prisma.situacion_conexionUncheckedCreateWithoutEpsInput>;
};
export type situacion_conexionCreateManyEpsInputEnvelope = {
    data: Prisma.situacion_conexionCreateManyEpsInput | Prisma.situacion_conexionCreateManyEpsInput[];
    skipDuplicates?: boolean;
};
export type situacion_conexionUpsertWithWhereUniqueWithoutEpsInput = {
    where: Prisma.situacion_conexionWhereUniqueInput;
    update: Prisma.XOR<Prisma.situacion_conexionUpdateWithoutEpsInput, Prisma.situacion_conexionUncheckedUpdateWithoutEpsInput>;
    create: Prisma.XOR<Prisma.situacion_conexionCreateWithoutEpsInput, Prisma.situacion_conexionUncheckedCreateWithoutEpsInput>;
};
export type situacion_conexionUpdateWithWhereUniqueWithoutEpsInput = {
    where: Prisma.situacion_conexionWhereUniqueInput;
    data: Prisma.XOR<Prisma.situacion_conexionUpdateWithoutEpsInput, Prisma.situacion_conexionUncheckedUpdateWithoutEpsInput>;
};
export type situacion_conexionUpdateManyWithWhereWithoutEpsInput = {
    where: Prisma.situacion_conexionScalarWhereInput;
    data: Prisma.XOR<Prisma.situacion_conexionUpdateManyMutationInput, Prisma.situacion_conexionUncheckedUpdateManyWithoutEpsInput>;
};
export type situacion_conexionScalarWhereInput = {
    AND?: Prisma.situacion_conexionScalarWhereInput | Prisma.situacion_conexionScalarWhereInput[];
    OR?: Prisma.situacion_conexionScalarWhereInput[];
    NOT?: Prisma.situacion_conexionScalarWhereInput | Prisma.situacion_conexionScalarWhereInput[];
    id_Sconexion?: Prisma.IntFilter<"situacion_conexion"> | number;
    nombre_Sconexion?: Prisma.StringNullableFilter<"situacion_conexion"> | string | null;
    evidencia_Sconexion?: Prisma.StringNullableFilter<"situacion_conexion"> | string | null;
    id_eps?: Prisma.IntNullableFilter<"situacion_conexion"> | number | null;
};
export type situacion_conexionCreateWithoutConexionesInput = {
    nombre_Sconexion?: string | null;
    evidencia_Sconexion?: string | null;
    eps?: Prisma.epsCreateNestedOneWithoutSituacionConexionsInput;
};
export type situacion_conexionUncheckedCreateWithoutConexionesInput = {
    id_Sconexion?: number;
    nombre_Sconexion?: string | null;
    evidencia_Sconexion?: string | null;
    id_eps?: number | null;
};
export type situacion_conexionCreateOrConnectWithoutConexionesInput = {
    where: Prisma.situacion_conexionWhereUniqueInput;
    create: Prisma.XOR<Prisma.situacion_conexionCreateWithoutConexionesInput, Prisma.situacion_conexionUncheckedCreateWithoutConexionesInput>;
};
export type situacion_conexionUpsertWithoutConexionesInput = {
    update: Prisma.XOR<Prisma.situacion_conexionUpdateWithoutConexionesInput, Prisma.situacion_conexionUncheckedUpdateWithoutConexionesInput>;
    create: Prisma.XOR<Prisma.situacion_conexionCreateWithoutConexionesInput, Prisma.situacion_conexionUncheckedCreateWithoutConexionesInput>;
    where?: Prisma.situacion_conexionWhereInput;
};
export type situacion_conexionUpdateToOneWithWhereWithoutConexionesInput = {
    where?: Prisma.situacion_conexionWhereInput;
    data: Prisma.XOR<Prisma.situacion_conexionUpdateWithoutConexionesInput, Prisma.situacion_conexionUncheckedUpdateWithoutConexionesInput>;
};
export type situacion_conexionUpdateWithoutConexionesInput = {
    nombre_Sconexion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    evidencia_Sconexion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    eps?: Prisma.epsUpdateOneWithoutSituacionConexionsNestedInput;
};
export type situacion_conexionUncheckedUpdateWithoutConexionesInput = {
    id_Sconexion?: Prisma.IntFieldUpdateOperationsInput | number;
    nombre_Sconexion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    evidencia_Sconexion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type situacion_conexionCreateManyEpsInput = {
    id_Sconexion?: number;
    nombre_Sconexion?: string | null;
    evidencia_Sconexion?: string | null;
};
export type situacion_conexionUpdateWithoutEpsInput = {
    nombre_Sconexion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    evidencia_Sconexion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    conexiones?: Prisma.conexion_agua_predioUpdateManyWithoutSituacionNestedInput;
};
export type situacion_conexionUncheckedUpdateWithoutEpsInput = {
    id_Sconexion?: Prisma.IntFieldUpdateOperationsInput | number;
    nombre_Sconexion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    evidencia_Sconexion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    conexiones?: Prisma.conexion_agua_predioUncheckedUpdateManyWithoutSituacionNestedInput;
};
export type situacion_conexionUncheckedUpdateManyWithoutEpsInput = {
    id_Sconexion?: Prisma.IntFieldUpdateOperationsInput | number;
    nombre_Sconexion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    evidencia_Sconexion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
/**
 * Count Type Situacion_conexionCountOutputType
 */
export type Situacion_conexionCountOutputType = {
    conexiones: number;
};
export type Situacion_conexionCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    conexiones?: boolean | Situacion_conexionCountOutputTypeCountConexionesArgs;
};
/**
 * Situacion_conexionCountOutputType without action
 */
export type Situacion_conexionCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Situacion_conexionCountOutputType
     */
    select?: Prisma.Situacion_conexionCountOutputTypeSelect<ExtArgs> | null;
};
/**
 * Situacion_conexionCountOutputType without action
 */
export type Situacion_conexionCountOutputTypeCountConexionesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.conexion_agua_predioWhereInput;
};
export type situacion_conexionSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id_Sconexion?: boolean;
    nombre_Sconexion?: boolean;
    evidencia_Sconexion?: boolean;
    id_eps?: boolean;
    eps?: boolean | Prisma.situacion_conexion$epsArgs<ExtArgs>;
    conexiones?: boolean | Prisma.situacion_conexion$conexionesArgs<ExtArgs>;
    _count?: boolean | Prisma.Situacion_conexionCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["situacion_conexion"]>;
export type situacion_conexionSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id_Sconexion?: boolean;
    nombre_Sconexion?: boolean;
    evidencia_Sconexion?: boolean;
    id_eps?: boolean;
    eps?: boolean | Prisma.situacion_conexion$epsArgs<ExtArgs>;
}, ExtArgs["result"]["situacion_conexion"]>;
export type situacion_conexionSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id_Sconexion?: boolean;
    nombre_Sconexion?: boolean;
    evidencia_Sconexion?: boolean;
    id_eps?: boolean;
    eps?: boolean | Prisma.situacion_conexion$epsArgs<ExtArgs>;
}, ExtArgs["result"]["situacion_conexion"]>;
export type situacion_conexionSelectScalar = {
    id_Sconexion?: boolean;
    nombre_Sconexion?: boolean;
    evidencia_Sconexion?: boolean;
    id_eps?: boolean;
};
export type situacion_conexionOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id_Sconexion" | "nombre_Sconexion" | "evidencia_Sconexion" | "id_eps", ExtArgs["result"]["situacion_conexion"]>;
export type situacion_conexionInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    eps?: boolean | Prisma.situacion_conexion$epsArgs<ExtArgs>;
    conexiones?: boolean | Prisma.situacion_conexion$conexionesArgs<ExtArgs>;
    _count?: boolean | Prisma.Situacion_conexionCountOutputTypeDefaultArgs<ExtArgs>;
};
export type situacion_conexionIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    eps?: boolean | Prisma.situacion_conexion$epsArgs<ExtArgs>;
};
export type situacion_conexionIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    eps?: boolean | Prisma.situacion_conexion$epsArgs<ExtArgs>;
};
export type $situacion_conexionPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "situacion_conexion";
    objects: {
        eps: Prisma.$epsPayload<ExtArgs> | null;
        conexiones: Prisma.$conexion_agua_predioPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id_Sconexion: number;
        nombre_Sconexion: string | null;
        evidencia_Sconexion: string | null;
        id_eps: number | null;
    }, ExtArgs["result"]["situacion_conexion"]>;
    composites: {};
};
export type situacion_conexionGetPayload<S extends boolean | null | undefined | situacion_conexionDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$situacion_conexionPayload, S>;
export type situacion_conexionCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<situacion_conexionFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: Situacion_conexionCountAggregateInputType | true;
};
export interface situacion_conexionDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['situacion_conexion'];
        meta: {
            name: 'situacion_conexion';
        };
    };
    /**
     * Find zero or one Situacion_conexion that matches the filter.
     * @param {situacion_conexionFindUniqueArgs} args - Arguments to find a Situacion_conexion
     * @example
     * // Get one Situacion_conexion
     * const situacion_conexion = await prisma.situacion_conexion.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends situacion_conexionFindUniqueArgs>(args: Prisma.SelectSubset<T, situacion_conexionFindUniqueArgs<ExtArgs>>): Prisma.Prisma__situacion_conexionClient<runtime.Types.Result.GetResult<Prisma.$situacion_conexionPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one Situacion_conexion that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {situacion_conexionFindUniqueOrThrowArgs} args - Arguments to find a Situacion_conexion
     * @example
     * // Get one Situacion_conexion
     * const situacion_conexion = await prisma.situacion_conexion.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends situacion_conexionFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, situacion_conexionFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__situacion_conexionClient<runtime.Types.Result.GetResult<Prisma.$situacion_conexionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Situacion_conexion that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {situacion_conexionFindFirstArgs} args - Arguments to find a Situacion_conexion
     * @example
     * // Get one Situacion_conexion
     * const situacion_conexion = await prisma.situacion_conexion.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends situacion_conexionFindFirstArgs>(args?: Prisma.SelectSubset<T, situacion_conexionFindFirstArgs<ExtArgs>>): Prisma.Prisma__situacion_conexionClient<runtime.Types.Result.GetResult<Prisma.$situacion_conexionPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Situacion_conexion that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {situacion_conexionFindFirstOrThrowArgs} args - Arguments to find a Situacion_conexion
     * @example
     * // Get one Situacion_conexion
     * const situacion_conexion = await prisma.situacion_conexion.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends situacion_conexionFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, situacion_conexionFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__situacion_conexionClient<runtime.Types.Result.GetResult<Prisma.$situacion_conexionPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more Situacion_conexions that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {situacion_conexionFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Situacion_conexions
     * const situacion_conexions = await prisma.situacion_conexion.findMany()
     *
     * // Get first 10 Situacion_conexions
     * const situacion_conexions = await prisma.situacion_conexion.findMany({ take: 10 })
     *
     * // Only select the `id_Sconexion`
     * const situacion_conexionWithId_SconexionOnly = await prisma.situacion_conexion.findMany({ select: { id_Sconexion: true } })
     *
     */
    findMany<T extends situacion_conexionFindManyArgs>(args?: Prisma.SelectSubset<T, situacion_conexionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$situacion_conexionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a Situacion_conexion.
     * @param {situacion_conexionCreateArgs} args - Arguments to create a Situacion_conexion.
     * @example
     * // Create one Situacion_conexion
     * const Situacion_conexion = await prisma.situacion_conexion.create({
     *   data: {
     *     // ... data to create a Situacion_conexion
     *   }
     * })
     *
     */
    create<T extends situacion_conexionCreateArgs>(args: Prisma.SelectSubset<T, situacion_conexionCreateArgs<ExtArgs>>): Prisma.Prisma__situacion_conexionClient<runtime.Types.Result.GetResult<Prisma.$situacion_conexionPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many Situacion_conexions.
     * @param {situacion_conexionCreateManyArgs} args - Arguments to create many Situacion_conexions.
     * @example
     * // Create many Situacion_conexions
     * const situacion_conexion = await prisma.situacion_conexion.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends situacion_conexionCreateManyArgs>(args?: Prisma.SelectSubset<T, situacion_conexionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create many Situacion_conexions and returns the data saved in the database.
     * @param {situacion_conexionCreateManyAndReturnArgs} args - Arguments to create many Situacion_conexions.
     * @example
     * // Create many Situacion_conexions
     * const situacion_conexion = await prisma.situacion_conexion.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many Situacion_conexions and only return the `id_Sconexion`
     * const situacion_conexionWithId_SconexionOnly = await prisma.situacion_conexion.createManyAndReturn({
     *   select: { id_Sconexion: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends situacion_conexionCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, situacion_conexionCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$situacion_conexionPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    /**
     * Delete a Situacion_conexion.
     * @param {situacion_conexionDeleteArgs} args - Arguments to delete one Situacion_conexion.
     * @example
     * // Delete one Situacion_conexion
     * const Situacion_conexion = await prisma.situacion_conexion.delete({
     *   where: {
     *     // ... filter to delete one Situacion_conexion
     *   }
     * })
     *
     */
    delete<T extends situacion_conexionDeleteArgs>(args: Prisma.SelectSubset<T, situacion_conexionDeleteArgs<ExtArgs>>): Prisma.Prisma__situacion_conexionClient<runtime.Types.Result.GetResult<Prisma.$situacion_conexionPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one Situacion_conexion.
     * @param {situacion_conexionUpdateArgs} args - Arguments to update one Situacion_conexion.
     * @example
     * // Update one Situacion_conexion
     * const situacion_conexion = await prisma.situacion_conexion.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends situacion_conexionUpdateArgs>(args: Prisma.SelectSubset<T, situacion_conexionUpdateArgs<ExtArgs>>): Prisma.Prisma__situacion_conexionClient<runtime.Types.Result.GetResult<Prisma.$situacion_conexionPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more Situacion_conexions.
     * @param {situacion_conexionDeleteManyArgs} args - Arguments to filter Situacion_conexions to delete.
     * @example
     * // Delete a few Situacion_conexions
     * const { count } = await prisma.situacion_conexion.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends situacion_conexionDeleteManyArgs>(args?: Prisma.SelectSubset<T, situacion_conexionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Situacion_conexions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {situacion_conexionUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Situacion_conexions
     * const situacion_conexion = await prisma.situacion_conexion.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends situacion_conexionUpdateManyArgs>(args: Prisma.SelectSubset<T, situacion_conexionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Situacion_conexions and returns the data updated in the database.
     * @param {situacion_conexionUpdateManyAndReturnArgs} args - Arguments to update many Situacion_conexions.
     * @example
     * // Update many Situacion_conexions
     * const situacion_conexion = await prisma.situacion_conexion.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more Situacion_conexions and only return the `id_Sconexion`
     * const situacion_conexionWithId_SconexionOnly = await prisma.situacion_conexion.updateManyAndReturn({
     *   select: { id_Sconexion: true },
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
    updateManyAndReturn<T extends situacion_conexionUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, situacion_conexionUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$situacion_conexionPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    /**
     * Create or update one Situacion_conexion.
     * @param {situacion_conexionUpsertArgs} args - Arguments to update or create a Situacion_conexion.
     * @example
     * // Update or create a Situacion_conexion
     * const situacion_conexion = await prisma.situacion_conexion.upsert({
     *   create: {
     *     // ... data to create a Situacion_conexion
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Situacion_conexion we want to update
     *   }
     * })
     */
    upsert<T extends situacion_conexionUpsertArgs>(args: Prisma.SelectSubset<T, situacion_conexionUpsertArgs<ExtArgs>>): Prisma.Prisma__situacion_conexionClient<runtime.Types.Result.GetResult<Prisma.$situacion_conexionPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of Situacion_conexions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {situacion_conexionCountArgs} args - Arguments to filter Situacion_conexions to count.
     * @example
     * // Count the number of Situacion_conexions
     * const count = await prisma.situacion_conexion.count({
     *   where: {
     *     // ... the filter for the Situacion_conexions we want to count
     *   }
     * })
    **/
    count<T extends situacion_conexionCountArgs>(args?: Prisma.Subset<T, situacion_conexionCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], Situacion_conexionCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a Situacion_conexion.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Situacion_conexionAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends Situacion_conexionAggregateArgs>(args: Prisma.Subset<T, Situacion_conexionAggregateArgs>): Prisma.PrismaPromise<GetSituacion_conexionAggregateType<T>>;
    /**
     * Group by Situacion_conexion.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {situacion_conexionGroupByArgs} args - Group by arguments.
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
    groupBy<T extends situacion_conexionGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: situacion_conexionGroupByArgs['orderBy'];
    } : {
        orderBy?: situacion_conexionGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, situacion_conexionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSituacion_conexionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the situacion_conexion model
     */
    readonly fields: situacion_conexionFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for situacion_conexion.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__situacion_conexionClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    eps<T extends Prisma.situacion_conexion$epsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.situacion_conexion$epsArgs<ExtArgs>>): Prisma.Prisma__epsClient<runtime.Types.Result.GetResult<Prisma.$epsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    conexiones<T extends Prisma.situacion_conexion$conexionesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.situacion_conexion$conexionesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$conexion_agua_predioPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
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
 * Fields of the situacion_conexion model
 */
export interface situacion_conexionFieldRefs {
    readonly id_Sconexion: Prisma.FieldRef<"situacion_conexion", 'Int'>;
    readonly nombre_Sconexion: Prisma.FieldRef<"situacion_conexion", 'String'>;
    readonly evidencia_Sconexion: Prisma.FieldRef<"situacion_conexion", 'String'>;
    readonly id_eps: Prisma.FieldRef<"situacion_conexion", 'Int'>;
}
/**
 * situacion_conexion findUnique
 */
export type situacion_conexionFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the situacion_conexion
     */
    select?: Prisma.situacion_conexionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the situacion_conexion
     */
    omit?: Prisma.situacion_conexionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.situacion_conexionInclude<ExtArgs> | null;
    /**
     * Filter, which situacion_conexion to fetch.
     */
    where: Prisma.situacion_conexionWhereUniqueInput;
};
/**
 * situacion_conexion findUniqueOrThrow
 */
export type situacion_conexionFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the situacion_conexion
     */
    select?: Prisma.situacion_conexionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the situacion_conexion
     */
    omit?: Prisma.situacion_conexionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.situacion_conexionInclude<ExtArgs> | null;
    /**
     * Filter, which situacion_conexion to fetch.
     */
    where: Prisma.situacion_conexionWhereUniqueInput;
};
/**
 * situacion_conexion findFirst
 */
export type situacion_conexionFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the situacion_conexion
     */
    select?: Prisma.situacion_conexionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the situacion_conexion
     */
    omit?: Prisma.situacion_conexionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.situacion_conexionInclude<ExtArgs> | null;
    /**
     * Filter, which situacion_conexion to fetch.
     */
    where?: Prisma.situacion_conexionWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of situacion_conexions to fetch.
     */
    orderBy?: Prisma.situacion_conexionOrderByWithRelationInput | Prisma.situacion_conexionOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for situacion_conexions.
     */
    cursor?: Prisma.situacion_conexionWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` situacion_conexions from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` situacion_conexions.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of situacion_conexions.
     */
    distinct?: Prisma.Situacion_conexionScalarFieldEnum | Prisma.Situacion_conexionScalarFieldEnum[];
};
/**
 * situacion_conexion findFirstOrThrow
 */
export type situacion_conexionFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the situacion_conexion
     */
    select?: Prisma.situacion_conexionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the situacion_conexion
     */
    omit?: Prisma.situacion_conexionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.situacion_conexionInclude<ExtArgs> | null;
    /**
     * Filter, which situacion_conexion to fetch.
     */
    where?: Prisma.situacion_conexionWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of situacion_conexions to fetch.
     */
    orderBy?: Prisma.situacion_conexionOrderByWithRelationInput | Prisma.situacion_conexionOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for situacion_conexions.
     */
    cursor?: Prisma.situacion_conexionWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` situacion_conexions from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` situacion_conexions.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of situacion_conexions.
     */
    distinct?: Prisma.Situacion_conexionScalarFieldEnum | Prisma.Situacion_conexionScalarFieldEnum[];
};
/**
 * situacion_conexion findMany
 */
export type situacion_conexionFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the situacion_conexion
     */
    select?: Prisma.situacion_conexionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the situacion_conexion
     */
    omit?: Prisma.situacion_conexionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.situacion_conexionInclude<ExtArgs> | null;
    /**
     * Filter, which situacion_conexions to fetch.
     */
    where?: Prisma.situacion_conexionWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of situacion_conexions to fetch.
     */
    orderBy?: Prisma.situacion_conexionOrderByWithRelationInput | Prisma.situacion_conexionOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing situacion_conexions.
     */
    cursor?: Prisma.situacion_conexionWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` situacion_conexions from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` situacion_conexions.
     */
    skip?: number;
    distinct?: Prisma.Situacion_conexionScalarFieldEnum | Prisma.Situacion_conexionScalarFieldEnum[];
};
/**
 * situacion_conexion create
 */
export type situacion_conexionCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the situacion_conexion
     */
    select?: Prisma.situacion_conexionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the situacion_conexion
     */
    omit?: Prisma.situacion_conexionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.situacion_conexionInclude<ExtArgs> | null;
    /**
     * The data needed to create a situacion_conexion.
     */
    data?: Prisma.XOR<Prisma.situacion_conexionCreateInput, Prisma.situacion_conexionUncheckedCreateInput>;
};
/**
 * situacion_conexion createMany
 */
export type situacion_conexionCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many situacion_conexions.
     */
    data: Prisma.situacion_conexionCreateManyInput | Prisma.situacion_conexionCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * situacion_conexion createManyAndReturn
 */
export type situacion_conexionCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the situacion_conexion
     */
    select?: Prisma.situacion_conexionSelectCreateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the situacion_conexion
     */
    omit?: Prisma.situacion_conexionOmit<ExtArgs> | null;
    /**
     * The data used to create many situacion_conexions.
     */
    data: Prisma.situacion_conexionCreateManyInput | Prisma.situacion_conexionCreateManyInput[];
    skipDuplicates?: boolean;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.situacion_conexionIncludeCreateManyAndReturn<ExtArgs> | null;
};
/**
 * situacion_conexion update
 */
export type situacion_conexionUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the situacion_conexion
     */
    select?: Prisma.situacion_conexionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the situacion_conexion
     */
    omit?: Prisma.situacion_conexionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.situacion_conexionInclude<ExtArgs> | null;
    /**
     * The data needed to update a situacion_conexion.
     */
    data: Prisma.XOR<Prisma.situacion_conexionUpdateInput, Prisma.situacion_conexionUncheckedUpdateInput>;
    /**
     * Choose, which situacion_conexion to update.
     */
    where: Prisma.situacion_conexionWhereUniqueInput;
};
/**
 * situacion_conexion updateMany
 */
export type situacion_conexionUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update situacion_conexions.
     */
    data: Prisma.XOR<Prisma.situacion_conexionUpdateManyMutationInput, Prisma.situacion_conexionUncheckedUpdateManyInput>;
    /**
     * Filter which situacion_conexions to update
     */
    where?: Prisma.situacion_conexionWhereInput;
    /**
     * Limit how many situacion_conexions to update.
     */
    limit?: number;
};
/**
 * situacion_conexion updateManyAndReturn
 */
export type situacion_conexionUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the situacion_conexion
     */
    select?: Prisma.situacion_conexionSelectUpdateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the situacion_conexion
     */
    omit?: Prisma.situacion_conexionOmit<ExtArgs> | null;
    /**
     * The data used to update situacion_conexions.
     */
    data: Prisma.XOR<Prisma.situacion_conexionUpdateManyMutationInput, Prisma.situacion_conexionUncheckedUpdateManyInput>;
    /**
     * Filter which situacion_conexions to update
     */
    where?: Prisma.situacion_conexionWhereInput;
    /**
     * Limit how many situacion_conexions to update.
     */
    limit?: number;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.situacion_conexionIncludeUpdateManyAndReturn<ExtArgs> | null;
};
/**
 * situacion_conexion upsert
 */
export type situacion_conexionUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the situacion_conexion
     */
    select?: Prisma.situacion_conexionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the situacion_conexion
     */
    omit?: Prisma.situacion_conexionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.situacion_conexionInclude<ExtArgs> | null;
    /**
     * The filter to search for the situacion_conexion to update in case it exists.
     */
    where: Prisma.situacion_conexionWhereUniqueInput;
    /**
     * In case the situacion_conexion found by the `where` argument doesn't exist, create a new situacion_conexion with this data.
     */
    create: Prisma.XOR<Prisma.situacion_conexionCreateInput, Prisma.situacion_conexionUncheckedCreateInput>;
    /**
     * In case the situacion_conexion was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.situacion_conexionUpdateInput, Prisma.situacion_conexionUncheckedUpdateInput>;
};
/**
 * situacion_conexion delete
 */
export type situacion_conexionDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the situacion_conexion
     */
    select?: Prisma.situacion_conexionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the situacion_conexion
     */
    omit?: Prisma.situacion_conexionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.situacion_conexionInclude<ExtArgs> | null;
    /**
     * Filter which situacion_conexion to delete.
     */
    where: Prisma.situacion_conexionWhereUniqueInput;
};
/**
 * situacion_conexion deleteMany
 */
export type situacion_conexionDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which situacion_conexions to delete
     */
    where?: Prisma.situacion_conexionWhereInput;
    /**
     * Limit how many situacion_conexions to delete.
     */
    limit?: number;
};
/**
 * situacion_conexion.eps
 */
export type situacion_conexion$epsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * situacion_conexion.conexiones
 */
export type situacion_conexion$conexionesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * situacion_conexion without action
 */
export type situacion_conexionDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the situacion_conexion
     */
    select?: Prisma.situacion_conexionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the situacion_conexion
     */
    omit?: Prisma.situacion_conexionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.situacion_conexionInclude<ExtArgs> | null;
};
export {};
//# sourceMappingURL=situacion_conexion.d.ts.map