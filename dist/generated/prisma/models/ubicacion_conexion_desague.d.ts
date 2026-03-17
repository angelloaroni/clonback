import type * as runtime from "@prisma/client/runtime/library";
import type * as Prisma from "../internal/prismaNamespace.js";
/**
 * Model ubicacion_conexion_desague
 *
 */
export type ubicacion_conexion_desagueModel = runtime.Types.Result.DefaultSelection<Prisma.$ubicacion_conexion_desaguePayload>;
export type AggregateUbicacion_conexion_desague = {
    _count: Ubicacion_conexion_desagueCountAggregateOutputType | null;
    _avg: Ubicacion_conexion_desagueAvgAggregateOutputType | null;
    _sum: Ubicacion_conexion_desagueSumAggregateOutputType | null;
    _min: Ubicacion_conexion_desagueMinAggregateOutputType | null;
    _max: Ubicacion_conexion_desagueMaxAggregateOutputType | null;
};
export type Ubicacion_conexion_desagueAvgAggregateOutputType = {
    id_UCdesague: number | null;
    id_eps: number | null;
};
export type Ubicacion_conexion_desagueSumAggregateOutputType = {
    id_UCdesague: number | null;
    id_eps: number | null;
};
export type Ubicacion_conexion_desagueMinAggregateOutputType = {
    id_UCdesague: number | null;
    nombre_UCdesague: string | null;
    evidencia_UCdesague: string | null;
    id_eps: number | null;
};
export type Ubicacion_conexion_desagueMaxAggregateOutputType = {
    id_UCdesague: number | null;
    nombre_UCdesague: string | null;
    evidencia_UCdesague: string | null;
    id_eps: number | null;
};
export type Ubicacion_conexion_desagueCountAggregateOutputType = {
    id_UCdesague: number;
    nombre_UCdesague: number;
    evidencia_UCdesague: number;
    id_eps: number;
    _all: number;
};
export type Ubicacion_conexion_desagueAvgAggregateInputType = {
    id_UCdesague?: true;
    id_eps?: true;
};
export type Ubicacion_conexion_desagueSumAggregateInputType = {
    id_UCdesague?: true;
    id_eps?: true;
};
export type Ubicacion_conexion_desagueMinAggregateInputType = {
    id_UCdesague?: true;
    nombre_UCdesague?: true;
    evidencia_UCdesague?: true;
    id_eps?: true;
};
export type Ubicacion_conexion_desagueMaxAggregateInputType = {
    id_UCdesague?: true;
    nombre_UCdesague?: true;
    evidencia_UCdesague?: true;
    id_eps?: true;
};
export type Ubicacion_conexion_desagueCountAggregateInputType = {
    id_UCdesague?: true;
    nombre_UCdesague?: true;
    evidencia_UCdesague?: true;
    id_eps?: true;
    _all?: true;
};
export type Ubicacion_conexion_desagueAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which ubicacion_conexion_desague to aggregate.
     */
    where?: Prisma.ubicacion_conexion_desagueWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of ubicacion_conexion_desagues to fetch.
     */
    orderBy?: Prisma.ubicacion_conexion_desagueOrderByWithRelationInput | Prisma.ubicacion_conexion_desagueOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.ubicacion_conexion_desagueWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` ubicacion_conexion_desagues from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` ubicacion_conexion_desagues.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned ubicacion_conexion_desagues
    **/
    _count?: true | Ubicacion_conexion_desagueCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
    **/
    _avg?: Ubicacion_conexion_desagueAvgAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
    **/
    _sum?: Ubicacion_conexion_desagueSumAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: Ubicacion_conexion_desagueMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: Ubicacion_conexion_desagueMaxAggregateInputType;
};
export type GetUbicacion_conexion_desagueAggregateType<T extends Ubicacion_conexion_desagueAggregateArgs> = {
    [P in keyof T & keyof AggregateUbicacion_conexion_desague]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateUbicacion_conexion_desague[P]> : Prisma.GetScalarType<T[P], AggregateUbicacion_conexion_desague[P]>;
};
export type ubicacion_conexion_desagueGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ubicacion_conexion_desagueWhereInput;
    orderBy?: Prisma.ubicacion_conexion_desagueOrderByWithAggregationInput | Prisma.ubicacion_conexion_desagueOrderByWithAggregationInput[];
    by: Prisma.Ubicacion_conexion_desagueScalarFieldEnum[] | Prisma.Ubicacion_conexion_desagueScalarFieldEnum;
    having?: Prisma.ubicacion_conexion_desagueScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: Ubicacion_conexion_desagueCountAggregateInputType | true;
    _avg?: Ubicacion_conexion_desagueAvgAggregateInputType;
    _sum?: Ubicacion_conexion_desagueSumAggregateInputType;
    _min?: Ubicacion_conexion_desagueMinAggregateInputType;
    _max?: Ubicacion_conexion_desagueMaxAggregateInputType;
};
export type Ubicacion_conexion_desagueGroupByOutputType = {
    id_UCdesague: number;
    nombre_UCdesague: string | null;
    evidencia_UCdesague: string | null;
    id_eps: number | null;
    _count: Ubicacion_conexion_desagueCountAggregateOutputType | null;
    _avg: Ubicacion_conexion_desagueAvgAggregateOutputType | null;
    _sum: Ubicacion_conexion_desagueSumAggregateOutputType | null;
    _min: Ubicacion_conexion_desagueMinAggregateOutputType | null;
    _max: Ubicacion_conexion_desagueMaxAggregateOutputType | null;
};
type GetUbicacion_conexion_desagueGroupByPayload<T extends ubicacion_conexion_desagueGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<Ubicacion_conexion_desagueGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof Ubicacion_conexion_desagueGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], Ubicacion_conexion_desagueGroupByOutputType[P]> : Prisma.GetScalarType<T[P], Ubicacion_conexion_desagueGroupByOutputType[P]>;
}>>;
export type ubicacion_conexion_desagueWhereInput = {
    AND?: Prisma.ubicacion_conexion_desagueWhereInput | Prisma.ubicacion_conexion_desagueWhereInput[];
    OR?: Prisma.ubicacion_conexion_desagueWhereInput[];
    NOT?: Prisma.ubicacion_conexion_desagueWhereInput | Prisma.ubicacion_conexion_desagueWhereInput[];
    id_UCdesague?: Prisma.IntFilter<"ubicacion_conexion_desague"> | number;
    nombre_UCdesague?: Prisma.StringNullableFilter<"ubicacion_conexion_desague"> | string | null;
    evidencia_UCdesague?: Prisma.StringNullableFilter<"ubicacion_conexion_desague"> | string | null;
    id_eps?: Prisma.IntNullableFilter<"ubicacion_conexion_desague"> | number | null;
    eps?: Prisma.XOR<Prisma.EpsNullableScalarRelationFilter, Prisma.epsWhereInput> | null;
    inspecciones?: Prisma.Inspeccion_desagueListRelationFilter;
};
export type ubicacion_conexion_desagueOrderByWithRelationInput = {
    id_UCdesague?: Prisma.SortOrder;
    nombre_UCdesague?: Prisma.SortOrderInput | Prisma.SortOrder;
    evidencia_UCdesague?: Prisma.SortOrderInput | Prisma.SortOrder;
    id_eps?: Prisma.SortOrderInput | Prisma.SortOrder;
    eps?: Prisma.epsOrderByWithRelationInput;
    inspecciones?: Prisma.inspeccion_desagueOrderByRelationAggregateInput;
};
export type ubicacion_conexion_desagueWhereUniqueInput = Prisma.AtLeast<{
    id_UCdesague?: number;
    AND?: Prisma.ubicacion_conexion_desagueWhereInput | Prisma.ubicacion_conexion_desagueWhereInput[];
    OR?: Prisma.ubicacion_conexion_desagueWhereInput[];
    NOT?: Prisma.ubicacion_conexion_desagueWhereInput | Prisma.ubicacion_conexion_desagueWhereInput[];
    nombre_UCdesague?: Prisma.StringNullableFilter<"ubicacion_conexion_desague"> | string | null;
    evidencia_UCdesague?: Prisma.StringNullableFilter<"ubicacion_conexion_desague"> | string | null;
    id_eps?: Prisma.IntNullableFilter<"ubicacion_conexion_desague"> | number | null;
    eps?: Prisma.XOR<Prisma.EpsNullableScalarRelationFilter, Prisma.epsWhereInput> | null;
    inspecciones?: Prisma.Inspeccion_desagueListRelationFilter;
}, "id_UCdesague">;
export type ubicacion_conexion_desagueOrderByWithAggregationInput = {
    id_UCdesague?: Prisma.SortOrder;
    nombre_UCdesague?: Prisma.SortOrderInput | Prisma.SortOrder;
    evidencia_UCdesague?: Prisma.SortOrderInput | Prisma.SortOrder;
    id_eps?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.ubicacion_conexion_desagueCountOrderByAggregateInput;
    _avg?: Prisma.ubicacion_conexion_desagueAvgOrderByAggregateInput;
    _max?: Prisma.ubicacion_conexion_desagueMaxOrderByAggregateInput;
    _min?: Prisma.ubicacion_conexion_desagueMinOrderByAggregateInput;
    _sum?: Prisma.ubicacion_conexion_desagueSumOrderByAggregateInput;
};
export type ubicacion_conexion_desagueScalarWhereWithAggregatesInput = {
    AND?: Prisma.ubicacion_conexion_desagueScalarWhereWithAggregatesInput | Prisma.ubicacion_conexion_desagueScalarWhereWithAggregatesInput[];
    OR?: Prisma.ubicacion_conexion_desagueScalarWhereWithAggregatesInput[];
    NOT?: Prisma.ubicacion_conexion_desagueScalarWhereWithAggregatesInput | Prisma.ubicacion_conexion_desagueScalarWhereWithAggregatesInput[];
    id_UCdesague?: Prisma.IntWithAggregatesFilter<"ubicacion_conexion_desague"> | number;
    nombre_UCdesague?: Prisma.StringNullableWithAggregatesFilter<"ubicacion_conexion_desague"> | string | null;
    evidencia_UCdesague?: Prisma.StringNullableWithAggregatesFilter<"ubicacion_conexion_desague"> | string | null;
    id_eps?: Prisma.IntNullableWithAggregatesFilter<"ubicacion_conexion_desague"> | number | null;
};
export type ubicacion_conexion_desagueCreateInput = {
    nombre_UCdesague?: string | null;
    evidencia_UCdesague?: string | null;
    eps?: Prisma.epsCreateNestedOneWithoutUbicacionConexionDesaguesInput;
    inspecciones?: Prisma.inspeccion_desagueCreateNestedManyWithoutUbicacionInput;
};
export type ubicacion_conexion_desagueUncheckedCreateInput = {
    id_UCdesague?: number;
    nombre_UCdesague?: string | null;
    evidencia_UCdesague?: string | null;
    id_eps?: number | null;
    inspecciones?: Prisma.inspeccion_desagueUncheckedCreateNestedManyWithoutUbicacionInput;
};
export type ubicacion_conexion_desagueUpdateInput = {
    nombre_UCdesague?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    evidencia_UCdesague?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    eps?: Prisma.epsUpdateOneWithoutUbicacionConexionDesaguesNestedInput;
    inspecciones?: Prisma.inspeccion_desagueUpdateManyWithoutUbicacionNestedInput;
};
export type ubicacion_conexion_desagueUncheckedUpdateInput = {
    id_UCdesague?: Prisma.IntFieldUpdateOperationsInput | number;
    nombre_UCdesague?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    evidencia_UCdesague?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    inspecciones?: Prisma.inspeccion_desagueUncheckedUpdateManyWithoutUbicacionNestedInput;
};
export type ubicacion_conexion_desagueCreateManyInput = {
    id_UCdesague?: number;
    nombre_UCdesague?: string | null;
    evidencia_UCdesague?: string | null;
    id_eps?: number | null;
};
export type ubicacion_conexion_desagueUpdateManyMutationInput = {
    nombre_UCdesague?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    evidencia_UCdesague?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type ubicacion_conexion_desagueUncheckedUpdateManyInput = {
    id_UCdesague?: Prisma.IntFieldUpdateOperationsInput | number;
    nombre_UCdesague?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    evidencia_UCdesague?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type Ubicacion_conexion_desagueListRelationFilter = {
    every?: Prisma.ubicacion_conexion_desagueWhereInput;
    some?: Prisma.ubicacion_conexion_desagueWhereInput;
    none?: Prisma.ubicacion_conexion_desagueWhereInput;
};
export type ubicacion_conexion_desagueOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type ubicacion_conexion_desagueCountOrderByAggregateInput = {
    id_UCdesague?: Prisma.SortOrder;
    nombre_UCdesague?: Prisma.SortOrder;
    evidencia_UCdesague?: Prisma.SortOrder;
    id_eps?: Prisma.SortOrder;
};
export type ubicacion_conexion_desagueAvgOrderByAggregateInput = {
    id_UCdesague?: Prisma.SortOrder;
    id_eps?: Prisma.SortOrder;
};
export type ubicacion_conexion_desagueMaxOrderByAggregateInput = {
    id_UCdesague?: Prisma.SortOrder;
    nombre_UCdesague?: Prisma.SortOrder;
    evidencia_UCdesague?: Prisma.SortOrder;
    id_eps?: Prisma.SortOrder;
};
export type ubicacion_conexion_desagueMinOrderByAggregateInput = {
    id_UCdesague?: Prisma.SortOrder;
    nombre_UCdesague?: Prisma.SortOrder;
    evidencia_UCdesague?: Prisma.SortOrder;
    id_eps?: Prisma.SortOrder;
};
export type ubicacion_conexion_desagueSumOrderByAggregateInput = {
    id_UCdesague?: Prisma.SortOrder;
    id_eps?: Prisma.SortOrder;
};
export type Ubicacion_conexion_desagueNullableScalarRelationFilter = {
    is?: Prisma.ubicacion_conexion_desagueWhereInput | null;
    isNot?: Prisma.ubicacion_conexion_desagueWhereInput | null;
};
export type ubicacion_conexion_desagueCreateNestedManyWithoutEpsInput = {
    create?: Prisma.XOR<Prisma.ubicacion_conexion_desagueCreateWithoutEpsInput, Prisma.ubicacion_conexion_desagueUncheckedCreateWithoutEpsInput> | Prisma.ubicacion_conexion_desagueCreateWithoutEpsInput[] | Prisma.ubicacion_conexion_desagueUncheckedCreateWithoutEpsInput[];
    connectOrCreate?: Prisma.ubicacion_conexion_desagueCreateOrConnectWithoutEpsInput | Prisma.ubicacion_conexion_desagueCreateOrConnectWithoutEpsInput[];
    createMany?: Prisma.ubicacion_conexion_desagueCreateManyEpsInputEnvelope;
    connect?: Prisma.ubicacion_conexion_desagueWhereUniqueInput | Prisma.ubicacion_conexion_desagueWhereUniqueInput[];
};
export type ubicacion_conexion_desagueUncheckedCreateNestedManyWithoutEpsInput = {
    create?: Prisma.XOR<Prisma.ubicacion_conexion_desagueCreateWithoutEpsInput, Prisma.ubicacion_conexion_desagueUncheckedCreateWithoutEpsInput> | Prisma.ubicacion_conexion_desagueCreateWithoutEpsInput[] | Prisma.ubicacion_conexion_desagueUncheckedCreateWithoutEpsInput[];
    connectOrCreate?: Prisma.ubicacion_conexion_desagueCreateOrConnectWithoutEpsInput | Prisma.ubicacion_conexion_desagueCreateOrConnectWithoutEpsInput[];
    createMany?: Prisma.ubicacion_conexion_desagueCreateManyEpsInputEnvelope;
    connect?: Prisma.ubicacion_conexion_desagueWhereUniqueInput | Prisma.ubicacion_conexion_desagueWhereUniqueInput[];
};
export type ubicacion_conexion_desagueUpdateManyWithoutEpsNestedInput = {
    create?: Prisma.XOR<Prisma.ubicacion_conexion_desagueCreateWithoutEpsInput, Prisma.ubicacion_conexion_desagueUncheckedCreateWithoutEpsInput> | Prisma.ubicacion_conexion_desagueCreateWithoutEpsInput[] | Prisma.ubicacion_conexion_desagueUncheckedCreateWithoutEpsInput[];
    connectOrCreate?: Prisma.ubicacion_conexion_desagueCreateOrConnectWithoutEpsInput | Prisma.ubicacion_conexion_desagueCreateOrConnectWithoutEpsInput[];
    upsert?: Prisma.ubicacion_conexion_desagueUpsertWithWhereUniqueWithoutEpsInput | Prisma.ubicacion_conexion_desagueUpsertWithWhereUniqueWithoutEpsInput[];
    createMany?: Prisma.ubicacion_conexion_desagueCreateManyEpsInputEnvelope;
    set?: Prisma.ubicacion_conexion_desagueWhereUniqueInput | Prisma.ubicacion_conexion_desagueWhereUniqueInput[];
    disconnect?: Prisma.ubicacion_conexion_desagueWhereUniqueInput | Prisma.ubicacion_conexion_desagueWhereUniqueInput[];
    delete?: Prisma.ubicacion_conexion_desagueWhereUniqueInput | Prisma.ubicacion_conexion_desagueWhereUniqueInput[];
    connect?: Prisma.ubicacion_conexion_desagueWhereUniqueInput | Prisma.ubicacion_conexion_desagueWhereUniqueInput[];
    update?: Prisma.ubicacion_conexion_desagueUpdateWithWhereUniqueWithoutEpsInput | Prisma.ubicacion_conexion_desagueUpdateWithWhereUniqueWithoutEpsInput[];
    updateMany?: Prisma.ubicacion_conexion_desagueUpdateManyWithWhereWithoutEpsInput | Prisma.ubicacion_conexion_desagueUpdateManyWithWhereWithoutEpsInput[];
    deleteMany?: Prisma.ubicacion_conexion_desagueScalarWhereInput | Prisma.ubicacion_conexion_desagueScalarWhereInput[];
};
export type ubicacion_conexion_desagueUncheckedUpdateManyWithoutEpsNestedInput = {
    create?: Prisma.XOR<Prisma.ubicacion_conexion_desagueCreateWithoutEpsInput, Prisma.ubicacion_conexion_desagueUncheckedCreateWithoutEpsInput> | Prisma.ubicacion_conexion_desagueCreateWithoutEpsInput[] | Prisma.ubicacion_conexion_desagueUncheckedCreateWithoutEpsInput[];
    connectOrCreate?: Prisma.ubicacion_conexion_desagueCreateOrConnectWithoutEpsInput | Prisma.ubicacion_conexion_desagueCreateOrConnectWithoutEpsInput[];
    upsert?: Prisma.ubicacion_conexion_desagueUpsertWithWhereUniqueWithoutEpsInput | Prisma.ubicacion_conexion_desagueUpsertWithWhereUniqueWithoutEpsInput[];
    createMany?: Prisma.ubicacion_conexion_desagueCreateManyEpsInputEnvelope;
    set?: Prisma.ubicacion_conexion_desagueWhereUniqueInput | Prisma.ubicacion_conexion_desagueWhereUniqueInput[];
    disconnect?: Prisma.ubicacion_conexion_desagueWhereUniqueInput | Prisma.ubicacion_conexion_desagueWhereUniqueInput[];
    delete?: Prisma.ubicacion_conexion_desagueWhereUniqueInput | Prisma.ubicacion_conexion_desagueWhereUniqueInput[];
    connect?: Prisma.ubicacion_conexion_desagueWhereUniqueInput | Prisma.ubicacion_conexion_desagueWhereUniqueInput[];
    update?: Prisma.ubicacion_conexion_desagueUpdateWithWhereUniqueWithoutEpsInput | Prisma.ubicacion_conexion_desagueUpdateWithWhereUniqueWithoutEpsInput[];
    updateMany?: Prisma.ubicacion_conexion_desagueUpdateManyWithWhereWithoutEpsInput | Prisma.ubicacion_conexion_desagueUpdateManyWithWhereWithoutEpsInput[];
    deleteMany?: Prisma.ubicacion_conexion_desagueScalarWhereInput | Prisma.ubicacion_conexion_desagueScalarWhereInput[];
};
export type ubicacion_conexion_desagueCreateNestedOneWithoutInspeccionesInput = {
    create?: Prisma.XOR<Prisma.ubicacion_conexion_desagueCreateWithoutInspeccionesInput, Prisma.ubicacion_conexion_desagueUncheckedCreateWithoutInspeccionesInput>;
    connectOrCreate?: Prisma.ubicacion_conexion_desagueCreateOrConnectWithoutInspeccionesInput;
    connect?: Prisma.ubicacion_conexion_desagueWhereUniqueInput;
};
export type ubicacion_conexion_desagueUpdateOneWithoutInspeccionesNestedInput = {
    create?: Prisma.XOR<Prisma.ubicacion_conexion_desagueCreateWithoutInspeccionesInput, Prisma.ubicacion_conexion_desagueUncheckedCreateWithoutInspeccionesInput>;
    connectOrCreate?: Prisma.ubicacion_conexion_desagueCreateOrConnectWithoutInspeccionesInput;
    upsert?: Prisma.ubicacion_conexion_desagueUpsertWithoutInspeccionesInput;
    disconnect?: Prisma.ubicacion_conexion_desagueWhereInput | boolean;
    delete?: Prisma.ubicacion_conexion_desagueWhereInput | boolean;
    connect?: Prisma.ubicacion_conexion_desagueWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.ubicacion_conexion_desagueUpdateToOneWithWhereWithoutInspeccionesInput, Prisma.ubicacion_conexion_desagueUpdateWithoutInspeccionesInput>, Prisma.ubicacion_conexion_desagueUncheckedUpdateWithoutInspeccionesInput>;
};
export type ubicacion_conexion_desagueCreateWithoutEpsInput = {
    nombre_UCdesague?: string | null;
    evidencia_UCdesague?: string | null;
    inspecciones?: Prisma.inspeccion_desagueCreateNestedManyWithoutUbicacionInput;
};
export type ubicacion_conexion_desagueUncheckedCreateWithoutEpsInput = {
    id_UCdesague?: number;
    nombre_UCdesague?: string | null;
    evidencia_UCdesague?: string | null;
    inspecciones?: Prisma.inspeccion_desagueUncheckedCreateNestedManyWithoutUbicacionInput;
};
export type ubicacion_conexion_desagueCreateOrConnectWithoutEpsInput = {
    where: Prisma.ubicacion_conexion_desagueWhereUniqueInput;
    create: Prisma.XOR<Prisma.ubicacion_conexion_desagueCreateWithoutEpsInput, Prisma.ubicacion_conexion_desagueUncheckedCreateWithoutEpsInput>;
};
export type ubicacion_conexion_desagueCreateManyEpsInputEnvelope = {
    data: Prisma.ubicacion_conexion_desagueCreateManyEpsInput | Prisma.ubicacion_conexion_desagueCreateManyEpsInput[];
    skipDuplicates?: boolean;
};
export type ubicacion_conexion_desagueUpsertWithWhereUniqueWithoutEpsInput = {
    where: Prisma.ubicacion_conexion_desagueWhereUniqueInput;
    update: Prisma.XOR<Prisma.ubicacion_conexion_desagueUpdateWithoutEpsInput, Prisma.ubicacion_conexion_desagueUncheckedUpdateWithoutEpsInput>;
    create: Prisma.XOR<Prisma.ubicacion_conexion_desagueCreateWithoutEpsInput, Prisma.ubicacion_conexion_desagueUncheckedCreateWithoutEpsInput>;
};
export type ubicacion_conexion_desagueUpdateWithWhereUniqueWithoutEpsInput = {
    where: Prisma.ubicacion_conexion_desagueWhereUniqueInput;
    data: Prisma.XOR<Prisma.ubicacion_conexion_desagueUpdateWithoutEpsInput, Prisma.ubicacion_conexion_desagueUncheckedUpdateWithoutEpsInput>;
};
export type ubicacion_conexion_desagueUpdateManyWithWhereWithoutEpsInput = {
    where: Prisma.ubicacion_conexion_desagueScalarWhereInput;
    data: Prisma.XOR<Prisma.ubicacion_conexion_desagueUpdateManyMutationInput, Prisma.ubicacion_conexion_desagueUncheckedUpdateManyWithoutEpsInput>;
};
export type ubicacion_conexion_desagueScalarWhereInput = {
    AND?: Prisma.ubicacion_conexion_desagueScalarWhereInput | Prisma.ubicacion_conexion_desagueScalarWhereInput[];
    OR?: Prisma.ubicacion_conexion_desagueScalarWhereInput[];
    NOT?: Prisma.ubicacion_conexion_desagueScalarWhereInput | Prisma.ubicacion_conexion_desagueScalarWhereInput[];
    id_UCdesague?: Prisma.IntFilter<"ubicacion_conexion_desague"> | number;
    nombre_UCdesague?: Prisma.StringNullableFilter<"ubicacion_conexion_desague"> | string | null;
    evidencia_UCdesague?: Prisma.StringNullableFilter<"ubicacion_conexion_desague"> | string | null;
    id_eps?: Prisma.IntNullableFilter<"ubicacion_conexion_desague"> | number | null;
};
export type ubicacion_conexion_desagueCreateWithoutInspeccionesInput = {
    nombre_UCdesague?: string | null;
    evidencia_UCdesague?: string | null;
    eps?: Prisma.epsCreateNestedOneWithoutUbicacionConexionDesaguesInput;
};
export type ubicacion_conexion_desagueUncheckedCreateWithoutInspeccionesInput = {
    id_UCdesague?: number;
    nombre_UCdesague?: string | null;
    evidencia_UCdesague?: string | null;
    id_eps?: number | null;
};
export type ubicacion_conexion_desagueCreateOrConnectWithoutInspeccionesInput = {
    where: Prisma.ubicacion_conexion_desagueWhereUniqueInput;
    create: Prisma.XOR<Prisma.ubicacion_conexion_desagueCreateWithoutInspeccionesInput, Prisma.ubicacion_conexion_desagueUncheckedCreateWithoutInspeccionesInput>;
};
export type ubicacion_conexion_desagueUpsertWithoutInspeccionesInput = {
    update: Prisma.XOR<Prisma.ubicacion_conexion_desagueUpdateWithoutInspeccionesInput, Prisma.ubicacion_conexion_desagueUncheckedUpdateWithoutInspeccionesInput>;
    create: Prisma.XOR<Prisma.ubicacion_conexion_desagueCreateWithoutInspeccionesInput, Prisma.ubicacion_conexion_desagueUncheckedCreateWithoutInspeccionesInput>;
    where?: Prisma.ubicacion_conexion_desagueWhereInput;
};
export type ubicacion_conexion_desagueUpdateToOneWithWhereWithoutInspeccionesInput = {
    where?: Prisma.ubicacion_conexion_desagueWhereInput;
    data: Prisma.XOR<Prisma.ubicacion_conexion_desagueUpdateWithoutInspeccionesInput, Prisma.ubicacion_conexion_desagueUncheckedUpdateWithoutInspeccionesInput>;
};
export type ubicacion_conexion_desagueUpdateWithoutInspeccionesInput = {
    nombre_UCdesague?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    evidencia_UCdesague?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    eps?: Prisma.epsUpdateOneWithoutUbicacionConexionDesaguesNestedInput;
};
export type ubicacion_conexion_desagueUncheckedUpdateWithoutInspeccionesInput = {
    id_UCdesague?: Prisma.IntFieldUpdateOperationsInput | number;
    nombre_UCdesague?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    evidencia_UCdesague?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type ubicacion_conexion_desagueCreateManyEpsInput = {
    id_UCdesague?: number;
    nombre_UCdesague?: string | null;
    evidencia_UCdesague?: string | null;
};
export type ubicacion_conexion_desagueUpdateWithoutEpsInput = {
    nombre_UCdesague?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    evidencia_UCdesague?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    inspecciones?: Prisma.inspeccion_desagueUpdateManyWithoutUbicacionNestedInput;
};
export type ubicacion_conexion_desagueUncheckedUpdateWithoutEpsInput = {
    id_UCdesague?: Prisma.IntFieldUpdateOperationsInput | number;
    nombre_UCdesague?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    evidencia_UCdesague?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    inspecciones?: Prisma.inspeccion_desagueUncheckedUpdateManyWithoutUbicacionNestedInput;
};
export type ubicacion_conexion_desagueUncheckedUpdateManyWithoutEpsInput = {
    id_UCdesague?: Prisma.IntFieldUpdateOperationsInput | number;
    nombre_UCdesague?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    evidencia_UCdesague?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
/**
 * Count Type Ubicacion_conexion_desagueCountOutputType
 */
export type Ubicacion_conexion_desagueCountOutputType = {
    inspecciones: number;
};
export type Ubicacion_conexion_desagueCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    inspecciones?: boolean | Ubicacion_conexion_desagueCountOutputTypeCountInspeccionesArgs;
};
/**
 * Ubicacion_conexion_desagueCountOutputType without action
 */
export type Ubicacion_conexion_desagueCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Ubicacion_conexion_desagueCountOutputType
     */
    select?: Prisma.Ubicacion_conexion_desagueCountOutputTypeSelect<ExtArgs> | null;
};
/**
 * Ubicacion_conexion_desagueCountOutputType without action
 */
export type Ubicacion_conexion_desagueCountOutputTypeCountInspeccionesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.inspeccion_desagueWhereInput;
};
export type ubicacion_conexion_desagueSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id_UCdesague?: boolean;
    nombre_UCdesague?: boolean;
    evidencia_UCdesague?: boolean;
    id_eps?: boolean;
    eps?: boolean | Prisma.ubicacion_conexion_desague$epsArgs<ExtArgs>;
    inspecciones?: boolean | Prisma.ubicacion_conexion_desague$inspeccionesArgs<ExtArgs>;
    _count?: boolean | Prisma.Ubicacion_conexion_desagueCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["ubicacion_conexion_desague"]>;
export type ubicacion_conexion_desagueSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id_UCdesague?: boolean;
    nombre_UCdesague?: boolean;
    evidencia_UCdesague?: boolean;
    id_eps?: boolean;
    eps?: boolean | Prisma.ubicacion_conexion_desague$epsArgs<ExtArgs>;
}, ExtArgs["result"]["ubicacion_conexion_desague"]>;
export type ubicacion_conexion_desagueSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id_UCdesague?: boolean;
    nombre_UCdesague?: boolean;
    evidencia_UCdesague?: boolean;
    id_eps?: boolean;
    eps?: boolean | Prisma.ubicacion_conexion_desague$epsArgs<ExtArgs>;
}, ExtArgs["result"]["ubicacion_conexion_desague"]>;
export type ubicacion_conexion_desagueSelectScalar = {
    id_UCdesague?: boolean;
    nombre_UCdesague?: boolean;
    evidencia_UCdesague?: boolean;
    id_eps?: boolean;
};
export type ubicacion_conexion_desagueOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id_UCdesague" | "nombre_UCdesague" | "evidencia_UCdesague" | "id_eps", ExtArgs["result"]["ubicacion_conexion_desague"]>;
export type ubicacion_conexion_desagueInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    eps?: boolean | Prisma.ubicacion_conexion_desague$epsArgs<ExtArgs>;
    inspecciones?: boolean | Prisma.ubicacion_conexion_desague$inspeccionesArgs<ExtArgs>;
    _count?: boolean | Prisma.Ubicacion_conexion_desagueCountOutputTypeDefaultArgs<ExtArgs>;
};
export type ubicacion_conexion_desagueIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    eps?: boolean | Prisma.ubicacion_conexion_desague$epsArgs<ExtArgs>;
};
export type ubicacion_conexion_desagueIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    eps?: boolean | Prisma.ubicacion_conexion_desague$epsArgs<ExtArgs>;
};
export type $ubicacion_conexion_desaguePayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "ubicacion_conexion_desague";
    objects: {
        eps: Prisma.$epsPayload<ExtArgs> | null;
        inspecciones: Prisma.$inspeccion_desaguePayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id_UCdesague: number;
        nombre_UCdesague: string | null;
        evidencia_UCdesague: string | null;
        id_eps: number | null;
    }, ExtArgs["result"]["ubicacion_conexion_desague"]>;
    composites: {};
};
export type ubicacion_conexion_desagueGetPayload<S extends boolean | null | undefined | ubicacion_conexion_desagueDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$ubicacion_conexion_desaguePayload, S>;
export type ubicacion_conexion_desagueCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<ubicacion_conexion_desagueFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: Ubicacion_conexion_desagueCountAggregateInputType | true;
};
export interface ubicacion_conexion_desagueDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['ubicacion_conexion_desague'];
        meta: {
            name: 'ubicacion_conexion_desague';
        };
    };
    /**
     * Find zero or one Ubicacion_conexion_desague that matches the filter.
     * @param {ubicacion_conexion_desagueFindUniqueArgs} args - Arguments to find a Ubicacion_conexion_desague
     * @example
     * // Get one Ubicacion_conexion_desague
     * const ubicacion_conexion_desague = await prisma.ubicacion_conexion_desague.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ubicacion_conexion_desagueFindUniqueArgs>(args: Prisma.SelectSubset<T, ubicacion_conexion_desagueFindUniqueArgs<ExtArgs>>): Prisma.Prisma__ubicacion_conexion_desagueClient<runtime.Types.Result.GetResult<Prisma.$ubicacion_conexion_desaguePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one Ubicacion_conexion_desague that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ubicacion_conexion_desagueFindUniqueOrThrowArgs} args - Arguments to find a Ubicacion_conexion_desague
     * @example
     * // Get one Ubicacion_conexion_desague
     * const ubicacion_conexion_desague = await prisma.ubicacion_conexion_desague.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ubicacion_conexion_desagueFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, ubicacion_conexion_desagueFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__ubicacion_conexion_desagueClient<runtime.Types.Result.GetResult<Prisma.$ubicacion_conexion_desaguePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Ubicacion_conexion_desague that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ubicacion_conexion_desagueFindFirstArgs} args - Arguments to find a Ubicacion_conexion_desague
     * @example
     * // Get one Ubicacion_conexion_desague
     * const ubicacion_conexion_desague = await prisma.ubicacion_conexion_desague.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ubicacion_conexion_desagueFindFirstArgs>(args?: Prisma.SelectSubset<T, ubicacion_conexion_desagueFindFirstArgs<ExtArgs>>): Prisma.Prisma__ubicacion_conexion_desagueClient<runtime.Types.Result.GetResult<Prisma.$ubicacion_conexion_desaguePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Ubicacion_conexion_desague that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ubicacion_conexion_desagueFindFirstOrThrowArgs} args - Arguments to find a Ubicacion_conexion_desague
     * @example
     * // Get one Ubicacion_conexion_desague
     * const ubicacion_conexion_desague = await prisma.ubicacion_conexion_desague.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ubicacion_conexion_desagueFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, ubicacion_conexion_desagueFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__ubicacion_conexion_desagueClient<runtime.Types.Result.GetResult<Prisma.$ubicacion_conexion_desaguePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more Ubicacion_conexion_desagues that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ubicacion_conexion_desagueFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Ubicacion_conexion_desagues
     * const ubicacion_conexion_desagues = await prisma.ubicacion_conexion_desague.findMany()
     *
     * // Get first 10 Ubicacion_conexion_desagues
     * const ubicacion_conexion_desagues = await prisma.ubicacion_conexion_desague.findMany({ take: 10 })
     *
     * // Only select the `id_UCdesague`
     * const ubicacion_conexion_desagueWithId_UCdesagueOnly = await prisma.ubicacion_conexion_desague.findMany({ select: { id_UCdesague: true } })
     *
     */
    findMany<T extends ubicacion_conexion_desagueFindManyArgs>(args?: Prisma.SelectSubset<T, ubicacion_conexion_desagueFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ubicacion_conexion_desaguePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a Ubicacion_conexion_desague.
     * @param {ubicacion_conexion_desagueCreateArgs} args - Arguments to create a Ubicacion_conexion_desague.
     * @example
     * // Create one Ubicacion_conexion_desague
     * const Ubicacion_conexion_desague = await prisma.ubicacion_conexion_desague.create({
     *   data: {
     *     // ... data to create a Ubicacion_conexion_desague
     *   }
     * })
     *
     */
    create<T extends ubicacion_conexion_desagueCreateArgs>(args: Prisma.SelectSubset<T, ubicacion_conexion_desagueCreateArgs<ExtArgs>>): Prisma.Prisma__ubicacion_conexion_desagueClient<runtime.Types.Result.GetResult<Prisma.$ubicacion_conexion_desaguePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many Ubicacion_conexion_desagues.
     * @param {ubicacion_conexion_desagueCreateManyArgs} args - Arguments to create many Ubicacion_conexion_desagues.
     * @example
     * // Create many Ubicacion_conexion_desagues
     * const ubicacion_conexion_desague = await prisma.ubicacion_conexion_desague.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends ubicacion_conexion_desagueCreateManyArgs>(args?: Prisma.SelectSubset<T, ubicacion_conexion_desagueCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create many Ubicacion_conexion_desagues and returns the data saved in the database.
     * @param {ubicacion_conexion_desagueCreateManyAndReturnArgs} args - Arguments to create many Ubicacion_conexion_desagues.
     * @example
     * // Create many Ubicacion_conexion_desagues
     * const ubicacion_conexion_desague = await prisma.ubicacion_conexion_desague.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many Ubicacion_conexion_desagues and only return the `id_UCdesague`
     * const ubicacion_conexion_desagueWithId_UCdesagueOnly = await prisma.ubicacion_conexion_desague.createManyAndReturn({
     *   select: { id_UCdesague: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends ubicacion_conexion_desagueCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, ubicacion_conexion_desagueCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ubicacion_conexion_desaguePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    /**
     * Delete a Ubicacion_conexion_desague.
     * @param {ubicacion_conexion_desagueDeleteArgs} args - Arguments to delete one Ubicacion_conexion_desague.
     * @example
     * // Delete one Ubicacion_conexion_desague
     * const Ubicacion_conexion_desague = await prisma.ubicacion_conexion_desague.delete({
     *   where: {
     *     // ... filter to delete one Ubicacion_conexion_desague
     *   }
     * })
     *
     */
    delete<T extends ubicacion_conexion_desagueDeleteArgs>(args: Prisma.SelectSubset<T, ubicacion_conexion_desagueDeleteArgs<ExtArgs>>): Prisma.Prisma__ubicacion_conexion_desagueClient<runtime.Types.Result.GetResult<Prisma.$ubicacion_conexion_desaguePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one Ubicacion_conexion_desague.
     * @param {ubicacion_conexion_desagueUpdateArgs} args - Arguments to update one Ubicacion_conexion_desague.
     * @example
     * // Update one Ubicacion_conexion_desague
     * const ubicacion_conexion_desague = await prisma.ubicacion_conexion_desague.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends ubicacion_conexion_desagueUpdateArgs>(args: Prisma.SelectSubset<T, ubicacion_conexion_desagueUpdateArgs<ExtArgs>>): Prisma.Prisma__ubicacion_conexion_desagueClient<runtime.Types.Result.GetResult<Prisma.$ubicacion_conexion_desaguePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more Ubicacion_conexion_desagues.
     * @param {ubicacion_conexion_desagueDeleteManyArgs} args - Arguments to filter Ubicacion_conexion_desagues to delete.
     * @example
     * // Delete a few Ubicacion_conexion_desagues
     * const { count } = await prisma.ubicacion_conexion_desague.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends ubicacion_conexion_desagueDeleteManyArgs>(args?: Prisma.SelectSubset<T, ubicacion_conexion_desagueDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Ubicacion_conexion_desagues.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ubicacion_conexion_desagueUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Ubicacion_conexion_desagues
     * const ubicacion_conexion_desague = await prisma.ubicacion_conexion_desague.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends ubicacion_conexion_desagueUpdateManyArgs>(args: Prisma.SelectSubset<T, ubicacion_conexion_desagueUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Ubicacion_conexion_desagues and returns the data updated in the database.
     * @param {ubicacion_conexion_desagueUpdateManyAndReturnArgs} args - Arguments to update many Ubicacion_conexion_desagues.
     * @example
     * // Update many Ubicacion_conexion_desagues
     * const ubicacion_conexion_desague = await prisma.ubicacion_conexion_desague.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more Ubicacion_conexion_desagues and only return the `id_UCdesague`
     * const ubicacion_conexion_desagueWithId_UCdesagueOnly = await prisma.ubicacion_conexion_desague.updateManyAndReturn({
     *   select: { id_UCdesague: true },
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
    updateManyAndReturn<T extends ubicacion_conexion_desagueUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, ubicacion_conexion_desagueUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ubicacion_conexion_desaguePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    /**
     * Create or update one Ubicacion_conexion_desague.
     * @param {ubicacion_conexion_desagueUpsertArgs} args - Arguments to update or create a Ubicacion_conexion_desague.
     * @example
     * // Update or create a Ubicacion_conexion_desague
     * const ubicacion_conexion_desague = await prisma.ubicacion_conexion_desague.upsert({
     *   create: {
     *     // ... data to create a Ubicacion_conexion_desague
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Ubicacion_conexion_desague we want to update
     *   }
     * })
     */
    upsert<T extends ubicacion_conexion_desagueUpsertArgs>(args: Prisma.SelectSubset<T, ubicacion_conexion_desagueUpsertArgs<ExtArgs>>): Prisma.Prisma__ubicacion_conexion_desagueClient<runtime.Types.Result.GetResult<Prisma.$ubicacion_conexion_desaguePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of Ubicacion_conexion_desagues.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ubicacion_conexion_desagueCountArgs} args - Arguments to filter Ubicacion_conexion_desagues to count.
     * @example
     * // Count the number of Ubicacion_conexion_desagues
     * const count = await prisma.ubicacion_conexion_desague.count({
     *   where: {
     *     // ... the filter for the Ubicacion_conexion_desagues we want to count
     *   }
     * })
    **/
    count<T extends ubicacion_conexion_desagueCountArgs>(args?: Prisma.Subset<T, ubicacion_conexion_desagueCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], Ubicacion_conexion_desagueCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a Ubicacion_conexion_desague.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Ubicacion_conexion_desagueAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends Ubicacion_conexion_desagueAggregateArgs>(args: Prisma.Subset<T, Ubicacion_conexion_desagueAggregateArgs>): Prisma.PrismaPromise<GetUbicacion_conexion_desagueAggregateType<T>>;
    /**
     * Group by Ubicacion_conexion_desague.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ubicacion_conexion_desagueGroupByArgs} args - Group by arguments.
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
    groupBy<T extends ubicacion_conexion_desagueGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: ubicacion_conexion_desagueGroupByArgs['orderBy'];
    } : {
        orderBy?: ubicacion_conexion_desagueGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, ubicacion_conexion_desagueGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUbicacion_conexion_desagueGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the ubicacion_conexion_desague model
     */
    readonly fields: ubicacion_conexion_desagueFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for ubicacion_conexion_desague.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__ubicacion_conexion_desagueClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    eps<T extends Prisma.ubicacion_conexion_desague$epsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.ubicacion_conexion_desague$epsArgs<ExtArgs>>): Prisma.Prisma__epsClient<runtime.Types.Result.GetResult<Prisma.$epsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    inspecciones<T extends Prisma.ubicacion_conexion_desague$inspeccionesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.ubicacion_conexion_desague$inspeccionesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$inspeccion_desaguePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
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
 * Fields of the ubicacion_conexion_desague model
 */
export interface ubicacion_conexion_desagueFieldRefs {
    readonly id_UCdesague: Prisma.FieldRef<"ubicacion_conexion_desague", 'Int'>;
    readonly nombre_UCdesague: Prisma.FieldRef<"ubicacion_conexion_desague", 'String'>;
    readonly evidencia_UCdesague: Prisma.FieldRef<"ubicacion_conexion_desague", 'String'>;
    readonly id_eps: Prisma.FieldRef<"ubicacion_conexion_desague", 'Int'>;
}
/**
 * ubicacion_conexion_desague findUnique
 */
export type ubicacion_conexion_desagueFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ubicacion_conexion_desague
     */
    select?: Prisma.ubicacion_conexion_desagueSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ubicacion_conexion_desague
     */
    omit?: Prisma.ubicacion_conexion_desagueOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ubicacion_conexion_desagueInclude<ExtArgs> | null;
    /**
     * Filter, which ubicacion_conexion_desague to fetch.
     */
    where: Prisma.ubicacion_conexion_desagueWhereUniqueInput;
};
/**
 * ubicacion_conexion_desague findUniqueOrThrow
 */
export type ubicacion_conexion_desagueFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ubicacion_conexion_desague
     */
    select?: Prisma.ubicacion_conexion_desagueSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ubicacion_conexion_desague
     */
    omit?: Prisma.ubicacion_conexion_desagueOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ubicacion_conexion_desagueInclude<ExtArgs> | null;
    /**
     * Filter, which ubicacion_conexion_desague to fetch.
     */
    where: Prisma.ubicacion_conexion_desagueWhereUniqueInput;
};
/**
 * ubicacion_conexion_desague findFirst
 */
export type ubicacion_conexion_desagueFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ubicacion_conexion_desague
     */
    select?: Prisma.ubicacion_conexion_desagueSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ubicacion_conexion_desague
     */
    omit?: Prisma.ubicacion_conexion_desagueOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ubicacion_conexion_desagueInclude<ExtArgs> | null;
    /**
     * Filter, which ubicacion_conexion_desague to fetch.
     */
    where?: Prisma.ubicacion_conexion_desagueWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of ubicacion_conexion_desagues to fetch.
     */
    orderBy?: Prisma.ubicacion_conexion_desagueOrderByWithRelationInput | Prisma.ubicacion_conexion_desagueOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for ubicacion_conexion_desagues.
     */
    cursor?: Prisma.ubicacion_conexion_desagueWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` ubicacion_conexion_desagues from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` ubicacion_conexion_desagues.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of ubicacion_conexion_desagues.
     */
    distinct?: Prisma.Ubicacion_conexion_desagueScalarFieldEnum | Prisma.Ubicacion_conexion_desagueScalarFieldEnum[];
};
/**
 * ubicacion_conexion_desague findFirstOrThrow
 */
export type ubicacion_conexion_desagueFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ubicacion_conexion_desague
     */
    select?: Prisma.ubicacion_conexion_desagueSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ubicacion_conexion_desague
     */
    omit?: Prisma.ubicacion_conexion_desagueOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ubicacion_conexion_desagueInclude<ExtArgs> | null;
    /**
     * Filter, which ubicacion_conexion_desague to fetch.
     */
    where?: Prisma.ubicacion_conexion_desagueWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of ubicacion_conexion_desagues to fetch.
     */
    orderBy?: Prisma.ubicacion_conexion_desagueOrderByWithRelationInput | Prisma.ubicacion_conexion_desagueOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for ubicacion_conexion_desagues.
     */
    cursor?: Prisma.ubicacion_conexion_desagueWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` ubicacion_conexion_desagues from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` ubicacion_conexion_desagues.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of ubicacion_conexion_desagues.
     */
    distinct?: Prisma.Ubicacion_conexion_desagueScalarFieldEnum | Prisma.Ubicacion_conexion_desagueScalarFieldEnum[];
};
/**
 * ubicacion_conexion_desague findMany
 */
export type ubicacion_conexion_desagueFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ubicacion_conexion_desague
     */
    select?: Prisma.ubicacion_conexion_desagueSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ubicacion_conexion_desague
     */
    omit?: Prisma.ubicacion_conexion_desagueOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ubicacion_conexion_desagueInclude<ExtArgs> | null;
    /**
     * Filter, which ubicacion_conexion_desagues to fetch.
     */
    where?: Prisma.ubicacion_conexion_desagueWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of ubicacion_conexion_desagues to fetch.
     */
    orderBy?: Prisma.ubicacion_conexion_desagueOrderByWithRelationInput | Prisma.ubicacion_conexion_desagueOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing ubicacion_conexion_desagues.
     */
    cursor?: Prisma.ubicacion_conexion_desagueWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` ubicacion_conexion_desagues from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` ubicacion_conexion_desagues.
     */
    skip?: number;
    distinct?: Prisma.Ubicacion_conexion_desagueScalarFieldEnum | Prisma.Ubicacion_conexion_desagueScalarFieldEnum[];
};
/**
 * ubicacion_conexion_desague create
 */
export type ubicacion_conexion_desagueCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ubicacion_conexion_desague
     */
    select?: Prisma.ubicacion_conexion_desagueSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ubicacion_conexion_desague
     */
    omit?: Prisma.ubicacion_conexion_desagueOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ubicacion_conexion_desagueInclude<ExtArgs> | null;
    /**
     * The data needed to create a ubicacion_conexion_desague.
     */
    data?: Prisma.XOR<Prisma.ubicacion_conexion_desagueCreateInput, Prisma.ubicacion_conexion_desagueUncheckedCreateInput>;
};
/**
 * ubicacion_conexion_desague createMany
 */
export type ubicacion_conexion_desagueCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many ubicacion_conexion_desagues.
     */
    data: Prisma.ubicacion_conexion_desagueCreateManyInput | Prisma.ubicacion_conexion_desagueCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * ubicacion_conexion_desague createManyAndReturn
 */
export type ubicacion_conexion_desagueCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ubicacion_conexion_desague
     */
    select?: Prisma.ubicacion_conexion_desagueSelectCreateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the ubicacion_conexion_desague
     */
    omit?: Prisma.ubicacion_conexion_desagueOmit<ExtArgs> | null;
    /**
     * The data used to create many ubicacion_conexion_desagues.
     */
    data: Prisma.ubicacion_conexion_desagueCreateManyInput | Prisma.ubicacion_conexion_desagueCreateManyInput[];
    skipDuplicates?: boolean;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ubicacion_conexion_desagueIncludeCreateManyAndReturn<ExtArgs> | null;
};
/**
 * ubicacion_conexion_desague update
 */
export type ubicacion_conexion_desagueUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ubicacion_conexion_desague
     */
    select?: Prisma.ubicacion_conexion_desagueSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ubicacion_conexion_desague
     */
    omit?: Prisma.ubicacion_conexion_desagueOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ubicacion_conexion_desagueInclude<ExtArgs> | null;
    /**
     * The data needed to update a ubicacion_conexion_desague.
     */
    data: Prisma.XOR<Prisma.ubicacion_conexion_desagueUpdateInput, Prisma.ubicacion_conexion_desagueUncheckedUpdateInput>;
    /**
     * Choose, which ubicacion_conexion_desague to update.
     */
    where: Prisma.ubicacion_conexion_desagueWhereUniqueInput;
};
/**
 * ubicacion_conexion_desague updateMany
 */
export type ubicacion_conexion_desagueUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update ubicacion_conexion_desagues.
     */
    data: Prisma.XOR<Prisma.ubicacion_conexion_desagueUpdateManyMutationInput, Prisma.ubicacion_conexion_desagueUncheckedUpdateManyInput>;
    /**
     * Filter which ubicacion_conexion_desagues to update
     */
    where?: Prisma.ubicacion_conexion_desagueWhereInput;
    /**
     * Limit how many ubicacion_conexion_desagues to update.
     */
    limit?: number;
};
/**
 * ubicacion_conexion_desague updateManyAndReturn
 */
export type ubicacion_conexion_desagueUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ubicacion_conexion_desague
     */
    select?: Prisma.ubicacion_conexion_desagueSelectUpdateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the ubicacion_conexion_desague
     */
    omit?: Prisma.ubicacion_conexion_desagueOmit<ExtArgs> | null;
    /**
     * The data used to update ubicacion_conexion_desagues.
     */
    data: Prisma.XOR<Prisma.ubicacion_conexion_desagueUpdateManyMutationInput, Prisma.ubicacion_conexion_desagueUncheckedUpdateManyInput>;
    /**
     * Filter which ubicacion_conexion_desagues to update
     */
    where?: Prisma.ubicacion_conexion_desagueWhereInput;
    /**
     * Limit how many ubicacion_conexion_desagues to update.
     */
    limit?: number;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ubicacion_conexion_desagueIncludeUpdateManyAndReturn<ExtArgs> | null;
};
/**
 * ubicacion_conexion_desague upsert
 */
export type ubicacion_conexion_desagueUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ubicacion_conexion_desague
     */
    select?: Prisma.ubicacion_conexion_desagueSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ubicacion_conexion_desague
     */
    omit?: Prisma.ubicacion_conexion_desagueOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ubicacion_conexion_desagueInclude<ExtArgs> | null;
    /**
     * The filter to search for the ubicacion_conexion_desague to update in case it exists.
     */
    where: Prisma.ubicacion_conexion_desagueWhereUniqueInput;
    /**
     * In case the ubicacion_conexion_desague found by the `where` argument doesn't exist, create a new ubicacion_conexion_desague with this data.
     */
    create: Prisma.XOR<Prisma.ubicacion_conexion_desagueCreateInput, Prisma.ubicacion_conexion_desagueUncheckedCreateInput>;
    /**
     * In case the ubicacion_conexion_desague was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.ubicacion_conexion_desagueUpdateInput, Prisma.ubicacion_conexion_desagueUncheckedUpdateInput>;
};
/**
 * ubicacion_conexion_desague delete
 */
export type ubicacion_conexion_desagueDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ubicacion_conexion_desague
     */
    select?: Prisma.ubicacion_conexion_desagueSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ubicacion_conexion_desague
     */
    omit?: Prisma.ubicacion_conexion_desagueOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ubicacion_conexion_desagueInclude<ExtArgs> | null;
    /**
     * Filter which ubicacion_conexion_desague to delete.
     */
    where: Prisma.ubicacion_conexion_desagueWhereUniqueInput;
};
/**
 * ubicacion_conexion_desague deleteMany
 */
export type ubicacion_conexion_desagueDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which ubicacion_conexion_desagues to delete
     */
    where?: Prisma.ubicacion_conexion_desagueWhereInput;
    /**
     * Limit how many ubicacion_conexion_desagues to delete.
     */
    limit?: number;
};
/**
 * ubicacion_conexion_desague.eps
 */
export type ubicacion_conexion_desague$epsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * ubicacion_conexion_desague.inspecciones
 */
export type ubicacion_conexion_desague$inspeccionesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * ubicacion_conexion_desague without action
 */
export type ubicacion_conexion_desagueDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ubicacion_conexion_desague
     */
    select?: Prisma.ubicacion_conexion_desagueSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ubicacion_conexion_desague
     */
    omit?: Prisma.ubicacion_conexion_desagueOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ubicacion_conexion_desagueInclude<ExtArgs> | null;
};
export {};
//# sourceMappingURL=ubicacion_conexion_desague.d.ts.map