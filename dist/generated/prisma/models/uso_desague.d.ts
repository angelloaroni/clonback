import type * as runtime from "@prisma/client/runtime/library";
import type * as Prisma from "../internal/prismaNamespace.js";
/**
 * Model uso_desague
 *
 */
export type uso_desagueModel = runtime.Types.Result.DefaultSelection<Prisma.$uso_desaguePayload>;
export type AggregateUso_desague = {
    _count: Uso_desagueCountAggregateOutputType | null;
    _avg: Uso_desagueAvgAggregateOutputType | null;
    _sum: Uso_desagueSumAggregateOutputType | null;
    _min: Uso_desagueMinAggregateOutputType | null;
    _max: Uso_desagueMaxAggregateOutputType | null;
};
export type Uso_desagueAvgAggregateOutputType = {
    id_Udesague: number | null;
    id_eps: number | null;
};
export type Uso_desagueSumAggregateOutputType = {
    id_Udesague: number | null;
    id_eps: number | null;
};
export type Uso_desagueMinAggregateOutputType = {
    id_Udesague: number | null;
    nombre_Udesague: string | null;
    evidencia_Udesague: string | null;
    id_eps: number | null;
};
export type Uso_desagueMaxAggregateOutputType = {
    id_Udesague: number | null;
    nombre_Udesague: string | null;
    evidencia_Udesague: string | null;
    id_eps: number | null;
};
export type Uso_desagueCountAggregateOutputType = {
    id_Udesague: number;
    nombre_Udesague: number;
    evidencia_Udesague: number;
    id_eps: number;
    _all: number;
};
export type Uso_desagueAvgAggregateInputType = {
    id_Udesague?: true;
    id_eps?: true;
};
export type Uso_desagueSumAggregateInputType = {
    id_Udesague?: true;
    id_eps?: true;
};
export type Uso_desagueMinAggregateInputType = {
    id_Udesague?: true;
    nombre_Udesague?: true;
    evidencia_Udesague?: true;
    id_eps?: true;
};
export type Uso_desagueMaxAggregateInputType = {
    id_Udesague?: true;
    nombre_Udesague?: true;
    evidencia_Udesague?: true;
    id_eps?: true;
};
export type Uso_desagueCountAggregateInputType = {
    id_Udesague?: true;
    nombre_Udesague?: true;
    evidencia_Udesague?: true;
    id_eps?: true;
    _all?: true;
};
export type Uso_desagueAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which uso_desague to aggregate.
     */
    where?: Prisma.uso_desagueWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of uso_desagues to fetch.
     */
    orderBy?: Prisma.uso_desagueOrderByWithRelationInput | Prisma.uso_desagueOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.uso_desagueWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` uso_desagues from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` uso_desagues.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned uso_desagues
    **/
    _count?: true | Uso_desagueCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
    **/
    _avg?: Uso_desagueAvgAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
    **/
    _sum?: Uso_desagueSumAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: Uso_desagueMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: Uso_desagueMaxAggregateInputType;
};
export type GetUso_desagueAggregateType<T extends Uso_desagueAggregateArgs> = {
    [P in keyof T & keyof AggregateUso_desague]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateUso_desague[P]> : Prisma.GetScalarType<T[P], AggregateUso_desague[P]>;
};
export type uso_desagueGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.uso_desagueWhereInput;
    orderBy?: Prisma.uso_desagueOrderByWithAggregationInput | Prisma.uso_desagueOrderByWithAggregationInput[];
    by: Prisma.Uso_desagueScalarFieldEnum[] | Prisma.Uso_desagueScalarFieldEnum;
    having?: Prisma.uso_desagueScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: Uso_desagueCountAggregateInputType | true;
    _avg?: Uso_desagueAvgAggregateInputType;
    _sum?: Uso_desagueSumAggregateInputType;
    _min?: Uso_desagueMinAggregateInputType;
    _max?: Uso_desagueMaxAggregateInputType;
};
export type Uso_desagueGroupByOutputType = {
    id_Udesague: number;
    nombre_Udesague: string | null;
    evidencia_Udesague: string | null;
    id_eps: number | null;
    _count: Uso_desagueCountAggregateOutputType | null;
    _avg: Uso_desagueAvgAggregateOutputType | null;
    _sum: Uso_desagueSumAggregateOutputType | null;
    _min: Uso_desagueMinAggregateOutputType | null;
    _max: Uso_desagueMaxAggregateOutputType | null;
};
type GetUso_desagueGroupByPayload<T extends uso_desagueGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<Uso_desagueGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof Uso_desagueGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], Uso_desagueGroupByOutputType[P]> : Prisma.GetScalarType<T[P], Uso_desagueGroupByOutputType[P]>;
}>>;
export type uso_desagueWhereInput = {
    AND?: Prisma.uso_desagueWhereInput | Prisma.uso_desagueWhereInput[];
    OR?: Prisma.uso_desagueWhereInput[];
    NOT?: Prisma.uso_desagueWhereInput | Prisma.uso_desagueWhereInput[];
    id_Udesague?: Prisma.IntFilter<"uso_desague"> | number;
    nombre_Udesague?: Prisma.StringNullableFilter<"uso_desague"> | string | null;
    evidencia_Udesague?: Prisma.StringNullableFilter<"uso_desague"> | string | null;
    id_eps?: Prisma.IntNullableFilter<"uso_desague"> | number | null;
    eps?: Prisma.XOR<Prisma.EpsNullableScalarRelationFilter, Prisma.epsWhereInput> | null;
    inspecciones?: Prisma.Inspeccion_desagueListRelationFilter;
};
export type uso_desagueOrderByWithRelationInput = {
    id_Udesague?: Prisma.SortOrder;
    nombre_Udesague?: Prisma.SortOrderInput | Prisma.SortOrder;
    evidencia_Udesague?: Prisma.SortOrderInput | Prisma.SortOrder;
    id_eps?: Prisma.SortOrderInput | Prisma.SortOrder;
    eps?: Prisma.epsOrderByWithRelationInput;
    inspecciones?: Prisma.inspeccion_desagueOrderByRelationAggregateInput;
};
export type uso_desagueWhereUniqueInput = Prisma.AtLeast<{
    id_Udesague?: number;
    AND?: Prisma.uso_desagueWhereInput | Prisma.uso_desagueWhereInput[];
    OR?: Prisma.uso_desagueWhereInput[];
    NOT?: Prisma.uso_desagueWhereInput | Prisma.uso_desagueWhereInput[];
    nombre_Udesague?: Prisma.StringNullableFilter<"uso_desague"> | string | null;
    evidencia_Udesague?: Prisma.StringNullableFilter<"uso_desague"> | string | null;
    id_eps?: Prisma.IntNullableFilter<"uso_desague"> | number | null;
    eps?: Prisma.XOR<Prisma.EpsNullableScalarRelationFilter, Prisma.epsWhereInput> | null;
    inspecciones?: Prisma.Inspeccion_desagueListRelationFilter;
}, "id_Udesague">;
export type uso_desagueOrderByWithAggregationInput = {
    id_Udesague?: Prisma.SortOrder;
    nombre_Udesague?: Prisma.SortOrderInput | Prisma.SortOrder;
    evidencia_Udesague?: Prisma.SortOrderInput | Prisma.SortOrder;
    id_eps?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.uso_desagueCountOrderByAggregateInput;
    _avg?: Prisma.uso_desagueAvgOrderByAggregateInput;
    _max?: Prisma.uso_desagueMaxOrderByAggregateInput;
    _min?: Prisma.uso_desagueMinOrderByAggregateInput;
    _sum?: Prisma.uso_desagueSumOrderByAggregateInput;
};
export type uso_desagueScalarWhereWithAggregatesInput = {
    AND?: Prisma.uso_desagueScalarWhereWithAggregatesInput | Prisma.uso_desagueScalarWhereWithAggregatesInput[];
    OR?: Prisma.uso_desagueScalarWhereWithAggregatesInput[];
    NOT?: Prisma.uso_desagueScalarWhereWithAggregatesInput | Prisma.uso_desagueScalarWhereWithAggregatesInput[];
    id_Udesague?: Prisma.IntWithAggregatesFilter<"uso_desague"> | number;
    nombre_Udesague?: Prisma.StringNullableWithAggregatesFilter<"uso_desague"> | string | null;
    evidencia_Udesague?: Prisma.StringNullableWithAggregatesFilter<"uso_desague"> | string | null;
    id_eps?: Prisma.IntNullableWithAggregatesFilter<"uso_desague"> | number | null;
};
export type uso_desagueCreateInput = {
    nombre_Udesague?: string | null;
    evidencia_Udesague?: string | null;
    eps?: Prisma.epsCreateNestedOneWithoutUsoDesaguesInput;
    inspecciones?: Prisma.inspeccion_desagueCreateNestedManyWithoutUsoInput;
};
export type uso_desagueUncheckedCreateInput = {
    id_Udesague?: number;
    nombre_Udesague?: string | null;
    evidencia_Udesague?: string | null;
    id_eps?: number | null;
    inspecciones?: Prisma.inspeccion_desagueUncheckedCreateNestedManyWithoutUsoInput;
};
export type uso_desagueUpdateInput = {
    nombre_Udesague?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    evidencia_Udesague?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    eps?: Prisma.epsUpdateOneWithoutUsoDesaguesNestedInput;
    inspecciones?: Prisma.inspeccion_desagueUpdateManyWithoutUsoNestedInput;
};
export type uso_desagueUncheckedUpdateInput = {
    id_Udesague?: Prisma.IntFieldUpdateOperationsInput | number;
    nombre_Udesague?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    evidencia_Udesague?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    inspecciones?: Prisma.inspeccion_desagueUncheckedUpdateManyWithoutUsoNestedInput;
};
export type uso_desagueCreateManyInput = {
    id_Udesague?: number;
    nombre_Udesague?: string | null;
    evidencia_Udesague?: string | null;
    id_eps?: number | null;
};
export type uso_desagueUpdateManyMutationInput = {
    nombre_Udesague?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    evidencia_Udesague?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type uso_desagueUncheckedUpdateManyInput = {
    id_Udesague?: Prisma.IntFieldUpdateOperationsInput | number;
    nombre_Udesague?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    evidencia_Udesague?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type Uso_desagueListRelationFilter = {
    every?: Prisma.uso_desagueWhereInput;
    some?: Prisma.uso_desagueWhereInput;
    none?: Prisma.uso_desagueWhereInput;
};
export type uso_desagueOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type uso_desagueCountOrderByAggregateInput = {
    id_Udesague?: Prisma.SortOrder;
    nombre_Udesague?: Prisma.SortOrder;
    evidencia_Udesague?: Prisma.SortOrder;
    id_eps?: Prisma.SortOrder;
};
export type uso_desagueAvgOrderByAggregateInput = {
    id_Udesague?: Prisma.SortOrder;
    id_eps?: Prisma.SortOrder;
};
export type uso_desagueMaxOrderByAggregateInput = {
    id_Udesague?: Prisma.SortOrder;
    nombre_Udesague?: Prisma.SortOrder;
    evidencia_Udesague?: Prisma.SortOrder;
    id_eps?: Prisma.SortOrder;
};
export type uso_desagueMinOrderByAggregateInput = {
    id_Udesague?: Prisma.SortOrder;
    nombre_Udesague?: Prisma.SortOrder;
    evidencia_Udesague?: Prisma.SortOrder;
    id_eps?: Prisma.SortOrder;
};
export type uso_desagueSumOrderByAggregateInput = {
    id_Udesague?: Prisma.SortOrder;
    id_eps?: Prisma.SortOrder;
};
export type Uso_desagueNullableScalarRelationFilter = {
    is?: Prisma.uso_desagueWhereInput | null;
    isNot?: Prisma.uso_desagueWhereInput | null;
};
export type uso_desagueCreateNestedManyWithoutEpsInput = {
    create?: Prisma.XOR<Prisma.uso_desagueCreateWithoutEpsInput, Prisma.uso_desagueUncheckedCreateWithoutEpsInput> | Prisma.uso_desagueCreateWithoutEpsInput[] | Prisma.uso_desagueUncheckedCreateWithoutEpsInput[];
    connectOrCreate?: Prisma.uso_desagueCreateOrConnectWithoutEpsInput | Prisma.uso_desagueCreateOrConnectWithoutEpsInput[];
    createMany?: Prisma.uso_desagueCreateManyEpsInputEnvelope;
    connect?: Prisma.uso_desagueWhereUniqueInput | Prisma.uso_desagueWhereUniqueInput[];
};
export type uso_desagueUncheckedCreateNestedManyWithoutEpsInput = {
    create?: Prisma.XOR<Prisma.uso_desagueCreateWithoutEpsInput, Prisma.uso_desagueUncheckedCreateWithoutEpsInput> | Prisma.uso_desagueCreateWithoutEpsInput[] | Prisma.uso_desagueUncheckedCreateWithoutEpsInput[];
    connectOrCreate?: Prisma.uso_desagueCreateOrConnectWithoutEpsInput | Prisma.uso_desagueCreateOrConnectWithoutEpsInput[];
    createMany?: Prisma.uso_desagueCreateManyEpsInputEnvelope;
    connect?: Prisma.uso_desagueWhereUniqueInput | Prisma.uso_desagueWhereUniqueInput[];
};
export type uso_desagueUpdateManyWithoutEpsNestedInput = {
    create?: Prisma.XOR<Prisma.uso_desagueCreateWithoutEpsInput, Prisma.uso_desagueUncheckedCreateWithoutEpsInput> | Prisma.uso_desagueCreateWithoutEpsInput[] | Prisma.uso_desagueUncheckedCreateWithoutEpsInput[];
    connectOrCreate?: Prisma.uso_desagueCreateOrConnectWithoutEpsInput | Prisma.uso_desagueCreateOrConnectWithoutEpsInput[];
    upsert?: Prisma.uso_desagueUpsertWithWhereUniqueWithoutEpsInput | Prisma.uso_desagueUpsertWithWhereUniqueWithoutEpsInput[];
    createMany?: Prisma.uso_desagueCreateManyEpsInputEnvelope;
    set?: Prisma.uso_desagueWhereUniqueInput | Prisma.uso_desagueWhereUniqueInput[];
    disconnect?: Prisma.uso_desagueWhereUniqueInput | Prisma.uso_desagueWhereUniqueInput[];
    delete?: Prisma.uso_desagueWhereUniqueInput | Prisma.uso_desagueWhereUniqueInput[];
    connect?: Prisma.uso_desagueWhereUniqueInput | Prisma.uso_desagueWhereUniqueInput[];
    update?: Prisma.uso_desagueUpdateWithWhereUniqueWithoutEpsInput | Prisma.uso_desagueUpdateWithWhereUniqueWithoutEpsInput[];
    updateMany?: Prisma.uso_desagueUpdateManyWithWhereWithoutEpsInput | Prisma.uso_desagueUpdateManyWithWhereWithoutEpsInput[];
    deleteMany?: Prisma.uso_desagueScalarWhereInput | Prisma.uso_desagueScalarWhereInput[];
};
export type uso_desagueUncheckedUpdateManyWithoutEpsNestedInput = {
    create?: Prisma.XOR<Prisma.uso_desagueCreateWithoutEpsInput, Prisma.uso_desagueUncheckedCreateWithoutEpsInput> | Prisma.uso_desagueCreateWithoutEpsInput[] | Prisma.uso_desagueUncheckedCreateWithoutEpsInput[];
    connectOrCreate?: Prisma.uso_desagueCreateOrConnectWithoutEpsInput | Prisma.uso_desagueCreateOrConnectWithoutEpsInput[];
    upsert?: Prisma.uso_desagueUpsertWithWhereUniqueWithoutEpsInput | Prisma.uso_desagueUpsertWithWhereUniqueWithoutEpsInput[];
    createMany?: Prisma.uso_desagueCreateManyEpsInputEnvelope;
    set?: Prisma.uso_desagueWhereUniqueInput | Prisma.uso_desagueWhereUniqueInput[];
    disconnect?: Prisma.uso_desagueWhereUniqueInput | Prisma.uso_desagueWhereUniqueInput[];
    delete?: Prisma.uso_desagueWhereUniqueInput | Prisma.uso_desagueWhereUniqueInput[];
    connect?: Prisma.uso_desagueWhereUniqueInput | Prisma.uso_desagueWhereUniqueInput[];
    update?: Prisma.uso_desagueUpdateWithWhereUniqueWithoutEpsInput | Prisma.uso_desagueUpdateWithWhereUniqueWithoutEpsInput[];
    updateMany?: Prisma.uso_desagueUpdateManyWithWhereWithoutEpsInput | Prisma.uso_desagueUpdateManyWithWhereWithoutEpsInput[];
    deleteMany?: Prisma.uso_desagueScalarWhereInput | Prisma.uso_desagueScalarWhereInput[];
};
export type uso_desagueCreateNestedOneWithoutInspeccionesInput = {
    create?: Prisma.XOR<Prisma.uso_desagueCreateWithoutInspeccionesInput, Prisma.uso_desagueUncheckedCreateWithoutInspeccionesInput>;
    connectOrCreate?: Prisma.uso_desagueCreateOrConnectWithoutInspeccionesInput;
    connect?: Prisma.uso_desagueWhereUniqueInput;
};
export type uso_desagueUpdateOneWithoutInspeccionesNestedInput = {
    create?: Prisma.XOR<Prisma.uso_desagueCreateWithoutInspeccionesInput, Prisma.uso_desagueUncheckedCreateWithoutInspeccionesInput>;
    connectOrCreate?: Prisma.uso_desagueCreateOrConnectWithoutInspeccionesInput;
    upsert?: Prisma.uso_desagueUpsertWithoutInspeccionesInput;
    disconnect?: Prisma.uso_desagueWhereInput | boolean;
    delete?: Prisma.uso_desagueWhereInput | boolean;
    connect?: Prisma.uso_desagueWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.uso_desagueUpdateToOneWithWhereWithoutInspeccionesInput, Prisma.uso_desagueUpdateWithoutInspeccionesInput>, Prisma.uso_desagueUncheckedUpdateWithoutInspeccionesInput>;
};
export type uso_desagueCreateWithoutEpsInput = {
    nombre_Udesague?: string | null;
    evidencia_Udesague?: string | null;
    inspecciones?: Prisma.inspeccion_desagueCreateNestedManyWithoutUsoInput;
};
export type uso_desagueUncheckedCreateWithoutEpsInput = {
    id_Udesague?: number;
    nombre_Udesague?: string | null;
    evidencia_Udesague?: string | null;
    inspecciones?: Prisma.inspeccion_desagueUncheckedCreateNestedManyWithoutUsoInput;
};
export type uso_desagueCreateOrConnectWithoutEpsInput = {
    where: Prisma.uso_desagueWhereUniqueInput;
    create: Prisma.XOR<Prisma.uso_desagueCreateWithoutEpsInput, Prisma.uso_desagueUncheckedCreateWithoutEpsInput>;
};
export type uso_desagueCreateManyEpsInputEnvelope = {
    data: Prisma.uso_desagueCreateManyEpsInput | Prisma.uso_desagueCreateManyEpsInput[];
    skipDuplicates?: boolean;
};
export type uso_desagueUpsertWithWhereUniqueWithoutEpsInput = {
    where: Prisma.uso_desagueWhereUniqueInput;
    update: Prisma.XOR<Prisma.uso_desagueUpdateWithoutEpsInput, Prisma.uso_desagueUncheckedUpdateWithoutEpsInput>;
    create: Prisma.XOR<Prisma.uso_desagueCreateWithoutEpsInput, Prisma.uso_desagueUncheckedCreateWithoutEpsInput>;
};
export type uso_desagueUpdateWithWhereUniqueWithoutEpsInput = {
    where: Prisma.uso_desagueWhereUniqueInput;
    data: Prisma.XOR<Prisma.uso_desagueUpdateWithoutEpsInput, Prisma.uso_desagueUncheckedUpdateWithoutEpsInput>;
};
export type uso_desagueUpdateManyWithWhereWithoutEpsInput = {
    where: Prisma.uso_desagueScalarWhereInput;
    data: Prisma.XOR<Prisma.uso_desagueUpdateManyMutationInput, Prisma.uso_desagueUncheckedUpdateManyWithoutEpsInput>;
};
export type uso_desagueScalarWhereInput = {
    AND?: Prisma.uso_desagueScalarWhereInput | Prisma.uso_desagueScalarWhereInput[];
    OR?: Prisma.uso_desagueScalarWhereInput[];
    NOT?: Prisma.uso_desagueScalarWhereInput | Prisma.uso_desagueScalarWhereInput[];
    id_Udesague?: Prisma.IntFilter<"uso_desague"> | number;
    nombre_Udesague?: Prisma.StringNullableFilter<"uso_desague"> | string | null;
    evidencia_Udesague?: Prisma.StringNullableFilter<"uso_desague"> | string | null;
    id_eps?: Prisma.IntNullableFilter<"uso_desague"> | number | null;
};
export type uso_desagueCreateWithoutInspeccionesInput = {
    nombre_Udesague?: string | null;
    evidencia_Udesague?: string | null;
    eps?: Prisma.epsCreateNestedOneWithoutUsoDesaguesInput;
};
export type uso_desagueUncheckedCreateWithoutInspeccionesInput = {
    id_Udesague?: number;
    nombre_Udesague?: string | null;
    evidencia_Udesague?: string | null;
    id_eps?: number | null;
};
export type uso_desagueCreateOrConnectWithoutInspeccionesInput = {
    where: Prisma.uso_desagueWhereUniqueInput;
    create: Prisma.XOR<Prisma.uso_desagueCreateWithoutInspeccionesInput, Prisma.uso_desagueUncheckedCreateWithoutInspeccionesInput>;
};
export type uso_desagueUpsertWithoutInspeccionesInput = {
    update: Prisma.XOR<Prisma.uso_desagueUpdateWithoutInspeccionesInput, Prisma.uso_desagueUncheckedUpdateWithoutInspeccionesInput>;
    create: Prisma.XOR<Prisma.uso_desagueCreateWithoutInspeccionesInput, Prisma.uso_desagueUncheckedCreateWithoutInspeccionesInput>;
    where?: Prisma.uso_desagueWhereInput;
};
export type uso_desagueUpdateToOneWithWhereWithoutInspeccionesInput = {
    where?: Prisma.uso_desagueWhereInput;
    data: Prisma.XOR<Prisma.uso_desagueUpdateWithoutInspeccionesInput, Prisma.uso_desagueUncheckedUpdateWithoutInspeccionesInput>;
};
export type uso_desagueUpdateWithoutInspeccionesInput = {
    nombre_Udesague?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    evidencia_Udesague?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    eps?: Prisma.epsUpdateOneWithoutUsoDesaguesNestedInput;
};
export type uso_desagueUncheckedUpdateWithoutInspeccionesInput = {
    id_Udesague?: Prisma.IntFieldUpdateOperationsInput | number;
    nombre_Udesague?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    evidencia_Udesague?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type uso_desagueCreateManyEpsInput = {
    id_Udesague?: number;
    nombre_Udesague?: string | null;
    evidencia_Udesague?: string | null;
};
export type uso_desagueUpdateWithoutEpsInput = {
    nombre_Udesague?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    evidencia_Udesague?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    inspecciones?: Prisma.inspeccion_desagueUpdateManyWithoutUsoNestedInput;
};
export type uso_desagueUncheckedUpdateWithoutEpsInput = {
    id_Udesague?: Prisma.IntFieldUpdateOperationsInput | number;
    nombre_Udesague?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    evidencia_Udesague?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    inspecciones?: Prisma.inspeccion_desagueUncheckedUpdateManyWithoutUsoNestedInput;
};
export type uso_desagueUncheckedUpdateManyWithoutEpsInput = {
    id_Udesague?: Prisma.IntFieldUpdateOperationsInput | number;
    nombre_Udesague?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    evidencia_Udesague?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
/**
 * Count Type Uso_desagueCountOutputType
 */
export type Uso_desagueCountOutputType = {
    inspecciones: number;
};
export type Uso_desagueCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    inspecciones?: boolean | Uso_desagueCountOutputTypeCountInspeccionesArgs;
};
/**
 * Uso_desagueCountOutputType without action
 */
export type Uso_desagueCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Uso_desagueCountOutputType
     */
    select?: Prisma.Uso_desagueCountOutputTypeSelect<ExtArgs> | null;
};
/**
 * Uso_desagueCountOutputType without action
 */
export type Uso_desagueCountOutputTypeCountInspeccionesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.inspeccion_desagueWhereInput;
};
export type uso_desagueSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id_Udesague?: boolean;
    nombre_Udesague?: boolean;
    evidencia_Udesague?: boolean;
    id_eps?: boolean;
    eps?: boolean | Prisma.uso_desague$epsArgs<ExtArgs>;
    inspecciones?: boolean | Prisma.uso_desague$inspeccionesArgs<ExtArgs>;
    _count?: boolean | Prisma.Uso_desagueCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["uso_desague"]>;
export type uso_desagueSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id_Udesague?: boolean;
    nombre_Udesague?: boolean;
    evidencia_Udesague?: boolean;
    id_eps?: boolean;
    eps?: boolean | Prisma.uso_desague$epsArgs<ExtArgs>;
}, ExtArgs["result"]["uso_desague"]>;
export type uso_desagueSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id_Udesague?: boolean;
    nombre_Udesague?: boolean;
    evidencia_Udesague?: boolean;
    id_eps?: boolean;
    eps?: boolean | Prisma.uso_desague$epsArgs<ExtArgs>;
}, ExtArgs["result"]["uso_desague"]>;
export type uso_desagueSelectScalar = {
    id_Udesague?: boolean;
    nombre_Udesague?: boolean;
    evidencia_Udesague?: boolean;
    id_eps?: boolean;
};
export type uso_desagueOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id_Udesague" | "nombre_Udesague" | "evidencia_Udesague" | "id_eps", ExtArgs["result"]["uso_desague"]>;
export type uso_desagueInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    eps?: boolean | Prisma.uso_desague$epsArgs<ExtArgs>;
    inspecciones?: boolean | Prisma.uso_desague$inspeccionesArgs<ExtArgs>;
    _count?: boolean | Prisma.Uso_desagueCountOutputTypeDefaultArgs<ExtArgs>;
};
export type uso_desagueIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    eps?: boolean | Prisma.uso_desague$epsArgs<ExtArgs>;
};
export type uso_desagueIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    eps?: boolean | Prisma.uso_desague$epsArgs<ExtArgs>;
};
export type $uso_desaguePayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "uso_desague";
    objects: {
        eps: Prisma.$epsPayload<ExtArgs> | null;
        inspecciones: Prisma.$inspeccion_desaguePayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id_Udesague: number;
        nombre_Udesague: string | null;
        evidencia_Udesague: string | null;
        id_eps: number | null;
    }, ExtArgs["result"]["uso_desague"]>;
    composites: {};
};
export type uso_desagueGetPayload<S extends boolean | null | undefined | uso_desagueDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$uso_desaguePayload, S>;
export type uso_desagueCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<uso_desagueFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: Uso_desagueCountAggregateInputType | true;
};
export interface uso_desagueDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['uso_desague'];
        meta: {
            name: 'uso_desague';
        };
    };
    /**
     * Find zero or one Uso_desague that matches the filter.
     * @param {uso_desagueFindUniqueArgs} args - Arguments to find a Uso_desague
     * @example
     * // Get one Uso_desague
     * const uso_desague = await prisma.uso_desague.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends uso_desagueFindUniqueArgs>(args: Prisma.SelectSubset<T, uso_desagueFindUniqueArgs<ExtArgs>>): Prisma.Prisma__uso_desagueClient<runtime.Types.Result.GetResult<Prisma.$uso_desaguePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one Uso_desague that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {uso_desagueFindUniqueOrThrowArgs} args - Arguments to find a Uso_desague
     * @example
     * // Get one Uso_desague
     * const uso_desague = await prisma.uso_desague.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends uso_desagueFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, uso_desagueFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__uso_desagueClient<runtime.Types.Result.GetResult<Prisma.$uso_desaguePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Uso_desague that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {uso_desagueFindFirstArgs} args - Arguments to find a Uso_desague
     * @example
     * // Get one Uso_desague
     * const uso_desague = await prisma.uso_desague.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends uso_desagueFindFirstArgs>(args?: Prisma.SelectSubset<T, uso_desagueFindFirstArgs<ExtArgs>>): Prisma.Prisma__uso_desagueClient<runtime.Types.Result.GetResult<Prisma.$uso_desaguePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Uso_desague that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {uso_desagueFindFirstOrThrowArgs} args - Arguments to find a Uso_desague
     * @example
     * // Get one Uso_desague
     * const uso_desague = await prisma.uso_desague.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends uso_desagueFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, uso_desagueFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__uso_desagueClient<runtime.Types.Result.GetResult<Prisma.$uso_desaguePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more Uso_desagues that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {uso_desagueFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Uso_desagues
     * const uso_desagues = await prisma.uso_desague.findMany()
     *
     * // Get first 10 Uso_desagues
     * const uso_desagues = await prisma.uso_desague.findMany({ take: 10 })
     *
     * // Only select the `id_Udesague`
     * const uso_desagueWithId_UdesagueOnly = await prisma.uso_desague.findMany({ select: { id_Udesague: true } })
     *
     */
    findMany<T extends uso_desagueFindManyArgs>(args?: Prisma.SelectSubset<T, uso_desagueFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$uso_desaguePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a Uso_desague.
     * @param {uso_desagueCreateArgs} args - Arguments to create a Uso_desague.
     * @example
     * // Create one Uso_desague
     * const Uso_desague = await prisma.uso_desague.create({
     *   data: {
     *     // ... data to create a Uso_desague
     *   }
     * })
     *
     */
    create<T extends uso_desagueCreateArgs>(args: Prisma.SelectSubset<T, uso_desagueCreateArgs<ExtArgs>>): Prisma.Prisma__uso_desagueClient<runtime.Types.Result.GetResult<Prisma.$uso_desaguePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many Uso_desagues.
     * @param {uso_desagueCreateManyArgs} args - Arguments to create many Uso_desagues.
     * @example
     * // Create many Uso_desagues
     * const uso_desague = await prisma.uso_desague.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends uso_desagueCreateManyArgs>(args?: Prisma.SelectSubset<T, uso_desagueCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create many Uso_desagues and returns the data saved in the database.
     * @param {uso_desagueCreateManyAndReturnArgs} args - Arguments to create many Uso_desagues.
     * @example
     * // Create many Uso_desagues
     * const uso_desague = await prisma.uso_desague.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many Uso_desagues and only return the `id_Udesague`
     * const uso_desagueWithId_UdesagueOnly = await prisma.uso_desague.createManyAndReturn({
     *   select: { id_Udesague: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends uso_desagueCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, uso_desagueCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$uso_desaguePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    /**
     * Delete a Uso_desague.
     * @param {uso_desagueDeleteArgs} args - Arguments to delete one Uso_desague.
     * @example
     * // Delete one Uso_desague
     * const Uso_desague = await prisma.uso_desague.delete({
     *   where: {
     *     // ... filter to delete one Uso_desague
     *   }
     * })
     *
     */
    delete<T extends uso_desagueDeleteArgs>(args: Prisma.SelectSubset<T, uso_desagueDeleteArgs<ExtArgs>>): Prisma.Prisma__uso_desagueClient<runtime.Types.Result.GetResult<Prisma.$uso_desaguePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one Uso_desague.
     * @param {uso_desagueUpdateArgs} args - Arguments to update one Uso_desague.
     * @example
     * // Update one Uso_desague
     * const uso_desague = await prisma.uso_desague.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends uso_desagueUpdateArgs>(args: Prisma.SelectSubset<T, uso_desagueUpdateArgs<ExtArgs>>): Prisma.Prisma__uso_desagueClient<runtime.Types.Result.GetResult<Prisma.$uso_desaguePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more Uso_desagues.
     * @param {uso_desagueDeleteManyArgs} args - Arguments to filter Uso_desagues to delete.
     * @example
     * // Delete a few Uso_desagues
     * const { count } = await prisma.uso_desague.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends uso_desagueDeleteManyArgs>(args?: Prisma.SelectSubset<T, uso_desagueDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Uso_desagues.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {uso_desagueUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Uso_desagues
     * const uso_desague = await prisma.uso_desague.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends uso_desagueUpdateManyArgs>(args: Prisma.SelectSubset<T, uso_desagueUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Uso_desagues and returns the data updated in the database.
     * @param {uso_desagueUpdateManyAndReturnArgs} args - Arguments to update many Uso_desagues.
     * @example
     * // Update many Uso_desagues
     * const uso_desague = await prisma.uso_desague.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more Uso_desagues and only return the `id_Udesague`
     * const uso_desagueWithId_UdesagueOnly = await prisma.uso_desague.updateManyAndReturn({
     *   select: { id_Udesague: true },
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
    updateManyAndReturn<T extends uso_desagueUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, uso_desagueUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$uso_desaguePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    /**
     * Create or update one Uso_desague.
     * @param {uso_desagueUpsertArgs} args - Arguments to update or create a Uso_desague.
     * @example
     * // Update or create a Uso_desague
     * const uso_desague = await prisma.uso_desague.upsert({
     *   create: {
     *     // ... data to create a Uso_desague
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Uso_desague we want to update
     *   }
     * })
     */
    upsert<T extends uso_desagueUpsertArgs>(args: Prisma.SelectSubset<T, uso_desagueUpsertArgs<ExtArgs>>): Prisma.Prisma__uso_desagueClient<runtime.Types.Result.GetResult<Prisma.$uso_desaguePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of Uso_desagues.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {uso_desagueCountArgs} args - Arguments to filter Uso_desagues to count.
     * @example
     * // Count the number of Uso_desagues
     * const count = await prisma.uso_desague.count({
     *   where: {
     *     // ... the filter for the Uso_desagues we want to count
     *   }
     * })
    **/
    count<T extends uso_desagueCountArgs>(args?: Prisma.Subset<T, uso_desagueCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], Uso_desagueCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a Uso_desague.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Uso_desagueAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends Uso_desagueAggregateArgs>(args: Prisma.Subset<T, Uso_desagueAggregateArgs>): Prisma.PrismaPromise<GetUso_desagueAggregateType<T>>;
    /**
     * Group by Uso_desague.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {uso_desagueGroupByArgs} args - Group by arguments.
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
    groupBy<T extends uso_desagueGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: uso_desagueGroupByArgs['orderBy'];
    } : {
        orderBy?: uso_desagueGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, uso_desagueGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUso_desagueGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the uso_desague model
     */
    readonly fields: uso_desagueFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for uso_desague.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__uso_desagueClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    eps<T extends Prisma.uso_desague$epsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.uso_desague$epsArgs<ExtArgs>>): Prisma.Prisma__epsClient<runtime.Types.Result.GetResult<Prisma.$epsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    inspecciones<T extends Prisma.uso_desague$inspeccionesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.uso_desague$inspeccionesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$inspeccion_desaguePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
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
 * Fields of the uso_desague model
 */
export interface uso_desagueFieldRefs {
    readonly id_Udesague: Prisma.FieldRef<"uso_desague", 'Int'>;
    readonly nombre_Udesague: Prisma.FieldRef<"uso_desague", 'String'>;
    readonly evidencia_Udesague: Prisma.FieldRef<"uso_desague", 'String'>;
    readonly id_eps: Prisma.FieldRef<"uso_desague", 'Int'>;
}
/**
 * uso_desague findUnique
 */
export type uso_desagueFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the uso_desague
     */
    select?: Prisma.uso_desagueSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the uso_desague
     */
    omit?: Prisma.uso_desagueOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.uso_desagueInclude<ExtArgs> | null;
    /**
     * Filter, which uso_desague to fetch.
     */
    where: Prisma.uso_desagueWhereUniqueInput;
};
/**
 * uso_desague findUniqueOrThrow
 */
export type uso_desagueFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the uso_desague
     */
    select?: Prisma.uso_desagueSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the uso_desague
     */
    omit?: Prisma.uso_desagueOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.uso_desagueInclude<ExtArgs> | null;
    /**
     * Filter, which uso_desague to fetch.
     */
    where: Prisma.uso_desagueWhereUniqueInput;
};
/**
 * uso_desague findFirst
 */
export type uso_desagueFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the uso_desague
     */
    select?: Prisma.uso_desagueSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the uso_desague
     */
    omit?: Prisma.uso_desagueOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.uso_desagueInclude<ExtArgs> | null;
    /**
     * Filter, which uso_desague to fetch.
     */
    where?: Prisma.uso_desagueWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of uso_desagues to fetch.
     */
    orderBy?: Prisma.uso_desagueOrderByWithRelationInput | Prisma.uso_desagueOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for uso_desagues.
     */
    cursor?: Prisma.uso_desagueWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` uso_desagues from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` uso_desagues.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of uso_desagues.
     */
    distinct?: Prisma.Uso_desagueScalarFieldEnum | Prisma.Uso_desagueScalarFieldEnum[];
};
/**
 * uso_desague findFirstOrThrow
 */
export type uso_desagueFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the uso_desague
     */
    select?: Prisma.uso_desagueSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the uso_desague
     */
    omit?: Prisma.uso_desagueOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.uso_desagueInclude<ExtArgs> | null;
    /**
     * Filter, which uso_desague to fetch.
     */
    where?: Prisma.uso_desagueWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of uso_desagues to fetch.
     */
    orderBy?: Prisma.uso_desagueOrderByWithRelationInput | Prisma.uso_desagueOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for uso_desagues.
     */
    cursor?: Prisma.uso_desagueWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` uso_desagues from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` uso_desagues.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of uso_desagues.
     */
    distinct?: Prisma.Uso_desagueScalarFieldEnum | Prisma.Uso_desagueScalarFieldEnum[];
};
/**
 * uso_desague findMany
 */
export type uso_desagueFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the uso_desague
     */
    select?: Prisma.uso_desagueSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the uso_desague
     */
    omit?: Prisma.uso_desagueOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.uso_desagueInclude<ExtArgs> | null;
    /**
     * Filter, which uso_desagues to fetch.
     */
    where?: Prisma.uso_desagueWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of uso_desagues to fetch.
     */
    orderBy?: Prisma.uso_desagueOrderByWithRelationInput | Prisma.uso_desagueOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing uso_desagues.
     */
    cursor?: Prisma.uso_desagueWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` uso_desagues from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` uso_desagues.
     */
    skip?: number;
    distinct?: Prisma.Uso_desagueScalarFieldEnum | Prisma.Uso_desagueScalarFieldEnum[];
};
/**
 * uso_desague create
 */
export type uso_desagueCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the uso_desague
     */
    select?: Prisma.uso_desagueSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the uso_desague
     */
    omit?: Prisma.uso_desagueOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.uso_desagueInclude<ExtArgs> | null;
    /**
     * The data needed to create a uso_desague.
     */
    data?: Prisma.XOR<Prisma.uso_desagueCreateInput, Prisma.uso_desagueUncheckedCreateInput>;
};
/**
 * uso_desague createMany
 */
export type uso_desagueCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many uso_desagues.
     */
    data: Prisma.uso_desagueCreateManyInput | Prisma.uso_desagueCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * uso_desague createManyAndReturn
 */
export type uso_desagueCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the uso_desague
     */
    select?: Prisma.uso_desagueSelectCreateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the uso_desague
     */
    omit?: Prisma.uso_desagueOmit<ExtArgs> | null;
    /**
     * The data used to create many uso_desagues.
     */
    data: Prisma.uso_desagueCreateManyInput | Prisma.uso_desagueCreateManyInput[];
    skipDuplicates?: boolean;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.uso_desagueIncludeCreateManyAndReturn<ExtArgs> | null;
};
/**
 * uso_desague update
 */
export type uso_desagueUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the uso_desague
     */
    select?: Prisma.uso_desagueSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the uso_desague
     */
    omit?: Prisma.uso_desagueOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.uso_desagueInclude<ExtArgs> | null;
    /**
     * The data needed to update a uso_desague.
     */
    data: Prisma.XOR<Prisma.uso_desagueUpdateInput, Prisma.uso_desagueUncheckedUpdateInput>;
    /**
     * Choose, which uso_desague to update.
     */
    where: Prisma.uso_desagueWhereUniqueInput;
};
/**
 * uso_desague updateMany
 */
export type uso_desagueUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update uso_desagues.
     */
    data: Prisma.XOR<Prisma.uso_desagueUpdateManyMutationInput, Prisma.uso_desagueUncheckedUpdateManyInput>;
    /**
     * Filter which uso_desagues to update
     */
    where?: Prisma.uso_desagueWhereInput;
    /**
     * Limit how many uso_desagues to update.
     */
    limit?: number;
};
/**
 * uso_desague updateManyAndReturn
 */
export type uso_desagueUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the uso_desague
     */
    select?: Prisma.uso_desagueSelectUpdateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the uso_desague
     */
    omit?: Prisma.uso_desagueOmit<ExtArgs> | null;
    /**
     * The data used to update uso_desagues.
     */
    data: Prisma.XOR<Prisma.uso_desagueUpdateManyMutationInput, Prisma.uso_desagueUncheckedUpdateManyInput>;
    /**
     * Filter which uso_desagues to update
     */
    where?: Prisma.uso_desagueWhereInput;
    /**
     * Limit how many uso_desagues to update.
     */
    limit?: number;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.uso_desagueIncludeUpdateManyAndReturn<ExtArgs> | null;
};
/**
 * uso_desague upsert
 */
export type uso_desagueUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the uso_desague
     */
    select?: Prisma.uso_desagueSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the uso_desague
     */
    omit?: Prisma.uso_desagueOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.uso_desagueInclude<ExtArgs> | null;
    /**
     * The filter to search for the uso_desague to update in case it exists.
     */
    where: Prisma.uso_desagueWhereUniqueInput;
    /**
     * In case the uso_desague found by the `where` argument doesn't exist, create a new uso_desague with this data.
     */
    create: Prisma.XOR<Prisma.uso_desagueCreateInput, Prisma.uso_desagueUncheckedCreateInput>;
    /**
     * In case the uso_desague was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.uso_desagueUpdateInput, Prisma.uso_desagueUncheckedUpdateInput>;
};
/**
 * uso_desague delete
 */
export type uso_desagueDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the uso_desague
     */
    select?: Prisma.uso_desagueSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the uso_desague
     */
    omit?: Prisma.uso_desagueOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.uso_desagueInclude<ExtArgs> | null;
    /**
     * Filter which uso_desague to delete.
     */
    where: Prisma.uso_desagueWhereUniqueInput;
};
/**
 * uso_desague deleteMany
 */
export type uso_desagueDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which uso_desagues to delete
     */
    where?: Prisma.uso_desagueWhereInput;
    /**
     * Limit how many uso_desagues to delete.
     */
    limit?: number;
};
/**
 * uso_desague.eps
 */
export type uso_desague$epsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * uso_desague.inspecciones
 */
export type uso_desague$inspeccionesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * uso_desague without action
 */
export type uso_desagueDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the uso_desague
     */
    select?: Prisma.uso_desagueSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the uso_desague
     */
    omit?: Prisma.uso_desagueOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.uso_desagueInclude<ExtArgs> | null;
};
export {};
//# sourceMappingURL=uso_desague.d.ts.map