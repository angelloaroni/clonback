import type * as runtime from "@prisma/client/runtime/library";
import type * as Prisma from "../internal/prismaNamespace.js";
/**
 * Model georeferencia_predio
 *
 */
export type georeferencia_predioModel = runtime.Types.Result.DefaultSelection<Prisma.$georeferencia_predioPayload>;
export type AggregateGeoreferencia_predio = {
    _count: Georeferencia_predioCountAggregateOutputType | null;
    _avg: Georeferencia_predioAvgAggregateOutputType | null;
    _sum: Georeferencia_predioSumAggregateOutputType | null;
    _min: Georeferencia_predioMinAggregateOutputType | null;
    _max: Georeferencia_predioMaxAggregateOutputType | null;
};
export type Georeferencia_predioAvgAggregateOutputType = {
    id_geoPredio: number | null;
    latitud_predio: runtime.Decimal | null;
    longitud_predio: runtime.Decimal | null;
    id_eps: number | null;
};
export type Georeferencia_predioSumAggregateOutputType = {
    id_geoPredio: number | null;
    latitud_predio: runtime.Decimal | null;
    longitud_predio: runtime.Decimal | null;
    id_eps: number | null;
};
export type Georeferencia_predioMinAggregateOutputType = {
    id_geoPredio: number | null;
    latitud_predio: runtime.Decimal | null;
    longitud_predio: runtime.Decimal | null;
    id_eps: number | null;
};
export type Georeferencia_predioMaxAggregateOutputType = {
    id_geoPredio: number | null;
    latitud_predio: runtime.Decimal | null;
    longitud_predio: runtime.Decimal | null;
    id_eps: number | null;
};
export type Georeferencia_predioCountAggregateOutputType = {
    id_geoPredio: number;
    latitud_predio: number;
    longitud_predio: number;
    id_eps: number;
    _all: number;
};
export type Georeferencia_predioAvgAggregateInputType = {
    id_geoPredio?: true;
    latitud_predio?: true;
    longitud_predio?: true;
    id_eps?: true;
};
export type Georeferencia_predioSumAggregateInputType = {
    id_geoPredio?: true;
    latitud_predio?: true;
    longitud_predio?: true;
    id_eps?: true;
};
export type Georeferencia_predioMinAggregateInputType = {
    id_geoPredio?: true;
    latitud_predio?: true;
    longitud_predio?: true;
    id_eps?: true;
};
export type Georeferencia_predioMaxAggregateInputType = {
    id_geoPredio?: true;
    latitud_predio?: true;
    longitud_predio?: true;
    id_eps?: true;
};
export type Georeferencia_predioCountAggregateInputType = {
    id_geoPredio?: true;
    latitud_predio?: true;
    longitud_predio?: true;
    id_eps?: true;
    _all?: true;
};
export type Georeferencia_predioAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which georeferencia_predio to aggregate.
     */
    where?: Prisma.georeferencia_predioWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of georeferencia_predios to fetch.
     */
    orderBy?: Prisma.georeferencia_predioOrderByWithRelationInput | Prisma.georeferencia_predioOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.georeferencia_predioWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` georeferencia_predios from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` georeferencia_predios.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned georeferencia_predios
    **/
    _count?: true | Georeferencia_predioCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
    **/
    _avg?: Georeferencia_predioAvgAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
    **/
    _sum?: Georeferencia_predioSumAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: Georeferencia_predioMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: Georeferencia_predioMaxAggregateInputType;
};
export type GetGeoreferencia_predioAggregateType<T extends Georeferencia_predioAggregateArgs> = {
    [P in keyof T & keyof AggregateGeoreferencia_predio]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateGeoreferencia_predio[P]> : Prisma.GetScalarType<T[P], AggregateGeoreferencia_predio[P]>;
};
export type georeferencia_predioGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.georeferencia_predioWhereInput;
    orderBy?: Prisma.georeferencia_predioOrderByWithAggregationInput | Prisma.georeferencia_predioOrderByWithAggregationInput[];
    by: Prisma.Georeferencia_predioScalarFieldEnum[] | Prisma.Georeferencia_predioScalarFieldEnum;
    having?: Prisma.georeferencia_predioScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: Georeferencia_predioCountAggregateInputType | true;
    _avg?: Georeferencia_predioAvgAggregateInputType;
    _sum?: Georeferencia_predioSumAggregateInputType;
    _min?: Georeferencia_predioMinAggregateInputType;
    _max?: Georeferencia_predioMaxAggregateInputType;
};
export type Georeferencia_predioGroupByOutputType = {
    id_geoPredio: number;
    latitud_predio: runtime.Decimal | null;
    longitud_predio: runtime.Decimal | null;
    id_eps: number | null;
    _count: Georeferencia_predioCountAggregateOutputType | null;
    _avg: Georeferencia_predioAvgAggregateOutputType | null;
    _sum: Georeferencia_predioSumAggregateOutputType | null;
    _min: Georeferencia_predioMinAggregateOutputType | null;
    _max: Georeferencia_predioMaxAggregateOutputType | null;
};
type GetGeoreferencia_predioGroupByPayload<T extends georeferencia_predioGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<Georeferencia_predioGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof Georeferencia_predioGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], Georeferencia_predioGroupByOutputType[P]> : Prisma.GetScalarType<T[P], Georeferencia_predioGroupByOutputType[P]>;
}>>;
export type georeferencia_predioWhereInput = {
    AND?: Prisma.georeferencia_predioWhereInput | Prisma.georeferencia_predioWhereInput[];
    OR?: Prisma.georeferencia_predioWhereInput[];
    NOT?: Prisma.georeferencia_predioWhereInput | Prisma.georeferencia_predioWhereInput[];
    id_geoPredio?: Prisma.IntFilter<"georeferencia_predio"> | number;
    latitud_predio?: Prisma.DecimalNullableFilter<"georeferencia_predio"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    longitud_predio?: Prisma.DecimalNullableFilter<"georeferencia_predio"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    id_eps?: Prisma.IntNullableFilter<"georeferencia_predio"> | number | null;
    eps?: Prisma.XOR<Prisma.EpsNullableScalarRelationFilter, Prisma.epsWhereInput> | null;
    condiciones?: Prisma.Condicion_del_predioListRelationFilter;
};
export type georeferencia_predioOrderByWithRelationInput = {
    id_geoPredio?: Prisma.SortOrder;
    latitud_predio?: Prisma.SortOrderInput | Prisma.SortOrder;
    longitud_predio?: Prisma.SortOrderInput | Prisma.SortOrder;
    id_eps?: Prisma.SortOrderInput | Prisma.SortOrder;
    eps?: Prisma.epsOrderByWithRelationInput;
    condiciones?: Prisma.condicion_del_predioOrderByRelationAggregateInput;
};
export type georeferencia_predioWhereUniqueInput = Prisma.AtLeast<{
    id_geoPredio?: number;
    AND?: Prisma.georeferencia_predioWhereInput | Prisma.georeferencia_predioWhereInput[];
    OR?: Prisma.georeferencia_predioWhereInput[];
    NOT?: Prisma.georeferencia_predioWhereInput | Prisma.georeferencia_predioWhereInput[];
    latitud_predio?: Prisma.DecimalNullableFilter<"georeferencia_predio"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    longitud_predio?: Prisma.DecimalNullableFilter<"georeferencia_predio"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    id_eps?: Prisma.IntNullableFilter<"georeferencia_predio"> | number | null;
    eps?: Prisma.XOR<Prisma.EpsNullableScalarRelationFilter, Prisma.epsWhereInput> | null;
    condiciones?: Prisma.Condicion_del_predioListRelationFilter;
}, "id_geoPredio">;
export type georeferencia_predioOrderByWithAggregationInput = {
    id_geoPredio?: Prisma.SortOrder;
    latitud_predio?: Prisma.SortOrderInput | Prisma.SortOrder;
    longitud_predio?: Prisma.SortOrderInput | Prisma.SortOrder;
    id_eps?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.georeferencia_predioCountOrderByAggregateInput;
    _avg?: Prisma.georeferencia_predioAvgOrderByAggregateInput;
    _max?: Prisma.georeferencia_predioMaxOrderByAggregateInput;
    _min?: Prisma.georeferencia_predioMinOrderByAggregateInput;
    _sum?: Prisma.georeferencia_predioSumOrderByAggregateInput;
};
export type georeferencia_predioScalarWhereWithAggregatesInput = {
    AND?: Prisma.georeferencia_predioScalarWhereWithAggregatesInput | Prisma.georeferencia_predioScalarWhereWithAggregatesInput[];
    OR?: Prisma.georeferencia_predioScalarWhereWithAggregatesInput[];
    NOT?: Prisma.georeferencia_predioScalarWhereWithAggregatesInput | Prisma.georeferencia_predioScalarWhereWithAggregatesInput[];
    id_geoPredio?: Prisma.IntWithAggregatesFilter<"georeferencia_predio"> | number;
    latitud_predio?: Prisma.DecimalNullableWithAggregatesFilter<"georeferencia_predio"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    longitud_predio?: Prisma.DecimalNullableWithAggregatesFilter<"georeferencia_predio"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    id_eps?: Prisma.IntNullableWithAggregatesFilter<"georeferencia_predio"> | number | null;
};
export type georeferencia_predioCreateInput = {
    latitud_predio?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    longitud_predio?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    eps?: Prisma.epsCreateNestedOneWithoutGeoreferenciaPrediosInput;
    condiciones?: Prisma.condicion_del_predioCreateNestedManyWithoutGeorefInput;
};
export type georeferencia_predioUncheckedCreateInput = {
    id_geoPredio?: number;
    latitud_predio?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    longitud_predio?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    id_eps?: number | null;
    condiciones?: Prisma.condicion_del_predioUncheckedCreateNestedManyWithoutGeorefInput;
};
export type georeferencia_predioUpdateInput = {
    latitud_predio?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    longitud_predio?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    eps?: Prisma.epsUpdateOneWithoutGeoreferenciaPrediosNestedInput;
    condiciones?: Prisma.condicion_del_predioUpdateManyWithoutGeorefNestedInput;
};
export type georeferencia_predioUncheckedUpdateInput = {
    id_geoPredio?: Prisma.IntFieldUpdateOperationsInput | number;
    latitud_predio?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    longitud_predio?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    condiciones?: Prisma.condicion_del_predioUncheckedUpdateManyWithoutGeorefNestedInput;
};
export type georeferencia_predioCreateManyInput = {
    id_geoPredio?: number;
    latitud_predio?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    longitud_predio?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    id_eps?: number | null;
};
export type georeferencia_predioUpdateManyMutationInput = {
    latitud_predio?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    longitud_predio?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
};
export type georeferencia_predioUncheckedUpdateManyInput = {
    id_geoPredio?: Prisma.IntFieldUpdateOperationsInput | number;
    latitud_predio?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    longitud_predio?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type Georeferencia_predioListRelationFilter = {
    every?: Prisma.georeferencia_predioWhereInput;
    some?: Prisma.georeferencia_predioWhereInput;
    none?: Prisma.georeferencia_predioWhereInput;
};
export type georeferencia_predioOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type georeferencia_predioCountOrderByAggregateInput = {
    id_geoPredio?: Prisma.SortOrder;
    latitud_predio?: Prisma.SortOrder;
    longitud_predio?: Prisma.SortOrder;
    id_eps?: Prisma.SortOrder;
};
export type georeferencia_predioAvgOrderByAggregateInput = {
    id_geoPredio?: Prisma.SortOrder;
    latitud_predio?: Prisma.SortOrder;
    longitud_predio?: Prisma.SortOrder;
    id_eps?: Prisma.SortOrder;
};
export type georeferencia_predioMaxOrderByAggregateInput = {
    id_geoPredio?: Prisma.SortOrder;
    latitud_predio?: Prisma.SortOrder;
    longitud_predio?: Prisma.SortOrder;
    id_eps?: Prisma.SortOrder;
};
export type georeferencia_predioMinOrderByAggregateInput = {
    id_geoPredio?: Prisma.SortOrder;
    latitud_predio?: Prisma.SortOrder;
    longitud_predio?: Prisma.SortOrder;
    id_eps?: Prisma.SortOrder;
};
export type georeferencia_predioSumOrderByAggregateInput = {
    id_geoPredio?: Prisma.SortOrder;
    latitud_predio?: Prisma.SortOrder;
    longitud_predio?: Prisma.SortOrder;
    id_eps?: Prisma.SortOrder;
};
export type Georeferencia_predioNullableScalarRelationFilter = {
    is?: Prisma.georeferencia_predioWhereInput | null;
    isNot?: Prisma.georeferencia_predioWhereInput | null;
};
export type georeferencia_predioCreateNestedManyWithoutEpsInput = {
    create?: Prisma.XOR<Prisma.georeferencia_predioCreateWithoutEpsInput, Prisma.georeferencia_predioUncheckedCreateWithoutEpsInput> | Prisma.georeferencia_predioCreateWithoutEpsInput[] | Prisma.georeferencia_predioUncheckedCreateWithoutEpsInput[];
    connectOrCreate?: Prisma.georeferencia_predioCreateOrConnectWithoutEpsInput | Prisma.georeferencia_predioCreateOrConnectWithoutEpsInput[];
    createMany?: Prisma.georeferencia_predioCreateManyEpsInputEnvelope;
    connect?: Prisma.georeferencia_predioWhereUniqueInput | Prisma.georeferencia_predioWhereUniqueInput[];
};
export type georeferencia_predioUncheckedCreateNestedManyWithoutEpsInput = {
    create?: Prisma.XOR<Prisma.georeferencia_predioCreateWithoutEpsInput, Prisma.georeferencia_predioUncheckedCreateWithoutEpsInput> | Prisma.georeferencia_predioCreateWithoutEpsInput[] | Prisma.georeferencia_predioUncheckedCreateWithoutEpsInput[];
    connectOrCreate?: Prisma.georeferencia_predioCreateOrConnectWithoutEpsInput | Prisma.georeferencia_predioCreateOrConnectWithoutEpsInput[];
    createMany?: Prisma.georeferencia_predioCreateManyEpsInputEnvelope;
    connect?: Prisma.georeferencia_predioWhereUniqueInput | Prisma.georeferencia_predioWhereUniqueInput[];
};
export type georeferencia_predioUpdateManyWithoutEpsNestedInput = {
    create?: Prisma.XOR<Prisma.georeferencia_predioCreateWithoutEpsInput, Prisma.georeferencia_predioUncheckedCreateWithoutEpsInput> | Prisma.georeferencia_predioCreateWithoutEpsInput[] | Prisma.georeferencia_predioUncheckedCreateWithoutEpsInput[];
    connectOrCreate?: Prisma.georeferencia_predioCreateOrConnectWithoutEpsInput | Prisma.georeferencia_predioCreateOrConnectWithoutEpsInput[];
    upsert?: Prisma.georeferencia_predioUpsertWithWhereUniqueWithoutEpsInput | Prisma.georeferencia_predioUpsertWithWhereUniqueWithoutEpsInput[];
    createMany?: Prisma.georeferencia_predioCreateManyEpsInputEnvelope;
    set?: Prisma.georeferencia_predioWhereUniqueInput | Prisma.georeferencia_predioWhereUniqueInput[];
    disconnect?: Prisma.georeferencia_predioWhereUniqueInput | Prisma.georeferencia_predioWhereUniqueInput[];
    delete?: Prisma.georeferencia_predioWhereUniqueInput | Prisma.georeferencia_predioWhereUniqueInput[];
    connect?: Prisma.georeferencia_predioWhereUniqueInput | Prisma.georeferencia_predioWhereUniqueInput[];
    update?: Prisma.georeferencia_predioUpdateWithWhereUniqueWithoutEpsInput | Prisma.georeferencia_predioUpdateWithWhereUniqueWithoutEpsInput[];
    updateMany?: Prisma.georeferencia_predioUpdateManyWithWhereWithoutEpsInput | Prisma.georeferencia_predioUpdateManyWithWhereWithoutEpsInput[];
    deleteMany?: Prisma.georeferencia_predioScalarWhereInput | Prisma.georeferencia_predioScalarWhereInput[];
};
export type georeferencia_predioUncheckedUpdateManyWithoutEpsNestedInput = {
    create?: Prisma.XOR<Prisma.georeferencia_predioCreateWithoutEpsInput, Prisma.georeferencia_predioUncheckedCreateWithoutEpsInput> | Prisma.georeferencia_predioCreateWithoutEpsInput[] | Prisma.georeferencia_predioUncheckedCreateWithoutEpsInput[];
    connectOrCreate?: Prisma.georeferencia_predioCreateOrConnectWithoutEpsInput | Prisma.georeferencia_predioCreateOrConnectWithoutEpsInput[];
    upsert?: Prisma.georeferencia_predioUpsertWithWhereUniqueWithoutEpsInput | Prisma.georeferencia_predioUpsertWithWhereUniqueWithoutEpsInput[];
    createMany?: Prisma.georeferencia_predioCreateManyEpsInputEnvelope;
    set?: Prisma.georeferencia_predioWhereUniqueInput | Prisma.georeferencia_predioWhereUniqueInput[];
    disconnect?: Prisma.georeferencia_predioWhereUniqueInput | Prisma.georeferencia_predioWhereUniqueInput[];
    delete?: Prisma.georeferencia_predioWhereUniqueInput | Prisma.georeferencia_predioWhereUniqueInput[];
    connect?: Prisma.georeferencia_predioWhereUniqueInput | Prisma.georeferencia_predioWhereUniqueInput[];
    update?: Prisma.georeferencia_predioUpdateWithWhereUniqueWithoutEpsInput | Prisma.georeferencia_predioUpdateWithWhereUniqueWithoutEpsInput[];
    updateMany?: Prisma.georeferencia_predioUpdateManyWithWhereWithoutEpsInput | Prisma.georeferencia_predioUpdateManyWithWhereWithoutEpsInput[];
    deleteMany?: Prisma.georeferencia_predioScalarWhereInput | Prisma.georeferencia_predioScalarWhereInput[];
};
export type georeferencia_predioCreateNestedOneWithoutCondicionesInput = {
    create?: Prisma.XOR<Prisma.georeferencia_predioCreateWithoutCondicionesInput, Prisma.georeferencia_predioUncheckedCreateWithoutCondicionesInput>;
    connectOrCreate?: Prisma.georeferencia_predioCreateOrConnectWithoutCondicionesInput;
    connect?: Prisma.georeferencia_predioWhereUniqueInput;
};
export type georeferencia_predioUpdateOneWithoutCondicionesNestedInput = {
    create?: Prisma.XOR<Prisma.georeferencia_predioCreateWithoutCondicionesInput, Prisma.georeferencia_predioUncheckedCreateWithoutCondicionesInput>;
    connectOrCreate?: Prisma.georeferencia_predioCreateOrConnectWithoutCondicionesInput;
    upsert?: Prisma.georeferencia_predioUpsertWithoutCondicionesInput;
    disconnect?: Prisma.georeferencia_predioWhereInput | boolean;
    delete?: Prisma.georeferencia_predioWhereInput | boolean;
    connect?: Prisma.georeferencia_predioWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.georeferencia_predioUpdateToOneWithWhereWithoutCondicionesInput, Prisma.georeferencia_predioUpdateWithoutCondicionesInput>, Prisma.georeferencia_predioUncheckedUpdateWithoutCondicionesInput>;
};
export type georeferencia_predioCreateWithoutEpsInput = {
    latitud_predio?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    longitud_predio?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    condiciones?: Prisma.condicion_del_predioCreateNestedManyWithoutGeorefInput;
};
export type georeferencia_predioUncheckedCreateWithoutEpsInput = {
    id_geoPredio?: number;
    latitud_predio?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    longitud_predio?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    condiciones?: Prisma.condicion_del_predioUncheckedCreateNestedManyWithoutGeorefInput;
};
export type georeferencia_predioCreateOrConnectWithoutEpsInput = {
    where: Prisma.georeferencia_predioWhereUniqueInput;
    create: Prisma.XOR<Prisma.georeferencia_predioCreateWithoutEpsInput, Prisma.georeferencia_predioUncheckedCreateWithoutEpsInput>;
};
export type georeferencia_predioCreateManyEpsInputEnvelope = {
    data: Prisma.georeferencia_predioCreateManyEpsInput | Prisma.georeferencia_predioCreateManyEpsInput[];
    skipDuplicates?: boolean;
};
export type georeferencia_predioUpsertWithWhereUniqueWithoutEpsInput = {
    where: Prisma.georeferencia_predioWhereUniqueInput;
    update: Prisma.XOR<Prisma.georeferencia_predioUpdateWithoutEpsInput, Prisma.georeferencia_predioUncheckedUpdateWithoutEpsInput>;
    create: Prisma.XOR<Prisma.georeferencia_predioCreateWithoutEpsInput, Prisma.georeferencia_predioUncheckedCreateWithoutEpsInput>;
};
export type georeferencia_predioUpdateWithWhereUniqueWithoutEpsInput = {
    where: Prisma.georeferencia_predioWhereUniqueInput;
    data: Prisma.XOR<Prisma.georeferencia_predioUpdateWithoutEpsInput, Prisma.georeferencia_predioUncheckedUpdateWithoutEpsInput>;
};
export type georeferencia_predioUpdateManyWithWhereWithoutEpsInput = {
    where: Prisma.georeferencia_predioScalarWhereInput;
    data: Prisma.XOR<Prisma.georeferencia_predioUpdateManyMutationInput, Prisma.georeferencia_predioUncheckedUpdateManyWithoutEpsInput>;
};
export type georeferencia_predioScalarWhereInput = {
    AND?: Prisma.georeferencia_predioScalarWhereInput | Prisma.georeferencia_predioScalarWhereInput[];
    OR?: Prisma.georeferencia_predioScalarWhereInput[];
    NOT?: Prisma.georeferencia_predioScalarWhereInput | Prisma.georeferencia_predioScalarWhereInput[];
    id_geoPredio?: Prisma.IntFilter<"georeferencia_predio"> | number;
    latitud_predio?: Prisma.DecimalNullableFilter<"georeferencia_predio"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    longitud_predio?: Prisma.DecimalNullableFilter<"georeferencia_predio"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    id_eps?: Prisma.IntNullableFilter<"georeferencia_predio"> | number | null;
};
export type georeferencia_predioCreateWithoutCondicionesInput = {
    latitud_predio?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    longitud_predio?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    eps?: Prisma.epsCreateNestedOneWithoutGeoreferenciaPrediosInput;
};
export type georeferencia_predioUncheckedCreateWithoutCondicionesInput = {
    id_geoPredio?: number;
    latitud_predio?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    longitud_predio?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    id_eps?: number | null;
};
export type georeferencia_predioCreateOrConnectWithoutCondicionesInput = {
    where: Prisma.georeferencia_predioWhereUniqueInput;
    create: Prisma.XOR<Prisma.georeferencia_predioCreateWithoutCondicionesInput, Prisma.georeferencia_predioUncheckedCreateWithoutCondicionesInput>;
};
export type georeferencia_predioUpsertWithoutCondicionesInput = {
    update: Prisma.XOR<Prisma.georeferencia_predioUpdateWithoutCondicionesInput, Prisma.georeferencia_predioUncheckedUpdateWithoutCondicionesInput>;
    create: Prisma.XOR<Prisma.georeferencia_predioCreateWithoutCondicionesInput, Prisma.georeferencia_predioUncheckedCreateWithoutCondicionesInput>;
    where?: Prisma.georeferencia_predioWhereInput;
};
export type georeferencia_predioUpdateToOneWithWhereWithoutCondicionesInput = {
    where?: Prisma.georeferencia_predioWhereInput;
    data: Prisma.XOR<Prisma.georeferencia_predioUpdateWithoutCondicionesInput, Prisma.georeferencia_predioUncheckedUpdateWithoutCondicionesInput>;
};
export type georeferencia_predioUpdateWithoutCondicionesInput = {
    latitud_predio?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    longitud_predio?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    eps?: Prisma.epsUpdateOneWithoutGeoreferenciaPrediosNestedInput;
};
export type georeferencia_predioUncheckedUpdateWithoutCondicionesInput = {
    id_geoPredio?: Prisma.IntFieldUpdateOperationsInput | number;
    latitud_predio?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    longitud_predio?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type georeferencia_predioCreateManyEpsInput = {
    id_geoPredio?: number;
    latitud_predio?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    longitud_predio?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
};
export type georeferencia_predioUpdateWithoutEpsInput = {
    latitud_predio?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    longitud_predio?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    condiciones?: Prisma.condicion_del_predioUpdateManyWithoutGeorefNestedInput;
};
export type georeferencia_predioUncheckedUpdateWithoutEpsInput = {
    id_geoPredio?: Prisma.IntFieldUpdateOperationsInput | number;
    latitud_predio?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    longitud_predio?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    condiciones?: Prisma.condicion_del_predioUncheckedUpdateManyWithoutGeorefNestedInput;
};
export type georeferencia_predioUncheckedUpdateManyWithoutEpsInput = {
    id_geoPredio?: Prisma.IntFieldUpdateOperationsInput | number;
    latitud_predio?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    longitud_predio?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
};
/**
 * Count Type Georeferencia_predioCountOutputType
 */
export type Georeferencia_predioCountOutputType = {
    condiciones: number;
};
export type Georeferencia_predioCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    condiciones?: boolean | Georeferencia_predioCountOutputTypeCountCondicionesArgs;
};
/**
 * Georeferencia_predioCountOutputType without action
 */
export type Georeferencia_predioCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Georeferencia_predioCountOutputType
     */
    select?: Prisma.Georeferencia_predioCountOutputTypeSelect<ExtArgs> | null;
};
/**
 * Georeferencia_predioCountOutputType without action
 */
export type Georeferencia_predioCountOutputTypeCountCondicionesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.condicion_del_predioWhereInput;
};
export type georeferencia_predioSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id_geoPredio?: boolean;
    latitud_predio?: boolean;
    longitud_predio?: boolean;
    id_eps?: boolean;
    eps?: boolean | Prisma.georeferencia_predio$epsArgs<ExtArgs>;
    condiciones?: boolean | Prisma.georeferencia_predio$condicionesArgs<ExtArgs>;
    _count?: boolean | Prisma.Georeferencia_predioCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["georeferencia_predio"]>;
export type georeferencia_predioSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id_geoPredio?: boolean;
    latitud_predio?: boolean;
    longitud_predio?: boolean;
    id_eps?: boolean;
    eps?: boolean | Prisma.georeferencia_predio$epsArgs<ExtArgs>;
}, ExtArgs["result"]["georeferencia_predio"]>;
export type georeferencia_predioSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id_geoPredio?: boolean;
    latitud_predio?: boolean;
    longitud_predio?: boolean;
    id_eps?: boolean;
    eps?: boolean | Prisma.georeferencia_predio$epsArgs<ExtArgs>;
}, ExtArgs["result"]["georeferencia_predio"]>;
export type georeferencia_predioSelectScalar = {
    id_geoPredio?: boolean;
    latitud_predio?: boolean;
    longitud_predio?: boolean;
    id_eps?: boolean;
};
export type georeferencia_predioOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id_geoPredio" | "latitud_predio" | "longitud_predio" | "id_eps", ExtArgs["result"]["georeferencia_predio"]>;
export type georeferencia_predioInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    eps?: boolean | Prisma.georeferencia_predio$epsArgs<ExtArgs>;
    condiciones?: boolean | Prisma.georeferencia_predio$condicionesArgs<ExtArgs>;
    _count?: boolean | Prisma.Georeferencia_predioCountOutputTypeDefaultArgs<ExtArgs>;
};
export type georeferencia_predioIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    eps?: boolean | Prisma.georeferencia_predio$epsArgs<ExtArgs>;
};
export type georeferencia_predioIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    eps?: boolean | Prisma.georeferencia_predio$epsArgs<ExtArgs>;
};
export type $georeferencia_predioPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "georeferencia_predio";
    objects: {
        eps: Prisma.$epsPayload<ExtArgs> | null;
        condiciones: Prisma.$condicion_del_predioPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id_geoPredio: number;
        latitud_predio: runtime.Decimal | null;
        longitud_predio: runtime.Decimal | null;
        id_eps: number | null;
    }, ExtArgs["result"]["georeferencia_predio"]>;
    composites: {};
};
export type georeferencia_predioGetPayload<S extends boolean | null | undefined | georeferencia_predioDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$georeferencia_predioPayload, S>;
export type georeferencia_predioCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<georeferencia_predioFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: Georeferencia_predioCountAggregateInputType | true;
};
export interface georeferencia_predioDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['georeferencia_predio'];
        meta: {
            name: 'georeferencia_predio';
        };
    };
    /**
     * Find zero or one Georeferencia_predio that matches the filter.
     * @param {georeferencia_predioFindUniqueArgs} args - Arguments to find a Georeferencia_predio
     * @example
     * // Get one Georeferencia_predio
     * const georeferencia_predio = await prisma.georeferencia_predio.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends georeferencia_predioFindUniqueArgs>(args: Prisma.SelectSubset<T, georeferencia_predioFindUniqueArgs<ExtArgs>>): Prisma.Prisma__georeferencia_predioClient<runtime.Types.Result.GetResult<Prisma.$georeferencia_predioPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one Georeferencia_predio that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {georeferencia_predioFindUniqueOrThrowArgs} args - Arguments to find a Georeferencia_predio
     * @example
     * // Get one Georeferencia_predio
     * const georeferencia_predio = await prisma.georeferencia_predio.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends georeferencia_predioFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, georeferencia_predioFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__georeferencia_predioClient<runtime.Types.Result.GetResult<Prisma.$georeferencia_predioPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Georeferencia_predio that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {georeferencia_predioFindFirstArgs} args - Arguments to find a Georeferencia_predio
     * @example
     * // Get one Georeferencia_predio
     * const georeferencia_predio = await prisma.georeferencia_predio.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends georeferencia_predioFindFirstArgs>(args?: Prisma.SelectSubset<T, georeferencia_predioFindFirstArgs<ExtArgs>>): Prisma.Prisma__georeferencia_predioClient<runtime.Types.Result.GetResult<Prisma.$georeferencia_predioPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Georeferencia_predio that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {georeferencia_predioFindFirstOrThrowArgs} args - Arguments to find a Georeferencia_predio
     * @example
     * // Get one Georeferencia_predio
     * const georeferencia_predio = await prisma.georeferencia_predio.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends georeferencia_predioFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, georeferencia_predioFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__georeferencia_predioClient<runtime.Types.Result.GetResult<Prisma.$georeferencia_predioPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more Georeferencia_predios that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {georeferencia_predioFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Georeferencia_predios
     * const georeferencia_predios = await prisma.georeferencia_predio.findMany()
     *
     * // Get first 10 Georeferencia_predios
     * const georeferencia_predios = await prisma.georeferencia_predio.findMany({ take: 10 })
     *
     * // Only select the `id_geoPredio`
     * const georeferencia_predioWithId_geoPredioOnly = await prisma.georeferencia_predio.findMany({ select: { id_geoPredio: true } })
     *
     */
    findMany<T extends georeferencia_predioFindManyArgs>(args?: Prisma.SelectSubset<T, georeferencia_predioFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$georeferencia_predioPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a Georeferencia_predio.
     * @param {georeferencia_predioCreateArgs} args - Arguments to create a Georeferencia_predio.
     * @example
     * // Create one Georeferencia_predio
     * const Georeferencia_predio = await prisma.georeferencia_predio.create({
     *   data: {
     *     // ... data to create a Georeferencia_predio
     *   }
     * })
     *
     */
    create<T extends georeferencia_predioCreateArgs>(args: Prisma.SelectSubset<T, georeferencia_predioCreateArgs<ExtArgs>>): Prisma.Prisma__georeferencia_predioClient<runtime.Types.Result.GetResult<Prisma.$georeferencia_predioPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many Georeferencia_predios.
     * @param {georeferencia_predioCreateManyArgs} args - Arguments to create many Georeferencia_predios.
     * @example
     * // Create many Georeferencia_predios
     * const georeferencia_predio = await prisma.georeferencia_predio.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends georeferencia_predioCreateManyArgs>(args?: Prisma.SelectSubset<T, georeferencia_predioCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create many Georeferencia_predios and returns the data saved in the database.
     * @param {georeferencia_predioCreateManyAndReturnArgs} args - Arguments to create many Georeferencia_predios.
     * @example
     * // Create many Georeferencia_predios
     * const georeferencia_predio = await prisma.georeferencia_predio.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many Georeferencia_predios and only return the `id_geoPredio`
     * const georeferencia_predioWithId_geoPredioOnly = await prisma.georeferencia_predio.createManyAndReturn({
     *   select: { id_geoPredio: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends georeferencia_predioCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, georeferencia_predioCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$georeferencia_predioPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    /**
     * Delete a Georeferencia_predio.
     * @param {georeferencia_predioDeleteArgs} args - Arguments to delete one Georeferencia_predio.
     * @example
     * // Delete one Georeferencia_predio
     * const Georeferencia_predio = await prisma.georeferencia_predio.delete({
     *   where: {
     *     // ... filter to delete one Georeferencia_predio
     *   }
     * })
     *
     */
    delete<T extends georeferencia_predioDeleteArgs>(args: Prisma.SelectSubset<T, georeferencia_predioDeleteArgs<ExtArgs>>): Prisma.Prisma__georeferencia_predioClient<runtime.Types.Result.GetResult<Prisma.$georeferencia_predioPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one Georeferencia_predio.
     * @param {georeferencia_predioUpdateArgs} args - Arguments to update one Georeferencia_predio.
     * @example
     * // Update one Georeferencia_predio
     * const georeferencia_predio = await prisma.georeferencia_predio.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends georeferencia_predioUpdateArgs>(args: Prisma.SelectSubset<T, georeferencia_predioUpdateArgs<ExtArgs>>): Prisma.Prisma__georeferencia_predioClient<runtime.Types.Result.GetResult<Prisma.$georeferencia_predioPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more Georeferencia_predios.
     * @param {georeferencia_predioDeleteManyArgs} args - Arguments to filter Georeferencia_predios to delete.
     * @example
     * // Delete a few Georeferencia_predios
     * const { count } = await prisma.georeferencia_predio.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends georeferencia_predioDeleteManyArgs>(args?: Prisma.SelectSubset<T, georeferencia_predioDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Georeferencia_predios.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {georeferencia_predioUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Georeferencia_predios
     * const georeferencia_predio = await prisma.georeferencia_predio.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends georeferencia_predioUpdateManyArgs>(args: Prisma.SelectSubset<T, georeferencia_predioUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Georeferencia_predios and returns the data updated in the database.
     * @param {georeferencia_predioUpdateManyAndReturnArgs} args - Arguments to update many Georeferencia_predios.
     * @example
     * // Update many Georeferencia_predios
     * const georeferencia_predio = await prisma.georeferencia_predio.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more Georeferencia_predios and only return the `id_geoPredio`
     * const georeferencia_predioWithId_geoPredioOnly = await prisma.georeferencia_predio.updateManyAndReturn({
     *   select: { id_geoPredio: true },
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
    updateManyAndReturn<T extends georeferencia_predioUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, georeferencia_predioUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$georeferencia_predioPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    /**
     * Create or update one Georeferencia_predio.
     * @param {georeferencia_predioUpsertArgs} args - Arguments to update or create a Georeferencia_predio.
     * @example
     * // Update or create a Georeferencia_predio
     * const georeferencia_predio = await prisma.georeferencia_predio.upsert({
     *   create: {
     *     // ... data to create a Georeferencia_predio
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Georeferencia_predio we want to update
     *   }
     * })
     */
    upsert<T extends georeferencia_predioUpsertArgs>(args: Prisma.SelectSubset<T, georeferencia_predioUpsertArgs<ExtArgs>>): Prisma.Prisma__georeferencia_predioClient<runtime.Types.Result.GetResult<Prisma.$georeferencia_predioPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of Georeferencia_predios.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {georeferencia_predioCountArgs} args - Arguments to filter Georeferencia_predios to count.
     * @example
     * // Count the number of Georeferencia_predios
     * const count = await prisma.georeferencia_predio.count({
     *   where: {
     *     // ... the filter for the Georeferencia_predios we want to count
     *   }
     * })
    **/
    count<T extends georeferencia_predioCountArgs>(args?: Prisma.Subset<T, georeferencia_predioCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], Georeferencia_predioCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a Georeferencia_predio.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Georeferencia_predioAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends Georeferencia_predioAggregateArgs>(args: Prisma.Subset<T, Georeferencia_predioAggregateArgs>): Prisma.PrismaPromise<GetGeoreferencia_predioAggregateType<T>>;
    /**
     * Group by Georeferencia_predio.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {georeferencia_predioGroupByArgs} args - Group by arguments.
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
    groupBy<T extends georeferencia_predioGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: georeferencia_predioGroupByArgs['orderBy'];
    } : {
        orderBy?: georeferencia_predioGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, georeferencia_predioGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetGeoreferencia_predioGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the georeferencia_predio model
     */
    readonly fields: georeferencia_predioFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for georeferencia_predio.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__georeferencia_predioClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    eps<T extends Prisma.georeferencia_predio$epsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.georeferencia_predio$epsArgs<ExtArgs>>): Prisma.Prisma__epsClient<runtime.Types.Result.GetResult<Prisma.$epsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    condiciones<T extends Prisma.georeferencia_predio$condicionesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.georeferencia_predio$condicionesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$condicion_del_predioPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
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
 * Fields of the georeferencia_predio model
 */
export interface georeferencia_predioFieldRefs {
    readonly id_geoPredio: Prisma.FieldRef<"georeferencia_predio", 'Int'>;
    readonly latitud_predio: Prisma.FieldRef<"georeferencia_predio", 'Decimal'>;
    readonly longitud_predio: Prisma.FieldRef<"georeferencia_predio", 'Decimal'>;
    readonly id_eps: Prisma.FieldRef<"georeferencia_predio", 'Int'>;
}
/**
 * georeferencia_predio findUnique
 */
export type georeferencia_predioFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the georeferencia_predio
     */
    select?: Prisma.georeferencia_predioSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the georeferencia_predio
     */
    omit?: Prisma.georeferencia_predioOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.georeferencia_predioInclude<ExtArgs> | null;
    /**
     * Filter, which georeferencia_predio to fetch.
     */
    where: Prisma.georeferencia_predioWhereUniqueInput;
};
/**
 * georeferencia_predio findUniqueOrThrow
 */
export type georeferencia_predioFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the georeferencia_predio
     */
    select?: Prisma.georeferencia_predioSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the georeferencia_predio
     */
    omit?: Prisma.georeferencia_predioOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.georeferencia_predioInclude<ExtArgs> | null;
    /**
     * Filter, which georeferencia_predio to fetch.
     */
    where: Prisma.georeferencia_predioWhereUniqueInput;
};
/**
 * georeferencia_predio findFirst
 */
export type georeferencia_predioFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the georeferencia_predio
     */
    select?: Prisma.georeferencia_predioSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the georeferencia_predio
     */
    omit?: Prisma.georeferencia_predioOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.georeferencia_predioInclude<ExtArgs> | null;
    /**
     * Filter, which georeferencia_predio to fetch.
     */
    where?: Prisma.georeferencia_predioWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of georeferencia_predios to fetch.
     */
    orderBy?: Prisma.georeferencia_predioOrderByWithRelationInput | Prisma.georeferencia_predioOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for georeferencia_predios.
     */
    cursor?: Prisma.georeferencia_predioWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` georeferencia_predios from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` georeferencia_predios.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of georeferencia_predios.
     */
    distinct?: Prisma.Georeferencia_predioScalarFieldEnum | Prisma.Georeferencia_predioScalarFieldEnum[];
};
/**
 * georeferencia_predio findFirstOrThrow
 */
export type georeferencia_predioFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the georeferencia_predio
     */
    select?: Prisma.georeferencia_predioSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the georeferencia_predio
     */
    omit?: Prisma.georeferencia_predioOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.georeferencia_predioInclude<ExtArgs> | null;
    /**
     * Filter, which georeferencia_predio to fetch.
     */
    where?: Prisma.georeferencia_predioWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of georeferencia_predios to fetch.
     */
    orderBy?: Prisma.georeferencia_predioOrderByWithRelationInput | Prisma.georeferencia_predioOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for georeferencia_predios.
     */
    cursor?: Prisma.georeferencia_predioWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` georeferencia_predios from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` georeferencia_predios.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of georeferencia_predios.
     */
    distinct?: Prisma.Georeferencia_predioScalarFieldEnum | Prisma.Georeferencia_predioScalarFieldEnum[];
};
/**
 * georeferencia_predio findMany
 */
export type georeferencia_predioFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the georeferencia_predio
     */
    select?: Prisma.georeferencia_predioSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the georeferencia_predio
     */
    omit?: Prisma.georeferencia_predioOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.georeferencia_predioInclude<ExtArgs> | null;
    /**
     * Filter, which georeferencia_predios to fetch.
     */
    where?: Prisma.georeferencia_predioWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of georeferencia_predios to fetch.
     */
    orderBy?: Prisma.georeferencia_predioOrderByWithRelationInput | Prisma.georeferencia_predioOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing georeferencia_predios.
     */
    cursor?: Prisma.georeferencia_predioWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` georeferencia_predios from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` georeferencia_predios.
     */
    skip?: number;
    distinct?: Prisma.Georeferencia_predioScalarFieldEnum | Prisma.Georeferencia_predioScalarFieldEnum[];
};
/**
 * georeferencia_predio create
 */
export type georeferencia_predioCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the georeferencia_predio
     */
    select?: Prisma.georeferencia_predioSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the georeferencia_predio
     */
    omit?: Prisma.georeferencia_predioOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.georeferencia_predioInclude<ExtArgs> | null;
    /**
     * The data needed to create a georeferencia_predio.
     */
    data?: Prisma.XOR<Prisma.georeferencia_predioCreateInput, Prisma.georeferencia_predioUncheckedCreateInput>;
};
/**
 * georeferencia_predio createMany
 */
export type georeferencia_predioCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many georeferencia_predios.
     */
    data: Prisma.georeferencia_predioCreateManyInput | Prisma.georeferencia_predioCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * georeferencia_predio createManyAndReturn
 */
export type georeferencia_predioCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the georeferencia_predio
     */
    select?: Prisma.georeferencia_predioSelectCreateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the georeferencia_predio
     */
    omit?: Prisma.georeferencia_predioOmit<ExtArgs> | null;
    /**
     * The data used to create many georeferencia_predios.
     */
    data: Prisma.georeferencia_predioCreateManyInput | Prisma.georeferencia_predioCreateManyInput[];
    skipDuplicates?: boolean;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.georeferencia_predioIncludeCreateManyAndReturn<ExtArgs> | null;
};
/**
 * georeferencia_predio update
 */
export type georeferencia_predioUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the georeferencia_predio
     */
    select?: Prisma.georeferencia_predioSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the georeferencia_predio
     */
    omit?: Prisma.georeferencia_predioOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.georeferencia_predioInclude<ExtArgs> | null;
    /**
     * The data needed to update a georeferencia_predio.
     */
    data: Prisma.XOR<Prisma.georeferencia_predioUpdateInput, Prisma.georeferencia_predioUncheckedUpdateInput>;
    /**
     * Choose, which georeferencia_predio to update.
     */
    where: Prisma.georeferencia_predioWhereUniqueInput;
};
/**
 * georeferencia_predio updateMany
 */
export type georeferencia_predioUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update georeferencia_predios.
     */
    data: Prisma.XOR<Prisma.georeferencia_predioUpdateManyMutationInput, Prisma.georeferencia_predioUncheckedUpdateManyInput>;
    /**
     * Filter which georeferencia_predios to update
     */
    where?: Prisma.georeferencia_predioWhereInput;
    /**
     * Limit how many georeferencia_predios to update.
     */
    limit?: number;
};
/**
 * georeferencia_predio updateManyAndReturn
 */
export type georeferencia_predioUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the georeferencia_predio
     */
    select?: Prisma.georeferencia_predioSelectUpdateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the georeferencia_predio
     */
    omit?: Prisma.georeferencia_predioOmit<ExtArgs> | null;
    /**
     * The data used to update georeferencia_predios.
     */
    data: Prisma.XOR<Prisma.georeferencia_predioUpdateManyMutationInput, Prisma.georeferencia_predioUncheckedUpdateManyInput>;
    /**
     * Filter which georeferencia_predios to update
     */
    where?: Prisma.georeferencia_predioWhereInput;
    /**
     * Limit how many georeferencia_predios to update.
     */
    limit?: number;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.georeferencia_predioIncludeUpdateManyAndReturn<ExtArgs> | null;
};
/**
 * georeferencia_predio upsert
 */
export type georeferencia_predioUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the georeferencia_predio
     */
    select?: Prisma.georeferencia_predioSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the georeferencia_predio
     */
    omit?: Prisma.georeferencia_predioOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.georeferencia_predioInclude<ExtArgs> | null;
    /**
     * The filter to search for the georeferencia_predio to update in case it exists.
     */
    where: Prisma.georeferencia_predioWhereUniqueInput;
    /**
     * In case the georeferencia_predio found by the `where` argument doesn't exist, create a new georeferencia_predio with this data.
     */
    create: Prisma.XOR<Prisma.georeferencia_predioCreateInput, Prisma.georeferencia_predioUncheckedCreateInput>;
    /**
     * In case the georeferencia_predio was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.georeferencia_predioUpdateInput, Prisma.georeferencia_predioUncheckedUpdateInput>;
};
/**
 * georeferencia_predio delete
 */
export type georeferencia_predioDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the georeferencia_predio
     */
    select?: Prisma.georeferencia_predioSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the georeferencia_predio
     */
    omit?: Prisma.georeferencia_predioOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.georeferencia_predioInclude<ExtArgs> | null;
    /**
     * Filter which georeferencia_predio to delete.
     */
    where: Prisma.georeferencia_predioWhereUniqueInput;
};
/**
 * georeferencia_predio deleteMany
 */
export type georeferencia_predioDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which georeferencia_predios to delete
     */
    where?: Prisma.georeferencia_predioWhereInput;
    /**
     * Limit how many georeferencia_predios to delete.
     */
    limit?: number;
};
/**
 * georeferencia_predio.eps
 */
export type georeferencia_predio$epsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * georeferencia_predio.condiciones
 */
export type georeferencia_predio$condicionesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the condicion_del_predio
     */
    select?: Prisma.condicion_del_predioSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the condicion_del_predio
     */
    omit?: Prisma.condicion_del_predioOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.condicion_del_predioInclude<ExtArgs> | null;
    where?: Prisma.condicion_del_predioWhereInput;
    orderBy?: Prisma.condicion_del_predioOrderByWithRelationInput | Prisma.condicion_del_predioOrderByWithRelationInput[];
    cursor?: Prisma.condicion_del_predioWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.Condicion_del_predioScalarFieldEnum | Prisma.Condicion_del_predioScalarFieldEnum[];
};
/**
 * georeferencia_predio without action
 */
export type georeferencia_predioDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the georeferencia_predio
     */
    select?: Prisma.georeferencia_predioSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the georeferencia_predio
     */
    omit?: Prisma.georeferencia_predioOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.georeferencia_predioInclude<ExtArgs> | null;
};
export {};
//# sourceMappingURL=georeferencia_predio.d.ts.map