import type * as runtime from "@prisma/client/runtime/library";
import type * as Prisma from "../internal/prismaNamespace.js";
/**
 * Model estado_caja_desague
 *
 */
export type estado_caja_desagueModel = runtime.Types.Result.DefaultSelection<Prisma.$estado_caja_desaguePayload>;
export type AggregateEstado_caja_desague = {
    _count: Estado_caja_desagueCountAggregateOutputType | null;
    _avg: Estado_caja_desagueAvgAggregateOutputType | null;
    _sum: Estado_caja_desagueSumAggregateOutputType | null;
    _min: Estado_caja_desagueMinAggregateOutputType | null;
    _max: Estado_caja_desagueMaxAggregateOutputType | null;
};
export type Estado_caja_desagueAvgAggregateOutputType = {
    id_Cdesague: number | null;
    id_eps: number | null;
};
export type Estado_caja_desagueSumAggregateOutputType = {
    id_Cdesague: number | null;
    id_eps: number | null;
};
export type Estado_caja_desagueMinAggregateOutputType = {
    id_Cdesague: number | null;
    nombre_Cdesague: string | null;
    evidencia_Cdesague: string | null;
    id_eps: number | null;
};
export type Estado_caja_desagueMaxAggregateOutputType = {
    id_Cdesague: number | null;
    nombre_Cdesague: string | null;
    evidencia_Cdesague: string | null;
    id_eps: number | null;
};
export type Estado_caja_desagueCountAggregateOutputType = {
    id_Cdesague: number;
    nombre_Cdesague: number;
    evidencia_Cdesague: number;
    id_eps: number;
    _all: number;
};
export type Estado_caja_desagueAvgAggregateInputType = {
    id_Cdesague?: true;
    id_eps?: true;
};
export type Estado_caja_desagueSumAggregateInputType = {
    id_Cdesague?: true;
    id_eps?: true;
};
export type Estado_caja_desagueMinAggregateInputType = {
    id_Cdesague?: true;
    nombre_Cdesague?: true;
    evidencia_Cdesague?: true;
    id_eps?: true;
};
export type Estado_caja_desagueMaxAggregateInputType = {
    id_Cdesague?: true;
    nombre_Cdesague?: true;
    evidencia_Cdesague?: true;
    id_eps?: true;
};
export type Estado_caja_desagueCountAggregateInputType = {
    id_Cdesague?: true;
    nombre_Cdesague?: true;
    evidencia_Cdesague?: true;
    id_eps?: true;
    _all?: true;
};
export type Estado_caja_desagueAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which estado_caja_desague to aggregate.
     */
    where?: Prisma.estado_caja_desagueWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of estado_caja_desagues to fetch.
     */
    orderBy?: Prisma.estado_caja_desagueOrderByWithRelationInput | Prisma.estado_caja_desagueOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.estado_caja_desagueWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` estado_caja_desagues from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` estado_caja_desagues.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned estado_caja_desagues
    **/
    _count?: true | Estado_caja_desagueCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
    **/
    _avg?: Estado_caja_desagueAvgAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
    **/
    _sum?: Estado_caja_desagueSumAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: Estado_caja_desagueMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: Estado_caja_desagueMaxAggregateInputType;
};
export type GetEstado_caja_desagueAggregateType<T extends Estado_caja_desagueAggregateArgs> = {
    [P in keyof T & keyof AggregateEstado_caja_desague]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateEstado_caja_desague[P]> : Prisma.GetScalarType<T[P], AggregateEstado_caja_desague[P]>;
};
export type estado_caja_desagueGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.estado_caja_desagueWhereInput;
    orderBy?: Prisma.estado_caja_desagueOrderByWithAggregationInput | Prisma.estado_caja_desagueOrderByWithAggregationInput[];
    by: Prisma.Estado_caja_desagueScalarFieldEnum[] | Prisma.Estado_caja_desagueScalarFieldEnum;
    having?: Prisma.estado_caja_desagueScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: Estado_caja_desagueCountAggregateInputType | true;
    _avg?: Estado_caja_desagueAvgAggregateInputType;
    _sum?: Estado_caja_desagueSumAggregateInputType;
    _min?: Estado_caja_desagueMinAggregateInputType;
    _max?: Estado_caja_desagueMaxAggregateInputType;
};
export type Estado_caja_desagueGroupByOutputType = {
    id_Cdesague: number;
    nombre_Cdesague: string | null;
    evidencia_Cdesague: string | null;
    id_eps: number | null;
    _count: Estado_caja_desagueCountAggregateOutputType | null;
    _avg: Estado_caja_desagueAvgAggregateOutputType | null;
    _sum: Estado_caja_desagueSumAggregateOutputType | null;
    _min: Estado_caja_desagueMinAggregateOutputType | null;
    _max: Estado_caja_desagueMaxAggregateOutputType | null;
};
type GetEstado_caja_desagueGroupByPayload<T extends estado_caja_desagueGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<Estado_caja_desagueGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof Estado_caja_desagueGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], Estado_caja_desagueGroupByOutputType[P]> : Prisma.GetScalarType<T[P], Estado_caja_desagueGroupByOutputType[P]>;
}>>;
export type estado_caja_desagueWhereInput = {
    AND?: Prisma.estado_caja_desagueWhereInput | Prisma.estado_caja_desagueWhereInput[];
    OR?: Prisma.estado_caja_desagueWhereInput[];
    NOT?: Prisma.estado_caja_desagueWhereInput | Prisma.estado_caja_desagueWhereInput[];
    id_Cdesague?: Prisma.IntFilter<"estado_caja_desague"> | number;
    nombre_Cdesague?: Prisma.StringNullableFilter<"estado_caja_desague"> | string | null;
    evidencia_Cdesague?: Prisma.StringNullableFilter<"estado_caja_desague"> | string | null;
    id_eps?: Prisma.IntNullableFilter<"estado_caja_desague"> | number | null;
    eps?: Prisma.XOR<Prisma.EpsNullableScalarRelationFilter, Prisma.epsWhereInput> | null;
    inspecciones?: Prisma.Inspeccion_desagueListRelationFilter;
};
export type estado_caja_desagueOrderByWithRelationInput = {
    id_Cdesague?: Prisma.SortOrder;
    nombre_Cdesague?: Prisma.SortOrderInput | Prisma.SortOrder;
    evidencia_Cdesague?: Prisma.SortOrderInput | Prisma.SortOrder;
    id_eps?: Prisma.SortOrderInput | Prisma.SortOrder;
    eps?: Prisma.epsOrderByWithRelationInput;
    inspecciones?: Prisma.inspeccion_desagueOrderByRelationAggregateInput;
};
export type estado_caja_desagueWhereUniqueInput = Prisma.AtLeast<{
    id_Cdesague?: number;
    AND?: Prisma.estado_caja_desagueWhereInput | Prisma.estado_caja_desagueWhereInput[];
    OR?: Prisma.estado_caja_desagueWhereInput[];
    NOT?: Prisma.estado_caja_desagueWhereInput | Prisma.estado_caja_desagueWhereInput[];
    nombre_Cdesague?: Prisma.StringNullableFilter<"estado_caja_desague"> | string | null;
    evidencia_Cdesague?: Prisma.StringNullableFilter<"estado_caja_desague"> | string | null;
    id_eps?: Prisma.IntNullableFilter<"estado_caja_desague"> | number | null;
    eps?: Prisma.XOR<Prisma.EpsNullableScalarRelationFilter, Prisma.epsWhereInput> | null;
    inspecciones?: Prisma.Inspeccion_desagueListRelationFilter;
}, "id_Cdesague">;
export type estado_caja_desagueOrderByWithAggregationInput = {
    id_Cdesague?: Prisma.SortOrder;
    nombre_Cdesague?: Prisma.SortOrderInput | Prisma.SortOrder;
    evidencia_Cdesague?: Prisma.SortOrderInput | Prisma.SortOrder;
    id_eps?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.estado_caja_desagueCountOrderByAggregateInput;
    _avg?: Prisma.estado_caja_desagueAvgOrderByAggregateInput;
    _max?: Prisma.estado_caja_desagueMaxOrderByAggregateInput;
    _min?: Prisma.estado_caja_desagueMinOrderByAggregateInput;
    _sum?: Prisma.estado_caja_desagueSumOrderByAggregateInput;
};
export type estado_caja_desagueScalarWhereWithAggregatesInput = {
    AND?: Prisma.estado_caja_desagueScalarWhereWithAggregatesInput | Prisma.estado_caja_desagueScalarWhereWithAggregatesInput[];
    OR?: Prisma.estado_caja_desagueScalarWhereWithAggregatesInput[];
    NOT?: Prisma.estado_caja_desagueScalarWhereWithAggregatesInput | Prisma.estado_caja_desagueScalarWhereWithAggregatesInput[];
    id_Cdesague?: Prisma.IntWithAggregatesFilter<"estado_caja_desague"> | number;
    nombre_Cdesague?: Prisma.StringNullableWithAggregatesFilter<"estado_caja_desague"> | string | null;
    evidencia_Cdesague?: Prisma.StringNullableWithAggregatesFilter<"estado_caja_desague"> | string | null;
    id_eps?: Prisma.IntNullableWithAggregatesFilter<"estado_caja_desague"> | number | null;
};
export type estado_caja_desagueCreateInput = {
    nombre_Cdesague?: string | null;
    evidencia_Cdesague?: string | null;
    eps?: Prisma.epsCreateNestedOneWithoutEstadoCajaDesaguesInput;
    inspecciones?: Prisma.inspeccion_desagueCreateNestedManyWithoutEstadoInput;
};
export type estado_caja_desagueUncheckedCreateInput = {
    id_Cdesague?: number;
    nombre_Cdesague?: string | null;
    evidencia_Cdesague?: string | null;
    id_eps?: number | null;
    inspecciones?: Prisma.inspeccion_desagueUncheckedCreateNestedManyWithoutEstadoInput;
};
export type estado_caja_desagueUpdateInput = {
    nombre_Cdesague?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    evidencia_Cdesague?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    eps?: Prisma.epsUpdateOneWithoutEstadoCajaDesaguesNestedInput;
    inspecciones?: Prisma.inspeccion_desagueUpdateManyWithoutEstadoNestedInput;
};
export type estado_caja_desagueUncheckedUpdateInput = {
    id_Cdesague?: Prisma.IntFieldUpdateOperationsInput | number;
    nombre_Cdesague?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    evidencia_Cdesague?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    inspecciones?: Prisma.inspeccion_desagueUncheckedUpdateManyWithoutEstadoNestedInput;
};
export type estado_caja_desagueCreateManyInput = {
    id_Cdesague?: number;
    nombre_Cdesague?: string | null;
    evidencia_Cdesague?: string | null;
    id_eps?: number | null;
};
export type estado_caja_desagueUpdateManyMutationInput = {
    nombre_Cdesague?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    evidencia_Cdesague?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type estado_caja_desagueUncheckedUpdateManyInput = {
    id_Cdesague?: Prisma.IntFieldUpdateOperationsInput | number;
    nombre_Cdesague?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    evidencia_Cdesague?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type Estado_caja_desagueListRelationFilter = {
    every?: Prisma.estado_caja_desagueWhereInput;
    some?: Prisma.estado_caja_desagueWhereInput;
    none?: Prisma.estado_caja_desagueWhereInput;
};
export type estado_caja_desagueOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type estado_caja_desagueCountOrderByAggregateInput = {
    id_Cdesague?: Prisma.SortOrder;
    nombre_Cdesague?: Prisma.SortOrder;
    evidencia_Cdesague?: Prisma.SortOrder;
    id_eps?: Prisma.SortOrder;
};
export type estado_caja_desagueAvgOrderByAggregateInput = {
    id_Cdesague?: Prisma.SortOrder;
    id_eps?: Prisma.SortOrder;
};
export type estado_caja_desagueMaxOrderByAggregateInput = {
    id_Cdesague?: Prisma.SortOrder;
    nombre_Cdesague?: Prisma.SortOrder;
    evidencia_Cdesague?: Prisma.SortOrder;
    id_eps?: Prisma.SortOrder;
};
export type estado_caja_desagueMinOrderByAggregateInput = {
    id_Cdesague?: Prisma.SortOrder;
    nombre_Cdesague?: Prisma.SortOrder;
    evidencia_Cdesague?: Prisma.SortOrder;
    id_eps?: Prisma.SortOrder;
};
export type estado_caja_desagueSumOrderByAggregateInput = {
    id_Cdesague?: Prisma.SortOrder;
    id_eps?: Prisma.SortOrder;
};
export type Estado_caja_desagueNullableScalarRelationFilter = {
    is?: Prisma.estado_caja_desagueWhereInput | null;
    isNot?: Prisma.estado_caja_desagueWhereInput | null;
};
export type estado_caja_desagueCreateNestedManyWithoutEpsInput = {
    create?: Prisma.XOR<Prisma.estado_caja_desagueCreateWithoutEpsInput, Prisma.estado_caja_desagueUncheckedCreateWithoutEpsInput> | Prisma.estado_caja_desagueCreateWithoutEpsInput[] | Prisma.estado_caja_desagueUncheckedCreateWithoutEpsInput[];
    connectOrCreate?: Prisma.estado_caja_desagueCreateOrConnectWithoutEpsInput | Prisma.estado_caja_desagueCreateOrConnectWithoutEpsInput[];
    createMany?: Prisma.estado_caja_desagueCreateManyEpsInputEnvelope;
    connect?: Prisma.estado_caja_desagueWhereUniqueInput | Prisma.estado_caja_desagueWhereUniqueInput[];
};
export type estado_caja_desagueUncheckedCreateNestedManyWithoutEpsInput = {
    create?: Prisma.XOR<Prisma.estado_caja_desagueCreateWithoutEpsInput, Prisma.estado_caja_desagueUncheckedCreateWithoutEpsInput> | Prisma.estado_caja_desagueCreateWithoutEpsInput[] | Prisma.estado_caja_desagueUncheckedCreateWithoutEpsInput[];
    connectOrCreate?: Prisma.estado_caja_desagueCreateOrConnectWithoutEpsInput | Prisma.estado_caja_desagueCreateOrConnectWithoutEpsInput[];
    createMany?: Prisma.estado_caja_desagueCreateManyEpsInputEnvelope;
    connect?: Prisma.estado_caja_desagueWhereUniqueInput | Prisma.estado_caja_desagueWhereUniqueInput[];
};
export type estado_caja_desagueUpdateManyWithoutEpsNestedInput = {
    create?: Prisma.XOR<Prisma.estado_caja_desagueCreateWithoutEpsInput, Prisma.estado_caja_desagueUncheckedCreateWithoutEpsInput> | Prisma.estado_caja_desagueCreateWithoutEpsInput[] | Prisma.estado_caja_desagueUncheckedCreateWithoutEpsInput[];
    connectOrCreate?: Prisma.estado_caja_desagueCreateOrConnectWithoutEpsInput | Prisma.estado_caja_desagueCreateOrConnectWithoutEpsInput[];
    upsert?: Prisma.estado_caja_desagueUpsertWithWhereUniqueWithoutEpsInput | Prisma.estado_caja_desagueUpsertWithWhereUniqueWithoutEpsInput[];
    createMany?: Prisma.estado_caja_desagueCreateManyEpsInputEnvelope;
    set?: Prisma.estado_caja_desagueWhereUniqueInput | Prisma.estado_caja_desagueWhereUniqueInput[];
    disconnect?: Prisma.estado_caja_desagueWhereUniqueInput | Prisma.estado_caja_desagueWhereUniqueInput[];
    delete?: Prisma.estado_caja_desagueWhereUniqueInput | Prisma.estado_caja_desagueWhereUniqueInput[];
    connect?: Prisma.estado_caja_desagueWhereUniqueInput | Prisma.estado_caja_desagueWhereUniqueInput[];
    update?: Prisma.estado_caja_desagueUpdateWithWhereUniqueWithoutEpsInput | Prisma.estado_caja_desagueUpdateWithWhereUniqueWithoutEpsInput[];
    updateMany?: Prisma.estado_caja_desagueUpdateManyWithWhereWithoutEpsInput | Prisma.estado_caja_desagueUpdateManyWithWhereWithoutEpsInput[];
    deleteMany?: Prisma.estado_caja_desagueScalarWhereInput | Prisma.estado_caja_desagueScalarWhereInput[];
};
export type estado_caja_desagueUncheckedUpdateManyWithoutEpsNestedInput = {
    create?: Prisma.XOR<Prisma.estado_caja_desagueCreateWithoutEpsInput, Prisma.estado_caja_desagueUncheckedCreateWithoutEpsInput> | Prisma.estado_caja_desagueCreateWithoutEpsInput[] | Prisma.estado_caja_desagueUncheckedCreateWithoutEpsInput[];
    connectOrCreate?: Prisma.estado_caja_desagueCreateOrConnectWithoutEpsInput | Prisma.estado_caja_desagueCreateOrConnectWithoutEpsInput[];
    upsert?: Prisma.estado_caja_desagueUpsertWithWhereUniqueWithoutEpsInput | Prisma.estado_caja_desagueUpsertWithWhereUniqueWithoutEpsInput[];
    createMany?: Prisma.estado_caja_desagueCreateManyEpsInputEnvelope;
    set?: Prisma.estado_caja_desagueWhereUniqueInput | Prisma.estado_caja_desagueWhereUniqueInput[];
    disconnect?: Prisma.estado_caja_desagueWhereUniqueInput | Prisma.estado_caja_desagueWhereUniqueInput[];
    delete?: Prisma.estado_caja_desagueWhereUniqueInput | Prisma.estado_caja_desagueWhereUniqueInput[];
    connect?: Prisma.estado_caja_desagueWhereUniqueInput | Prisma.estado_caja_desagueWhereUniqueInput[];
    update?: Prisma.estado_caja_desagueUpdateWithWhereUniqueWithoutEpsInput | Prisma.estado_caja_desagueUpdateWithWhereUniqueWithoutEpsInput[];
    updateMany?: Prisma.estado_caja_desagueUpdateManyWithWhereWithoutEpsInput | Prisma.estado_caja_desagueUpdateManyWithWhereWithoutEpsInput[];
    deleteMany?: Prisma.estado_caja_desagueScalarWhereInput | Prisma.estado_caja_desagueScalarWhereInput[];
};
export type estado_caja_desagueCreateNestedOneWithoutInspeccionesInput = {
    create?: Prisma.XOR<Prisma.estado_caja_desagueCreateWithoutInspeccionesInput, Prisma.estado_caja_desagueUncheckedCreateWithoutInspeccionesInput>;
    connectOrCreate?: Prisma.estado_caja_desagueCreateOrConnectWithoutInspeccionesInput;
    connect?: Prisma.estado_caja_desagueWhereUniqueInput;
};
export type estado_caja_desagueUpdateOneWithoutInspeccionesNestedInput = {
    create?: Prisma.XOR<Prisma.estado_caja_desagueCreateWithoutInspeccionesInput, Prisma.estado_caja_desagueUncheckedCreateWithoutInspeccionesInput>;
    connectOrCreate?: Prisma.estado_caja_desagueCreateOrConnectWithoutInspeccionesInput;
    upsert?: Prisma.estado_caja_desagueUpsertWithoutInspeccionesInput;
    disconnect?: Prisma.estado_caja_desagueWhereInput | boolean;
    delete?: Prisma.estado_caja_desagueWhereInput | boolean;
    connect?: Prisma.estado_caja_desagueWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.estado_caja_desagueUpdateToOneWithWhereWithoutInspeccionesInput, Prisma.estado_caja_desagueUpdateWithoutInspeccionesInput>, Prisma.estado_caja_desagueUncheckedUpdateWithoutInspeccionesInput>;
};
export type estado_caja_desagueCreateWithoutEpsInput = {
    nombre_Cdesague?: string | null;
    evidencia_Cdesague?: string | null;
    inspecciones?: Prisma.inspeccion_desagueCreateNestedManyWithoutEstadoInput;
};
export type estado_caja_desagueUncheckedCreateWithoutEpsInput = {
    id_Cdesague?: number;
    nombre_Cdesague?: string | null;
    evidencia_Cdesague?: string | null;
    inspecciones?: Prisma.inspeccion_desagueUncheckedCreateNestedManyWithoutEstadoInput;
};
export type estado_caja_desagueCreateOrConnectWithoutEpsInput = {
    where: Prisma.estado_caja_desagueWhereUniqueInput;
    create: Prisma.XOR<Prisma.estado_caja_desagueCreateWithoutEpsInput, Prisma.estado_caja_desagueUncheckedCreateWithoutEpsInput>;
};
export type estado_caja_desagueCreateManyEpsInputEnvelope = {
    data: Prisma.estado_caja_desagueCreateManyEpsInput | Prisma.estado_caja_desagueCreateManyEpsInput[];
    skipDuplicates?: boolean;
};
export type estado_caja_desagueUpsertWithWhereUniqueWithoutEpsInput = {
    where: Prisma.estado_caja_desagueWhereUniqueInput;
    update: Prisma.XOR<Prisma.estado_caja_desagueUpdateWithoutEpsInput, Prisma.estado_caja_desagueUncheckedUpdateWithoutEpsInput>;
    create: Prisma.XOR<Prisma.estado_caja_desagueCreateWithoutEpsInput, Prisma.estado_caja_desagueUncheckedCreateWithoutEpsInput>;
};
export type estado_caja_desagueUpdateWithWhereUniqueWithoutEpsInput = {
    where: Prisma.estado_caja_desagueWhereUniqueInput;
    data: Prisma.XOR<Prisma.estado_caja_desagueUpdateWithoutEpsInput, Prisma.estado_caja_desagueUncheckedUpdateWithoutEpsInput>;
};
export type estado_caja_desagueUpdateManyWithWhereWithoutEpsInput = {
    where: Prisma.estado_caja_desagueScalarWhereInput;
    data: Prisma.XOR<Prisma.estado_caja_desagueUpdateManyMutationInput, Prisma.estado_caja_desagueUncheckedUpdateManyWithoutEpsInput>;
};
export type estado_caja_desagueScalarWhereInput = {
    AND?: Prisma.estado_caja_desagueScalarWhereInput | Prisma.estado_caja_desagueScalarWhereInput[];
    OR?: Prisma.estado_caja_desagueScalarWhereInput[];
    NOT?: Prisma.estado_caja_desagueScalarWhereInput | Prisma.estado_caja_desagueScalarWhereInput[];
    id_Cdesague?: Prisma.IntFilter<"estado_caja_desague"> | number;
    nombre_Cdesague?: Prisma.StringNullableFilter<"estado_caja_desague"> | string | null;
    evidencia_Cdesague?: Prisma.StringNullableFilter<"estado_caja_desague"> | string | null;
    id_eps?: Prisma.IntNullableFilter<"estado_caja_desague"> | number | null;
};
export type estado_caja_desagueCreateWithoutInspeccionesInput = {
    nombre_Cdesague?: string | null;
    evidencia_Cdesague?: string | null;
    eps?: Prisma.epsCreateNestedOneWithoutEstadoCajaDesaguesInput;
};
export type estado_caja_desagueUncheckedCreateWithoutInspeccionesInput = {
    id_Cdesague?: number;
    nombre_Cdesague?: string | null;
    evidencia_Cdesague?: string | null;
    id_eps?: number | null;
};
export type estado_caja_desagueCreateOrConnectWithoutInspeccionesInput = {
    where: Prisma.estado_caja_desagueWhereUniqueInput;
    create: Prisma.XOR<Prisma.estado_caja_desagueCreateWithoutInspeccionesInput, Prisma.estado_caja_desagueUncheckedCreateWithoutInspeccionesInput>;
};
export type estado_caja_desagueUpsertWithoutInspeccionesInput = {
    update: Prisma.XOR<Prisma.estado_caja_desagueUpdateWithoutInspeccionesInput, Prisma.estado_caja_desagueUncheckedUpdateWithoutInspeccionesInput>;
    create: Prisma.XOR<Prisma.estado_caja_desagueCreateWithoutInspeccionesInput, Prisma.estado_caja_desagueUncheckedCreateWithoutInspeccionesInput>;
    where?: Prisma.estado_caja_desagueWhereInput;
};
export type estado_caja_desagueUpdateToOneWithWhereWithoutInspeccionesInput = {
    where?: Prisma.estado_caja_desagueWhereInput;
    data: Prisma.XOR<Prisma.estado_caja_desagueUpdateWithoutInspeccionesInput, Prisma.estado_caja_desagueUncheckedUpdateWithoutInspeccionesInput>;
};
export type estado_caja_desagueUpdateWithoutInspeccionesInput = {
    nombre_Cdesague?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    evidencia_Cdesague?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    eps?: Prisma.epsUpdateOneWithoutEstadoCajaDesaguesNestedInput;
};
export type estado_caja_desagueUncheckedUpdateWithoutInspeccionesInput = {
    id_Cdesague?: Prisma.IntFieldUpdateOperationsInput | number;
    nombre_Cdesague?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    evidencia_Cdesague?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type estado_caja_desagueCreateManyEpsInput = {
    id_Cdesague?: number;
    nombre_Cdesague?: string | null;
    evidencia_Cdesague?: string | null;
};
export type estado_caja_desagueUpdateWithoutEpsInput = {
    nombre_Cdesague?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    evidencia_Cdesague?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    inspecciones?: Prisma.inspeccion_desagueUpdateManyWithoutEstadoNestedInput;
};
export type estado_caja_desagueUncheckedUpdateWithoutEpsInput = {
    id_Cdesague?: Prisma.IntFieldUpdateOperationsInput | number;
    nombre_Cdesague?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    evidencia_Cdesague?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    inspecciones?: Prisma.inspeccion_desagueUncheckedUpdateManyWithoutEstadoNestedInput;
};
export type estado_caja_desagueUncheckedUpdateManyWithoutEpsInput = {
    id_Cdesague?: Prisma.IntFieldUpdateOperationsInput | number;
    nombre_Cdesague?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    evidencia_Cdesague?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
/**
 * Count Type Estado_caja_desagueCountOutputType
 */
export type Estado_caja_desagueCountOutputType = {
    inspecciones: number;
};
export type Estado_caja_desagueCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    inspecciones?: boolean | Estado_caja_desagueCountOutputTypeCountInspeccionesArgs;
};
/**
 * Estado_caja_desagueCountOutputType without action
 */
export type Estado_caja_desagueCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Estado_caja_desagueCountOutputType
     */
    select?: Prisma.Estado_caja_desagueCountOutputTypeSelect<ExtArgs> | null;
};
/**
 * Estado_caja_desagueCountOutputType without action
 */
export type Estado_caja_desagueCountOutputTypeCountInspeccionesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.inspeccion_desagueWhereInput;
};
export type estado_caja_desagueSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id_Cdesague?: boolean;
    nombre_Cdesague?: boolean;
    evidencia_Cdesague?: boolean;
    id_eps?: boolean;
    eps?: boolean | Prisma.estado_caja_desague$epsArgs<ExtArgs>;
    inspecciones?: boolean | Prisma.estado_caja_desague$inspeccionesArgs<ExtArgs>;
    _count?: boolean | Prisma.Estado_caja_desagueCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["estado_caja_desague"]>;
export type estado_caja_desagueSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id_Cdesague?: boolean;
    nombre_Cdesague?: boolean;
    evidencia_Cdesague?: boolean;
    id_eps?: boolean;
    eps?: boolean | Prisma.estado_caja_desague$epsArgs<ExtArgs>;
}, ExtArgs["result"]["estado_caja_desague"]>;
export type estado_caja_desagueSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id_Cdesague?: boolean;
    nombre_Cdesague?: boolean;
    evidencia_Cdesague?: boolean;
    id_eps?: boolean;
    eps?: boolean | Prisma.estado_caja_desague$epsArgs<ExtArgs>;
}, ExtArgs["result"]["estado_caja_desague"]>;
export type estado_caja_desagueSelectScalar = {
    id_Cdesague?: boolean;
    nombre_Cdesague?: boolean;
    evidencia_Cdesague?: boolean;
    id_eps?: boolean;
};
export type estado_caja_desagueOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id_Cdesague" | "nombre_Cdesague" | "evidencia_Cdesague" | "id_eps", ExtArgs["result"]["estado_caja_desague"]>;
export type estado_caja_desagueInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    eps?: boolean | Prisma.estado_caja_desague$epsArgs<ExtArgs>;
    inspecciones?: boolean | Prisma.estado_caja_desague$inspeccionesArgs<ExtArgs>;
    _count?: boolean | Prisma.Estado_caja_desagueCountOutputTypeDefaultArgs<ExtArgs>;
};
export type estado_caja_desagueIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    eps?: boolean | Prisma.estado_caja_desague$epsArgs<ExtArgs>;
};
export type estado_caja_desagueIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    eps?: boolean | Prisma.estado_caja_desague$epsArgs<ExtArgs>;
};
export type $estado_caja_desaguePayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "estado_caja_desague";
    objects: {
        eps: Prisma.$epsPayload<ExtArgs> | null;
        inspecciones: Prisma.$inspeccion_desaguePayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id_Cdesague: number;
        nombre_Cdesague: string | null;
        evidencia_Cdesague: string | null;
        id_eps: number | null;
    }, ExtArgs["result"]["estado_caja_desague"]>;
    composites: {};
};
export type estado_caja_desagueGetPayload<S extends boolean | null | undefined | estado_caja_desagueDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$estado_caja_desaguePayload, S>;
export type estado_caja_desagueCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<estado_caja_desagueFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: Estado_caja_desagueCountAggregateInputType | true;
};
export interface estado_caja_desagueDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['estado_caja_desague'];
        meta: {
            name: 'estado_caja_desague';
        };
    };
    /**
     * Find zero or one Estado_caja_desague that matches the filter.
     * @param {estado_caja_desagueFindUniqueArgs} args - Arguments to find a Estado_caja_desague
     * @example
     * // Get one Estado_caja_desague
     * const estado_caja_desague = await prisma.estado_caja_desague.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends estado_caja_desagueFindUniqueArgs>(args: Prisma.SelectSubset<T, estado_caja_desagueFindUniqueArgs<ExtArgs>>): Prisma.Prisma__estado_caja_desagueClient<runtime.Types.Result.GetResult<Prisma.$estado_caja_desaguePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one Estado_caja_desague that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {estado_caja_desagueFindUniqueOrThrowArgs} args - Arguments to find a Estado_caja_desague
     * @example
     * // Get one Estado_caja_desague
     * const estado_caja_desague = await prisma.estado_caja_desague.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends estado_caja_desagueFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, estado_caja_desagueFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__estado_caja_desagueClient<runtime.Types.Result.GetResult<Prisma.$estado_caja_desaguePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Estado_caja_desague that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {estado_caja_desagueFindFirstArgs} args - Arguments to find a Estado_caja_desague
     * @example
     * // Get one Estado_caja_desague
     * const estado_caja_desague = await prisma.estado_caja_desague.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends estado_caja_desagueFindFirstArgs>(args?: Prisma.SelectSubset<T, estado_caja_desagueFindFirstArgs<ExtArgs>>): Prisma.Prisma__estado_caja_desagueClient<runtime.Types.Result.GetResult<Prisma.$estado_caja_desaguePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Estado_caja_desague that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {estado_caja_desagueFindFirstOrThrowArgs} args - Arguments to find a Estado_caja_desague
     * @example
     * // Get one Estado_caja_desague
     * const estado_caja_desague = await prisma.estado_caja_desague.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends estado_caja_desagueFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, estado_caja_desagueFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__estado_caja_desagueClient<runtime.Types.Result.GetResult<Prisma.$estado_caja_desaguePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more Estado_caja_desagues that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {estado_caja_desagueFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Estado_caja_desagues
     * const estado_caja_desagues = await prisma.estado_caja_desague.findMany()
     *
     * // Get first 10 Estado_caja_desagues
     * const estado_caja_desagues = await prisma.estado_caja_desague.findMany({ take: 10 })
     *
     * // Only select the `id_Cdesague`
     * const estado_caja_desagueWithId_CdesagueOnly = await prisma.estado_caja_desague.findMany({ select: { id_Cdesague: true } })
     *
     */
    findMany<T extends estado_caja_desagueFindManyArgs>(args?: Prisma.SelectSubset<T, estado_caja_desagueFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$estado_caja_desaguePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a Estado_caja_desague.
     * @param {estado_caja_desagueCreateArgs} args - Arguments to create a Estado_caja_desague.
     * @example
     * // Create one Estado_caja_desague
     * const Estado_caja_desague = await prisma.estado_caja_desague.create({
     *   data: {
     *     // ... data to create a Estado_caja_desague
     *   }
     * })
     *
     */
    create<T extends estado_caja_desagueCreateArgs>(args: Prisma.SelectSubset<T, estado_caja_desagueCreateArgs<ExtArgs>>): Prisma.Prisma__estado_caja_desagueClient<runtime.Types.Result.GetResult<Prisma.$estado_caja_desaguePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many Estado_caja_desagues.
     * @param {estado_caja_desagueCreateManyArgs} args - Arguments to create many Estado_caja_desagues.
     * @example
     * // Create many Estado_caja_desagues
     * const estado_caja_desague = await prisma.estado_caja_desague.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends estado_caja_desagueCreateManyArgs>(args?: Prisma.SelectSubset<T, estado_caja_desagueCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create many Estado_caja_desagues and returns the data saved in the database.
     * @param {estado_caja_desagueCreateManyAndReturnArgs} args - Arguments to create many Estado_caja_desagues.
     * @example
     * // Create many Estado_caja_desagues
     * const estado_caja_desague = await prisma.estado_caja_desague.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many Estado_caja_desagues and only return the `id_Cdesague`
     * const estado_caja_desagueWithId_CdesagueOnly = await prisma.estado_caja_desague.createManyAndReturn({
     *   select: { id_Cdesague: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends estado_caja_desagueCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, estado_caja_desagueCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$estado_caja_desaguePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    /**
     * Delete a Estado_caja_desague.
     * @param {estado_caja_desagueDeleteArgs} args - Arguments to delete one Estado_caja_desague.
     * @example
     * // Delete one Estado_caja_desague
     * const Estado_caja_desague = await prisma.estado_caja_desague.delete({
     *   where: {
     *     // ... filter to delete one Estado_caja_desague
     *   }
     * })
     *
     */
    delete<T extends estado_caja_desagueDeleteArgs>(args: Prisma.SelectSubset<T, estado_caja_desagueDeleteArgs<ExtArgs>>): Prisma.Prisma__estado_caja_desagueClient<runtime.Types.Result.GetResult<Prisma.$estado_caja_desaguePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one Estado_caja_desague.
     * @param {estado_caja_desagueUpdateArgs} args - Arguments to update one Estado_caja_desague.
     * @example
     * // Update one Estado_caja_desague
     * const estado_caja_desague = await prisma.estado_caja_desague.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends estado_caja_desagueUpdateArgs>(args: Prisma.SelectSubset<T, estado_caja_desagueUpdateArgs<ExtArgs>>): Prisma.Prisma__estado_caja_desagueClient<runtime.Types.Result.GetResult<Prisma.$estado_caja_desaguePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more Estado_caja_desagues.
     * @param {estado_caja_desagueDeleteManyArgs} args - Arguments to filter Estado_caja_desagues to delete.
     * @example
     * // Delete a few Estado_caja_desagues
     * const { count } = await prisma.estado_caja_desague.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends estado_caja_desagueDeleteManyArgs>(args?: Prisma.SelectSubset<T, estado_caja_desagueDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Estado_caja_desagues.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {estado_caja_desagueUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Estado_caja_desagues
     * const estado_caja_desague = await prisma.estado_caja_desague.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends estado_caja_desagueUpdateManyArgs>(args: Prisma.SelectSubset<T, estado_caja_desagueUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Estado_caja_desagues and returns the data updated in the database.
     * @param {estado_caja_desagueUpdateManyAndReturnArgs} args - Arguments to update many Estado_caja_desagues.
     * @example
     * // Update many Estado_caja_desagues
     * const estado_caja_desague = await prisma.estado_caja_desague.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more Estado_caja_desagues and only return the `id_Cdesague`
     * const estado_caja_desagueWithId_CdesagueOnly = await prisma.estado_caja_desague.updateManyAndReturn({
     *   select: { id_Cdesague: true },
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
    updateManyAndReturn<T extends estado_caja_desagueUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, estado_caja_desagueUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$estado_caja_desaguePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    /**
     * Create or update one Estado_caja_desague.
     * @param {estado_caja_desagueUpsertArgs} args - Arguments to update or create a Estado_caja_desague.
     * @example
     * // Update or create a Estado_caja_desague
     * const estado_caja_desague = await prisma.estado_caja_desague.upsert({
     *   create: {
     *     // ... data to create a Estado_caja_desague
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Estado_caja_desague we want to update
     *   }
     * })
     */
    upsert<T extends estado_caja_desagueUpsertArgs>(args: Prisma.SelectSubset<T, estado_caja_desagueUpsertArgs<ExtArgs>>): Prisma.Prisma__estado_caja_desagueClient<runtime.Types.Result.GetResult<Prisma.$estado_caja_desaguePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of Estado_caja_desagues.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {estado_caja_desagueCountArgs} args - Arguments to filter Estado_caja_desagues to count.
     * @example
     * // Count the number of Estado_caja_desagues
     * const count = await prisma.estado_caja_desague.count({
     *   where: {
     *     // ... the filter for the Estado_caja_desagues we want to count
     *   }
     * })
    **/
    count<T extends estado_caja_desagueCountArgs>(args?: Prisma.Subset<T, estado_caja_desagueCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], Estado_caja_desagueCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a Estado_caja_desague.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Estado_caja_desagueAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends Estado_caja_desagueAggregateArgs>(args: Prisma.Subset<T, Estado_caja_desagueAggregateArgs>): Prisma.PrismaPromise<GetEstado_caja_desagueAggregateType<T>>;
    /**
     * Group by Estado_caja_desague.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {estado_caja_desagueGroupByArgs} args - Group by arguments.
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
    groupBy<T extends estado_caja_desagueGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: estado_caja_desagueGroupByArgs['orderBy'];
    } : {
        orderBy?: estado_caja_desagueGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, estado_caja_desagueGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetEstado_caja_desagueGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the estado_caja_desague model
     */
    readonly fields: estado_caja_desagueFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for estado_caja_desague.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__estado_caja_desagueClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    eps<T extends Prisma.estado_caja_desague$epsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.estado_caja_desague$epsArgs<ExtArgs>>): Prisma.Prisma__epsClient<runtime.Types.Result.GetResult<Prisma.$epsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    inspecciones<T extends Prisma.estado_caja_desague$inspeccionesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.estado_caja_desague$inspeccionesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$inspeccion_desaguePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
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
 * Fields of the estado_caja_desague model
 */
export interface estado_caja_desagueFieldRefs {
    readonly id_Cdesague: Prisma.FieldRef<"estado_caja_desague", 'Int'>;
    readonly nombre_Cdesague: Prisma.FieldRef<"estado_caja_desague", 'String'>;
    readonly evidencia_Cdesague: Prisma.FieldRef<"estado_caja_desague", 'String'>;
    readonly id_eps: Prisma.FieldRef<"estado_caja_desague", 'Int'>;
}
/**
 * estado_caja_desague findUnique
 */
export type estado_caja_desagueFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the estado_caja_desague
     */
    select?: Prisma.estado_caja_desagueSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the estado_caja_desague
     */
    omit?: Prisma.estado_caja_desagueOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.estado_caja_desagueInclude<ExtArgs> | null;
    /**
     * Filter, which estado_caja_desague to fetch.
     */
    where: Prisma.estado_caja_desagueWhereUniqueInput;
};
/**
 * estado_caja_desague findUniqueOrThrow
 */
export type estado_caja_desagueFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the estado_caja_desague
     */
    select?: Prisma.estado_caja_desagueSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the estado_caja_desague
     */
    omit?: Prisma.estado_caja_desagueOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.estado_caja_desagueInclude<ExtArgs> | null;
    /**
     * Filter, which estado_caja_desague to fetch.
     */
    where: Prisma.estado_caja_desagueWhereUniqueInput;
};
/**
 * estado_caja_desague findFirst
 */
export type estado_caja_desagueFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the estado_caja_desague
     */
    select?: Prisma.estado_caja_desagueSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the estado_caja_desague
     */
    omit?: Prisma.estado_caja_desagueOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.estado_caja_desagueInclude<ExtArgs> | null;
    /**
     * Filter, which estado_caja_desague to fetch.
     */
    where?: Prisma.estado_caja_desagueWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of estado_caja_desagues to fetch.
     */
    orderBy?: Prisma.estado_caja_desagueOrderByWithRelationInput | Prisma.estado_caja_desagueOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for estado_caja_desagues.
     */
    cursor?: Prisma.estado_caja_desagueWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` estado_caja_desagues from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` estado_caja_desagues.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of estado_caja_desagues.
     */
    distinct?: Prisma.Estado_caja_desagueScalarFieldEnum | Prisma.Estado_caja_desagueScalarFieldEnum[];
};
/**
 * estado_caja_desague findFirstOrThrow
 */
export type estado_caja_desagueFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the estado_caja_desague
     */
    select?: Prisma.estado_caja_desagueSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the estado_caja_desague
     */
    omit?: Prisma.estado_caja_desagueOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.estado_caja_desagueInclude<ExtArgs> | null;
    /**
     * Filter, which estado_caja_desague to fetch.
     */
    where?: Prisma.estado_caja_desagueWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of estado_caja_desagues to fetch.
     */
    orderBy?: Prisma.estado_caja_desagueOrderByWithRelationInput | Prisma.estado_caja_desagueOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for estado_caja_desagues.
     */
    cursor?: Prisma.estado_caja_desagueWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` estado_caja_desagues from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` estado_caja_desagues.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of estado_caja_desagues.
     */
    distinct?: Prisma.Estado_caja_desagueScalarFieldEnum | Prisma.Estado_caja_desagueScalarFieldEnum[];
};
/**
 * estado_caja_desague findMany
 */
export type estado_caja_desagueFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the estado_caja_desague
     */
    select?: Prisma.estado_caja_desagueSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the estado_caja_desague
     */
    omit?: Prisma.estado_caja_desagueOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.estado_caja_desagueInclude<ExtArgs> | null;
    /**
     * Filter, which estado_caja_desagues to fetch.
     */
    where?: Prisma.estado_caja_desagueWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of estado_caja_desagues to fetch.
     */
    orderBy?: Prisma.estado_caja_desagueOrderByWithRelationInput | Prisma.estado_caja_desagueOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing estado_caja_desagues.
     */
    cursor?: Prisma.estado_caja_desagueWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` estado_caja_desagues from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` estado_caja_desagues.
     */
    skip?: number;
    distinct?: Prisma.Estado_caja_desagueScalarFieldEnum | Prisma.Estado_caja_desagueScalarFieldEnum[];
};
/**
 * estado_caja_desague create
 */
export type estado_caja_desagueCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the estado_caja_desague
     */
    select?: Prisma.estado_caja_desagueSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the estado_caja_desague
     */
    omit?: Prisma.estado_caja_desagueOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.estado_caja_desagueInclude<ExtArgs> | null;
    /**
     * The data needed to create a estado_caja_desague.
     */
    data?: Prisma.XOR<Prisma.estado_caja_desagueCreateInput, Prisma.estado_caja_desagueUncheckedCreateInput>;
};
/**
 * estado_caja_desague createMany
 */
export type estado_caja_desagueCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many estado_caja_desagues.
     */
    data: Prisma.estado_caja_desagueCreateManyInput | Prisma.estado_caja_desagueCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * estado_caja_desague createManyAndReturn
 */
export type estado_caja_desagueCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the estado_caja_desague
     */
    select?: Prisma.estado_caja_desagueSelectCreateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the estado_caja_desague
     */
    omit?: Prisma.estado_caja_desagueOmit<ExtArgs> | null;
    /**
     * The data used to create many estado_caja_desagues.
     */
    data: Prisma.estado_caja_desagueCreateManyInput | Prisma.estado_caja_desagueCreateManyInput[];
    skipDuplicates?: boolean;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.estado_caja_desagueIncludeCreateManyAndReturn<ExtArgs> | null;
};
/**
 * estado_caja_desague update
 */
export type estado_caja_desagueUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the estado_caja_desague
     */
    select?: Prisma.estado_caja_desagueSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the estado_caja_desague
     */
    omit?: Prisma.estado_caja_desagueOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.estado_caja_desagueInclude<ExtArgs> | null;
    /**
     * The data needed to update a estado_caja_desague.
     */
    data: Prisma.XOR<Prisma.estado_caja_desagueUpdateInput, Prisma.estado_caja_desagueUncheckedUpdateInput>;
    /**
     * Choose, which estado_caja_desague to update.
     */
    where: Prisma.estado_caja_desagueWhereUniqueInput;
};
/**
 * estado_caja_desague updateMany
 */
export type estado_caja_desagueUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update estado_caja_desagues.
     */
    data: Prisma.XOR<Prisma.estado_caja_desagueUpdateManyMutationInput, Prisma.estado_caja_desagueUncheckedUpdateManyInput>;
    /**
     * Filter which estado_caja_desagues to update
     */
    where?: Prisma.estado_caja_desagueWhereInput;
    /**
     * Limit how many estado_caja_desagues to update.
     */
    limit?: number;
};
/**
 * estado_caja_desague updateManyAndReturn
 */
export type estado_caja_desagueUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the estado_caja_desague
     */
    select?: Prisma.estado_caja_desagueSelectUpdateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the estado_caja_desague
     */
    omit?: Prisma.estado_caja_desagueOmit<ExtArgs> | null;
    /**
     * The data used to update estado_caja_desagues.
     */
    data: Prisma.XOR<Prisma.estado_caja_desagueUpdateManyMutationInput, Prisma.estado_caja_desagueUncheckedUpdateManyInput>;
    /**
     * Filter which estado_caja_desagues to update
     */
    where?: Prisma.estado_caja_desagueWhereInput;
    /**
     * Limit how many estado_caja_desagues to update.
     */
    limit?: number;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.estado_caja_desagueIncludeUpdateManyAndReturn<ExtArgs> | null;
};
/**
 * estado_caja_desague upsert
 */
export type estado_caja_desagueUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the estado_caja_desague
     */
    select?: Prisma.estado_caja_desagueSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the estado_caja_desague
     */
    omit?: Prisma.estado_caja_desagueOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.estado_caja_desagueInclude<ExtArgs> | null;
    /**
     * The filter to search for the estado_caja_desague to update in case it exists.
     */
    where: Prisma.estado_caja_desagueWhereUniqueInput;
    /**
     * In case the estado_caja_desague found by the `where` argument doesn't exist, create a new estado_caja_desague with this data.
     */
    create: Prisma.XOR<Prisma.estado_caja_desagueCreateInput, Prisma.estado_caja_desagueUncheckedCreateInput>;
    /**
     * In case the estado_caja_desague was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.estado_caja_desagueUpdateInput, Prisma.estado_caja_desagueUncheckedUpdateInput>;
};
/**
 * estado_caja_desague delete
 */
export type estado_caja_desagueDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the estado_caja_desague
     */
    select?: Prisma.estado_caja_desagueSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the estado_caja_desague
     */
    omit?: Prisma.estado_caja_desagueOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.estado_caja_desagueInclude<ExtArgs> | null;
    /**
     * Filter which estado_caja_desague to delete.
     */
    where: Prisma.estado_caja_desagueWhereUniqueInput;
};
/**
 * estado_caja_desague deleteMany
 */
export type estado_caja_desagueDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which estado_caja_desagues to delete
     */
    where?: Prisma.estado_caja_desagueWhereInput;
    /**
     * Limit how many estado_caja_desagues to delete.
     */
    limit?: number;
};
/**
 * estado_caja_desague.eps
 */
export type estado_caja_desague$epsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * estado_caja_desague.inspecciones
 */
export type estado_caja_desague$inspeccionesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the inspeccion_desague
     */
    select?: Prisma.inspeccion_desagueSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the inspeccion_desague
     */
    omit?: Prisma.inspeccion_desagueOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.inspeccion_desagueInclude<ExtArgs> | null;
    where?: Prisma.inspeccion_desagueWhereInput;
    orderBy?: Prisma.inspeccion_desagueOrderByWithRelationInput | Prisma.inspeccion_desagueOrderByWithRelationInput[];
    cursor?: Prisma.inspeccion_desagueWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.Inspeccion_desagueScalarFieldEnum | Prisma.Inspeccion_desagueScalarFieldEnum[];
};
/**
 * estado_caja_desague without action
 */
export type estado_caja_desagueDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the estado_caja_desague
     */
    select?: Prisma.estado_caja_desagueSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the estado_caja_desague
     */
    omit?: Prisma.estado_caja_desagueOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.estado_caja_desagueInclude<ExtArgs> | null;
};
export {};
//# sourceMappingURL=estado_caja_desague.d.ts.map