import type * as runtime from "@prisma/client/runtime/library";
import type * as Prisma from "../internal/prismaNamespace.js";
/**
 * Model georreferencia_desague
 *
 */
export type georreferencia_desagueModel = runtime.Types.Result.DefaultSelection<Prisma.$georreferencia_desaguePayload>;
export type AggregateGeorreferencia_desague = {
    _count: Georreferencia_desagueCountAggregateOutputType | null;
    _avg: Georreferencia_desagueAvgAggregateOutputType | null;
    _sum: Georreferencia_desagueSumAggregateOutputType | null;
    _min: Georreferencia_desagueMinAggregateOutputType | null;
    _max: Georreferencia_desagueMaxAggregateOutputType | null;
};
export type Georreferencia_desagueAvgAggregateOutputType = {
    id_geoDesague: number | null;
    latitud_desague: runtime.Decimal | null;
    longitud_desague: runtime.Decimal | null;
    id_eps: number | null;
};
export type Georreferencia_desagueSumAggregateOutputType = {
    id_geoDesague: number | null;
    latitud_desague: runtime.Decimal | null;
    longitud_desague: runtime.Decimal | null;
    id_eps: number | null;
};
export type Georreferencia_desagueMinAggregateOutputType = {
    id_geoDesague: number | null;
    latitud_desague: runtime.Decimal | null;
    longitud_desague: runtime.Decimal | null;
    id_eps: number | null;
};
export type Georreferencia_desagueMaxAggregateOutputType = {
    id_geoDesague: number | null;
    latitud_desague: runtime.Decimal | null;
    longitud_desague: runtime.Decimal | null;
    id_eps: number | null;
};
export type Georreferencia_desagueCountAggregateOutputType = {
    id_geoDesague: number;
    latitud_desague: number;
    longitud_desague: number;
    id_eps: number;
    _all: number;
};
export type Georreferencia_desagueAvgAggregateInputType = {
    id_geoDesague?: true;
    latitud_desague?: true;
    longitud_desague?: true;
    id_eps?: true;
};
export type Georreferencia_desagueSumAggregateInputType = {
    id_geoDesague?: true;
    latitud_desague?: true;
    longitud_desague?: true;
    id_eps?: true;
};
export type Georreferencia_desagueMinAggregateInputType = {
    id_geoDesague?: true;
    latitud_desague?: true;
    longitud_desague?: true;
    id_eps?: true;
};
export type Georreferencia_desagueMaxAggregateInputType = {
    id_geoDesague?: true;
    latitud_desague?: true;
    longitud_desague?: true;
    id_eps?: true;
};
export type Georreferencia_desagueCountAggregateInputType = {
    id_geoDesague?: true;
    latitud_desague?: true;
    longitud_desague?: true;
    id_eps?: true;
    _all?: true;
};
export type Georreferencia_desagueAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which georreferencia_desague to aggregate.
     */
    where?: Prisma.georreferencia_desagueWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of georreferencia_desagues to fetch.
     */
    orderBy?: Prisma.georreferencia_desagueOrderByWithRelationInput | Prisma.georreferencia_desagueOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.georreferencia_desagueWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` georreferencia_desagues from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` georreferencia_desagues.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned georreferencia_desagues
    **/
    _count?: true | Georreferencia_desagueCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
    **/
    _avg?: Georreferencia_desagueAvgAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
    **/
    _sum?: Georreferencia_desagueSumAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: Georreferencia_desagueMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: Georreferencia_desagueMaxAggregateInputType;
};
export type GetGeorreferencia_desagueAggregateType<T extends Georreferencia_desagueAggregateArgs> = {
    [P in keyof T & keyof AggregateGeorreferencia_desague]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateGeorreferencia_desague[P]> : Prisma.GetScalarType<T[P], AggregateGeorreferencia_desague[P]>;
};
export type georreferencia_desagueGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.georreferencia_desagueWhereInput;
    orderBy?: Prisma.georreferencia_desagueOrderByWithAggregationInput | Prisma.georreferencia_desagueOrderByWithAggregationInput[];
    by: Prisma.Georreferencia_desagueScalarFieldEnum[] | Prisma.Georreferencia_desagueScalarFieldEnum;
    having?: Prisma.georreferencia_desagueScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: Georreferencia_desagueCountAggregateInputType | true;
    _avg?: Georreferencia_desagueAvgAggregateInputType;
    _sum?: Georreferencia_desagueSumAggregateInputType;
    _min?: Georreferencia_desagueMinAggregateInputType;
    _max?: Georreferencia_desagueMaxAggregateInputType;
};
export type Georreferencia_desagueGroupByOutputType = {
    id_geoDesague: number;
    latitud_desague: runtime.Decimal | null;
    longitud_desague: runtime.Decimal | null;
    id_eps: number | null;
    _count: Georreferencia_desagueCountAggregateOutputType | null;
    _avg: Georreferencia_desagueAvgAggregateOutputType | null;
    _sum: Georreferencia_desagueSumAggregateOutputType | null;
    _min: Georreferencia_desagueMinAggregateOutputType | null;
    _max: Georreferencia_desagueMaxAggregateOutputType | null;
};
type GetGeorreferencia_desagueGroupByPayload<T extends georreferencia_desagueGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<Georreferencia_desagueGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof Georreferencia_desagueGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], Georreferencia_desagueGroupByOutputType[P]> : Prisma.GetScalarType<T[P], Georreferencia_desagueGroupByOutputType[P]>;
}>>;
export type georreferencia_desagueWhereInput = {
    AND?: Prisma.georreferencia_desagueWhereInput | Prisma.georreferencia_desagueWhereInput[];
    OR?: Prisma.georreferencia_desagueWhereInput[];
    NOT?: Prisma.georreferencia_desagueWhereInput | Prisma.georreferencia_desagueWhereInput[];
    id_geoDesague?: Prisma.IntFilter<"georreferencia_desague"> | number;
    latitud_desague?: Prisma.DecimalNullableFilter<"georreferencia_desague"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    longitud_desague?: Prisma.DecimalNullableFilter<"georreferencia_desague"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    id_eps?: Prisma.IntNullableFilter<"georreferencia_desague"> | number | null;
    eps?: Prisma.XOR<Prisma.EpsNullableScalarRelationFilter, Prisma.epsWhereInput> | null;
    inspecciones?: Prisma.Inspeccion_desagueListRelationFilter;
};
export type georreferencia_desagueOrderByWithRelationInput = {
    id_geoDesague?: Prisma.SortOrder;
    latitud_desague?: Prisma.SortOrderInput | Prisma.SortOrder;
    longitud_desague?: Prisma.SortOrderInput | Prisma.SortOrder;
    id_eps?: Prisma.SortOrderInput | Prisma.SortOrder;
    eps?: Prisma.epsOrderByWithRelationInput;
    inspecciones?: Prisma.inspeccion_desagueOrderByRelationAggregateInput;
};
export type georreferencia_desagueWhereUniqueInput = Prisma.AtLeast<{
    id_geoDesague?: number;
    AND?: Prisma.georreferencia_desagueWhereInput | Prisma.georreferencia_desagueWhereInput[];
    OR?: Prisma.georreferencia_desagueWhereInput[];
    NOT?: Prisma.georreferencia_desagueWhereInput | Prisma.georreferencia_desagueWhereInput[];
    latitud_desague?: Prisma.DecimalNullableFilter<"georreferencia_desague"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    longitud_desague?: Prisma.DecimalNullableFilter<"georreferencia_desague"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    id_eps?: Prisma.IntNullableFilter<"georreferencia_desague"> | number | null;
    eps?: Prisma.XOR<Prisma.EpsNullableScalarRelationFilter, Prisma.epsWhereInput> | null;
    inspecciones?: Prisma.Inspeccion_desagueListRelationFilter;
}, "id_geoDesague">;
export type georreferencia_desagueOrderByWithAggregationInput = {
    id_geoDesague?: Prisma.SortOrder;
    latitud_desague?: Prisma.SortOrderInput | Prisma.SortOrder;
    longitud_desague?: Prisma.SortOrderInput | Prisma.SortOrder;
    id_eps?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.georreferencia_desagueCountOrderByAggregateInput;
    _avg?: Prisma.georreferencia_desagueAvgOrderByAggregateInput;
    _max?: Prisma.georreferencia_desagueMaxOrderByAggregateInput;
    _min?: Prisma.georreferencia_desagueMinOrderByAggregateInput;
    _sum?: Prisma.georreferencia_desagueSumOrderByAggregateInput;
};
export type georreferencia_desagueScalarWhereWithAggregatesInput = {
    AND?: Prisma.georreferencia_desagueScalarWhereWithAggregatesInput | Prisma.georreferencia_desagueScalarWhereWithAggregatesInput[];
    OR?: Prisma.georreferencia_desagueScalarWhereWithAggregatesInput[];
    NOT?: Prisma.georreferencia_desagueScalarWhereWithAggregatesInput | Prisma.georreferencia_desagueScalarWhereWithAggregatesInput[];
    id_geoDesague?: Prisma.IntWithAggregatesFilter<"georreferencia_desague"> | number;
    latitud_desague?: Prisma.DecimalNullableWithAggregatesFilter<"georreferencia_desague"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    longitud_desague?: Prisma.DecimalNullableWithAggregatesFilter<"georreferencia_desague"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    id_eps?: Prisma.IntNullableWithAggregatesFilter<"georreferencia_desague"> | number | null;
};
export type georreferencia_desagueCreateInput = {
    latitud_desague?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    longitud_desague?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    eps?: Prisma.epsCreateNestedOneWithoutGeorreferenciaDesaguesInput;
    inspecciones?: Prisma.inspeccion_desagueCreateNestedManyWithoutGeorefInput;
};
export type georreferencia_desagueUncheckedCreateInput = {
    id_geoDesague?: number;
    latitud_desague?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    longitud_desague?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    id_eps?: number | null;
    inspecciones?: Prisma.inspeccion_desagueUncheckedCreateNestedManyWithoutGeorefInput;
};
export type georreferencia_desagueUpdateInput = {
    latitud_desague?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    longitud_desague?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    eps?: Prisma.epsUpdateOneWithoutGeorreferenciaDesaguesNestedInput;
    inspecciones?: Prisma.inspeccion_desagueUpdateManyWithoutGeorefNestedInput;
};
export type georreferencia_desagueUncheckedUpdateInput = {
    id_geoDesague?: Prisma.IntFieldUpdateOperationsInput | number;
    latitud_desague?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    longitud_desague?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    inspecciones?: Prisma.inspeccion_desagueUncheckedUpdateManyWithoutGeorefNestedInput;
};
export type georreferencia_desagueCreateManyInput = {
    id_geoDesague?: number;
    latitud_desague?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    longitud_desague?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    id_eps?: number | null;
};
export type georreferencia_desagueUpdateManyMutationInput = {
    latitud_desague?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    longitud_desague?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
};
export type georreferencia_desagueUncheckedUpdateManyInput = {
    id_geoDesague?: Prisma.IntFieldUpdateOperationsInput | number;
    latitud_desague?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    longitud_desague?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type Georreferencia_desagueListRelationFilter = {
    every?: Prisma.georreferencia_desagueWhereInput;
    some?: Prisma.georreferencia_desagueWhereInput;
    none?: Prisma.georreferencia_desagueWhereInput;
};
export type georreferencia_desagueOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type georreferencia_desagueCountOrderByAggregateInput = {
    id_geoDesague?: Prisma.SortOrder;
    latitud_desague?: Prisma.SortOrder;
    longitud_desague?: Prisma.SortOrder;
    id_eps?: Prisma.SortOrder;
};
export type georreferencia_desagueAvgOrderByAggregateInput = {
    id_geoDesague?: Prisma.SortOrder;
    latitud_desague?: Prisma.SortOrder;
    longitud_desague?: Prisma.SortOrder;
    id_eps?: Prisma.SortOrder;
};
export type georreferencia_desagueMaxOrderByAggregateInput = {
    id_geoDesague?: Prisma.SortOrder;
    latitud_desague?: Prisma.SortOrder;
    longitud_desague?: Prisma.SortOrder;
    id_eps?: Prisma.SortOrder;
};
export type georreferencia_desagueMinOrderByAggregateInput = {
    id_geoDesague?: Prisma.SortOrder;
    latitud_desague?: Prisma.SortOrder;
    longitud_desague?: Prisma.SortOrder;
    id_eps?: Prisma.SortOrder;
};
export type georreferencia_desagueSumOrderByAggregateInput = {
    id_geoDesague?: Prisma.SortOrder;
    latitud_desague?: Prisma.SortOrder;
    longitud_desague?: Prisma.SortOrder;
    id_eps?: Prisma.SortOrder;
};
export type Georreferencia_desagueNullableScalarRelationFilter = {
    is?: Prisma.georreferencia_desagueWhereInput | null;
    isNot?: Prisma.georreferencia_desagueWhereInput | null;
};
export type georreferencia_desagueCreateNestedManyWithoutEpsInput = {
    create?: Prisma.XOR<Prisma.georreferencia_desagueCreateWithoutEpsInput, Prisma.georreferencia_desagueUncheckedCreateWithoutEpsInput> | Prisma.georreferencia_desagueCreateWithoutEpsInput[] | Prisma.georreferencia_desagueUncheckedCreateWithoutEpsInput[];
    connectOrCreate?: Prisma.georreferencia_desagueCreateOrConnectWithoutEpsInput | Prisma.georreferencia_desagueCreateOrConnectWithoutEpsInput[];
    createMany?: Prisma.georreferencia_desagueCreateManyEpsInputEnvelope;
    connect?: Prisma.georreferencia_desagueWhereUniqueInput | Prisma.georreferencia_desagueWhereUniqueInput[];
};
export type georreferencia_desagueUncheckedCreateNestedManyWithoutEpsInput = {
    create?: Prisma.XOR<Prisma.georreferencia_desagueCreateWithoutEpsInput, Prisma.georreferencia_desagueUncheckedCreateWithoutEpsInput> | Prisma.georreferencia_desagueCreateWithoutEpsInput[] | Prisma.georreferencia_desagueUncheckedCreateWithoutEpsInput[];
    connectOrCreate?: Prisma.georreferencia_desagueCreateOrConnectWithoutEpsInput | Prisma.georreferencia_desagueCreateOrConnectWithoutEpsInput[];
    createMany?: Prisma.georreferencia_desagueCreateManyEpsInputEnvelope;
    connect?: Prisma.georreferencia_desagueWhereUniqueInput | Prisma.georreferencia_desagueWhereUniqueInput[];
};
export type georreferencia_desagueUpdateManyWithoutEpsNestedInput = {
    create?: Prisma.XOR<Prisma.georreferencia_desagueCreateWithoutEpsInput, Prisma.georreferencia_desagueUncheckedCreateWithoutEpsInput> | Prisma.georreferencia_desagueCreateWithoutEpsInput[] | Prisma.georreferencia_desagueUncheckedCreateWithoutEpsInput[];
    connectOrCreate?: Prisma.georreferencia_desagueCreateOrConnectWithoutEpsInput | Prisma.georreferencia_desagueCreateOrConnectWithoutEpsInput[];
    upsert?: Prisma.georreferencia_desagueUpsertWithWhereUniqueWithoutEpsInput | Prisma.georreferencia_desagueUpsertWithWhereUniqueWithoutEpsInput[];
    createMany?: Prisma.georreferencia_desagueCreateManyEpsInputEnvelope;
    set?: Prisma.georreferencia_desagueWhereUniqueInput | Prisma.georreferencia_desagueWhereUniqueInput[];
    disconnect?: Prisma.georreferencia_desagueWhereUniqueInput | Prisma.georreferencia_desagueWhereUniqueInput[];
    delete?: Prisma.georreferencia_desagueWhereUniqueInput | Prisma.georreferencia_desagueWhereUniqueInput[];
    connect?: Prisma.georreferencia_desagueWhereUniqueInput | Prisma.georreferencia_desagueWhereUniqueInput[];
    update?: Prisma.georreferencia_desagueUpdateWithWhereUniqueWithoutEpsInput | Prisma.georreferencia_desagueUpdateWithWhereUniqueWithoutEpsInput[];
    updateMany?: Prisma.georreferencia_desagueUpdateManyWithWhereWithoutEpsInput | Prisma.georreferencia_desagueUpdateManyWithWhereWithoutEpsInput[];
    deleteMany?: Prisma.georreferencia_desagueScalarWhereInput | Prisma.georreferencia_desagueScalarWhereInput[];
};
export type georreferencia_desagueUncheckedUpdateManyWithoutEpsNestedInput = {
    create?: Prisma.XOR<Prisma.georreferencia_desagueCreateWithoutEpsInput, Prisma.georreferencia_desagueUncheckedCreateWithoutEpsInput> | Prisma.georreferencia_desagueCreateWithoutEpsInput[] | Prisma.georreferencia_desagueUncheckedCreateWithoutEpsInput[];
    connectOrCreate?: Prisma.georreferencia_desagueCreateOrConnectWithoutEpsInput | Prisma.georreferencia_desagueCreateOrConnectWithoutEpsInput[];
    upsert?: Prisma.georreferencia_desagueUpsertWithWhereUniqueWithoutEpsInput | Prisma.georreferencia_desagueUpsertWithWhereUniqueWithoutEpsInput[];
    createMany?: Prisma.georreferencia_desagueCreateManyEpsInputEnvelope;
    set?: Prisma.georreferencia_desagueWhereUniqueInput | Prisma.georreferencia_desagueWhereUniqueInput[];
    disconnect?: Prisma.georreferencia_desagueWhereUniqueInput | Prisma.georreferencia_desagueWhereUniqueInput[];
    delete?: Prisma.georreferencia_desagueWhereUniqueInput | Prisma.georreferencia_desagueWhereUniqueInput[];
    connect?: Prisma.georreferencia_desagueWhereUniqueInput | Prisma.georreferencia_desagueWhereUniqueInput[];
    update?: Prisma.georreferencia_desagueUpdateWithWhereUniqueWithoutEpsInput | Prisma.georreferencia_desagueUpdateWithWhereUniqueWithoutEpsInput[];
    updateMany?: Prisma.georreferencia_desagueUpdateManyWithWhereWithoutEpsInput | Prisma.georreferencia_desagueUpdateManyWithWhereWithoutEpsInput[];
    deleteMany?: Prisma.georreferencia_desagueScalarWhereInput | Prisma.georreferencia_desagueScalarWhereInput[];
};
export type georreferencia_desagueCreateNestedOneWithoutInspeccionesInput = {
    create?: Prisma.XOR<Prisma.georreferencia_desagueCreateWithoutInspeccionesInput, Prisma.georreferencia_desagueUncheckedCreateWithoutInspeccionesInput>;
    connectOrCreate?: Prisma.georreferencia_desagueCreateOrConnectWithoutInspeccionesInput;
    connect?: Prisma.georreferencia_desagueWhereUniqueInput;
};
export type georreferencia_desagueUpdateOneWithoutInspeccionesNestedInput = {
    create?: Prisma.XOR<Prisma.georreferencia_desagueCreateWithoutInspeccionesInput, Prisma.georreferencia_desagueUncheckedCreateWithoutInspeccionesInput>;
    connectOrCreate?: Prisma.georreferencia_desagueCreateOrConnectWithoutInspeccionesInput;
    upsert?: Prisma.georreferencia_desagueUpsertWithoutInspeccionesInput;
    disconnect?: Prisma.georreferencia_desagueWhereInput | boolean;
    delete?: Prisma.georreferencia_desagueWhereInput | boolean;
    connect?: Prisma.georreferencia_desagueWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.georreferencia_desagueUpdateToOneWithWhereWithoutInspeccionesInput, Prisma.georreferencia_desagueUpdateWithoutInspeccionesInput>, Prisma.georreferencia_desagueUncheckedUpdateWithoutInspeccionesInput>;
};
export type georreferencia_desagueCreateWithoutEpsInput = {
    latitud_desague?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    longitud_desague?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    inspecciones?: Prisma.inspeccion_desagueCreateNestedManyWithoutGeorefInput;
};
export type georreferencia_desagueUncheckedCreateWithoutEpsInput = {
    id_geoDesague?: number;
    latitud_desague?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    longitud_desague?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    inspecciones?: Prisma.inspeccion_desagueUncheckedCreateNestedManyWithoutGeorefInput;
};
export type georreferencia_desagueCreateOrConnectWithoutEpsInput = {
    where: Prisma.georreferencia_desagueWhereUniqueInput;
    create: Prisma.XOR<Prisma.georreferencia_desagueCreateWithoutEpsInput, Prisma.georreferencia_desagueUncheckedCreateWithoutEpsInput>;
};
export type georreferencia_desagueCreateManyEpsInputEnvelope = {
    data: Prisma.georreferencia_desagueCreateManyEpsInput | Prisma.georreferencia_desagueCreateManyEpsInput[];
    skipDuplicates?: boolean;
};
export type georreferencia_desagueUpsertWithWhereUniqueWithoutEpsInput = {
    where: Prisma.georreferencia_desagueWhereUniqueInput;
    update: Prisma.XOR<Prisma.georreferencia_desagueUpdateWithoutEpsInput, Prisma.georreferencia_desagueUncheckedUpdateWithoutEpsInput>;
    create: Prisma.XOR<Prisma.georreferencia_desagueCreateWithoutEpsInput, Prisma.georreferencia_desagueUncheckedCreateWithoutEpsInput>;
};
export type georreferencia_desagueUpdateWithWhereUniqueWithoutEpsInput = {
    where: Prisma.georreferencia_desagueWhereUniqueInput;
    data: Prisma.XOR<Prisma.georreferencia_desagueUpdateWithoutEpsInput, Prisma.georreferencia_desagueUncheckedUpdateWithoutEpsInput>;
};
export type georreferencia_desagueUpdateManyWithWhereWithoutEpsInput = {
    where: Prisma.georreferencia_desagueScalarWhereInput;
    data: Prisma.XOR<Prisma.georreferencia_desagueUpdateManyMutationInput, Prisma.georreferencia_desagueUncheckedUpdateManyWithoutEpsInput>;
};
export type georreferencia_desagueScalarWhereInput = {
    AND?: Prisma.georreferencia_desagueScalarWhereInput | Prisma.georreferencia_desagueScalarWhereInput[];
    OR?: Prisma.georreferencia_desagueScalarWhereInput[];
    NOT?: Prisma.georreferencia_desagueScalarWhereInput | Prisma.georreferencia_desagueScalarWhereInput[];
    id_geoDesague?: Prisma.IntFilter<"georreferencia_desague"> | number;
    latitud_desague?: Prisma.DecimalNullableFilter<"georreferencia_desague"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    longitud_desague?: Prisma.DecimalNullableFilter<"georreferencia_desague"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    id_eps?: Prisma.IntNullableFilter<"georreferencia_desague"> | number | null;
};
export type georreferencia_desagueCreateWithoutInspeccionesInput = {
    latitud_desague?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    longitud_desague?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    eps?: Prisma.epsCreateNestedOneWithoutGeorreferenciaDesaguesInput;
};
export type georreferencia_desagueUncheckedCreateWithoutInspeccionesInput = {
    id_geoDesague?: number;
    latitud_desague?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    longitud_desague?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    id_eps?: number | null;
};
export type georreferencia_desagueCreateOrConnectWithoutInspeccionesInput = {
    where: Prisma.georreferencia_desagueWhereUniqueInput;
    create: Prisma.XOR<Prisma.georreferencia_desagueCreateWithoutInspeccionesInput, Prisma.georreferencia_desagueUncheckedCreateWithoutInspeccionesInput>;
};
export type georreferencia_desagueUpsertWithoutInspeccionesInput = {
    update: Prisma.XOR<Prisma.georreferencia_desagueUpdateWithoutInspeccionesInput, Prisma.georreferencia_desagueUncheckedUpdateWithoutInspeccionesInput>;
    create: Prisma.XOR<Prisma.georreferencia_desagueCreateWithoutInspeccionesInput, Prisma.georreferencia_desagueUncheckedCreateWithoutInspeccionesInput>;
    where?: Prisma.georreferencia_desagueWhereInput;
};
export type georreferencia_desagueUpdateToOneWithWhereWithoutInspeccionesInput = {
    where?: Prisma.georreferencia_desagueWhereInput;
    data: Prisma.XOR<Prisma.georreferencia_desagueUpdateWithoutInspeccionesInput, Prisma.georreferencia_desagueUncheckedUpdateWithoutInspeccionesInput>;
};
export type georreferencia_desagueUpdateWithoutInspeccionesInput = {
    latitud_desague?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    longitud_desague?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    eps?: Prisma.epsUpdateOneWithoutGeorreferenciaDesaguesNestedInput;
};
export type georreferencia_desagueUncheckedUpdateWithoutInspeccionesInput = {
    id_geoDesague?: Prisma.IntFieldUpdateOperationsInput | number;
    latitud_desague?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    longitud_desague?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type georreferencia_desagueCreateManyEpsInput = {
    id_geoDesague?: number;
    latitud_desague?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    longitud_desague?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
};
export type georreferencia_desagueUpdateWithoutEpsInput = {
    latitud_desague?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    longitud_desague?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    inspecciones?: Prisma.inspeccion_desagueUpdateManyWithoutGeorefNestedInput;
};
export type georreferencia_desagueUncheckedUpdateWithoutEpsInput = {
    id_geoDesague?: Prisma.IntFieldUpdateOperationsInput | number;
    latitud_desague?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    longitud_desague?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    inspecciones?: Prisma.inspeccion_desagueUncheckedUpdateManyWithoutGeorefNestedInput;
};
export type georreferencia_desagueUncheckedUpdateManyWithoutEpsInput = {
    id_geoDesague?: Prisma.IntFieldUpdateOperationsInput | number;
    latitud_desague?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    longitud_desague?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
};
/**
 * Count Type Georreferencia_desagueCountOutputType
 */
export type Georreferencia_desagueCountOutputType = {
    inspecciones: number;
};
export type Georreferencia_desagueCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    inspecciones?: boolean | Georreferencia_desagueCountOutputTypeCountInspeccionesArgs;
};
/**
 * Georreferencia_desagueCountOutputType without action
 */
export type Georreferencia_desagueCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Georreferencia_desagueCountOutputType
     */
    select?: Prisma.Georreferencia_desagueCountOutputTypeSelect<ExtArgs> | null;
};
/**
 * Georreferencia_desagueCountOutputType without action
 */
export type Georreferencia_desagueCountOutputTypeCountInspeccionesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.inspeccion_desagueWhereInput;
};
export type georreferencia_desagueSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id_geoDesague?: boolean;
    latitud_desague?: boolean;
    longitud_desague?: boolean;
    id_eps?: boolean;
    eps?: boolean | Prisma.georreferencia_desague$epsArgs<ExtArgs>;
    inspecciones?: boolean | Prisma.georreferencia_desague$inspeccionesArgs<ExtArgs>;
    _count?: boolean | Prisma.Georreferencia_desagueCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["georreferencia_desague"]>;
export type georreferencia_desagueSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id_geoDesague?: boolean;
    latitud_desague?: boolean;
    longitud_desague?: boolean;
    id_eps?: boolean;
    eps?: boolean | Prisma.georreferencia_desague$epsArgs<ExtArgs>;
}, ExtArgs["result"]["georreferencia_desague"]>;
export type georreferencia_desagueSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id_geoDesague?: boolean;
    latitud_desague?: boolean;
    longitud_desague?: boolean;
    id_eps?: boolean;
    eps?: boolean | Prisma.georreferencia_desague$epsArgs<ExtArgs>;
}, ExtArgs["result"]["georreferencia_desague"]>;
export type georreferencia_desagueSelectScalar = {
    id_geoDesague?: boolean;
    latitud_desague?: boolean;
    longitud_desague?: boolean;
    id_eps?: boolean;
};
export type georreferencia_desagueOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id_geoDesague" | "latitud_desague" | "longitud_desague" | "id_eps", ExtArgs["result"]["georreferencia_desague"]>;
export type georreferencia_desagueInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    eps?: boolean | Prisma.georreferencia_desague$epsArgs<ExtArgs>;
    inspecciones?: boolean | Prisma.georreferencia_desague$inspeccionesArgs<ExtArgs>;
    _count?: boolean | Prisma.Georreferencia_desagueCountOutputTypeDefaultArgs<ExtArgs>;
};
export type georreferencia_desagueIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    eps?: boolean | Prisma.georreferencia_desague$epsArgs<ExtArgs>;
};
export type georreferencia_desagueIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    eps?: boolean | Prisma.georreferencia_desague$epsArgs<ExtArgs>;
};
export type $georreferencia_desaguePayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "georreferencia_desague";
    objects: {
        eps: Prisma.$epsPayload<ExtArgs> | null;
        inspecciones: Prisma.$inspeccion_desaguePayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id_geoDesague: number;
        latitud_desague: runtime.Decimal | null;
        longitud_desague: runtime.Decimal | null;
        id_eps: number | null;
    }, ExtArgs["result"]["georreferencia_desague"]>;
    composites: {};
};
export type georreferencia_desagueGetPayload<S extends boolean | null | undefined | georreferencia_desagueDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$georreferencia_desaguePayload, S>;
export type georreferencia_desagueCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<georreferencia_desagueFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: Georreferencia_desagueCountAggregateInputType | true;
};
export interface georreferencia_desagueDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['georreferencia_desague'];
        meta: {
            name: 'georreferencia_desague';
        };
    };
    /**
     * Find zero or one Georreferencia_desague that matches the filter.
     * @param {georreferencia_desagueFindUniqueArgs} args - Arguments to find a Georreferencia_desague
     * @example
     * // Get one Georreferencia_desague
     * const georreferencia_desague = await prisma.georreferencia_desague.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends georreferencia_desagueFindUniqueArgs>(args: Prisma.SelectSubset<T, georreferencia_desagueFindUniqueArgs<ExtArgs>>): Prisma.Prisma__georreferencia_desagueClient<runtime.Types.Result.GetResult<Prisma.$georreferencia_desaguePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one Georreferencia_desague that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {georreferencia_desagueFindUniqueOrThrowArgs} args - Arguments to find a Georreferencia_desague
     * @example
     * // Get one Georreferencia_desague
     * const georreferencia_desague = await prisma.georreferencia_desague.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends georreferencia_desagueFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, georreferencia_desagueFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__georreferencia_desagueClient<runtime.Types.Result.GetResult<Prisma.$georreferencia_desaguePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Georreferencia_desague that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {georreferencia_desagueFindFirstArgs} args - Arguments to find a Georreferencia_desague
     * @example
     * // Get one Georreferencia_desague
     * const georreferencia_desague = await prisma.georreferencia_desague.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends georreferencia_desagueFindFirstArgs>(args?: Prisma.SelectSubset<T, georreferencia_desagueFindFirstArgs<ExtArgs>>): Prisma.Prisma__georreferencia_desagueClient<runtime.Types.Result.GetResult<Prisma.$georreferencia_desaguePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Georreferencia_desague that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {georreferencia_desagueFindFirstOrThrowArgs} args - Arguments to find a Georreferencia_desague
     * @example
     * // Get one Georreferencia_desague
     * const georreferencia_desague = await prisma.georreferencia_desague.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends georreferencia_desagueFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, georreferencia_desagueFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__georreferencia_desagueClient<runtime.Types.Result.GetResult<Prisma.$georreferencia_desaguePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more Georreferencia_desagues that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {georreferencia_desagueFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Georreferencia_desagues
     * const georreferencia_desagues = await prisma.georreferencia_desague.findMany()
     *
     * // Get first 10 Georreferencia_desagues
     * const georreferencia_desagues = await prisma.georreferencia_desague.findMany({ take: 10 })
     *
     * // Only select the `id_geoDesague`
     * const georreferencia_desagueWithId_geoDesagueOnly = await prisma.georreferencia_desague.findMany({ select: { id_geoDesague: true } })
     *
     */
    findMany<T extends georreferencia_desagueFindManyArgs>(args?: Prisma.SelectSubset<T, georreferencia_desagueFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$georreferencia_desaguePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a Georreferencia_desague.
     * @param {georreferencia_desagueCreateArgs} args - Arguments to create a Georreferencia_desague.
     * @example
     * // Create one Georreferencia_desague
     * const Georreferencia_desague = await prisma.georreferencia_desague.create({
     *   data: {
     *     // ... data to create a Georreferencia_desague
     *   }
     * })
     *
     */
    create<T extends georreferencia_desagueCreateArgs>(args: Prisma.SelectSubset<T, georreferencia_desagueCreateArgs<ExtArgs>>): Prisma.Prisma__georreferencia_desagueClient<runtime.Types.Result.GetResult<Prisma.$georreferencia_desaguePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many Georreferencia_desagues.
     * @param {georreferencia_desagueCreateManyArgs} args - Arguments to create many Georreferencia_desagues.
     * @example
     * // Create many Georreferencia_desagues
     * const georreferencia_desague = await prisma.georreferencia_desague.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends georreferencia_desagueCreateManyArgs>(args?: Prisma.SelectSubset<T, georreferencia_desagueCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create many Georreferencia_desagues and returns the data saved in the database.
     * @param {georreferencia_desagueCreateManyAndReturnArgs} args - Arguments to create many Georreferencia_desagues.
     * @example
     * // Create many Georreferencia_desagues
     * const georreferencia_desague = await prisma.georreferencia_desague.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many Georreferencia_desagues and only return the `id_geoDesague`
     * const georreferencia_desagueWithId_geoDesagueOnly = await prisma.georreferencia_desague.createManyAndReturn({
     *   select: { id_geoDesague: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends georreferencia_desagueCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, georreferencia_desagueCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$georreferencia_desaguePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    /**
     * Delete a Georreferencia_desague.
     * @param {georreferencia_desagueDeleteArgs} args - Arguments to delete one Georreferencia_desague.
     * @example
     * // Delete one Georreferencia_desague
     * const Georreferencia_desague = await prisma.georreferencia_desague.delete({
     *   where: {
     *     // ... filter to delete one Georreferencia_desague
     *   }
     * })
     *
     */
    delete<T extends georreferencia_desagueDeleteArgs>(args: Prisma.SelectSubset<T, georreferencia_desagueDeleteArgs<ExtArgs>>): Prisma.Prisma__georreferencia_desagueClient<runtime.Types.Result.GetResult<Prisma.$georreferencia_desaguePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one Georreferencia_desague.
     * @param {georreferencia_desagueUpdateArgs} args - Arguments to update one Georreferencia_desague.
     * @example
     * // Update one Georreferencia_desague
     * const georreferencia_desague = await prisma.georreferencia_desague.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends georreferencia_desagueUpdateArgs>(args: Prisma.SelectSubset<T, georreferencia_desagueUpdateArgs<ExtArgs>>): Prisma.Prisma__georreferencia_desagueClient<runtime.Types.Result.GetResult<Prisma.$georreferencia_desaguePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more Georreferencia_desagues.
     * @param {georreferencia_desagueDeleteManyArgs} args - Arguments to filter Georreferencia_desagues to delete.
     * @example
     * // Delete a few Georreferencia_desagues
     * const { count } = await prisma.georreferencia_desague.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends georreferencia_desagueDeleteManyArgs>(args?: Prisma.SelectSubset<T, georreferencia_desagueDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Georreferencia_desagues.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {georreferencia_desagueUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Georreferencia_desagues
     * const georreferencia_desague = await prisma.georreferencia_desague.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends georreferencia_desagueUpdateManyArgs>(args: Prisma.SelectSubset<T, georreferencia_desagueUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Georreferencia_desagues and returns the data updated in the database.
     * @param {georreferencia_desagueUpdateManyAndReturnArgs} args - Arguments to update many Georreferencia_desagues.
     * @example
     * // Update many Georreferencia_desagues
     * const georreferencia_desague = await prisma.georreferencia_desague.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more Georreferencia_desagues and only return the `id_geoDesague`
     * const georreferencia_desagueWithId_geoDesagueOnly = await prisma.georreferencia_desague.updateManyAndReturn({
     *   select: { id_geoDesague: true },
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
    updateManyAndReturn<T extends georreferencia_desagueUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, georreferencia_desagueUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$georreferencia_desaguePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    /**
     * Create or update one Georreferencia_desague.
     * @param {georreferencia_desagueUpsertArgs} args - Arguments to update or create a Georreferencia_desague.
     * @example
     * // Update or create a Georreferencia_desague
     * const georreferencia_desague = await prisma.georreferencia_desague.upsert({
     *   create: {
     *     // ... data to create a Georreferencia_desague
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Georreferencia_desague we want to update
     *   }
     * })
     */
    upsert<T extends georreferencia_desagueUpsertArgs>(args: Prisma.SelectSubset<T, georreferencia_desagueUpsertArgs<ExtArgs>>): Prisma.Prisma__georreferencia_desagueClient<runtime.Types.Result.GetResult<Prisma.$georreferencia_desaguePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of Georreferencia_desagues.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {georreferencia_desagueCountArgs} args - Arguments to filter Georreferencia_desagues to count.
     * @example
     * // Count the number of Georreferencia_desagues
     * const count = await prisma.georreferencia_desague.count({
     *   where: {
     *     // ... the filter for the Georreferencia_desagues we want to count
     *   }
     * })
    **/
    count<T extends georreferencia_desagueCountArgs>(args?: Prisma.Subset<T, georreferencia_desagueCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], Georreferencia_desagueCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a Georreferencia_desague.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Georreferencia_desagueAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends Georreferencia_desagueAggregateArgs>(args: Prisma.Subset<T, Georreferencia_desagueAggregateArgs>): Prisma.PrismaPromise<GetGeorreferencia_desagueAggregateType<T>>;
    /**
     * Group by Georreferencia_desague.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {georreferencia_desagueGroupByArgs} args - Group by arguments.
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
    groupBy<T extends georreferencia_desagueGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: georreferencia_desagueGroupByArgs['orderBy'];
    } : {
        orderBy?: georreferencia_desagueGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, georreferencia_desagueGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetGeorreferencia_desagueGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the georreferencia_desague model
     */
    readonly fields: georreferencia_desagueFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for georreferencia_desague.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__georreferencia_desagueClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    eps<T extends Prisma.georreferencia_desague$epsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.georreferencia_desague$epsArgs<ExtArgs>>): Prisma.Prisma__epsClient<runtime.Types.Result.GetResult<Prisma.$epsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    inspecciones<T extends Prisma.georreferencia_desague$inspeccionesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.georreferencia_desague$inspeccionesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$inspeccion_desaguePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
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
 * Fields of the georreferencia_desague model
 */
export interface georreferencia_desagueFieldRefs {
    readonly id_geoDesague: Prisma.FieldRef<"georreferencia_desague", 'Int'>;
    readonly latitud_desague: Prisma.FieldRef<"georreferencia_desague", 'Decimal'>;
    readonly longitud_desague: Prisma.FieldRef<"georreferencia_desague", 'Decimal'>;
    readonly id_eps: Prisma.FieldRef<"georreferencia_desague", 'Int'>;
}
/**
 * georreferencia_desague findUnique
 */
export type georreferencia_desagueFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which georreferencia_desague to fetch.
     */
    where: Prisma.georreferencia_desagueWhereUniqueInput;
};
/**
 * georreferencia_desague findUniqueOrThrow
 */
export type georreferencia_desagueFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which georreferencia_desague to fetch.
     */
    where: Prisma.georreferencia_desagueWhereUniqueInput;
};
/**
 * georreferencia_desague findFirst
 */
export type georreferencia_desagueFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which georreferencia_desague to fetch.
     */
    where?: Prisma.georreferencia_desagueWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of georreferencia_desagues to fetch.
     */
    orderBy?: Prisma.georreferencia_desagueOrderByWithRelationInput | Prisma.georreferencia_desagueOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for georreferencia_desagues.
     */
    cursor?: Prisma.georreferencia_desagueWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` georreferencia_desagues from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` georreferencia_desagues.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of georreferencia_desagues.
     */
    distinct?: Prisma.Georreferencia_desagueScalarFieldEnum | Prisma.Georreferencia_desagueScalarFieldEnum[];
};
/**
 * georreferencia_desague findFirstOrThrow
 */
export type georreferencia_desagueFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which georreferencia_desague to fetch.
     */
    where?: Prisma.georreferencia_desagueWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of georreferencia_desagues to fetch.
     */
    orderBy?: Prisma.georreferencia_desagueOrderByWithRelationInput | Prisma.georreferencia_desagueOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for georreferencia_desagues.
     */
    cursor?: Prisma.georreferencia_desagueWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` georreferencia_desagues from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` georreferencia_desagues.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of georreferencia_desagues.
     */
    distinct?: Prisma.Georreferencia_desagueScalarFieldEnum | Prisma.Georreferencia_desagueScalarFieldEnum[];
};
/**
 * georreferencia_desague findMany
 */
export type georreferencia_desagueFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which georreferencia_desagues to fetch.
     */
    where?: Prisma.georreferencia_desagueWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of georreferencia_desagues to fetch.
     */
    orderBy?: Prisma.georreferencia_desagueOrderByWithRelationInput | Prisma.georreferencia_desagueOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing georreferencia_desagues.
     */
    cursor?: Prisma.georreferencia_desagueWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` georreferencia_desagues from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` georreferencia_desagues.
     */
    skip?: number;
    distinct?: Prisma.Georreferencia_desagueScalarFieldEnum | Prisma.Georreferencia_desagueScalarFieldEnum[];
};
/**
 * georreferencia_desague create
 */
export type georreferencia_desagueCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to create a georreferencia_desague.
     */
    data?: Prisma.XOR<Prisma.georreferencia_desagueCreateInput, Prisma.georreferencia_desagueUncheckedCreateInput>;
};
/**
 * georreferencia_desague createMany
 */
export type georreferencia_desagueCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many georreferencia_desagues.
     */
    data: Prisma.georreferencia_desagueCreateManyInput | Prisma.georreferencia_desagueCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * georreferencia_desague createManyAndReturn
 */
export type georreferencia_desagueCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the georreferencia_desague
     */
    select?: Prisma.georreferencia_desagueSelectCreateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the georreferencia_desague
     */
    omit?: Prisma.georreferencia_desagueOmit<ExtArgs> | null;
    /**
     * The data used to create many georreferencia_desagues.
     */
    data: Prisma.georreferencia_desagueCreateManyInput | Prisma.georreferencia_desagueCreateManyInput[];
    skipDuplicates?: boolean;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.georreferencia_desagueIncludeCreateManyAndReturn<ExtArgs> | null;
};
/**
 * georreferencia_desague update
 */
export type georreferencia_desagueUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to update a georreferencia_desague.
     */
    data: Prisma.XOR<Prisma.georreferencia_desagueUpdateInput, Prisma.georreferencia_desagueUncheckedUpdateInput>;
    /**
     * Choose, which georreferencia_desague to update.
     */
    where: Prisma.georreferencia_desagueWhereUniqueInput;
};
/**
 * georreferencia_desague updateMany
 */
export type georreferencia_desagueUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update georreferencia_desagues.
     */
    data: Prisma.XOR<Prisma.georreferencia_desagueUpdateManyMutationInput, Prisma.georreferencia_desagueUncheckedUpdateManyInput>;
    /**
     * Filter which georreferencia_desagues to update
     */
    where?: Prisma.georreferencia_desagueWhereInput;
    /**
     * Limit how many georreferencia_desagues to update.
     */
    limit?: number;
};
/**
 * georreferencia_desague updateManyAndReturn
 */
export type georreferencia_desagueUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the georreferencia_desague
     */
    select?: Prisma.georreferencia_desagueSelectUpdateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the georreferencia_desague
     */
    omit?: Prisma.georreferencia_desagueOmit<ExtArgs> | null;
    /**
     * The data used to update georreferencia_desagues.
     */
    data: Prisma.XOR<Prisma.georreferencia_desagueUpdateManyMutationInput, Prisma.georreferencia_desagueUncheckedUpdateManyInput>;
    /**
     * Filter which georreferencia_desagues to update
     */
    where?: Prisma.georreferencia_desagueWhereInput;
    /**
     * Limit how many georreferencia_desagues to update.
     */
    limit?: number;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.georreferencia_desagueIncludeUpdateManyAndReturn<ExtArgs> | null;
};
/**
 * georreferencia_desague upsert
 */
export type georreferencia_desagueUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The filter to search for the georreferencia_desague to update in case it exists.
     */
    where: Prisma.georreferencia_desagueWhereUniqueInput;
    /**
     * In case the georreferencia_desague found by the `where` argument doesn't exist, create a new georreferencia_desague with this data.
     */
    create: Prisma.XOR<Prisma.georreferencia_desagueCreateInput, Prisma.georreferencia_desagueUncheckedCreateInput>;
    /**
     * In case the georreferencia_desague was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.georreferencia_desagueUpdateInput, Prisma.georreferencia_desagueUncheckedUpdateInput>;
};
/**
 * georreferencia_desague delete
 */
export type georreferencia_desagueDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter which georreferencia_desague to delete.
     */
    where: Prisma.georreferencia_desagueWhereUniqueInput;
};
/**
 * georreferencia_desague deleteMany
 */
export type georreferencia_desagueDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which georreferencia_desagues to delete
     */
    where?: Prisma.georreferencia_desagueWhereInput;
    /**
     * Limit how many georreferencia_desagues to delete.
     */
    limit?: number;
};
/**
 * georreferencia_desague.eps
 */
export type georreferencia_desague$epsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * georreferencia_desague.inspecciones
 */
export type georreferencia_desague$inspeccionesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * georreferencia_desague without action
 */
export type georreferencia_desagueDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
};
export {};
//# sourceMappingURL=georreferencia_desague.d.ts.map