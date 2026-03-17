import type * as runtime from "@prisma/client/runtime/library";
import type * as Prisma from "../internal/prismaNamespace.js";
/**
 * Model inspeccion_desague
 *
 */
export type inspeccion_desagueModel = runtime.Types.Result.DefaultSelection<Prisma.$inspeccion_desaguePayload>;
export type AggregateInspeccion_desague = {
    _count: Inspeccion_desagueCountAggregateOutputType | null;
    _avg: Inspeccion_desagueAvgAggregateOutputType | null;
    _sum: Inspeccion_desagueSumAggregateOutputType | null;
    _min: Inspeccion_desagueMinAggregateOutputType | null;
    _max: Inspeccion_desagueMaxAggregateOutputType | null;
};
export type Inspeccion_desagueAvgAggregateOutputType = {
    id_inspeccion_desague: number | null;
    id_ficha: number | null;
    id_Cdesague: number | null;
    id_UCdesague: number | null;
    id_geoDesague: number | null;
    id_Udesague: number | null;
    id_eps: number | null;
};
export type Inspeccion_desagueSumAggregateOutputType = {
    id_inspeccion_desague: number | null;
    id_ficha: number | null;
    id_Cdesague: number | null;
    id_UCdesague: number | null;
    id_geoDesague: number | null;
    id_Udesague: number | null;
    id_eps: number | null;
};
export type Inspeccion_desagueMinAggregateOutputType = {
    id_inspeccion_desague: number | null;
    id_ficha: number | null;
    id_Cdesague: number | null;
    id_UCdesague: number | null;
    id_geoDesague: number | null;
    id_Udesague: number | null;
    id_eps: number | null;
};
export type Inspeccion_desagueMaxAggregateOutputType = {
    id_inspeccion_desague: number | null;
    id_ficha: number | null;
    id_Cdesague: number | null;
    id_UCdesague: number | null;
    id_geoDesague: number | null;
    id_Udesague: number | null;
    id_eps: number | null;
};
export type Inspeccion_desagueCountAggregateOutputType = {
    id_inspeccion_desague: number;
    id_ficha: number;
    id_Cdesague: number;
    id_UCdesague: number;
    id_geoDesague: number;
    id_Udesague: number;
    id_eps: number;
    _all: number;
};
export type Inspeccion_desagueAvgAggregateInputType = {
    id_inspeccion_desague?: true;
    id_ficha?: true;
    id_Cdesague?: true;
    id_UCdesague?: true;
    id_geoDesague?: true;
    id_Udesague?: true;
    id_eps?: true;
};
export type Inspeccion_desagueSumAggregateInputType = {
    id_inspeccion_desague?: true;
    id_ficha?: true;
    id_Cdesague?: true;
    id_UCdesague?: true;
    id_geoDesague?: true;
    id_Udesague?: true;
    id_eps?: true;
};
export type Inspeccion_desagueMinAggregateInputType = {
    id_inspeccion_desague?: true;
    id_ficha?: true;
    id_Cdesague?: true;
    id_UCdesague?: true;
    id_geoDesague?: true;
    id_Udesague?: true;
    id_eps?: true;
};
export type Inspeccion_desagueMaxAggregateInputType = {
    id_inspeccion_desague?: true;
    id_ficha?: true;
    id_Cdesague?: true;
    id_UCdesague?: true;
    id_geoDesague?: true;
    id_Udesague?: true;
    id_eps?: true;
};
export type Inspeccion_desagueCountAggregateInputType = {
    id_inspeccion_desague?: true;
    id_ficha?: true;
    id_Cdesague?: true;
    id_UCdesague?: true;
    id_geoDesague?: true;
    id_Udesague?: true;
    id_eps?: true;
    _all?: true;
};
export type Inspeccion_desagueAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which inspeccion_desague to aggregate.
     */
    where?: Prisma.inspeccion_desagueWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of inspeccion_desagues to fetch.
     */
    orderBy?: Prisma.inspeccion_desagueOrderByWithRelationInput | Prisma.inspeccion_desagueOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.inspeccion_desagueWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` inspeccion_desagues from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` inspeccion_desagues.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned inspeccion_desagues
    **/
    _count?: true | Inspeccion_desagueCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
    **/
    _avg?: Inspeccion_desagueAvgAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
    **/
    _sum?: Inspeccion_desagueSumAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: Inspeccion_desagueMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: Inspeccion_desagueMaxAggregateInputType;
};
export type GetInspeccion_desagueAggregateType<T extends Inspeccion_desagueAggregateArgs> = {
    [P in keyof T & keyof AggregateInspeccion_desague]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateInspeccion_desague[P]> : Prisma.GetScalarType<T[P], AggregateInspeccion_desague[P]>;
};
export type inspeccion_desagueGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.inspeccion_desagueWhereInput;
    orderBy?: Prisma.inspeccion_desagueOrderByWithAggregationInput | Prisma.inspeccion_desagueOrderByWithAggregationInput[];
    by: Prisma.Inspeccion_desagueScalarFieldEnum[] | Prisma.Inspeccion_desagueScalarFieldEnum;
    having?: Prisma.inspeccion_desagueScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: Inspeccion_desagueCountAggregateInputType | true;
    _avg?: Inspeccion_desagueAvgAggregateInputType;
    _sum?: Inspeccion_desagueSumAggregateInputType;
    _min?: Inspeccion_desagueMinAggregateInputType;
    _max?: Inspeccion_desagueMaxAggregateInputType;
};
export type Inspeccion_desagueGroupByOutputType = {
    id_inspeccion_desague: number;
    id_ficha: number | null;
    id_Cdesague: number | null;
    id_UCdesague: number | null;
    id_geoDesague: number | null;
    id_Udesague: number | null;
    id_eps: number | null;
    _count: Inspeccion_desagueCountAggregateOutputType | null;
    _avg: Inspeccion_desagueAvgAggregateOutputType | null;
    _sum: Inspeccion_desagueSumAggregateOutputType | null;
    _min: Inspeccion_desagueMinAggregateOutputType | null;
    _max: Inspeccion_desagueMaxAggregateOutputType | null;
};
type GetInspeccion_desagueGroupByPayload<T extends inspeccion_desagueGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<Inspeccion_desagueGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof Inspeccion_desagueGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], Inspeccion_desagueGroupByOutputType[P]> : Prisma.GetScalarType<T[P], Inspeccion_desagueGroupByOutputType[P]>;
}>>;
export type inspeccion_desagueWhereInput = {
    AND?: Prisma.inspeccion_desagueWhereInput | Prisma.inspeccion_desagueWhereInput[];
    OR?: Prisma.inspeccion_desagueWhereInput[];
    NOT?: Prisma.inspeccion_desagueWhereInput | Prisma.inspeccion_desagueWhereInput[];
    id_inspeccion_desague?: Prisma.IntFilter<"inspeccion_desague"> | number;
    id_ficha?: Prisma.IntNullableFilter<"inspeccion_desague"> | number | null;
    id_Cdesague?: Prisma.IntNullableFilter<"inspeccion_desague"> | number | null;
    id_UCdesague?: Prisma.IntNullableFilter<"inspeccion_desague"> | number | null;
    id_geoDesague?: Prisma.IntNullableFilter<"inspeccion_desague"> | number | null;
    id_Udesague?: Prisma.IntNullableFilter<"inspeccion_desague"> | number | null;
    id_eps?: Prisma.IntNullableFilter<"inspeccion_desague"> | number | null;
    ficha?: Prisma.XOR<Prisma.FichaNullableScalarRelationFilter, Prisma.fichaWhereInput> | null;
    estado?: Prisma.XOR<Prisma.Estado_caja_desagueNullableScalarRelationFilter, Prisma.estado_caja_desagueWhereInput> | null;
    ubicacion?: Prisma.XOR<Prisma.Ubicacion_conexion_desagueNullableScalarRelationFilter, Prisma.ubicacion_conexion_desagueWhereInput> | null;
    georef?: Prisma.XOR<Prisma.Georreferencia_desagueNullableScalarRelationFilter, Prisma.georreferencia_desagueWhereInput> | null;
    uso?: Prisma.XOR<Prisma.Uso_desagueNullableScalarRelationFilter, Prisma.uso_desagueWhereInput> | null;
    eps?: Prisma.XOR<Prisma.EpsNullableScalarRelationFilter, Prisma.epsWhereInput> | null;
};
export type inspeccion_desagueOrderByWithRelationInput = {
    id_inspeccion_desague?: Prisma.SortOrder;
    id_ficha?: Prisma.SortOrderInput | Prisma.SortOrder;
    id_Cdesague?: Prisma.SortOrderInput | Prisma.SortOrder;
    id_UCdesague?: Prisma.SortOrderInput | Prisma.SortOrder;
    id_geoDesague?: Prisma.SortOrderInput | Prisma.SortOrder;
    id_Udesague?: Prisma.SortOrderInput | Prisma.SortOrder;
    id_eps?: Prisma.SortOrderInput | Prisma.SortOrder;
    ficha?: Prisma.fichaOrderByWithRelationInput;
    estado?: Prisma.estado_caja_desagueOrderByWithRelationInput;
    ubicacion?: Prisma.ubicacion_conexion_desagueOrderByWithRelationInput;
    georef?: Prisma.georreferencia_desagueOrderByWithRelationInput;
    uso?: Prisma.uso_desagueOrderByWithRelationInput;
    eps?: Prisma.epsOrderByWithRelationInput;
};
export type inspeccion_desagueWhereUniqueInput = Prisma.AtLeast<{
    id_inspeccion_desague?: number;
    AND?: Prisma.inspeccion_desagueWhereInput | Prisma.inspeccion_desagueWhereInput[];
    OR?: Prisma.inspeccion_desagueWhereInput[];
    NOT?: Prisma.inspeccion_desagueWhereInput | Prisma.inspeccion_desagueWhereInput[];
    id_ficha?: Prisma.IntNullableFilter<"inspeccion_desague"> | number | null;
    id_Cdesague?: Prisma.IntNullableFilter<"inspeccion_desague"> | number | null;
    id_UCdesague?: Prisma.IntNullableFilter<"inspeccion_desague"> | number | null;
    id_geoDesague?: Prisma.IntNullableFilter<"inspeccion_desague"> | number | null;
    id_Udesague?: Prisma.IntNullableFilter<"inspeccion_desague"> | number | null;
    id_eps?: Prisma.IntNullableFilter<"inspeccion_desague"> | number | null;
    ficha?: Prisma.XOR<Prisma.FichaNullableScalarRelationFilter, Prisma.fichaWhereInput> | null;
    estado?: Prisma.XOR<Prisma.Estado_caja_desagueNullableScalarRelationFilter, Prisma.estado_caja_desagueWhereInput> | null;
    ubicacion?: Prisma.XOR<Prisma.Ubicacion_conexion_desagueNullableScalarRelationFilter, Prisma.ubicacion_conexion_desagueWhereInput> | null;
    georef?: Prisma.XOR<Prisma.Georreferencia_desagueNullableScalarRelationFilter, Prisma.georreferencia_desagueWhereInput> | null;
    uso?: Prisma.XOR<Prisma.Uso_desagueNullableScalarRelationFilter, Prisma.uso_desagueWhereInput> | null;
    eps?: Prisma.XOR<Prisma.EpsNullableScalarRelationFilter, Prisma.epsWhereInput> | null;
}, "id_inspeccion_desague">;
export type inspeccion_desagueOrderByWithAggregationInput = {
    id_inspeccion_desague?: Prisma.SortOrder;
    id_ficha?: Prisma.SortOrderInput | Prisma.SortOrder;
    id_Cdesague?: Prisma.SortOrderInput | Prisma.SortOrder;
    id_UCdesague?: Prisma.SortOrderInput | Prisma.SortOrder;
    id_geoDesague?: Prisma.SortOrderInput | Prisma.SortOrder;
    id_Udesague?: Prisma.SortOrderInput | Prisma.SortOrder;
    id_eps?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.inspeccion_desagueCountOrderByAggregateInput;
    _avg?: Prisma.inspeccion_desagueAvgOrderByAggregateInput;
    _max?: Prisma.inspeccion_desagueMaxOrderByAggregateInput;
    _min?: Prisma.inspeccion_desagueMinOrderByAggregateInput;
    _sum?: Prisma.inspeccion_desagueSumOrderByAggregateInput;
};
export type inspeccion_desagueScalarWhereWithAggregatesInput = {
    AND?: Prisma.inspeccion_desagueScalarWhereWithAggregatesInput | Prisma.inspeccion_desagueScalarWhereWithAggregatesInput[];
    OR?: Prisma.inspeccion_desagueScalarWhereWithAggregatesInput[];
    NOT?: Prisma.inspeccion_desagueScalarWhereWithAggregatesInput | Prisma.inspeccion_desagueScalarWhereWithAggregatesInput[];
    id_inspeccion_desague?: Prisma.IntWithAggregatesFilter<"inspeccion_desague"> | number;
    id_ficha?: Prisma.IntNullableWithAggregatesFilter<"inspeccion_desague"> | number | null;
    id_Cdesague?: Prisma.IntNullableWithAggregatesFilter<"inspeccion_desague"> | number | null;
    id_UCdesague?: Prisma.IntNullableWithAggregatesFilter<"inspeccion_desague"> | number | null;
    id_geoDesague?: Prisma.IntNullableWithAggregatesFilter<"inspeccion_desague"> | number | null;
    id_Udesague?: Prisma.IntNullableWithAggregatesFilter<"inspeccion_desague"> | number | null;
    id_eps?: Prisma.IntNullableWithAggregatesFilter<"inspeccion_desague"> | number | null;
};
export type inspeccion_desagueCreateInput = {
    ficha?: Prisma.fichaCreateNestedOneWithoutInspecciones_desagueInput;
    estado?: Prisma.estado_caja_desagueCreateNestedOneWithoutInspeccionesInput;
    ubicacion?: Prisma.ubicacion_conexion_desagueCreateNestedOneWithoutInspeccionesInput;
    georef?: Prisma.georreferencia_desagueCreateNestedOneWithoutInspeccionesInput;
    uso?: Prisma.uso_desagueCreateNestedOneWithoutInspeccionesInput;
    eps?: Prisma.epsCreateNestedOneWithoutInspeccionDesaguesInput;
};
export type inspeccion_desagueUncheckedCreateInput = {
    id_inspeccion_desague?: number;
    id_ficha?: number | null;
    id_Cdesague?: number | null;
    id_UCdesague?: number | null;
    id_geoDesague?: number | null;
    id_Udesague?: number | null;
    id_eps?: number | null;
};
export type inspeccion_desagueUpdateInput = {
    ficha?: Prisma.fichaUpdateOneWithoutInspecciones_desagueNestedInput;
    estado?: Prisma.estado_caja_desagueUpdateOneWithoutInspeccionesNestedInput;
    ubicacion?: Prisma.ubicacion_conexion_desagueUpdateOneWithoutInspeccionesNestedInput;
    georef?: Prisma.georreferencia_desagueUpdateOneWithoutInspeccionesNestedInput;
    uso?: Prisma.uso_desagueUpdateOneWithoutInspeccionesNestedInput;
    eps?: Prisma.epsUpdateOneWithoutInspeccionDesaguesNestedInput;
};
export type inspeccion_desagueUncheckedUpdateInput = {
    id_inspeccion_desague?: Prisma.IntFieldUpdateOperationsInput | number;
    id_ficha?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_Cdesague?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_UCdesague?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_geoDesague?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_Udesague?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type inspeccion_desagueCreateManyInput = {
    id_inspeccion_desague?: number;
    id_ficha?: number | null;
    id_Cdesague?: number | null;
    id_UCdesague?: number | null;
    id_geoDesague?: number | null;
    id_Udesague?: number | null;
    id_eps?: number | null;
};
export type inspeccion_desagueUpdateManyMutationInput = {};
export type inspeccion_desagueUncheckedUpdateManyInput = {
    id_inspeccion_desague?: Prisma.IntFieldUpdateOperationsInput | number;
    id_ficha?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_Cdesague?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_UCdesague?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_geoDesague?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_Udesague?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type Inspeccion_desagueListRelationFilter = {
    every?: Prisma.inspeccion_desagueWhereInput;
    some?: Prisma.inspeccion_desagueWhereInput;
    none?: Prisma.inspeccion_desagueWhereInput;
};
export type inspeccion_desagueOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type inspeccion_desagueCountOrderByAggregateInput = {
    id_inspeccion_desague?: Prisma.SortOrder;
    id_ficha?: Prisma.SortOrder;
    id_Cdesague?: Prisma.SortOrder;
    id_UCdesague?: Prisma.SortOrder;
    id_geoDesague?: Prisma.SortOrder;
    id_Udesague?: Prisma.SortOrder;
    id_eps?: Prisma.SortOrder;
};
export type inspeccion_desagueAvgOrderByAggregateInput = {
    id_inspeccion_desague?: Prisma.SortOrder;
    id_ficha?: Prisma.SortOrder;
    id_Cdesague?: Prisma.SortOrder;
    id_UCdesague?: Prisma.SortOrder;
    id_geoDesague?: Prisma.SortOrder;
    id_Udesague?: Prisma.SortOrder;
    id_eps?: Prisma.SortOrder;
};
export type inspeccion_desagueMaxOrderByAggregateInput = {
    id_inspeccion_desague?: Prisma.SortOrder;
    id_ficha?: Prisma.SortOrder;
    id_Cdesague?: Prisma.SortOrder;
    id_UCdesague?: Prisma.SortOrder;
    id_geoDesague?: Prisma.SortOrder;
    id_Udesague?: Prisma.SortOrder;
    id_eps?: Prisma.SortOrder;
};
export type inspeccion_desagueMinOrderByAggregateInput = {
    id_inspeccion_desague?: Prisma.SortOrder;
    id_ficha?: Prisma.SortOrder;
    id_Cdesague?: Prisma.SortOrder;
    id_UCdesague?: Prisma.SortOrder;
    id_geoDesague?: Prisma.SortOrder;
    id_Udesague?: Prisma.SortOrder;
    id_eps?: Prisma.SortOrder;
};
export type inspeccion_desagueSumOrderByAggregateInput = {
    id_inspeccion_desague?: Prisma.SortOrder;
    id_ficha?: Prisma.SortOrder;
    id_Cdesague?: Prisma.SortOrder;
    id_UCdesague?: Prisma.SortOrder;
    id_geoDesague?: Prisma.SortOrder;
    id_Udesague?: Prisma.SortOrder;
    id_eps?: Prisma.SortOrder;
};
export type inspeccion_desagueCreateNestedManyWithoutEpsInput = {
    create?: Prisma.XOR<Prisma.inspeccion_desagueCreateWithoutEpsInput, Prisma.inspeccion_desagueUncheckedCreateWithoutEpsInput> | Prisma.inspeccion_desagueCreateWithoutEpsInput[] | Prisma.inspeccion_desagueUncheckedCreateWithoutEpsInput[];
    connectOrCreate?: Prisma.inspeccion_desagueCreateOrConnectWithoutEpsInput | Prisma.inspeccion_desagueCreateOrConnectWithoutEpsInput[];
    createMany?: Prisma.inspeccion_desagueCreateManyEpsInputEnvelope;
    connect?: Prisma.inspeccion_desagueWhereUniqueInput | Prisma.inspeccion_desagueWhereUniqueInput[];
};
export type inspeccion_desagueUncheckedCreateNestedManyWithoutEpsInput = {
    create?: Prisma.XOR<Prisma.inspeccion_desagueCreateWithoutEpsInput, Prisma.inspeccion_desagueUncheckedCreateWithoutEpsInput> | Prisma.inspeccion_desagueCreateWithoutEpsInput[] | Prisma.inspeccion_desagueUncheckedCreateWithoutEpsInput[];
    connectOrCreate?: Prisma.inspeccion_desagueCreateOrConnectWithoutEpsInput | Prisma.inspeccion_desagueCreateOrConnectWithoutEpsInput[];
    createMany?: Prisma.inspeccion_desagueCreateManyEpsInputEnvelope;
    connect?: Prisma.inspeccion_desagueWhereUniqueInput | Prisma.inspeccion_desagueWhereUniqueInput[];
};
export type inspeccion_desagueUpdateManyWithoutEpsNestedInput = {
    create?: Prisma.XOR<Prisma.inspeccion_desagueCreateWithoutEpsInput, Prisma.inspeccion_desagueUncheckedCreateWithoutEpsInput> | Prisma.inspeccion_desagueCreateWithoutEpsInput[] | Prisma.inspeccion_desagueUncheckedCreateWithoutEpsInput[];
    connectOrCreate?: Prisma.inspeccion_desagueCreateOrConnectWithoutEpsInput | Prisma.inspeccion_desagueCreateOrConnectWithoutEpsInput[];
    upsert?: Prisma.inspeccion_desagueUpsertWithWhereUniqueWithoutEpsInput | Prisma.inspeccion_desagueUpsertWithWhereUniqueWithoutEpsInput[];
    createMany?: Prisma.inspeccion_desagueCreateManyEpsInputEnvelope;
    set?: Prisma.inspeccion_desagueWhereUniqueInput | Prisma.inspeccion_desagueWhereUniqueInput[];
    disconnect?: Prisma.inspeccion_desagueWhereUniqueInput | Prisma.inspeccion_desagueWhereUniqueInput[];
    delete?: Prisma.inspeccion_desagueWhereUniqueInput | Prisma.inspeccion_desagueWhereUniqueInput[];
    connect?: Prisma.inspeccion_desagueWhereUniqueInput | Prisma.inspeccion_desagueWhereUniqueInput[];
    update?: Prisma.inspeccion_desagueUpdateWithWhereUniqueWithoutEpsInput | Prisma.inspeccion_desagueUpdateWithWhereUniqueWithoutEpsInput[];
    updateMany?: Prisma.inspeccion_desagueUpdateManyWithWhereWithoutEpsInput | Prisma.inspeccion_desagueUpdateManyWithWhereWithoutEpsInput[];
    deleteMany?: Prisma.inspeccion_desagueScalarWhereInput | Prisma.inspeccion_desagueScalarWhereInput[];
};
export type inspeccion_desagueUncheckedUpdateManyWithoutEpsNestedInput = {
    create?: Prisma.XOR<Prisma.inspeccion_desagueCreateWithoutEpsInput, Prisma.inspeccion_desagueUncheckedCreateWithoutEpsInput> | Prisma.inspeccion_desagueCreateWithoutEpsInput[] | Prisma.inspeccion_desagueUncheckedCreateWithoutEpsInput[];
    connectOrCreate?: Prisma.inspeccion_desagueCreateOrConnectWithoutEpsInput | Prisma.inspeccion_desagueCreateOrConnectWithoutEpsInput[];
    upsert?: Prisma.inspeccion_desagueUpsertWithWhereUniqueWithoutEpsInput | Prisma.inspeccion_desagueUpsertWithWhereUniqueWithoutEpsInput[];
    createMany?: Prisma.inspeccion_desagueCreateManyEpsInputEnvelope;
    set?: Prisma.inspeccion_desagueWhereUniqueInput | Prisma.inspeccion_desagueWhereUniqueInput[];
    disconnect?: Prisma.inspeccion_desagueWhereUniqueInput | Prisma.inspeccion_desagueWhereUniqueInput[];
    delete?: Prisma.inspeccion_desagueWhereUniqueInput | Prisma.inspeccion_desagueWhereUniqueInput[];
    connect?: Prisma.inspeccion_desagueWhereUniqueInput | Prisma.inspeccion_desagueWhereUniqueInput[];
    update?: Prisma.inspeccion_desagueUpdateWithWhereUniqueWithoutEpsInput | Prisma.inspeccion_desagueUpdateWithWhereUniqueWithoutEpsInput[];
    updateMany?: Prisma.inspeccion_desagueUpdateManyWithWhereWithoutEpsInput | Prisma.inspeccion_desagueUpdateManyWithWhereWithoutEpsInput[];
    deleteMany?: Prisma.inspeccion_desagueScalarWhereInput | Prisma.inspeccion_desagueScalarWhereInput[];
};
export type inspeccion_desagueCreateNestedManyWithoutFichaInput = {
    create?: Prisma.XOR<Prisma.inspeccion_desagueCreateWithoutFichaInput, Prisma.inspeccion_desagueUncheckedCreateWithoutFichaInput> | Prisma.inspeccion_desagueCreateWithoutFichaInput[] | Prisma.inspeccion_desagueUncheckedCreateWithoutFichaInput[];
    connectOrCreate?: Prisma.inspeccion_desagueCreateOrConnectWithoutFichaInput | Prisma.inspeccion_desagueCreateOrConnectWithoutFichaInput[];
    createMany?: Prisma.inspeccion_desagueCreateManyFichaInputEnvelope;
    connect?: Prisma.inspeccion_desagueWhereUniqueInput | Prisma.inspeccion_desagueWhereUniqueInput[];
};
export type inspeccion_desagueUncheckedCreateNestedManyWithoutFichaInput = {
    create?: Prisma.XOR<Prisma.inspeccion_desagueCreateWithoutFichaInput, Prisma.inspeccion_desagueUncheckedCreateWithoutFichaInput> | Prisma.inspeccion_desagueCreateWithoutFichaInput[] | Prisma.inspeccion_desagueUncheckedCreateWithoutFichaInput[];
    connectOrCreate?: Prisma.inspeccion_desagueCreateOrConnectWithoutFichaInput | Prisma.inspeccion_desagueCreateOrConnectWithoutFichaInput[];
    createMany?: Prisma.inspeccion_desagueCreateManyFichaInputEnvelope;
    connect?: Prisma.inspeccion_desagueWhereUniqueInput | Prisma.inspeccion_desagueWhereUniqueInput[];
};
export type inspeccion_desagueUpdateManyWithoutFichaNestedInput = {
    create?: Prisma.XOR<Prisma.inspeccion_desagueCreateWithoutFichaInput, Prisma.inspeccion_desagueUncheckedCreateWithoutFichaInput> | Prisma.inspeccion_desagueCreateWithoutFichaInput[] | Prisma.inspeccion_desagueUncheckedCreateWithoutFichaInput[];
    connectOrCreate?: Prisma.inspeccion_desagueCreateOrConnectWithoutFichaInput | Prisma.inspeccion_desagueCreateOrConnectWithoutFichaInput[];
    upsert?: Prisma.inspeccion_desagueUpsertWithWhereUniqueWithoutFichaInput | Prisma.inspeccion_desagueUpsertWithWhereUniqueWithoutFichaInput[];
    createMany?: Prisma.inspeccion_desagueCreateManyFichaInputEnvelope;
    set?: Prisma.inspeccion_desagueWhereUniqueInput | Prisma.inspeccion_desagueWhereUniqueInput[];
    disconnect?: Prisma.inspeccion_desagueWhereUniqueInput | Prisma.inspeccion_desagueWhereUniqueInput[];
    delete?: Prisma.inspeccion_desagueWhereUniqueInput | Prisma.inspeccion_desagueWhereUniqueInput[];
    connect?: Prisma.inspeccion_desagueWhereUniqueInput | Prisma.inspeccion_desagueWhereUniqueInput[];
    update?: Prisma.inspeccion_desagueUpdateWithWhereUniqueWithoutFichaInput | Prisma.inspeccion_desagueUpdateWithWhereUniqueWithoutFichaInput[];
    updateMany?: Prisma.inspeccion_desagueUpdateManyWithWhereWithoutFichaInput | Prisma.inspeccion_desagueUpdateManyWithWhereWithoutFichaInput[];
    deleteMany?: Prisma.inspeccion_desagueScalarWhereInput | Prisma.inspeccion_desagueScalarWhereInput[];
};
export type inspeccion_desagueUncheckedUpdateManyWithoutFichaNestedInput = {
    create?: Prisma.XOR<Prisma.inspeccion_desagueCreateWithoutFichaInput, Prisma.inspeccion_desagueUncheckedCreateWithoutFichaInput> | Prisma.inspeccion_desagueCreateWithoutFichaInput[] | Prisma.inspeccion_desagueUncheckedCreateWithoutFichaInput[];
    connectOrCreate?: Prisma.inspeccion_desagueCreateOrConnectWithoutFichaInput | Prisma.inspeccion_desagueCreateOrConnectWithoutFichaInput[];
    upsert?: Prisma.inspeccion_desagueUpsertWithWhereUniqueWithoutFichaInput | Prisma.inspeccion_desagueUpsertWithWhereUniqueWithoutFichaInput[];
    createMany?: Prisma.inspeccion_desagueCreateManyFichaInputEnvelope;
    set?: Prisma.inspeccion_desagueWhereUniqueInput | Prisma.inspeccion_desagueWhereUniqueInput[];
    disconnect?: Prisma.inspeccion_desagueWhereUniqueInput | Prisma.inspeccion_desagueWhereUniqueInput[];
    delete?: Prisma.inspeccion_desagueWhereUniqueInput | Prisma.inspeccion_desagueWhereUniqueInput[];
    connect?: Prisma.inspeccion_desagueWhereUniqueInput | Prisma.inspeccion_desagueWhereUniqueInput[];
    update?: Prisma.inspeccion_desagueUpdateWithWhereUniqueWithoutFichaInput | Prisma.inspeccion_desagueUpdateWithWhereUniqueWithoutFichaInput[];
    updateMany?: Prisma.inspeccion_desagueUpdateManyWithWhereWithoutFichaInput | Prisma.inspeccion_desagueUpdateManyWithWhereWithoutFichaInput[];
    deleteMany?: Prisma.inspeccion_desagueScalarWhereInput | Prisma.inspeccion_desagueScalarWhereInput[];
};
export type inspeccion_desagueCreateNestedManyWithoutEstadoInput = {
    create?: Prisma.XOR<Prisma.inspeccion_desagueCreateWithoutEstadoInput, Prisma.inspeccion_desagueUncheckedCreateWithoutEstadoInput> | Prisma.inspeccion_desagueCreateWithoutEstadoInput[] | Prisma.inspeccion_desagueUncheckedCreateWithoutEstadoInput[];
    connectOrCreate?: Prisma.inspeccion_desagueCreateOrConnectWithoutEstadoInput | Prisma.inspeccion_desagueCreateOrConnectWithoutEstadoInput[];
    createMany?: Prisma.inspeccion_desagueCreateManyEstadoInputEnvelope;
    connect?: Prisma.inspeccion_desagueWhereUniqueInput | Prisma.inspeccion_desagueWhereUniqueInput[];
};
export type inspeccion_desagueUncheckedCreateNestedManyWithoutEstadoInput = {
    create?: Prisma.XOR<Prisma.inspeccion_desagueCreateWithoutEstadoInput, Prisma.inspeccion_desagueUncheckedCreateWithoutEstadoInput> | Prisma.inspeccion_desagueCreateWithoutEstadoInput[] | Prisma.inspeccion_desagueUncheckedCreateWithoutEstadoInput[];
    connectOrCreate?: Prisma.inspeccion_desagueCreateOrConnectWithoutEstadoInput | Prisma.inspeccion_desagueCreateOrConnectWithoutEstadoInput[];
    createMany?: Prisma.inspeccion_desagueCreateManyEstadoInputEnvelope;
    connect?: Prisma.inspeccion_desagueWhereUniqueInput | Prisma.inspeccion_desagueWhereUniqueInput[];
};
export type inspeccion_desagueUpdateManyWithoutEstadoNestedInput = {
    create?: Prisma.XOR<Prisma.inspeccion_desagueCreateWithoutEstadoInput, Prisma.inspeccion_desagueUncheckedCreateWithoutEstadoInput> | Prisma.inspeccion_desagueCreateWithoutEstadoInput[] | Prisma.inspeccion_desagueUncheckedCreateWithoutEstadoInput[];
    connectOrCreate?: Prisma.inspeccion_desagueCreateOrConnectWithoutEstadoInput | Prisma.inspeccion_desagueCreateOrConnectWithoutEstadoInput[];
    upsert?: Prisma.inspeccion_desagueUpsertWithWhereUniqueWithoutEstadoInput | Prisma.inspeccion_desagueUpsertWithWhereUniqueWithoutEstadoInput[];
    createMany?: Prisma.inspeccion_desagueCreateManyEstadoInputEnvelope;
    set?: Prisma.inspeccion_desagueWhereUniqueInput | Prisma.inspeccion_desagueWhereUniqueInput[];
    disconnect?: Prisma.inspeccion_desagueWhereUniqueInput | Prisma.inspeccion_desagueWhereUniqueInput[];
    delete?: Prisma.inspeccion_desagueWhereUniqueInput | Prisma.inspeccion_desagueWhereUniqueInput[];
    connect?: Prisma.inspeccion_desagueWhereUniqueInput | Prisma.inspeccion_desagueWhereUniqueInput[];
    update?: Prisma.inspeccion_desagueUpdateWithWhereUniqueWithoutEstadoInput | Prisma.inspeccion_desagueUpdateWithWhereUniqueWithoutEstadoInput[];
    updateMany?: Prisma.inspeccion_desagueUpdateManyWithWhereWithoutEstadoInput | Prisma.inspeccion_desagueUpdateManyWithWhereWithoutEstadoInput[];
    deleteMany?: Prisma.inspeccion_desagueScalarWhereInput | Prisma.inspeccion_desagueScalarWhereInput[];
};
export type inspeccion_desagueUncheckedUpdateManyWithoutEstadoNestedInput = {
    create?: Prisma.XOR<Prisma.inspeccion_desagueCreateWithoutEstadoInput, Prisma.inspeccion_desagueUncheckedCreateWithoutEstadoInput> | Prisma.inspeccion_desagueCreateWithoutEstadoInput[] | Prisma.inspeccion_desagueUncheckedCreateWithoutEstadoInput[];
    connectOrCreate?: Prisma.inspeccion_desagueCreateOrConnectWithoutEstadoInput | Prisma.inspeccion_desagueCreateOrConnectWithoutEstadoInput[];
    upsert?: Prisma.inspeccion_desagueUpsertWithWhereUniqueWithoutEstadoInput | Prisma.inspeccion_desagueUpsertWithWhereUniqueWithoutEstadoInput[];
    createMany?: Prisma.inspeccion_desagueCreateManyEstadoInputEnvelope;
    set?: Prisma.inspeccion_desagueWhereUniqueInput | Prisma.inspeccion_desagueWhereUniqueInput[];
    disconnect?: Prisma.inspeccion_desagueWhereUniqueInput | Prisma.inspeccion_desagueWhereUniqueInput[];
    delete?: Prisma.inspeccion_desagueWhereUniqueInput | Prisma.inspeccion_desagueWhereUniqueInput[];
    connect?: Prisma.inspeccion_desagueWhereUniqueInput | Prisma.inspeccion_desagueWhereUniqueInput[];
    update?: Prisma.inspeccion_desagueUpdateWithWhereUniqueWithoutEstadoInput | Prisma.inspeccion_desagueUpdateWithWhereUniqueWithoutEstadoInput[];
    updateMany?: Prisma.inspeccion_desagueUpdateManyWithWhereWithoutEstadoInput | Prisma.inspeccion_desagueUpdateManyWithWhereWithoutEstadoInput[];
    deleteMany?: Prisma.inspeccion_desagueScalarWhereInput | Prisma.inspeccion_desagueScalarWhereInput[];
};
export type inspeccion_desagueCreateNestedManyWithoutUbicacionInput = {
    create?: Prisma.XOR<Prisma.inspeccion_desagueCreateWithoutUbicacionInput, Prisma.inspeccion_desagueUncheckedCreateWithoutUbicacionInput> | Prisma.inspeccion_desagueCreateWithoutUbicacionInput[] | Prisma.inspeccion_desagueUncheckedCreateWithoutUbicacionInput[];
    connectOrCreate?: Prisma.inspeccion_desagueCreateOrConnectWithoutUbicacionInput | Prisma.inspeccion_desagueCreateOrConnectWithoutUbicacionInput[];
    createMany?: Prisma.inspeccion_desagueCreateManyUbicacionInputEnvelope;
    connect?: Prisma.inspeccion_desagueWhereUniqueInput | Prisma.inspeccion_desagueWhereUniqueInput[];
};
export type inspeccion_desagueUncheckedCreateNestedManyWithoutUbicacionInput = {
    create?: Prisma.XOR<Prisma.inspeccion_desagueCreateWithoutUbicacionInput, Prisma.inspeccion_desagueUncheckedCreateWithoutUbicacionInput> | Prisma.inspeccion_desagueCreateWithoutUbicacionInput[] | Prisma.inspeccion_desagueUncheckedCreateWithoutUbicacionInput[];
    connectOrCreate?: Prisma.inspeccion_desagueCreateOrConnectWithoutUbicacionInput | Prisma.inspeccion_desagueCreateOrConnectWithoutUbicacionInput[];
    createMany?: Prisma.inspeccion_desagueCreateManyUbicacionInputEnvelope;
    connect?: Prisma.inspeccion_desagueWhereUniqueInput | Prisma.inspeccion_desagueWhereUniqueInput[];
};
export type inspeccion_desagueUpdateManyWithoutUbicacionNestedInput = {
    create?: Prisma.XOR<Prisma.inspeccion_desagueCreateWithoutUbicacionInput, Prisma.inspeccion_desagueUncheckedCreateWithoutUbicacionInput> | Prisma.inspeccion_desagueCreateWithoutUbicacionInput[] | Prisma.inspeccion_desagueUncheckedCreateWithoutUbicacionInput[];
    connectOrCreate?: Prisma.inspeccion_desagueCreateOrConnectWithoutUbicacionInput | Prisma.inspeccion_desagueCreateOrConnectWithoutUbicacionInput[];
    upsert?: Prisma.inspeccion_desagueUpsertWithWhereUniqueWithoutUbicacionInput | Prisma.inspeccion_desagueUpsertWithWhereUniqueWithoutUbicacionInput[];
    createMany?: Prisma.inspeccion_desagueCreateManyUbicacionInputEnvelope;
    set?: Prisma.inspeccion_desagueWhereUniqueInput | Prisma.inspeccion_desagueWhereUniqueInput[];
    disconnect?: Prisma.inspeccion_desagueWhereUniqueInput | Prisma.inspeccion_desagueWhereUniqueInput[];
    delete?: Prisma.inspeccion_desagueWhereUniqueInput | Prisma.inspeccion_desagueWhereUniqueInput[];
    connect?: Prisma.inspeccion_desagueWhereUniqueInput | Prisma.inspeccion_desagueWhereUniqueInput[];
    update?: Prisma.inspeccion_desagueUpdateWithWhereUniqueWithoutUbicacionInput | Prisma.inspeccion_desagueUpdateWithWhereUniqueWithoutUbicacionInput[];
    updateMany?: Prisma.inspeccion_desagueUpdateManyWithWhereWithoutUbicacionInput | Prisma.inspeccion_desagueUpdateManyWithWhereWithoutUbicacionInput[];
    deleteMany?: Prisma.inspeccion_desagueScalarWhereInput | Prisma.inspeccion_desagueScalarWhereInput[];
};
export type inspeccion_desagueUncheckedUpdateManyWithoutUbicacionNestedInput = {
    create?: Prisma.XOR<Prisma.inspeccion_desagueCreateWithoutUbicacionInput, Prisma.inspeccion_desagueUncheckedCreateWithoutUbicacionInput> | Prisma.inspeccion_desagueCreateWithoutUbicacionInput[] | Prisma.inspeccion_desagueUncheckedCreateWithoutUbicacionInput[];
    connectOrCreate?: Prisma.inspeccion_desagueCreateOrConnectWithoutUbicacionInput | Prisma.inspeccion_desagueCreateOrConnectWithoutUbicacionInput[];
    upsert?: Prisma.inspeccion_desagueUpsertWithWhereUniqueWithoutUbicacionInput | Prisma.inspeccion_desagueUpsertWithWhereUniqueWithoutUbicacionInput[];
    createMany?: Prisma.inspeccion_desagueCreateManyUbicacionInputEnvelope;
    set?: Prisma.inspeccion_desagueWhereUniqueInput | Prisma.inspeccion_desagueWhereUniqueInput[];
    disconnect?: Prisma.inspeccion_desagueWhereUniqueInput | Prisma.inspeccion_desagueWhereUniqueInput[];
    delete?: Prisma.inspeccion_desagueWhereUniqueInput | Prisma.inspeccion_desagueWhereUniqueInput[];
    connect?: Prisma.inspeccion_desagueWhereUniqueInput | Prisma.inspeccion_desagueWhereUniqueInput[];
    update?: Prisma.inspeccion_desagueUpdateWithWhereUniqueWithoutUbicacionInput | Prisma.inspeccion_desagueUpdateWithWhereUniqueWithoutUbicacionInput[];
    updateMany?: Prisma.inspeccion_desagueUpdateManyWithWhereWithoutUbicacionInput | Prisma.inspeccion_desagueUpdateManyWithWhereWithoutUbicacionInput[];
    deleteMany?: Prisma.inspeccion_desagueScalarWhereInput | Prisma.inspeccion_desagueScalarWhereInput[];
};
export type inspeccion_desagueCreateNestedManyWithoutGeorefInput = {
    create?: Prisma.XOR<Prisma.inspeccion_desagueCreateWithoutGeorefInput, Prisma.inspeccion_desagueUncheckedCreateWithoutGeorefInput> | Prisma.inspeccion_desagueCreateWithoutGeorefInput[] | Prisma.inspeccion_desagueUncheckedCreateWithoutGeorefInput[];
    connectOrCreate?: Prisma.inspeccion_desagueCreateOrConnectWithoutGeorefInput | Prisma.inspeccion_desagueCreateOrConnectWithoutGeorefInput[];
    createMany?: Prisma.inspeccion_desagueCreateManyGeorefInputEnvelope;
    connect?: Prisma.inspeccion_desagueWhereUniqueInput | Prisma.inspeccion_desagueWhereUniqueInput[];
};
export type inspeccion_desagueUncheckedCreateNestedManyWithoutGeorefInput = {
    create?: Prisma.XOR<Prisma.inspeccion_desagueCreateWithoutGeorefInput, Prisma.inspeccion_desagueUncheckedCreateWithoutGeorefInput> | Prisma.inspeccion_desagueCreateWithoutGeorefInput[] | Prisma.inspeccion_desagueUncheckedCreateWithoutGeorefInput[];
    connectOrCreate?: Prisma.inspeccion_desagueCreateOrConnectWithoutGeorefInput | Prisma.inspeccion_desagueCreateOrConnectWithoutGeorefInput[];
    createMany?: Prisma.inspeccion_desagueCreateManyGeorefInputEnvelope;
    connect?: Prisma.inspeccion_desagueWhereUniqueInput | Prisma.inspeccion_desagueWhereUniqueInput[];
};
export type inspeccion_desagueUpdateManyWithoutGeorefNestedInput = {
    create?: Prisma.XOR<Prisma.inspeccion_desagueCreateWithoutGeorefInput, Prisma.inspeccion_desagueUncheckedCreateWithoutGeorefInput> | Prisma.inspeccion_desagueCreateWithoutGeorefInput[] | Prisma.inspeccion_desagueUncheckedCreateWithoutGeorefInput[];
    connectOrCreate?: Prisma.inspeccion_desagueCreateOrConnectWithoutGeorefInput | Prisma.inspeccion_desagueCreateOrConnectWithoutGeorefInput[];
    upsert?: Prisma.inspeccion_desagueUpsertWithWhereUniqueWithoutGeorefInput | Prisma.inspeccion_desagueUpsertWithWhereUniqueWithoutGeorefInput[];
    createMany?: Prisma.inspeccion_desagueCreateManyGeorefInputEnvelope;
    set?: Prisma.inspeccion_desagueWhereUniqueInput | Prisma.inspeccion_desagueWhereUniqueInput[];
    disconnect?: Prisma.inspeccion_desagueWhereUniqueInput | Prisma.inspeccion_desagueWhereUniqueInput[];
    delete?: Prisma.inspeccion_desagueWhereUniqueInput | Prisma.inspeccion_desagueWhereUniqueInput[];
    connect?: Prisma.inspeccion_desagueWhereUniqueInput | Prisma.inspeccion_desagueWhereUniqueInput[];
    update?: Prisma.inspeccion_desagueUpdateWithWhereUniqueWithoutGeorefInput | Prisma.inspeccion_desagueUpdateWithWhereUniqueWithoutGeorefInput[];
    updateMany?: Prisma.inspeccion_desagueUpdateManyWithWhereWithoutGeorefInput | Prisma.inspeccion_desagueUpdateManyWithWhereWithoutGeorefInput[];
    deleteMany?: Prisma.inspeccion_desagueScalarWhereInput | Prisma.inspeccion_desagueScalarWhereInput[];
};
export type inspeccion_desagueUncheckedUpdateManyWithoutGeorefNestedInput = {
    create?: Prisma.XOR<Prisma.inspeccion_desagueCreateWithoutGeorefInput, Prisma.inspeccion_desagueUncheckedCreateWithoutGeorefInput> | Prisma.inspeccion_desagueCreateWithoutGeorefInput[] | Prisma.inspeccion_desagueUncheckedCreateWithoutGeorefInput[];
    connectOrCreate?: Prisma.inspeccion_desagueCreateOrConnectWithoutGeorefInput | Prisma.inspeccion_desagueCreateOrConnectWithoutGeorefInput[];
    upsert?: Prisma.inspeccion_desagueUpsertWithWhereUniqueWithoutGeorefInput | Prisma.inspeccion_desagueUpsertWithWhereUniqueWithoutGeorefInput[];
    createMany?: Prisma.inspeccion_desagueCreateManyGeorefInputEnvelope;
    set?: Prisma.inspeccion_desagueWhereUniqueInput | Prisma.inspeccion_desagueWhereUniqueInput[];
    disconnect?: Prisma.inspeccion_desagueWhereUniqueInput | Prisma.inspeccion_desagueWhereUniqueInput[];
    delete?: Prisma.inspeccion_desagueWhereUniqueInput | Prisma.inspeccion_desagueWhereUniqueInput[];
    connect?: Prisma.inspeccion_desagueWhereUniqueInput | Prisma.inspeccion_desagueWhereUniqueInput[];
    update?: Prisma.inspeccion_desagueUpdateWithWhereUniqueWithoutGeorefInput | Prisma.inspeccion_desagueUpdateWithWhereUniqueWithoutGeorefInput[];
    updateMany?: Prisma.inspeccion_desagueUpdateManyWithWhereWithoutGeorefInput | Prisma.inspeccion_desagueUpdateManyWithWhereWithoutGeorefInput[];
    deleteMany?: Prisma.inspeccion_desagueScalarWhereInput | Prisma.inspeccion_desagueScalarWhereInput[];
};
export type inspeccion_desagueCreateNestedManyWithoutUsoInput = {
    create?: Prisma.XOR<Prisma.inspeccion_desagueCreateWithoutUsoInput, Prisma.inspeccion_desagueUncheckedCreateWithoutUsoInput> | Prisma.inspeccion_desagueCreateWithoutUsoInput[] | Prisma.inspeccion_desagueUncheckedCreateWithoutUsoInput[];
    connectOrCreate?: Prisma.inspeccion_desagueCreateOrConnectWithoutUsoInput | Prisma.inspeccion_desagueCreateOrConnectWithoutUsoInput[];
    createMany?: Prisma.inspeccion_desagueCreateManyUsoInputEnvelope;
    connect?: Prisma.inspeccion_desagueWhereUniqueInput | Prisma.inspeccion_desagueWhereUniqueInput[];
};
export type inspeccion_desagueUncheckedCreateNestedManyWithoutUsoInput = {
    create?: Prisma.XOR<Prisma.inspeccion_desagueCreateWithoutUsoInput, Prisma.inspeccion_desagueUncheckedCreateWithoutUsoInput> | Prisma.inspeccion_desagueCreateWithoutUsoInput[] | Prisma.inspeccion_desagueUncheckedCreateWithoutUsoInput[];
    connectOrCreate?: Prisma.inspeccion_desagueCreateOrConnectWithoutUsoInput | Prisma.inspeccion_desagueCreateOrConnectWithoutUsoInput[];
    createMany?: Prisma.inspeccion_desagueCreateManyUsoInputEnvelope;
    connect?: Prisma.inspeccion_desagueWhereUniqueInput | Prisma.inspeccion_desagueWhereUniqueInput[];
};
export type inspeccion_desagueUpdateManyWithoutUsoNestedInput = {
    create?: Prisma.XOR<Prisma.inspeccion_desagueCreateWithoutUsoInput, Prisma.inspeccion_desagueUncheckedCreateWithoutUsoInput> | Prisma.inspeccion_desagueCreateWithoutUsoInput[] | Prisma.inspeccion_desagueUncheckedCreateWithoutUsoInput[];
    connectOrCreate?: Prisma.inspeccion_desagueCreateOrConnectWithoutUsoInput | Prisma.inspeccion_desagueCreateOrConnectWithoutUsoInput[];
    upsert?: Prisma.inspeccion_desagueUpsertWithWhereUniqueWithoutUsoInput | Prisma.inspeccion_desagueUpsertWithWhereUniqueWithoutUsoInput[];
    createMany?: Prisma.inspeccion_desagueCreateManyUsoInputEnvelope;
    set?: Prisma.inspeccion_desagueWhereUniqueInput | Prisma.inspeccion_desagueWhereUniqueInput[];
    disconnect?: Prisma.inspeccion_desagueWhereUniqueInput | Prisma.inspeccion_desagueWhereUniqueInput[];
    delete?: Prisma.inspeccion_desagueWhereUniqueInput | Prisma.inspeccion_desagueWhereUniqueInput[];
    connect?: Prisma.inspeccion_desagueWhereUniqueInput | Prisma.inspeccion_desagueWhereUniqueInput[];
    update?: Prisma.inspeccion_desagueUpdateWithWhereUniqueWithoutUsoInput | Prisma.inspeccion_desagueUpdateWithWhereUniqueWithoutUsoInput[];
    updateMany?: Prisma.inspeccion_desagueUpdateManyWithWhereWithoutUsoInput | Prisma.inspeccion_desagueUpdateManyWithWhereWithoutUsoInput[];
    deleteMany?: Prisma.inspeccion_desagueScalarWhereInput | Prisma.inspeccion_desagueScalarWhereInput[];
};
export type inspeccion_desagueUncheckedUpdateManyWithoutUsoNestedInput = {
    create?: Prisma.XOR<Prisma.inspeccion_desagueCreateWithoutUsoInput, Prisma.inspeccion_desagueUncheckedCreateWithoutUsoInput> | Prisma.inspeccion_desagueCreateWithoutUsoInput[] | Prisma.inspeccion_desagueUncheckedCreateWithoutUsoInput[];
    connectOrCreate?: Prisma.inspeccion_desagueCreateOrConnectWithoutUsoInput | Prisma.inspeccion_desagueCreateOrConnectWithoutUsoInput[];
    upsert?: Prisma.inspeccion_desagueUpsertWithWhereUniqueWithoutUsoInput | Prisma.inspeccion_desagueUpsertWithWhereUniqueWithoutUsoInput[];
    createMany?: Prisma.inspeccion_desagueCreateManyUsoInputEnvelope;
    set?: Prisma.inspeccion_desagueWhereUniqueInput | Prisma.inspeccion_desagueWhereUniqueInput[];
    disconnect?: Prisma.inspeccion_desagueWhereUniqueInput | Prisma.inspeccion_desagueWhereUniqueInput[];
    delete?: Prisma.inspeccion_desagueWhereUniqueInput | Prisma.inspeccion_desagueWhereUniqueInput[];
    connect?: Prisma.inspeccion_desagueWhereUniqueInput | Prisma.inspeccion_desagueWhereUniqueInput[];
    update?: Prisma.inspeccion_desagueUpdateWithWhereUniqueWithoutUsoInput | Prisma.inspeccion_desagueUpdateWithWhereUniqueWithoutUsoInput[];
    updateMany?: Prisma.inspeccion_desagueUpdateManyWithWhereWithoutUsoInput | Prisma.inspeccion_desagueUpdateManyWithWhereWithoutUsoInput[];
    deleteMany?: Prisma.inspeccion_desagueScalarWhereInput | Prisma.inspeccion_desagueScalarWhereInput[];
};
export type inspeccion_desagueCreateWithoutEpsInput = {
    ficha?: Prisma.fichaCreateNestedOneWithoutInspecciones_desagueInput;
    estado?: Prisma.estado_caja_desagueCreateNestedOneWithoutInspeccionesInput;
    ubicacion?: Prisma.ubicacion_conexion_desagueCreateNestedOneWithoutInspeccionesInput;
    georef?: Prisma.georreferencia_desagueCreateNestedOneWithoutInspeccionesInput;
    uso?: Prisma.uso_desagueCreateNestedOneWithoutInspeccionesInput;
};
export type inspeccion_desagueUncheckedCreateWithoutEpsInput = {
    id_inspeccion_desague?: number;
    id_ficha?: number | null;
    id_Cdesague?: number | null;
    id_UCdesague?: number | null;
    id_geoDesague?: number | null;
    id_Udesague?: number | null;
};
export type inspeccion_desagueCreateOrConnectWithoutEpsInput = {
    where: Prisma.inspeccion_desagueWhereUniqueInput;
    create: Prisma.XOR<Prisma.inspeccion_desagueCreateWithoutEpsInput, Prisma.inspeccion_desagueUncheckedCreateWithoutEpsInput>;
};
export type inspeccion_desagueCreateManyEpsInputEnvelope = {
    data: Prisma.inspeccion_desagueCreateManyEpsInput | Prisma.inspeccion_desagueCreateManyEpsInput[];
    skipDuplicates?: boolean;
};
export type inspeccion_desagueUpsertWithWhereUniqueWithoutEpsInput = {
    where: Prisma.inspeccion_desagueWhereUniqueInput;
    update: Prisma.XOR<Prisma.inspeccion_desagueUpdateWithoutEpsInput, Prisma.inspeccion_desagueUncheckedUpdateWithoutEpsInput>;
    create: Prisma.XOR<Prisma.inspeccion_desagueCreateWithoutEpsInput, Prisma.inspeccion_desagueUncheckedCreateWithoutEpsInput>;
};
export type inspeccion_desagueUpdateWithWhereUniqueWithoutEpsInput = {
    where: Prisma.inspeccion_desagueWhereUniqueInput;
    data: Prisma.XOR<Prisma.inspeccion_desagueUpdateWithoutEpsInput, Prisma.inspeccion_desagueUncheckedUpdateWithoutEpsInput>;
};
export type inspeccion_desagueUpdateManyWithWhereWithoutEpsInput = {
    where: Prisma.inspeccion_desagueScalarWhereInput;
    data: Prisma.XOR<Prisma.inspeccion_desagueUpdateManyMutationInput, Prisma.inspeccion_desagueUncheckedUpdateManyWithoutEpsInput>;
};
export type inspeccion_desagueScalarWhereInput = {
    AND?: Prisma.inspeccion_desagueScalarWhereInput | Prisma.inspeccion_desagueScalarWhereInput[];
    OR?: Prisma.inspeccion_desagueScalarWhereInput[];
    NOT?: Prisma.inspeccion_desagueScalarWhereInput | Prisma.inspeccion_desagueScalarWhereInput[];
    id_inspeccion_desague?: Prisma.IntFilter<"inspeccion_desague"> | number;
    id_ficha?: Prisma.IntNullableFilter<"inspeccion_desague"> | number | null;
    id_Cdesague?: Prisma.IntNullableFilter<"inspeccion_desague"> | number | null;
    id_UCdesague?: Prisma.IntNullableFilter<"inspeccion_desague"> | number | null;
    id_geoDesague?: Prisma.IntNullableFilter<"inspeccion_desague"> | number | null;
    id_Udesague?: Prisma.IntNullableFilter<"inspeccion_desague"> | number | null;
    id_eps?: Prisma.IntNullableFilter<"inspeccion_desague"> | number | null;
};
export type inspeccion_desagueCreateWithoutFichaInput = {
    estado?: Prisma.estado_caja_desagueCreateNestedOneWithoutInspeccionesInput;
    ubicacion?: Prisma.ubicacion_conexion_desagueCreateNestedOneWithoutInspeccionesInput;
    georef?: Prisma.georreferencia_desagueCreateNestedOneWithoutInspeccionesInput;
    uso?: Prisma.uso_desagueCreateNestedOneWithoutInspeccionesInput;
    eps?: Prisma.epsCreateNestedOneWithoutInspeccionDesaguesInput;
};
export type inspeccion_desagueUncheckedCreateWithoutFichaInput = {
    id_inspeccion_desague?: number;
    id_Cdesague?: number | null;
    id_UCdesague?: number | null;
    id_geoDesague?: number | null;
    id_Udesague?: number | null;
    id_eps?: number | null;
};
export type inspeccion_desagueCreateOrConnectWithoutFichaInput = {
    where: Prisma.inspeccion_desagueWhereUniqueInput;
    create: Prisma.XOR<Prisma.inspeccion_desagueCreateWithoutFichaInput, Prisma.inspeccion_desagueUncheckedCreateWithoutFichaInput>;
};
export type inspeccion_desagueCreateManyFichaInputEnvelope = {
    data: Prisma.inspeccion_desagueCreateManyFichaInput | Prisma.inspeccion_desagueCreateManyFichaInput[];
    skipDuplicates?: boolean;
};
export type inspeccion_desagueUpsertWithWhereUniqueWithoutFichaInput = {
    where: Prisma.inspeccion_desagueWhereUniqueInput;
    update: Prisma.XOR<Prisma.inspeccion_desagueUpdateWithoutFichaInput, Prisma.inspeccion_desagueUncheckedUpdateWithoutFichaInput>;
    create: Prisma.XOR<Prisma.inspeccion_desagueCreateWithoutFichaInput, Prisma.inspeccion_desagueUncheckedCreateWithoutFichaInput>;
};
export type inspeccion_desagueUpdateWithWhereUniqueWithoutFichaInput = {
    where: Prisma.inspeccion_desagueWhereUniqueInput;
    data: Prisma.XOR<Prisma.inspeccion_desagueUpdateWithoutFichaInput, Prisma.inspeccion_desagueUncheckedUpdateWithoutFichaInput>;
};
export type inspeccion_desagueUpdateManyWithWhereWithoutFichaInput = {
    where: Prisma.inspeccion_desagueScalarWhereInput;
    data: Prisma.XOR<Prisma.inspeccion_desagueUpdateManyMutationInput, Prisma.inspeccion_desagueUncheckedUpdateManyWithoutFichaInput>;
};
export type inspeccion_desagueCreateWithoutEstadoInput = {
    ficha?: Prisma.fichaCreateNestedOneWithoutInspecciones_desagueInput;
    ubicacion?: Prisma.ubicacion_conexion_desagueCreateNestedOneWithoutInspeccionesInput;
    georef?: Prisma.georreferencia_desagueCreateNestedOneWithoutInspeccionesInput;
    uso?: Prisma.uso_desagueCreateNestedOneWithoutInspeccionesInput;
    eps?: Prisma.epsCreateNestedOneWithoutInspeccionDesaguesInput;
};
export type inspeccion_desagueUncheckedCreateWithoutEstadoInput = {
    id_inspeccion_desague?: number;
    id_ficha?: number | null;
    id_UCdesague?: number | null;
    id_geoDesague?: number | null;
    id_Udesague?: number | null;
    id_eps?: number | null;
};
export type inspeccion_desagueCreateOrConnectWithoutEstadoInput = {
    where: Prisma.inspeccion_desagueWhereUniqueInput;
    create: Prisma.XOR<Prisma.inspeccion_desagueCreateWithoutEstadoInput, Prisma.inspeccion_desagueUncheckedCreateWithoutEstadoInput>;
};
export type inspeccion_desagueCreateManyEstadoInputEnvelope = {
    data: Prisma.inspeccion_desagueCreateManyEstadoInput | Prisma.inspeccion_desagueCreateManyEstadoInput[];
    skipDuplicates?: boolean;
};
export type inspeccion_desagueUpsertWithWhereUniqueWithoutEstadoInput = {
    where: Prisma.inspeccion_desagueWhereUniqueInput;
    update: Prisma.XOR<Prisma.inspeccion_desagueUpdateWithoutEstadoInput, Prisma.inspeccion_desagueUncheckedUpdateWithoutEstadoInput>;
    create: Prisma.XOR<Prisma.inspeccion_desagueCreateWithoutEstadoInput, Prisma.inspeccion_desagueUncheckedCreateWithoutEstadoInput>;
};
export type inspeccion_desagueUpdateWithWhereUniqueWithoutEstadoInput = {
    where: Prisma.inspeccion_desagueWhereUniqueInput;
    data: Prisma.XOR<Prisma.inspeccion_desagueUpdateWithoutEstadoInput, Prisma.inspeccion_desagueUncheckedUpdateWithoutEstadoInput>;
};
export type inspeccion_desagueUpdateManyWithWhereWithoutEstadoInput = {
    where: Prisma.inspeccion_desagueScalarWhereInput;
    data: Prisma.XOR<Prisma.inspeccion_desagueUpdateManyMutationInput, Prisma.inspeccion_desagueUncheckedUpdateManyWithoutEstadoInput>;
};
export type inspeccion_desagueCreateWithoutUbicacionInput = {
    ficha?: Prisma.fichaCreateNestedOneWithoutInspecciones_desagueInput;
    estado?: Prisma.estado_caja_desagueCreateNestedOneWithoutInspeccionesInput;
    georef?: Prisma.georreferencia_desagueCreateNestedOneWithoutInspeccionesInput;
    uso?: Prisma.uso_desagueCreateNestedOneWithoutInspeccionesInput;
    eps?: Prisma.epsCreateNestedOneWithoutInspeccionDesaguesInput;
};
export type inspeccion_desagueUncheckedCreateWithoutUbicacionInput = {
    id_inspeccion_desague?: number;
    id_ficha?: number | null;
    id_Cdesague?: number | null;
    id_geoDesague?: number | null;
    id_Udesague?: number | null;
    id_eps?: number | null;
};
export type inspeccion_desagueCreateOrConnectWithoutUbicacionInput = {
    where: Prisma.inspeccion_desagueWhereUniqueInput;
    create: Prisma.XOR<Prisma.inspeccion_desagueCreateWithoutUbicacionInput, Prisma.inspeccion_desagueUncheckedCreateWithoutUbicacionInput>;
};
export type inspeccion_desagueCreateManyUbicacionInputEnvelope = {
    data: Prisma.inspeccion_desagueCreateManyUbicacionInput | Prisma.inspeccion_desagueCreateManyUbicacionInput[];
    skipDuplicates?: boolean;
};
export type inspeccion_desagueUpsertWithWhereUniqueWithoutUbicacionInput = {
    where: Prisma.inspeccion_desagueWhereUniqueInput;
    update: Prisma.XOR<Prisma.inspeccion_desagueUpdateWithoutUbicacionInput, Prisma.inspeccion_desagueUncheckedUpdateWithoutUbicacionInput>;
    create: Prisma.XOR<Prisma.inspeccion_desagueCreateWithoutUbicacionInput, Prisma.inspeccion_desagueUncheckedCreateWithoutUbicacionInput>;
};
export type inspeccion_desagueUpdateWithWhereUniqueWithoutUbicacionInput = {
    where: Prisma.inspeccion_desagueWhereUniqueInput;
    data: Prisma.XOR<Prisma.inspeccion_desagueUpdateWithoutUbicacionInput, Prisma.inspeccion_desagueUncheckedUpdateWithoutUbicacionInput>;
};
export type inspeccion_desagueUpdateManyWithWhereWithoutUbicacionInput = {
    where: Prisma.inspeccion_desagueScalarWhereInput;
    data: Prisma.XOR<Prisma.inspeccion_desagueUpdateManyMutationInput, Prisma.inspeccion_desagueUncheckedUpdateManyWithoutUbicacionInput>;
};
export type inspeccion_desagueCreateWithoutGeorefInput = {
    ficha?: Prisma.fichaCreateNestedOneWithoutInspecciones_desagueInput;
    estado?: Prisma.estado_caja_desagueCreateNestedOneWithoutInspeccionesInput;
    ubicacion?: Prisma.ubicacion_conexion_desagueCreateNestedOneWithoutInspeccionesInput;
    uso?: Prisma.uso_desagueCreateNestedOneWithoutInspeccionesInput;
    eps?: Prisma.epsCreateNestedOneWithoutInspeccionDesaguesInput;
};
export type inspeccion_desagueUncheckedCreateWithoutGeorefInput = {
    id_inspeccion_desague?: number;
    id_ficha?: number | null;
    id_Cdesague?: number | null;
    id_UCdesague?: number | null;
    id_Udesague?: number | null;
    id_eps?: number | null;
};
export type inspeccion_desagueCreateOrConnectWithoutGeorefInput = {
    where: Prisma.inspeccion_desagueWhereUniqueInput;
    create: Prisma.XOR<Prisma.inspeccion_desagueCreateWithoutGeorefInput, Prisma.inspeccion_desagueUncheckedCreateWithoutGeorefInput>;
};
export type inspeccion_desagueCreateManyGeorefInputEnvelope = {
    data: Prisma.inspeccion_desagueCreateManyGeorefInput | Prisma.inspeccion_desagueCreateManyGeorefInput[];
    skipDuplicates?: boolean;
};
export type inspeccion_desagueUpsertWithWhereUniqueWithoutGeorefInput = {
    where: Prisma.inspeccion_desagueWhereUniqueInput;
    update: Prisma.XOR<Prisma.inspeccion_desagueUpdateWithoutGeorefInput, Prisma.inspeccion_desagueUncheckedUpdateWithoutGeorefInput>;
    create: Prisma.XOR<Prisma.inspeccion_desagueCreateWithoutGeorefInput, Prisma.inspeccion_desagueUncheckedCreateWithoutGeorefInput>;
};
export type inspeccion_desagueUpdateWithWhereUniqueWithoutGeorefInput = {
    where: Prisma.inspeccion_desagueWhereUniqueInput;
    data: Prisma.XOR<Prisma.inspeccion_desagueUpdateWithoutGeorefInput, Prisma.inspeccion_desagueUncheckedUpdateWithoutGeorefInput>;
};
export type inspeccion_desagueUpdateManyWithWhereWithoutGeorefInput = {
    where: Prisma.inspeccion_desagueScalarWhereInput;
    data: Prisma.XOR<Prisma.inspeccion_desagueUpdateManyMutationInput, Prisma.inspeccion_desagueUncheckedUpdateManyWithoutGeorefInput>;
};
export type inspeccion_desagueCreateWithoutUsoInput = {
    ficha?: Prisma.fichaCreateNestedOneWithoutInspecciones_desagueInput;
    estado?: Prisma.estado_caja_desagueCreateNestedOneWithoutInspeccionesInput;
    ubicacion?: Prisma.ubicacion_conexion_desagueCreateNestedOneWithoutInspeccionesInput;
    georef?: Prisma.georreferencia_desagueCreateNestedOneWithoutInspeccionesInput;
    eps?: Prisma.epsCreateNestedOneWithoutInspeccionDesaguesInput;
};
export type inspeccion_desagueUncheckedCreateWithoutUsoInput = {
    id_inspeccion_desague?: number;
    id_ficha?: number | null;
    id_Cdesague?: number | null;
    id_UCdesague?: number | null;
    id_geoDesague?: number | null;
    id_eps?: number | null;
};
export type inspeccion_desagueCreateOrConnectWithoutUsoInput = {
    where: Prisma.inspeccion_desagueWhereUniqueInput;
    create: Prisma.XOR<Prisma.inspeccion_desagueCreateWithoutUsoInput, Prisma.inspeccion_desagueUncheckedCreateWithoutUsoInput>;
};
export type inspeccion_desagueCreateManyUsoInputEnvelope = {
    data: Prisma.inspeccion_desagueCreateManyUsoInput | Prisma.inspeccion_desagueCreateManyUsoInput[];
    skipDuplicates?: boolean;
};
export type inspeccion_desagueUpsertWithWhereUniqueWithoutUsoInput = {
    where: Prisma.inspeccion_desagueWhereUniqueInput;
    update: Prisma.XOR<Prisma.inspeccion_desagueUpdateWithoutUsoInput, Prisma.inspeccion_desagueUncheckedUpdateWithoutUsoInput>;
    create: Prisma.XOR<Prisma.inspeccion_desagueCreateWithoutUsoInput, Prisma.inspeccion_desagueUncheckedCreateWithoutUsoInput>;
};
export type inspeccion_desagueUpdateWithWhereUniqueWithoutUsoInput = {
    where: Prisma.inspeccion_desagueWhereUniqueInput;
    data: Prisma.XOR<Prisma.inspeccion_desagueUpdateWithoutUsoInput, Prisma.inspeccion_desagueUncheckedUpdateWithoutUsoInput>;
};
export type inspeccion_desagueUpdateManyWithWhereWithoutUsoInput = {
    where: Prisma.inspeccion_desagueScalarWhereInput;
    data: Prisma.XOR<Prisma.inspeccion_desagueUpdateManyMutationInput, Prisma.inspeccion_desagueUncheckedUpdateManyWithoutUsoInput>;
};
export type inspeccion_desagueCreateManyEpsInput = {
    id_inspeccion_desague?: number;
    id_ficha?: number | null;
    id_Cdesague?: number | null;
    id_UCdesague?: number | null;
    id_geoDesague?: number | null;
    id_Udesague?: number | null;
};
export type inspeccion_desagueUpdateWithoutEpsInput = {
    ficha?: Prisma.fichaUpdateOneWithoutInspecciones_desagueNestedInput;
    estado?: Prisma.estado_caja_desagueUpdateOneWithoutInspeccionesNestedInput;
    ubicacion?: Prisma.ubicacion_conexion_desagueUpdateOneWithoutInspeccionesNestedInput;
    georef?: Prisma.georreferencia_desagueUpdateOneWithoutInspeccionesNestedInput;
    uso?: Prisma.uso_desagueUpdateOneWithoutInspeccionesNestedInput;
};
export type inspeccion_desagueUncheckedUpdateWithoutEpsInput = {
    id_inspeccion_desague?: Prisma.IntFieldUpdateOperationsInput | number;
    id_ficha?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_Cdesague?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_UCdesague?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_geoDesague?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_Udesague?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type inspeccion_desagueUncheckedUpdateManyWithoutEpsInput = {
    id_inspeccion_desague?: Prisma.IntFieldUpdateOperationsInput | number;
    id_ficha?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_Cdesague?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_UCdesague?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_geoDesague?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_Udesague?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type inspeccion_desagueCreateManyFichaInput = {
    id_inspeccion_desague?: number;
    id_Cdesague?: number | null;
    id_UCdesague?: number | null;
    id_geoDesague?: number | null;
    id_Udesague?: number | null;
    id_eps?: number | null;
};
export type inspeccion_desagueUpdateWithoutFichaInput = {
    estado?: Prisma.estado_caja_desagueUpdateOneWithoutInspeccionesNestedInput;
    ubicacion?: Prisma.ubicacion_conexion_desagueUpdateOneWithoutInspeccionesNestedInput;
    georef?: Prisma.georreferencia_desagueUpdateOneWithoutInspeccionesNestedInput;
    uso?: Prisma.uso_desagueUpdateOneWithoutInspeccionesNestedInput;
    eps?: Prisma.epsUpdateOneWithoutInspeccionDesaguesNestedInput;
};
export type inspeccion_desagueUncheckedUpdateWithoutFichaInput = {
    id_inspeccion_desague?: Prisma.IntFieldUpdateOperationsInput | number;
    id_Cdesague?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_UCdesague?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_geoDesague?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_Udesague?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type inspeccion_desagueUncheckedUpdateManyWithoutFichaInput = {
    id_inspeccion_desague?: Prisma.IntFieldUpdateOperationsInput | number;
    id_Cdesague?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_UCdesague?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_geoDesague?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_Udesague?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type inspeccion_desagueCreateManyEstadoInput = {
    id_inspeccion_desague?: number;
    id_ficha?: number | null;
    id_UCdesague?: number | null;
    id_geoDesague?: number | null;
    id_Udesague?: number | null;
    id_eps?: number | null;
};
export type inspeccion_desagueUpdateWithoutEstadoInput = {
    ficha?: Prisma.fichaUpdateOneWithoutInspecciones_desagueNestedInput;
    ubicacion?: Prisma.ubicacion_conexion_desagueUpdateOneWithoutInspeccionesNestedInput;
    georef?: Prisma.georreferencia_desagueUpdateOneWithoutInspeccionesNestedInput;
    uso?: Prisma.uso_desagueUpdateOneWithoutInspeccionesNestedInput;
    eps?: Prisma.epsUpdateOneWithoutInspeccionDesaguesNestedInput;
};
export type inspeccion_desagueUncheckedUpdateWithoutEstadoInput = {
    id_inspeccion_desague?: Prisma.IntFieldUpdateOperationsInput | number;
    id_ficha?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_UCdesague?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_geoDesague?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_Udesague?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type inspeccion_desagueUncheckedUpdateManyWithoutEstadoInput = {
    id_inspeccion_desague?: Prisma.IntFieldUpdateOperationsInput | number;
    id_ficha?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_UCdesague?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_geoDesague?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_Udesague?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type inspeccion_desagueCreateManyUbicacionInput = {
    id_inspeccion_desague?: number;
    id_ficha?: number | null;
    id_Cdesague?: number | null;
    id_geoDesague?: number | null;
    id_Udesague?: number | null;
    id_eps?: number | null;
};
export type inspeccion_desagueUpdateWithoutUbicacionInput = {
    ficha?: Prisma.fichaUpdateOneWithoutInspecciones_desagueNestedInput;
    estado?: Prisma.estado_caja_desagueUpdateOneWithoutInspeccionesNestedInput;
    georef?: Prisma.georreferencia_desagueUpdateOneWithoutInspeccionesNestedInput;
    uso?: Prisma.uso_desagueUpdateOneWithoutInspeccionesNestedInput;
    eps?: Prisma.epsUpdateOneWithoutInspeccionDesaguesNestedInput;
};
export type inspeccion_desagueUncheckedUpdateWithoutUbicacionInput = {
    id_inspeccion_desague?: Prisma.IntFieldUpdateOperationsInput | number;
    id_ficha?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_Cdesague?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_geoDesague?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_Udesague?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type inspeccion_desagueUncheckedUpdateManyWithoutUbicacionInput = {
    id_inspeccion_desague?: Prisma.IntFieldUpdateOperationsInput | number;
    id_ficha?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_Cdesague?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_geoDesague?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_Udesague?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type inspeccion_desagueCreateManyGeorefInput = {
    id_inspeccion_desague?: number;
    id_ficha?: number | null;
    id_Cdesague?: number | null;
    id_UCdesague?: number | null;
    id_Udesague?: number | null;
    id_eps?: number | null;
};
export type inspeccion_desagueUpdateWithoutGeorefInput = {
    ficha?: Prisma.fichaUpdateOneWithoutInspecciones_desagueNestedInput;
    estado?: Prisma.estado_caja_desagueUpdateOneWithoutInspeccionesNestedInput;
    ubicacion?: Prisma.ubicacion_conexion_desagueUpdateOneWithoutInspeccionesNestedInput;
    uso?: Prisma.uso_desagueUpdateOneWithoutInspeccionesNestedInput;
    eps?: Prisma.epsUpdateOneWithoutInspeccionDesaguesNestedInput;
};
export type inspeccion_desagueUncheckedUpdateWithoutGeorefInput = {
    id_inspeccion_desague?: Prisma.IntFieldUpdateOperationsInput | number;
    id_ficha?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_Cdesague?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_UCdesague?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_Udesague?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type inspeccion_desagueUncheckedUpdateManyWithoutGeorefInput = {
    id_inspeccion_desague?: Prisma.IntFieldUpdateOperationsInput | number;
    id_ficha?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_Cdesague?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_UCdesague?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_Udesague?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type inspeccion_desagueCreateManyUsoInput = {
    id_inspeccion_desague?: number;
    id_ficha?: number | null;
    id_Cdesague?: number | null;
    id_UCdesague?: number | null;
    id_geoDesague?: number | null;
    id_eps?: number | null;
};
export type inspeccion_desagueUpdateWithoutUsoInput = {
    ficha?: Prisma.fichaUpdateOneWithoutInspecciones_desagueNestedInput;
    estado?: Prisma.estado_caja_desagueUpdateOneWithoutInspeccionesNestedInput;
    ubicacion?: Prisma.ubicacion_conexion_desagueUpdateOneWithoutInspeccionesNestedInput;
    georef?: Prisma.georreferencia_desagueUpdateOneWithoutInspeccionesNestedInput;
    eps?: Prisma.epsUpdateOneWithoutInspeccionDesaguesNestedInput;
};
export type inspeccion_desagueUncheckedUpdateWithoutUsoInput = {
    id_inspeccion_desague?: Prisma.IntFieldUpdateOperationsInput | number;
    id_ficha?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_Cdesague?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_UCdesague?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_geoDesague?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type inspeccion_desagueUncheckedUpdateManyWithoutUsoInput = {
    id_inspeccion_desague?: Prisma.IntFieldUpdateOperationsInput | number;
    id_ficha?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_Cdesague?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_UCdesague?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_geoDesague?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type inspeccion_desagueSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id_inspeccion_desague?: boolean;
    id_ficha?: boolean;
    id_Cdesague?: boolean;
    id_UCdesague?: boolean;
    id_geoDesague?: boolean;
    id_Udesague?: boolean;
    id_eps?: boolean;
    ficha?: boolean | Prisma.inspeccion_desague$fichaArgs<ExtArgs>;
    estado?: boolean | Prisma.inspeccion_desague$estadoArgs<ExtArgs>;
    ubicacion?: boolean | Prisma.inspeccion_desague$ubicacionArgs<ExtArgs>;
    georef?: boolean | Prisma.inspeccion_desague$georefArgs<ExtArgs>;
    uso?: boolean | Prisma.inspeccion_desague$usoArgs<ExtArgs>;
    eps?: boolean | Prisma.inspeccion_desague$epsArgs<ExtArgs>;
}, ExtArgs["result"]["inspeccion_desague"]>;
export type inspeccion_desagueSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id_inspeccion_desague?: boolean;
    id_ficha?: boolean;
    id_Cdesague?: boolean;
    id_UCdesague?: boolean;
    id_geoDesague?: boolean;
    id_Udesague?: boolean;
    id_eps?: boolean;
    ficha?: boolean | Prisma.inspeccion_desague$fichaArgs<ExtArgs>;
    estado?: boolean | Prisma.inspeccion_desague$estadoArgs<ExtArgs>;
    ubicacion?: boolean | Prisma.inspeccion_desague$ubicacionArgs<ExtArgs>;
    georef?: boolean | Prisma.inspeccion_desague$georefArgs<ExtArgs>;
    uso?: boolean | Prisma.inspeccion_desague$usoArgs<ExtArgs>;
    eps?: boolean | Prisma.inspeccion_desague$epsArgs<ExtArgs>;
}, ExtArgs["result"]["inspeccion_desague"]>;
export type inspeccion_desagueSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id_inspeccion_desague?: boolean;
    id_ficha?: boolean;
    id_Cdesague?: boolean;
    id_UCdesague?: boolean;
    id_geoDesague?: boolean;
    id_Udesague?: boolean;
    id_eps?: boolean;
    ficha?: boolean | Prisma.inspeccion_desague$fichaArgs<ExtArgs>;
    estado?: boolean | Prisma.inspeccion_desague$estadoArgs<ExtArgs>;
    ubicacion?: boolean | Prisma.inspeccion_desague$ubicacionArgs<ExtArgs>;
    georef?: boolean | Prisma.inspeccion_desague$georefArgs<ExtArgs>;
    uso?: boolean | Prisma.inspeccion_desague$usoArgs<ExtArgs>;
    eps?: boolean | Prisma.inspeccion_desague$epsArgs<ExtArgs>;
}, ExtArgs["result"]["inspeccion_desague"]>;
export type inspeccion_desagueSelectScalar = {
    id_inspeccion_desague?: boolean;
    id_ficha?: boolean;
    id_Cdesague?: boolean;
    id_UCdesague?: boolean;
    id_geoDesague?: boolean;
    id_Udesague?: boolean;
    id_eps?: boolean;
};
export type inspeccion_desagueOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id_inspeccion_desague" | "id_ficha" | "id_Cdesague" | "id_UCdesague" | "id_geoDesague" | "id_Udesague" | "id_eps", ExtArgs["result"]["inspeccion_desague"]>;
export type inspeccion_desagueInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    ficha?: boolean | Prisma.inspeccion_desague$fichaArgs<ExtArgs>;
    estado?: boolean | Prisma.inspeccion_desague$estadoArgs<ExtArgs>;
    ubicacion?: boolean | Prisma.inspeccion_desague$ubicacionArgs<ExtArgs>;
    georef?: boolean | Prisma.inspeccion_desague$georefArgs<ExtArgs>;
    uso?: boolean | Prisma.inspeccion_desague$usoArgs<ExtArgs>;
    eps?: boolean | Prisma.inspeccion_desague$epsArgs<ExtArgs>;
};
export type inspeccion_desagueIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    ficha?: boolean | Prisma.inspeccion_desague$fichaArgs<ExtArgs>;
    estado?: boolean | Prisma.inspeccion_desague$estadoArgs<ExtArgs>;
    ubicacion?: boolean | Prisma.inspeccion_desague$ubicacionArgs<ExtArgs>;
    georef?: boolean | Prisma.inspeccion_desague$georefArgs<ExtArgs>;
    uso?: boolean | Prisma.inspeccion_desague$usoArgs<ExtArgs>;
    eps?: boolean | Prisma.inspeccion_desague$epsArgs<ExtArgs>;
};
export type inspeccion_desagueIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    ficha?: boolean | Prisma.inspeccion_desague$fichaArgs<ExtArgs>;
    estado?: boolean | Prisma.inspeccion_desague$estadoArgs<ExtArgs>;
    ubicacion?: boolean | Prisma.inspeccion_desague$ubicacionArgs<ExtArgs>;
    georef?: boolean | Prisma.inspeccion_desague$georefArgs<ExtArgs>;
    uso?: boolean | Prisma.inspeccion_desague$usoArgs<ExtArgs>;
    eps?: boolean | Prisma.inspeccion_desague$epsArgs<ExtArgs>;
};
export type $inspeccion_desaguePayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "inspeccion_desague";
    objects: {
        ficha: Prisma.$fichaPayload<ExtArgs> | null;
        estado: Prisma.$estado_caja_desaguePayload<ExtArgs> | null;
        ubicacion: Prisma.$ubicacion_conexion_desaguePayload<ExtArgs> | null;
        georef: Prisma.$georreferencia_desaguePayload<ExtArgs> | null;
        uso: Prisma.$uso_desaguePayload<ExtArgs> | null;
        eps: Prisma.$epsPayload<ExtArgs> | null;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id_inspeccion_desague: number;
        id_ficha: number | null;
        id_Cdesague: number | null;
        id_UCdesague: number | null;
        id_geoDesague: number | null;
        id_Udesague: number | null;
        id_eps: number | null;
    }, ExtArgs["result"]["inspeccion_desague"]>;
    composites: {};
};
export type inspeccion_desagueGetPayload<S extends boolean | null | undefined | inspeccion_desagueDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$inspeccion_desaguePayload, S>;
export type inspeccion_desagueCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<inspeccion_desagueFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: Inspeccion_desagueCountAggregateInputType | true;
};
export interface inspeccion_desagueDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['inspeccion_desague'];
        meta: {
            name: 'inspeccion_desague';
        };
    };
    /**
     * Find zero or one Inspeccion_desague that matches the filter.
     * @param {inspeccion_desagueFindUniqueArgs} args - Arguments to find a Inspeccion_desague
     * @example
     * // Get one Inspeccion_desague
     * const inspeccion_desague = await prisma.inspeccion_desague.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends inspeccion_desagueFindUniqueArgs>(args: Prisma.SelectSubset<T, inspeccion_desagueFindUniqueArgs<ExtArgs>>): Prisma.Prisma__inspeccion_desagueClient<runtime.Types.Result.GetResult<Prisma.$inspeccion_desaguePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one Inspeccion_desague that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {inspeccion_desagueFindUniqueOrThrowArgs} args - Arguments to find a Inspeccion_desague
     * @example
     * // Get one Inspeccion_desague
     * const inspeccion_desague = await prisma.inspeccion_desague.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends inspeccion_desagueFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, inspeccion_desagueFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__inspeccion_desagueClient<runtime.Types.Result.GetResult<Prisma.$inspeccion_desaguePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Inspeccion_desague that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {inspeccion_desagueFindFirstArgs} args - Arguments to find a Inspeccion_desague
     * @example
     * // Get one Inspeccion_desague
     * const inspeccion_desague = await prisma.inspeccion_desague.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends inspeccion_desagueFindFirstArgs>(args?: Prisma.SelectSubset<T, inspeccion_desagueFindFirstArgs<ExtArgs>>): Prisma.Prisma__inspeccion_desagueClient<runtime.Types.Result.GetResult<Prisma.$inspeccion_desaguePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Inspeccion_desague that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {inspeccion_desagueFindFirstOrThrowArgs} args - Arguments to find a Inspeccion_desague
     * @example
     * // Get one Inspeccion_desague
     * const inspeccion_desague = await prisma.inspeccion_desague.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends inspeccion_desagueFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, inspeccion_desagueFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__inspeccion_desagueClient<runtime.Types.Result.GetResult<Prisma.$inspeccion_desaguePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more Inspeccion_desagues that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {inspeccion_desagueFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Inspeccion_desagues
     * const inspeccion_desagues = await prisma.inspeccion_desague.findMany()
     *
     * // Get first 10 Inspeccion_desagues
     * const inspeccion_desagues = await prisma.inspeccion_desague.findMany({ take: 10 })
     *
     * // Only select the `id_inspeccion_desague`
     * const inspeccion_desagueWithId_inspeccion_desagueOnly = await prisma.inspeccion_desague.findMany({ select: { id_inspeccion_desague: true } })
     *
     */
    findMany<T extends inspeccion_desagueFindManyArgs>(args?: Prisma.SelectSubset<T, inspeccion_desagueFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$inspeccion_desaguePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a Inspeccion_desague.
     * @param {inspeccion_desagueCreateArgs} args - Arguments to create a Inspeccion_desague.
     * @example
     * // Create one Inspeccion_desague
     * const Inspeccion_desague = await prisma.inspeccion_desague.create({
     *   data: {
     *     // ... data to create a Inspeccion_desague
     *   }
     * })
     *
     */
    create<T extends inspeccion_desagueCreateArgs>(args: Prisma.SelectSubset<T, inspeccion_desagueCreateArgs<ExtArgs>>): Prisma.Prisma__inspeccion_desagueClient<runtime.Types.Result.GetResult<Prisma.$inspeccion_desaguePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many Inspeccion_desagues.
     * @param {inspeccion_desagueCreateManyArgs} args - Arguments to create many Inspeccion_desagues.
     * @example
     * // Create many Inspeccion_desagues
     * const inspeccion_desague = await prisma.inspeccion_desague.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends inspeccion_desagueCreateManyArgs>(args?: Prisma.SelectSubset<T, inspeccion_desagueCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create many Inspeccion_desagues and returns the data saved in the database.
     * @param {inspeccion_desagueCreateManyAndReturnArgs} args - Arguments to create many Inspeccion_desagues.
     * @example
     * // Create many Inspeccion_desagues
     * const inspeccion_desague = await prisma.inspeccion_desague.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many Inspeccion_desagues and only return the `id_inspeccion_desague`
     * const inspeccion_desagueWithId_inspeccion_desagueOnly = await prisma.inspeccion_desague.createManyAndReturn({
     *   select: { id_inspeccion_desague: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends inspeccion_desagueCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, inspeccion_desagueCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$inspeccion_desaguePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    /**
     * Delete a Inspeccion_desague.
     * @param {inspeccion_desagueDeleteArgs} args - Arguments to delete one Inspeccion_desague.
     * @example
     * // Delete one Inspeccion_desague
     * const Inspeccion_desague = await prisma.inspeccion_desague.delete({
     *   where: {
     *     // ... filter to delete one Inspeccion_desague
     *   }
     * })
     *
     */
    delete<T extends inspeccion_desagueDeleteArgs>(args: Prisma.SelectSubset<T, inspeccion_desagueDeleteArgs<ExtArgs>>): Prisma.Prisma__inspeccion_desagueClient<runtime.Types.Result.GetResult<Prisma.$inspeccion_desaguePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one Inspeccion_desague.
     * @param {inspeccion_desagueUpdateArgs} args - Arguments to update one Inspeccion_desague.
     * @example
     * // Update one Inspeccion_desague
     * const inspeccion_desague = await prisma.inspeccion_desague.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends inspeccion_desagueUpdateArgs>(args: Prisma.SelectSubset<T, inspeccion_desagueUpdateArgs<ExtArgs>>): Prisma.Prisma__inspeccion_desagueClient<runtime.Types.Result.GetResult<Prisma.$inspeccion_desaguePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more Inspeccion_desagues.
     * @param {inspeccion_desagueDeleteManyArgs} args - Arguments to filter Inspeccion_desagues to delete.
     * @example
     * // Delete a few Inspeccion_desagues
     * const { count } = await prisma.inspeccion_desague.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends inspeccion_desagueDeleteManyArgs>(args?: Prisma.SelectSubset<T, inspeccion_desagueDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Inspeccion_desagues.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {inspeccion_desagueUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Inspeccion_desagues
     * const inspeccion_desague = await prisma.inspeccion_desague.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends inspeccion_desagueUpdateManyArgs>(args: Prisma.SelectSubset<T, inspeccion_desagueUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Inspeccion_desagues and returns the data updated in the database.
     * @param {inspeccion_desagueUpdateManyAndReturnArgs} args - Arguments to update many Inspeccion_desagues.
     * @example
     * // Update many Inspeccion_desagues
     * const inspeccion_desague = await prisma.inspeccion_desague.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more Inspeccion_desagues and only return the `id_inspeccion_desague`
     * const inspeccion_desagueWithId_inspeccion_desagueOnly = await prisma.inspeccion_desague.updateManyAndReturn({
     *   select: { id_inspeccion_desague: true },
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
    updateManyAndReturn<T extends inspeccion_desagueUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, inspeccion_desagueUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$inspeccion_desaguePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    /**
     * Create or update one Inspeccion_desague.
     * @param {inspeccion_desagueUpsertArgs} args - Arguments to update or create a Inspeccion_desague.
     * @example
     * // Update or create a Inspeccion_desague
     * const inspeccion_desague = await prisma.inspeccion_desague.upsert({
     *   create: {
     *     // ... data to create a Inspeccion_desague
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Inspeccion_desague we want to update
     *   }
     * })
     */
    upsert<T extends inspeccion_desagueUpsertArgs>(args: Prisma.SelectSubset<T, inspeccion_desagueUpsertArgs<ExtArgs>>): Prisma.Prisma__inspeccion_desagueClient<runtime.Types.Result.GetResult<Prisma.$inspeccion_desaguePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of Inspeccion_desagues.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {inspeccion_desagueCountArgs} args - Arguments to filter Inspeccion_desagues to count.
     * @example
     * // Count the number of Inspeccion_desagues
     * const count = await prisma.inspeccion_desague.count({
     *   where: {
     *     // ... the filter for the Inspeccion_desagues we want to count
     *   }
     * })
    **/
    count<T extends inspeccion_desagueCountArgs>(args?: Prisma.Subset<T, inspeccion_desagueCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], Inspeccion_desagueCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a Inspeccion_desague.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Inspeccion_desagueAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends Inspeccion_desagueAggregateArgs>(args: Prisma.Subset<T, Inspeccion_desagueAggregateArgs>): Prisma.PrismaPromise<GetInspeccion_desagueAggregateType<T>>;
    /**
     * Group by Inspeccion_desague.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {inspeccion_desagueGroupByArgs} args - Group by arguments.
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
    groupBy<T extends inspeccion_desagueGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: inspeccion_desagueGroupByArgs['orderBy'];
    } : {
        orderBy?: inspeccion_desagueGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, inspeccion_desagueGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetInspeccion_desagueGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the inspeccion_desague model
     */
    readonly fields: inspeccion_desagueFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for inspeccion_desague.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__inspeccion_desagueClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    ficha<T extends Prisma.inspeccion_desague$fichaArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.inspeccion_desague$fichaArgs<ExtArgs>>): Prisma.Prisma__fichaClient<runtime.Types.Result.GetResult<Prisma.$fichaPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    estado<T extends Prisma.inspeccion_desague$estadoArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.inspeccion_desague$estadoArgs<ExtArgs>>): Prisma.Prisma__estado_caja_desagueClient<runtime.Types.Result.GetResult<Prisma.$estado_caja_desaguePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    ubicacion<T extends Prisma.inspeccion_desague$ubicacionArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.inspeccion_desague$ubicacionArgs<ExtArgs>>): Prisma.Prisma__ubicacion_conexion_desagueClient<runtime.Types.Result.GetResult<Prisma.$ubicacion_conexion_desaguePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    georef<T extends Prisma.inspeccion_desague$georefArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.inspeccion_desague$georefArgs<ExtArgs>>): Prisma.Prisma__georreferencia_desagueClient<runtime.Types.Result.GetResult<Prisma.$georreferencia_desaguePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    uso<T extends Prisma.inspeccion_desague$usoArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.inspeccion_desague$usoArgs<ExtArgs>>): Prisma.Prisma__uso_desagueClient<runtime.Types.Result.GetResult<Prisma.$uso_desaguePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    eps<T extends Prisma.inspeccion_desague$epsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.inspeccion_desague$epsArgs<ExtArgs>>): Prisma.Prisma__epsClient<runtime.Types.Result.GetResult<Prisma.$epsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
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
 * Fields of the inspeccion_desague model
 */
export interface inspeccion_desagueFieldRefs {
    readonly id_inspeccion_desague: Prisma.FieldRef<"inspeccion_desague", 'Int'>;
    readonly id_ficha: Prisma.FieldRef<"inspeccion_desague", 'Int'>;
    readonly id_Cdesague: Prisma.FieldRef<"inspeccion_desague", 'Int'>;
    readonly id_UCdesague: Prisma.FieldRef<"inspeccion_desague", 'Int'>;
    readonly id_geoDesague: Prisma.FieldRef<"inspeccion_desague", 'Int'>;
    readonly id_Udesague: Prisma.FieldRef<"inspeccion_desague", 'Int'>;
    readonly id_eps: Prisma.FieldRef<"inspeccion_desague", 'Int'>;
}
/**
 * inspeccion_desague findUnique
 */
export type inspeccion_desagueFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which inspeccion_desague to fetch.
     */
    where: Prisma.inspeccion_desagueWhereUniqueInput;
};
/**
 * inspeccion_desague findUniqueOrThrow
 */
export type inspeccion_desagueFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which inspeccion_desague to fetch.
     */
    where: Prisma.inspeccion_desagueWhereUniqueInput;
};
/**
 * inspeccion_desague findFirst
 */
export type inspeccion_desagueFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which inspeccion_desague to fetch.
     */
    where?: Prisma.inspeccion_desagueWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of inspeccion_desagues to fetch.
     */
    orderBy?: Prisma.inspeccion_desagueOrderByWithRelationInput | Prisma.inspeccion_desagueOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for inspeccion_desagues.
     */
    cursor?: Prisma.inspeccion_desagueWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` inspeccion_desagues from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` inspeccion_desagues.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of inspeccion_desagues.
     */
    distinct?: Prisma.Inspeccion_desagueScalarFieldEnum | Prisma.Inspeccion_desagueScalarFieldEnum[];
};
/**
 * inspeccion_desague findFirstOrThrow
 */
export type inspeccion_desagueFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which inspeccion_desague to fetch.
     */
    where?: Prisma.inspeccion_desagueWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of inspeccion_desagues to fetch.
     */
    orderBy?: Prisma.inspeccion_desagueOrderByWithRelationInput | Prisma.inspeccion_desagueOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for inspeccion_desagues.
     */
    cursor?: Prisma.inspeccion_desagueWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` inspeccion_desagues from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` inspeccion_desagues.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of inspeccion_desagues.
     */
    distinct?: Prisma.Inspeccion_desagueScalarFieldEnum | Prisma.Inspeccion_desagueScalarFieldEnum[];
};
/**
 * inspeccion_desague findMany
 */
export type inspeccion_desagueFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which inspeccion_desagues to fetch.
     */
    where?: Prisma.inspeccion_desagueWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of inspeccion_desagues to fetch.
     */
    orderBy?: Prisma.inspeccion_desagueOrderByWithRelationInput | Prisma.inspeccion_desagueOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing inspeccion_desagues.
     */
    cursor?: Prisma.inspeccion_desagueWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` inspeccion_desagues from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` inspeccion_desagues.
     */
    skip?: number;
    distinct?: Prisma.Inspeccion_desagueScalarFieldEnum | Prisma.Inspeccion_desagueScalarFieldEnum[];
};
/**
 * inspeccion_desague create
 */
export type inspeccion_desagueCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to create a inspeccion_desague.
     */
    data?: Prisma.XOR<Prisma.inspeccion_desagueCreateInput, Prisma.inspeccion_desagueUncheckedCreateInput>;
};
/**
 * inspeccion_desague createMany
 */
export type inspeccion_desagueCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many inspeccion_desagues.
     */
    data: Prisma.inspeccion_desagueCreateManyInput | Prisma.inspeccion_desagueCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * inspeccion_desague createManyAndReturn
 */
export type inspeccion_desagueCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the inspeccion_desague
     */
    select?: Prisma.inspeccion_desagueSelectCreateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the inspeccion_desague
     */
    omit?: Prisma.inspeccion_desagueOmit<ExtArgs> | null;
    /**
     * The data used to create many inspeccion_desagues.
     */
    data: Prisma.inspeccion_desagueCreateManyInput | Prisma.inspeccion_desagueCreateManyInput[];
    skipDuplicates?: boolean;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.inspeccion_desagueIncludeCreateManyAndReturn<ExtArgs> | null;
};
/**
 * inspeccion_desague update
 */
export type inspeccion_desagueUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to update a inspeccion_desague.
     */
    data: Prisma.XOR<Prisma.inspeccion_desagueUpdateInput, Prisma.inspeccion_desagueUncheckedUpdateInput>;
    /**
     * Choose, which inspeccion_desague to update.
     */
    where: Prisma.inspeccion_desagueWhereUniqueInput;
};
/**
 * inspeccion_desague updateMany
 */
export type inspeccion_desagueUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update inspeccion_desagues.
     */
    data: Prisma.XOR<Prisma.inspeccion_desagueUpdateManyMutationInput, Prisma.inspeccion_desagueUncheckedUpdateManyInput>;
    /**
     * Filter which inspeccion_desagues to update
     */
    where?: Prisma.inspeccion_desagueWhereInput;
    /**
     * Limit how many inspeccion_desagues to update.
     */
    limit?: number;
};
/**
 * inspeccion_desague updateManyAndReturn
 */
export type inspeccion_desagueUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the inspeccion_desague
     */
    select?: Prisma.inspeccion_desagueSelectUpdateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the inspeccion_desague
     */
    omit?: Prisma.inspeccion_desagueOmit<ExtArgs> | null;
    /**
     * The data used to update inspeccion_desagues.
     */
    data: Prisma.XOR<Prisma.inspeccion_desagueUpdateManyMutationInput, Prisma.inspeccion_desagueUncheckedUpdateManyInput>;
    /**
     * Filter which inspeccion_desagues to update
     */
    where?: Prisma.inspeccion_desagueWhereInput;
    /**
     * Limit how many inspeccion_desagues to update.
     */
    limit?: number;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.inspeccion_desagueIncludeUpdateManyAndReturn<ExtArgs> | null;
};
/**
 * inspeccion_desague upsert
 */
export type inspeccion_desagueUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The filter to search for the inspeccion_desague to update in case it exists.
     */
    where: Prisma.inspeccion_desagueWhereUniqueInput;
    /**
     * In case the inspeccion_desague found by the `where` argument doesn't exist, create a new inspeccion_desague with this data.
     */
    create: Prisma.XOR<Prisma.inspeccion_desagueCreateInput, Prisma.inspeccion_desagueUncheckedCreateInput>;
    /**
     * In case the inspeccion_desague was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.inspeccion_desagueUpdateInput, Prisma.inspeccion_desagueUncheckedUpdateInput>;
};
/**
 * inspeccion_desague delete
 */
export type inspeccion_desagueDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter which inspeccion_desague to delete.
     */
    where: Prisma.inspeccion_desagueWhereUniqueInput;
};
/**
 * inspeccion_desague deleteMany
 */
export type inspeccion_desagueDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which inspeccion_desagues to delete
     */
    where?: Prisma.inspeccion_desagueWhereInput;
    /**
     * Limit how many inspeccion_desagues to delete.
     */
    limit?: number;
};
/**
 * inspeccion_desague.ficha
 */
export type inspeccion_desague$fichaArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ficha
     */
    select?: Prisma.fichaSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ficha
     */
    omit?: Prisma.fichaOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.fichaInclude<ExtArgs> | null;
    where?: Prisma.fichaWhereInput;
};
/**
 * inspeccion_desague.estado
 */
export type inspeccion_desague$estadoArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    where?: Prisma.estado_caja_desagueWhereInput;
};
/**
 * inspeccion_desague.ubicacion
 */
export type inspeccion_desague$ubicacionArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    where?: Prisma.ubicacion_conexion_desagueWhereInput;
};
/**
 * inspeccion_desague.georef
 */
export type inspeccion_desague$georefArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the georreferencia_desague
     */
    select?: Prisma.georreferencia_desagueSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the georreferencia_desague
     */
    omit?: Prisma.georreferencia_desagueOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.georreferencia_desagueInclude<ExtArgs> | null;
    where?: Prisma.georreferencia_desagueWhereInput;
};
/**
 * inspeccion_desague.uso
 */
export type inspeccion_desague$usoArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    where?: Prisma.uso_desagueWhereInput;
};
/**
 * inspeccion_desague.eps
 */
export type inspeccion_desague$epsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * inspeccion_desague without action
 */
export type inspeccion_desagueDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
};
export {};
//# sourceMappingURL=inspeccion_desague.d.ts.map