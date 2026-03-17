import type * as runtime from "@prisma/client/runtime/library";
import type * as Prisma from "../internal/prismaNamespace.js";
/**
 * Model condicion_del_predio
 *
 */
export type condicion_del_predioModel = runtime.Types.Result.DefaultSelection<Prisma.$condicion_del_predioPayload>;
export type AggregateCondicion_del_predio = {
    _count: Condicion_del_predioCountAggregateOutputType | null;
    _avg: Condicion_del_predioAvgAggregateOutputType | null;
    _sum: Condicion_del_predioSumAggregateOutputType | null;
    _min: Condicion_del_predioMinAggregateOutputType | null;
    _max: Condicion_del_predioMaxAggregateOutputType | null;
};
export type Condicion_del_predioAvgAggregateOutputType = {
    id_condicion_predio: number | null;
    id_ficha: number | null;
    id_tPredio: number | null;
    id_acPredio: number | null;
    id_geoPredio: number | null;
    id_eps: number | null;
};
export type Condicion_del_predioSumAggregateOutputType = {
    id_condicion_predio: number | null;
    id_ficha: number | null;
    id_tPredio: number | null;
    id_acPredio: number | null;
    id_geoPredio: number | null;
    id_eps: number | null;
};
export type Condicion_del_predioMinAggregateOutputType = {
    id_condicion_predio: number | null;
    id_ficha: number | null;
    id_tPredio: number | null;
    predio_habitado: boolean | null;
    id_acPredio: number | null;
    evidencia_predio: string | null;
    id_geoPredio: number | null;
    id_eps: number | null;
};
export type Condicion_del_predioMaxAggregateOutputType = {
    id_condicion_predio: number | null;
    id_ficha: number | null;
    id_tPredio: number | null;
    predio_habitado: boolean | null;
    id_acPredio: number | null;
    evidencia_predio: string | null;
    id_geoPredio: number | null;
    id_eps: number | null;
};
export type Condicion_del_predioCountAggregateOutputType = {
    id_condicion_predio: number;
    id_ficha: number;
    id_tPredio: number;
    predio_habitado: number;
    id_acPredio: number;
    evidencia_predio: number;
    id_geoPredio: number;
    id_eps: number;
    _all: number;
};
export type Condicion_del_predioAvgAggregateInputType = {
    id_condicion_predio?: true;
    id_ficha?: true;
    id_tPredio?: true;
    id_acPredio?: true;
    id_geoPredio?: true;
    id_eps?: true;
};
export type Condicion_del_predioSumAggregateInputType = {
    id_condicion_predio?: true;
    id_ficha?: true;
    id_tPredio?: true;
    id_acPredio?: true;
    id_geoPredio?: true;
    id_eps?: true;
};
export type Condicion_del_predioMinAggregateInputType = {
    id_condicion_predio?: true;
    id_ficha?: true;
    id_tPredio?: true;
    predio_habitado?: true;
    id_acPredio?: true;
    evidencia_predio?: true;
    id_geoPredio?: true;
    id_eps?: true;
};
export type Condicion_del_predioMaxAggregateInputType = {
    id_condicion_predio?: true;
    id_ficha?: true;
    id_tPredio?: true;
    predio_habitado?: true;
    id_acPredio?: true;
    evidencia_predio?: true;
    id_geoPredio?: true;
    id_eps?: true;
};
export type Condicion_del_predioCountAggregateInputType = {
    id_condicion_predio?: true;
    id_ficha?: true;
    id_tPredio?: true;
    predio_habitado?: true;
    id_acPredio?: true;
    evidencia_predio?: true;
    id_geoPredio?: true;
    id_eps?: true;
    _all?: true;
};
export type Condicion_del_predioAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which condicion_del_predio to aggregate.
     */
    where?: Prisma.condicion_del_predioWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of condicion_del_predios to fetch.
     */
    orderBy?: Prisma.condicion_del_predioOrderByWithRelationInput | Prisma.condicion_del_predioOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.condicion_del_predioWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` condicion_del_predios from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` condicion_del_predios.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned condicion_del_predios
    **/
    _count?: true | Condicion_del_predioCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
    **/
    _avg?: Condicion_del_predioAvgAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
    **/
    _sum?: Condicion_del_predioSumAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: Condicion_del_predioMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: Condicion_del_predioMaxAggregateInputType;
};
export type GetCondicion_del_predioAggregateType<T extends Condicion_del_predioAggregateArgs> = {
    [P in keyof T & keyof AggregateCondicion_del_predio]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateCondicion_del_predio[P]> : Prisma.GetScalarType<T[P], AggregateCondicion_del_predio[P]>;
};
export type condicion_del_predioGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.condicion_del_predioWhereInput;
    orderBy?: Prisma.condicion_del_predioOrderByWithAggregationInput | Prisma.condicion_del_predioOrderByWithAggregationInput[];
    by: Prisma.Condicion_del_predioScalarFieldEnum[] | Prisma.Condicion_del_predioScalarFieldEnum;
    having?: Prisma.condicion_del_predioScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: Condicion_del_predioCountAggregateInputType | true;
    _avg?: Condicion_del_predioAvgAggregateInputType;
    _sum?: Condicion_del_predioSumAggregateInputType;
    _min?: Condicion_del_predioMinAggregateInputType;
    _max?: Condicion_del_predioMaxAggregateInputType;
};
export type Condicion_del_predioGroupByOutputType = {
    id_condicion_predio: number;
    id_ficha: number | null;
    id_tPredio: number | null;
    predio_habitado: boolean | null;
    id_acPredio: number | null;
    evidencia_predio: string | null;
    id_geoPredio: number | null;
    id_eps: number | null;
    _count: Condicion_del_predioCountAggregateOutputType | null;
    _avg: Condicion_del_predioAvgAggregateOutputType | null;
    _sum: Condicion_del_predioSumAggregateOutputType | null;
    _min: Condicion_del_predioMinAggregateOutputType | null;
    _max: Condicion_del_predioMaxAggregateOutputType | null;
};
type GetCondicion_del_predioGroupByPayload<T extends condicion_del_predioGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<Condicion_del_predioGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof Condicion_del_predioGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], Condicion_del_predioGroupByOutputType[P]> : Prisma.GetScalarType<T[P], Condicion_del_predioGroupByOutputType[P]>;
}>>;
export type condicion_del_predioWhereInput = {
    AND?: Prisma.condicion_del_predioWhereInput | Prisma.condicion_del_predioWhereInput[];
    OR?: Prisma.condicion_del_predioWhereInput[];
    NOT?: Prisma.condicion_del_predioWhereInput | Prisma.condicion_del_predioWhereInput[];
    id_condicion_predio?: Prisma.IntFilter<"condicion_del_predio"> | number;
    id_ficha?: Prisma.IntNullableFilter<"condicion_del_predio"> | number | null;
    id_tPredio?: Prisma.IntNullableFilter<"condicion_del_predio"> | number | null;
    predio_habitado?: Prisma.BoolNullableFilter<"condicion_del_predio"> | boolean | null;
    id_acPredio?: Prisma.IntNullableFilter<"condicion_del_predio"> | number | null;
    evidencia_predio?: Prisma.StringNullableFilter<"condicion_del_predio"> | string | null;
    id_geoPredio?: Prisma.IntNullableFilter<"condicion_del_predio"> | number | null;
    id_eps?: Prisma.IntNullableFilter<"condicion_del_predio"> | number | null;
    ficha?: Prisma.XOR<Prisma.FichaNullableScalarRelationFilter, Prisma.fichaWhereInput> | null;
    tipo_predio?: Prisma.XOR<Prisma.Tipo_predioNullableScalarRelationFilter, Prisma.tipo_predioWhereInput> | null;
    actividad?: Prisma.XOR<Prisma.Actividad_del_predioNullableScalarRelationFilter, Prisma.actividad_del_predioWhereInput> | null;
    georef?: Prisma.XOR<Prisma.Georeferencia_predioNullableScalarRelationFilter, Prisma.georeferencia_predioWhereInput> | null;
    eps?: Prisma.XOR<Prisma.EpsNullableScalarRelationFilter, Prisma.epsWhereInput> | null;
    medidores?: Prisma.Medidor_predioListRelationFilter;
};
export type condicion_del_predioOrderByWithRelationInput = {
    id_condicion_predio?: Prisma.SortOrder;
    id_ficha?: Prisma.SortOrderInput | Prisma.SortOrder;
    id_tPredio?: Prisma.SortOrderInput | Prisma.SortOrder;
    predio_habitado?: Prisma.SortOrderInput | Prisma.SortOrder;
    id_acPredio?: Prisma.SortOrderInput | Prisma.SortOrder;
    evidencia_predio?: Prisma.SortOrderInput | Prisma.SortOrder;
    id_geoPredio?: Prisma.SortOrderInput | Prisma.SortOrder;
    id_eps?: Prisma.SortOrderInput | Prisma.SortOrder;
    ficha?: Prisma.fichaOrderByWithRelationInput;
    tipo_predio?: Prisma.tipo_predioOrderByWithRelationInput;
    actividad?: Prisma.actividad_del_predioOrderByWithRelationInput;
    georef?: Prisma.georeferencia_predioOrderByWithRelationInput;
    eps?: Prisma.epsOrderByWithRelationInput;
    medidores?: Prisma.medidor_predioOrderByRelationAggregateInput;
};
export type condicion_del_predioWhereUniqueInput = Prisma.AtLeast<{
    id_condicion_predio?: number;
    AND?: Prisma.condicion_del_predioWhereInput | Prisma.condicion_del_predioWhereInput[];
    OR?: Prisma.condicion_del_predioWhereInput[];
    NOT?: Prisma.condicion_del_predioWhereInput | Prisma.condicion_del_predioWhereInput[];
    id_ficha?: Prisma.IntNullableFilter<"condicion_del_predio"> | number | null;
    id_tPredio?: Prisma.IntNullableFilter<"condicion_del_predio"> | number | null;
    predio_habitado?: Prisma.BoolNullableFilter<"condicion_del_predio"> | boolean | null;
    id_acPredio?: Prisma.IntNullableFilter<"condicion_del_predio"> | number | null;
    evidencia_predio?: Prisma.StringNullableFilter<"condicion_del_predio"> | string | null;
    id_geoPredio?: Prisma.IntNullableFilter<"condicion_del_predio"> | number | null;
    id_eps?: Prisma.IntNullableFilter<"condicion_del_predio"> | number | null;
    ficha?: Prisma.XOR<Prisma.FichaNullableScalarRelationFilter, Prisma.fichaWhereInput> | null;
    tipo_predio?: Prisma.XOR<Prisma.Tipo_predioNullableScalarRelationFilter, Prisma.tipo_predioWhereInput> | null;
    actividad?: Prisma.XOR<Prisma.Actividad_del_predioNullableScalarRelationFilter, Prisma.actividad_del_predioWhereInput> | null;
    georef?: Prisma.XOR<Prisma.Georeferencia_predioNullableScalarRelationFilter, Prisma.georeferencia_predioWhereInput> | null;
    eps?: Prisma.XOR<Prisma.EpsNullableScalarRelationFilter, Prisma.epsWhereInput> | null;
    medidores?: Prisma.Medidor_predioListRelationFilter;
}, "id_condicion_predio">;
export type condicion_del_predioOrderByWithAggregationInput = {
    id_condicion_predio?: Prisma.SortOrder;
    id_ficha?: Prisma.SortOrderInput | Prisma.SortOrder;
    id_tPredio?: Prisma.SortOrderInput | Prisma.SortOrder;
    predio_habitado?: Prisma.SortOrderInput | Prisma.SortOrder;
    id_acPredio?: Prisma.SortOrderInput | Prisma.SortOrder;
    evidencia_predio?: Prisma.SortOrderInput | Prisma.SortOrder;
    id_geoPredio?: Prisma.SortOrderInput | Prisma.SortOrder;
    id_eps?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.condicion_del_predioCountOrderByAggregateInput;
    _avg?: Prisma.condicion_del_predioAvgOrderByAggregateInput;
    _max?: Prisma.condicion_del_predioMaxOrderByAggregateInput;
    _min?: Prisma.condicion_del_predioMinOrderByAggregateInput;
    _sum?: Prisma.condicion_del_predioSumOrderByAggregateInput;
};
export type condicion_del_predioScalarWhereWithAggregatesInput = {
    AND?: Prisma.condicion_del_predioScalarWhereWithAggregatesInput | Prisma.condicion_del_predioScalarWhereWithAggregatesInput[];
    OR?: Prisma.condicion_del_predioScalarWhereWithAggregatesInput[];
    NOT?: Prisma.condicion_del_predioScalarWhereWithAggregatesInput | Prisma.condicion_del_predioScalarWhereWithAggregatesInput[];
    id_condicion_predio?: Prisma.IntWithAggregatesFilter<"condicion_del_predio"> | number;
    id_ficha?: Prisma.IntNullableWithAggregatesFilter<"condicion_del_predio"> | number | null;
    id_tPredio?: Prisma.IntNullableWithAggregatesFilter<"condicion_del_predio"> | number | null;
    predio_habitado?: Prisma.BoolNullableWithAggregatesFilter<"condicion_del_predio"> | boolean | null;
    id_acPredio?: Prisma.IntNullableWithAggregatesFilter<"condicion_del_predio"> | number | null;
    evidencia_predio?: Prisma.StringNullableWithAggregatesFilter<"condicion_del_predio"> | string | null;
    id_geoPredio?: Prisma.IntNullableWithAggregatesFilter<"condicion_del_predio"> | number | null;
    id_eps?: Prisma.IntNullableWithAggregatesFilter<"condicion_del_predio"> | number | null;
};
export type condicion_del_predioCreateInput = {
    predio_habitado?: boolean | null;
    evidencia_predio?: string | null;
    ficha?: Prisma.fichaCreateNestedOneWithoutCondiciones_predioInput;
    tipo_predio?: Prisma.tipo_predioCreateNestedOneWithoutCondicionesInput;
    actividad?: Prisma.actividad_del_predioCreateNestedOneWithoutCondicionesInput;
    georef?: Prisma.georeferencia_predioCreateNestedOneWithoutCondicionesInput;
    eps?: Prisma.epsCreateNestedOneWithoutCondicionDelPrediosInput;
    medidores?: Prisma.medidor_predioCreateNestedManyWithoutCondicionInput;
};
export type condicion_del_predioUncheckedCreateInput = {
    id_condicion_predio?: number;
    id_ficha?: number | null;
    id_tPredio?: number | null;
    predio_habitado?: boolean | null;
    id_acPredio?: number | null;
    evidencia_predio?: string | null;
    id_geoPredio?: number | null;
    id_eps?: number | null;
    medidores?: Prisma.medidor_predioUncheckedCreateNestedManyWithoutCondicionInput;
};
export type condicion_del_predioUpdateInput = {
    predio_habitado?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    evidencia_predio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ficha?: Prisma.fichaUpdateOneWithoutCondiciones_predioNestedInput;
    tipo_predio?: Prisma.tipo_predioUpdateOneWithoutCondicionesNestedInput;
    actividad?: Prisma.actividad_del_predioUpdateOneWithoutCondicionesNestedInput;
    georef?: Prisma.georeferencia_predioUpdateOneWithoutCondicionesNestedInput;
    eps?: Prisma.epsUpdateOneWithoutCondicionDelPrediosNestedInput;
    medidores?: Prisma.medidor_predioUpdateManyWithoutCondicionNestedInput;
};
export type condicion_del_predioUncheckedUpdateInput = {
    id_condicion_predio?: Prisma.IntFieldUpdateOperationsInput | number;
    id_ficha?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_tPredio?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    predio_habitado?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    id_acPredio?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    evidencia_predio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    id_geoPredio?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    medidores?: Prisma.medidor_predioUncheckedUpdateManyWithoutCondicionNestedInput;
};
export type condicion_del_predioCreateManyInput = {
    id_condicion_predio?: number;
    id_ficha?: number | null;
    id_tPredio?: number | null;
    predio_habitado?: boolean | null;
    id_acPredio?: number | null;
    evidencia_predio?: string | null;
    id_geoPredio?: number | null;
    id_eps?: number | null;
};
export type condicion_del_predioUpdateManyMutationInput = {
    predio_habitado?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    evidencia_predio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type condicion_del_predioUncheckedUpdateManyInput = {
    id_condicion_predio?: Prisma.IntFieldUpdateOperationsInput | number;
    id_ficha?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_tPredio?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    predio_habitado?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    id_acPredio?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    evidencia_predio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    id_geoPredio?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type Condicion_del_predioListRelationFilter = {
    every?: Prisma.condicion_del_predioWhereInput;
    some?: Prisma.condicion_del_predioWhereInput;
    none?: Prisma.condicion_del_predioWhereInput;
};
export type condicion_del_predioOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type condicion_del_predioCountOrderByAggregateInput = {
    id_condicion_predio?: Prisma.SortOrder;
    id_ficha?: Prisma.SortOrder;
    id_tPredio?: Prisma.SortOrder;
    predio_habitado?: Prisma.SortOrder;
    id_acPredio?: Prisma.SortOrder;
    evidencia_predio?: Prisma.SortOrder;
    id_geoPredio?: Prisma.SortOrder;
    id_eps?: Prisma.SortOrder;
};
export type condicion_del_predioAvgOrderByAggregateInput = {
    id_condicion_predio?: Prisma.SortOrder;
    id_ficha?: Prisma.SortOrder;
    id_tPredio?: Prisma.SortOrder;
    id_acPredio?: Prisma.SortOrder;
    id_geoPredio?: Prisma.SortOrder;
    id_eps?: Prisma.SortOrder;
};
export type condicion_del_predioMaxOrderByAggregateInput = {
    id_condicion_predio?: Prisma.SortOrder;
    id_ficha?: Prisma.SortOrder;
    id_tPredio?: Prisma.SortOrder;
    predio_habitado?: Prisma.SortOrder;
    id_acPredio?: Prisma.SortOrder;
    evidencia_predio?: Prisma.SortOrder;
    id_geoPredio?: Prisma.SortOrder;
    id_eps?: Prisma.SortOrder;
};
export type condicion_del_predioMinOrderByAggregateInput = {
    id_condicion_predio?: Prisma.SortOrder;
    id_ficha?: Prisma.SortOrder;
    id_tPredio?: Prisma.SortOrder;
    predio_habitado?: Prisma.SortOrder;
    id_acPredio?: Prisma.SortOrder;
    evidencia_predio?: Prisma.SortOrder;
    id_geoPredio?: Prisma.SortOrder;
    id_eps?: Prisma.SortOrder;
};
export type condicion_del_predioSumOrderByAggregateInput = {
    id_condicion_predio?: Prisma.SortOrder;
    id_ficha?: Prisma.SortOrder;
    id_tPredio?: Prisma.SortOrder;
    id_acPredio?: Prisma.SortOrder;
    id_geoPredio?: Prisma.SortOrder;
    id_eps?: Prisma.SortOrder;
};
export type Condicion_del_predioNullableScalarRelationFilter = {
    is?: Prisma.condicion_del_predioWhereInput | null;
    isNot?: Prisma.condicion_del_predioWhereInput | null;
};
export type condicion_del_predioCreateNestedManyWithoutEpsInput = {
    create?: Prisma.XOR<Prisma.condicion_del_predioCreateWithoutEpsInput, Prisma.condicion_del_predioUncheckedCreateWithoutEpsInput> | Prisma.condicion_del_predioCreateWithoutEpsInput[] | Prisma.condicion_del_predioUncheckedCreateWithoutEpsInput[];
    connectOrCreate?: Prisma.condicion_del_predioCreateOrConnectWithoutEpsInput | Prisma.condicion_del_predioCreateOrConnectWithoutEpsInput[];
    createMany?: Prisma.condicion_del_predioCreateManyEpsInputEnvelope;
    connect?: Prisma.condicion_del_predioWhereUniqueInput | Prisma.condicion_del_predioWhereUniqueInput[];
};
export type condicion_del_predioUncheckedCreateNestedManyWithoutEpsInput = {
    create?: Prisma.XOR<Prisma.condicion_del_predioCreateWithoutEpsInput, Prisma.condicion_del_predioUncheckedCreateWithoutEpsInput> | Prisma.condicion_del_predioCreateWithoutEpsInput[] | Prisma.condicion_del_predioUncheckedCreateWithoutEpsInput[];
    connectOrCreate?: Prisma.condicion_del_predioCreateOrConnectWithoutEpsInput | Prisma.condicion_del_predioCreateOrConnectWithoutEpsInput[];
    createMany?: Prisma.condicion_del_predioCreateManyEpsInputEnvelope;
    connect?: Prisma.condicion_del_predioWhereUniqueInput | Prisma.condicion_del_predioWhereUniqueInput[];
};
export type condicion_del_predioUpdateManyWithoutEpsNestedInput = {
    create?: Prisma.XOR<Prisma.condicion_del_predioCreateWithoutEpsInput, Prisma.condicion_del_predioUncheckedCreateWithoutEpsInput> | Prisma.condicion_del_predioCreateWithoutEpsInput[] | Prisma.condicion_del_predioUncheckedCreateWithoutEpsInput[];
    connectOrCreate?: Prisma.condicion_del_predioCreateOrConnectWithoutEpsInput | Prisma.condicion_del_predioCreateOrConnectWithoutEpsInput[];
    upsert?: Prisma.condicion_del_predioUpsertWithWhereUniqueWithoutEpsInput | Prisma.condicion_del_predioUpsertWithWhereUniqueWithoutEpsInput[];
    createMany?: Prisma.condicion_del_predioCreateManyEpsInputEnvelope;
    set?: Prisma.condicion_del_predioWhereUniqueInput | Prisma.condicion_del_predioWhereUniqueInput[];
    disconnect?: Prisma.condicion_del_predioWhereUniqueInput | Prisma.condicion_del_predioWhereUniqueInput[];
    delete?: Prisma.condicion_del_predioWhereUniqueInput | Prisma.condicion_del_predioWhereUniqueInput[];
    connect?: Prisma.condicion_del_predioWhereUniqueInput | Prisma.condicion_del_predioWhereUniqueInput[];
    update?: Prisma.condicion_del_predioUpdateWithWhereUniqueWithoutEpsInput | Prisma.condicion_del_predioUpdateWithWhereUniqueWithoutEpsInput[];
    updateMany?: Prisma.condicion_del_predioUpdateManyWithWhereWithoutEpsInput | Prisma.condicion_del_predioUpdateManyWithWhereWithoutEpsInput[];
    deleteMany?: Prisma.condicion_del_predioScalarWhereInput | Prisma.condicion_del_predioScalarWhereInput[];
};
export type condicion_del_predioUncheckedUpdateManyWithoutEpsNestedInput = {
    create?: Prisma.XOR<Prisma.condicion_del_predioCreateWithoutEpsInput, Prisma.condicion_del_predioUncheckedCreateWithoutEpsInput> | Prisma.condicion_del_predioCreateWithoutEpsInput[] | Prisma.condicion_del_predioUncheckedCreateWithoutEpsInput[];
    connectOrCreate?: Prisma.condicion_del_predioCreateOrConnectWithoutEpsInput | Prisma.condicion_del_predioCreateOrConnectWithoutEpsInput[];
    upsert?: Prisma.condicion_del_predioUpsertWithWhereUniqueWithoutEpsInput | Prisma.condicion_del_predioUpsertWithWhereUniqueWithoutEpsInput[];
    createMany?: Prisma.condicion_del_predioCreateManyEpsInputEnvelope;
    set?: Prisma.condicion_del_predioWhereUniqueInput | Prisma.condicion_del_predioWhereUniqueInput[];
    disconnect?: Prisma.condicion_del_predioWhereUniqueInput | Prisma.condicion_del_predioWhereUniqueInput[];
    delete?: Prisma.condicion_del_predioWhereUniqueInput | Prisma.condicion_del_predioWhereUniqueInput[];
    connect?: Prisma.condicion_del_predioWhereUniqueInput | Prisma.condicion_del_predioWhereUniqueInput[];
    update?: Prisma.condicion_del_predioUpdateWithWhereUniqueWithoutEpsInput | Prisma.condicion_del_predioUpdateWithWhereUniqueWithoutEpsInput[];
    updateMany?: Prisma.condicion_del_predioUpdateManyWithWhereWithoutEpsInput | Prisma.condicion_del_predioUpdateManyWithWhereWithoutEpsInput[];
    deleteMany?: Prisma.condicion_del_predioScalarWhereInput | Prisma.condicion_del_predioScalarWhereInput[];
};
export type condicion_del_predioCreateNestedManyWithoutFichaInput = {
    create?: Prisma.XOR<Prisma.condicion_del_predioCreateWithoutFichaInput, Prisma.condicion_del_predioUncheckedCreateWithoutFichaInput> | Prisma.condicion_del_predioCreateWithoutFichaInput[] | Prisma.condicion_del_predioUncheckedCreateWithoutFichaInput[];
    connectOrCreate?: Prisma.condicion_del_predioCreateOrConnectWithoutFichaInput | Prisma.condicion_del_predioCreateOrConnectWithoutFichaInput[];
    createMany?: Prisma.condicion_del_predioCreateManyFichaInputEnvelope;
    connect?: Prisma.condicion_del_predioWhereUniqueInput | Prisma.condicion_del_predioWhereUniqueInput[];
};
export type condicion_del_predioUncheckedCreateNestedManyWithoutFichaInput = {
    create?: Prisma.XOR<Prisma.condicion_del_predioCreateWithoutFichaInput, Prisma.condicion_del_predioUncheckedCreateWithoutFichaInput> | Prisma.condicion_del_predioCreateWithoutFichaInput[] | Prisma.condicion_del_predioUncheckedCreateWithoutFichaInput[];
    connectOrCreate?: Prisma.condicion_del_predioCreateOrConnectWithoutFichaInput | Prisma.condicion_del_predioCreateOrConnectWithoutFichaInput[];
    createMany?: Prisma.condicion_del_predioCreateManyFichaInputEnvelope;
    connect?: Prisma.condicion_del_predioWhereUniqueInput | Prisma.condicion_del_predioWhereUniqueInput[];
};
export type condicion_del_predioUpdateManyWithoutFichaNestedInput = {
    create?: Prisma.XOR<Prisma.condicion_del_predioCreateWithoutFichaInput, Prisma.condicion_del_predioUncheckedCreateWithoutFichaInput> | Prisma.condicion_del_predioCreateWithoutFichaInput[] | Prisma.condicion_del_predioUncheckedCreateWithoutFichaInput[];
    connectOrCreate?: Prisma.condicion_del_predioCreateOrConnectWithoutFichaInput | Prisma.condicion_del_predioCreateOrConnectWithoutFichaInput[];
    upsert?: Prisma.condicion_del_predioUpsertWithWhereUniqueWithoutFichaInput | Prisma.condicion_del_predioUpsertWithWhereUniqueWithoutFichaInput[];
    createMany?: Prisma.condicion_del_predioCreateManyFichaInputEnvelope;
    set?: Prisma.condicion_del_predioWhereUniqueInput | Prisma.condicion_del_predioWhereUniqueInput[];
    disconnect?: Prisma.condicion_del_predioWhereUniqueInput | Prisma.condicion_del_predioWhereUniqueInput[];
    delete?: Prisma.condicion_del_predioWhereUniqueInput | Prisma.condicion_del_predioWhereUniqueInput[];
    connect?: Prisma.condicion_del_predioWhereUniqueInput | Prisma.condicion_del_predioWhereUniqueInput[];
    update?: Prisma.condicion_del_predioUpdateWithWhereUniqueWithoutFichaInput | Prisma.condicion_del_predioUpdateWithWhereUniqueWithoutFichaInput[];
    updateMany?: Prisma.condicion_del_predioUpdateManyWithWhereWithoutFichaInput | Prisma.condicion_del_predioUpdateManyWithWhereWithoutFichaInput[];
    deleteMany?: Prisma.condicion_del_predioScalarWhereInput | Prisma.condicion_del_predioScalarWhereInput[];
};
export type condicion_del_predioUncheckedUpdateManyWithoutFichaNestedInput = {
    create?: Prisma.XOR<Prisma.condicion_del_predioCreateWithoutFichaInput, Prisma.condicion_del_predioUncheckedCreateWithoutFichaInput> | Prisma.condicion_del_predioCreateWithoutFichaInput[] | Prisma.condicion_del_predioUncheckedCreateWithoutFichaInput[];
    connectOrCreate?: Prisma.condicion_del_predioCreateOrConnectWithoutFichaInput | Prisma.condicion_del_predioCreateOrConnectWithoutFichaInput[];
    upsert?: Prisma.condicion_del_predioUpsertWithWhereUniqueWithoutFichaInput | Prisma.condicion_del_predioUpsertWithWhereUniqueWithoutFichaInput[];
    createMany?: Prisma.condicion_del_predioCreateManyFichaInputEnvelope;
    set?: Prisma.condicion_del_predioWhereUniqueInput | Prisma.condicion_del_predioWhereUniqueInput[];
    disconnect?: Prisma.condicion_del_predioWhereUniqueInput | Prisma.condicion_del_predioWhereUniqueInput[];
    delete?: Prisma.condicion_del_predioWhereUniqueInput | Prisma.condicion_del_predioWhereUniqueInput[];
    connect?: Prisma.condicion_del_predioWhereUniqueInput | Prisma.condicion_del_predioWhereUniqueInput[];
    update?: Prisma.condicion_del_predioUpdateWithWhereUniqueWithoutFichaInput | Prisma.condicion_del_predioUpdateWithWhereUniqueWithoutFichaInput[];
    updateMany?: Prisma.condicion_del_predioUpdateManyWithWhereWithoutFichaInput | Prisma.condicion_del_predioUpdateManyWithWhereWithoutFichaInput[];
    deleteMany?: Prisma.condicion_del_predioScalarWhereInput | Prisma.condicion_del_predioScalarWhereInput[];
};
export type condicion_del_predioCreateNestedManyWithoutTipo_predioInput = {
    create?: Prisma.XOR<Prisma.condicion_del_predioCreateWithoutTipo_predioInput, Prisma.condicion_del_predioUncheckedCreateWithoutTipo_predioInput> | Prisma.condicion_del_predioCreateWithoutTipo_predioInput[] | Prisma.condicion_del_predioUncheckedCreateWithoutTipo_predioInput[];
    connectOrCreate?: Prisma.condicion_del_predioCreateOrConnectWithoutTipo_predioInput | Prisma.condicion_del_predioCreateOrConnectWithoutTipo_predioInput[];
    createMany?: Prisma.condicion_del_predioCreateManyTipo_predioInputEnvelope;
    connect?: Prisma.condicion_del_predioWhereUniqueInput | Prisma.condicion_del_predioWhereUniqueInput[];
};
export type condicion_del_predioUncheckedCreateNestedManyWithoutTipo_predioInput = {
    create?: Prisma.XOR<Prisma.condicion_del_predioCreateWithoutTipo_predioInput, Prisma.condicion_del_predioUncheckedCreateWithoutTipo_predioInput> | Prisma.condicion_del_predioCreateWithoutTipo_predioInput[] | Prisma.condicion_del_predioUncheckedCreateWithoutTipo_predioInput[];
    connectOrCreate?: Prisma.condicion_del_predioCreateOrConnectWithoutTipo_predioInput | Prisma.condicion_del_predioCreateOrConnectWithoutTipo_predioInput[];
    createMany?: Prisma.condicion_del_predioCreateManyTipo_predioInputEnvelope;
    connect?: Prisma.condicion_del_predioWhereUniqueInput | Prisma.condicion_del_predioWhereUniqueInput[];
};
export type condicion_del_predioUpdateManyWithoutTipo_predioNestedInput = {
    create?: Prisma.XOR<Prisma.condicion_del_predioCreateWithoutTipo_predioInput, Prisma.condicion_del_predioUncheckedCreateWithoutTipo_predioInput> | Prisma.condicion_del_predioCreateWithoutTipo_predioInput[] | Prisma.condicion_del_predioUncheckedCreateWithoutTipo_predioInput[];
    connectOrCreate?: Prisma.condicion_del_predioCreateOrConnectWithoutTipo_predioInput | Prisma.condicion_del_predioCreateOrConnectWithoutTipo_predioInput[];
    upsert?: Prisma.condicion_del_predioUpsertWithWhereUniqueWithoutTipo_predioInput | Prisma.condicion_del_predioUpsertWithWhereUniqueWithoutTipo_predioInput[];
    createMany?: Prisma.condicion_del_predioCreateManyTipo_predioInputEnvelope;
    set?: Prisma.condicion_del_predioWhereUniqueInput | Prisma.condicion_del_predioWhereUniqueInput[];
    disconnect?: Prisma.condicion_del_predioWhereUniqueInput | Prisma.condicion_del_predioWhereUniqueInput[];
    delete?: Prisma.condicion_del_predioWhereUniqueInput | Prisma.condicion_del_predioWhereUniqueInput[];
    connect?: Prisma.condicion_del_predioWhereUniqueInput | Prisma.condicion_del_predioWhereUniqueInput[];
    update?: Prisma.condicion_del_predioUpdateWithWhereUniqueWithoutTipo_predioInput | Prisma.condicion_del_predioUpdateWithWhereUniqueWithoutTipo_predioInput[];
    updateMany?: Prisma.condicion_del_predioUpdateManyWithWhereWithoutTipo_predioInput | Prisma.condicion_del_predioUpdateManyWithWhereWithoutTipo_predioInput[];
    deleteMany?: Prisma.condicion_del_predioScalarWhereInput | Prisma.condicion_del_predioScalarWhereInput[];
};
export type condicion_del_predioUncheckedUpdateManyWithoutTipo_predioNestedInput = {
    create?: Prisma.XOR<Prisma.condicion_del_predioCreateWithoutTipo_predioInput, Prisma.condicion_del_predioUncheckedCreateWithoutTipo_predioInput> | Prisma.condicion_del_predioCreateWithoutTipo_predioInput[] | Prisma.condicion_del_predioUncheckedCreateWithoutTipo_predioInput[];
    connectOrCreate?: Prisma.condicion_del_predioCreateOrConnectWithoutTipo_predioInput | Prisma.condicion_del_predioCreateOrConnectWithoutTipo_predioInput[];
    upsert?: Prisma.condicion_del_predioUpsertWithWhereUniqueWithoutTipo_predioInput | Prisma.condicion_del_predioUpsertWithWhereUniqueWithoutTipo_predioInput[];
    createMany?: Prisma.condicion_del_predioCreateManyTipo_predioInputEnvelope;
    set?: Prisma.condicion_del_predioWhereUniqueInput | Prisma.condicion_del_predioWhereUniqueInput[];
    disconnect?: Prisma.condicion_del_predioWhereUniqueInput | Prisma.condicion_del_predioWhereUniqueInput[];
    delete?: Prisma.condicion_del_predioWhereUniqueInput | Prisma.condicion_del_predioWhereUniqueInput[];
    connect?: Prisma.condicion_del_predioWhereUniqueInput | Prisma.condicion_del_predioWhereUniqueInput[];
    update?: Prisma.condicion_del_predioUpdateWithWhereUniqueWithoutTipo_predioInput | Prisma.condicion_del_predioUpdateWithWhereUniqueWithoutTipo_predioInput[];
    updateMany?: Prisma.condicion_del_predioUpdateManyWithWhereWithoutTipo_predioInput | Prisma.condicion_del_predioUpdateManyWithWhereWithoutTipo_predioInput[];
    deleteMany?: Prisma.condicion_del_predioScalarWhereInput | Prisma.condicion_del_predioScalarWhereInput[];
};
export type condicion_del_predioCreateNestedManyWithoutActividadInput = {
    create?: Prisma.XOR<Prisma.condicion_del_predioCreateWithoutActividadInput, Prisma.condicion_del_predioUncheckedCreateWithoutActividadInput> | Prisma.condicion_del_predioCreateWithoutActividadInput[] | Prisma.condicion_del_predioUncheckedCreateWithoutActividadInput[];
    connectOrCreate?: Prisma.condicion_del_predioCreateOrConnectWithoutActividadInput | Prisma.condicion_del_predioCreateOrConnectWithoutActividadInput[];
    createMany?: Prisma.condicion_del_predioCreateManyActividadInputEnvelope;
    connect?: Prisma.condicion_del_predioWhereUniqueInput | Prisma.condicion_del_predioWhereUniqueInput[];
};
export type condicion_del_predioUncheckedCreateNestedManyWithoutActividadInput = {
    create?: Prisma.XOR<Prisma.condicion_del_predioCreateWithoutActividadInput, Prisma.condicion_del_predioUncheckedCreateWithoutActividadInput> | Prisma.condicion_del_predioCreateWithoutActividadInput[] | Prisma.condicion_del_predioUncheckedCreateWithoutActividadInput[];
    connectOrCreate?: Prisma.condicion_del_predioCreateOrConnectWithoutActividadInput | Prisma.condicion_del_predioCreateOrConnectWithoutActividadInput[];
    createMany?: Prisma.condicion_del_predioCreateManyActividadInputEnvelope;
    connect?: Prisma.condicion_del_predioWhereUniqueInput | Prisma.condicion_del_predioWhereUniqueInput[];
};
export type condicion_del_predioUpdateManyWithoutActividadNestedInput = {
    create?: Prisma.XOR<Prisma.condicion_del_predioCreateWithoutActividadInput, Prisma.condicion_del_predioUncheckedCreateWithoutActividadInput> | Prisma.condicion_del_predioCreateWithoutActividadInput[] | Prisma.condicion_del_predioUncheckedCreateWithoutActividadInput[];
    connectOrCreate?: Prisma.condicion_del_predioCreateOrConnectWithoutActividadInput | Prisma.condicion_del_predioCreateOrConnectWithoutActividadInput[];
    upsert?: Prisma.condicion_del_predioUpsertWithWhereUniqueWithoutActividadInput | Prisma.condicion_del_predioUpsertWithWhereUniqueWithoutActividadInput[];
    createMany?: Prisma.condicion_del_predioCreateManyActividadInputEnvelope;
    set?: Prisma.condicion_del_predioWhereUniqueInput | Prisma.condicion_del_predioWhereUniqueInput[];
    disconnect?: Prisma.condicion_del_predioWhereUniqueInput | Prisma.condicion_del_predioWhereUniqueInput[];
    delete?: Prisma.condicion_del_predioWhereUniqueInput | Prisma.condicion_del_predioWhereUniqueInput[];
    connect?: Prisma.condicion_del_predioWhereUniqueInput | Prisma.condicion_del_predioWhereUniqueInput[];
    update?: Prisma.condicion_del_predioUpdateWithWhereUniqueWithoutActividadInput | Prisma.condicion_del_predioUpdateWithWhereUniqueWithoutActividadInput[];
    updateMany?: Prisma.condicion_del_predioUpdateManyWithWhereWithoutActividadInput | Prisma.condicion_del_predioUpdateManyWithWhereWithoutActividadInput[];
    deleteMany?: Prisma.condicion_del_predioScalarWhereInput | Prisma.condicion_del_predioScalarWhereInput[];
};
export type condicion_del_predioUncheckedUpdateManyWithoutActividadNestedInput = {
    create?: Prisma.XOR<Prisma.condicion_del_predioCreateWithoutActividadInput, Prisma.condicion_del_predioUncheckedCreateWithoutActividadInput> | Prisma.condicion_del_predioCreateWithoutActividadInput[] | Prisma.condicion_del_predioUncheckedCreateWithoutActividadInput[];
    connectOrCreate?: Prisma.condicion_del_predioCreateOrConnectWithoutActividadInput | Prisma.condicion_del_predioCreateOrConnectWithoutActividadInput[];
    upsert?: Prisma.condicion_del_predioUpsertWithWhereUniqueWithoutActividadInput | Prisma.condicion_del_predioUpsertWithWhereUniqueWithoutActividadInput[];
    createMany?: Prisma.condicion_del_predioCreateManyActividadInputEnvelope;
    set?: Prisma.condicion_del_predioWhereUniqueInput | Prisma.condicion_del_predioWhereUniqueInput[];
    disconnect?: Prisma.condicion_del_predioWhereUniqueInput | Prisma.condicion_del_predioWhereUniqueInput[];
    delete?: Prisma.condicion_del_predioWhereUniqueInput | Prisma.condicion_del_predioWhereUniqueInput[];
    connect?: Prisma.condicion_del_predioWhereUniqueInput | Prisma.condicion_del_predioWhereUniqueInput[];
    update?: Prisma.condicion_del_predioUpdateWithWhereUniqueWithoutActividadInput | Prisma.condicion_del_predioUpdateWithWhereUniqueWithoutActividadInput[];
    updateMany?: Prisma.condicion_del_predioUpdateManyWithWhereWithoutActividadInput | Prisma.condicion_del_predioUpdateManyWithWhereWithoutActividadInput[];
    deleteMany?: Prisma.condicion_del_predioScalarWhereInput | Prisma.condicion_del_predioScalarWhereInput[];
};
export type condicion_del_predioCreateNestedManyWithoutGeorefInput = {
    create?: Prisma.XOR<Prisma.condicion_del_predioCreateWithoutGeorefInput, Prisma.condicion_del_predioUncheckedCreateWithoutGeorefInput> | Prisma.condicion_del_predioCreateWithoutGeorefInput[] | Prisma.condicion_del_predioUncheckedCreateWithoutGeorefInput[];
    connectOrCreate?: Prisma.condicion_del_predioCreateOrConnectWithoutGeorefInput | Prisma.condicion_del_predioCreateOrConnectWithoutGeorefInput[];
    createMany?: Prisma.condicion_del_predioCreateManyGeorefInputEnvelope;
    connect?: Prisma.condicion_del_predioWhereUniqueInput | Prisma.condicion_del_predioWhereUniqueInput[];
};
export type condicion_del_predioUncheckedCreateNestedManyWithoutGeorefInput = {
    create?: Prisma.XOR<Prisma.condicion_del_predioCreateWithoutGeorefInput, Prisma.condicion_del_predioUncheckedCreateWithoutGeorefInput> | Prisma.condicion_del_predioCreateWithoutGeorefInput[] | Prisma.condicion_del_predioUncheckedCreateWithoutGeorefInput[];
    connectOrCreate?: Prisma.condicion_del_predioCreateOrConnectWithoutGeorefInput | Prisma.condicion_del_predioCreateOrConnectWithoutGeorefInput[];
    createMany?: Prisma.condicion_del_predioCreateManyGeorefInputEnvelope;
    connect?: Prisma.condicion_del_predioWhereUniqueInput | Prisma.condicion_del_predioWhereUniqueInput[];
};
export type condicion_del_predioUpdateManyWithoutGeorefNestedInput = {
    create?: Prisma.XOR<Prisma.condicion_del_predioCreateWithoutGeorefInput, Prisma.condicion_del_predioUncheckedCreateWithoutGeorefInput> | Prisma.condicion_del_predioCreateWithoutGeorefInput[] | Prisma.condicion_del_predioUncheckedCreateWithoutGeorefInput[];
    connectOrCreate?: Prisma.condicion_del_predioCreateOrConnectWithoutGeorefInput | Prisma.condicion_del_predioCreateOrConnectWithoutGeorefInput[];
    upsert?: Prisma.condicion_del_predioUpsertWithWhereUniqueWithoutGeorefInput | Prisma.condicion_del_predioUpsertWithWhereUniqueWithoutGeorefInput[];
    createMany?: Prisma.condicion_del_predioCreateManyGeorefInputEnvelope;
    set?: Prisma.condicion_del_predioWhereUniqueInput | Prisma.condicion_del_predioWhereUniqueInput[];
    disconnect?: Prisma.condicion_del_predioWhereUniqueInput | Prisma.condicion_del_predioWhereUniqueInput[];
    delete?: Prisma.condicion_del_predioWhereUniqueInput | Prisma.condicion_del_predioWhereUniqueInput[];
    connect?: Prisma.condicion_del_predioWhereUniqueInput | Prisma.condicion_del_predioWhereUniqueInput[];
    update?: Prisma.condicion_del_predioUpdateWithWhereUniqueWithoutGeorefInput | Prisma.condicion_del_predioUpdateWithWhereUniqueWithoutGeorefInput[];
    updateMany?: Prisma.condicion_del_predioUpdateManyWithWhereWithoutGeorefInput | Prisma.condicion_del_predioUpdateManyWithWhereWithoutGeorefInput[];
    deleteMany?: Prisma.condicion_del_predioScalarWhereInput | Prisma.condicion_del_predioScalarWhereInput[];
};
export type condicion_del_predioUncheckedUpdateManyWithoutGeorefNestedInput = {
    create?: Prisma.XOR<Prisma.condicion_del_predioCreateWithoutGeorefInput, Prisma.condicion_del_predioUncheckedCreateWithoutGeorefInput> | Prisma.condicion_del_predioCreateWithoutGeorefInput[] | Prisma.condicion_del_predioUncheckedCreateWithoutGeorefInput[];
    connectOrCreate?: Prisma.condicion_del_predioCreateOrConnectWithoutGeorefInput | Prisma.condicion_del_predioCreateOrConnectWithoutGeorefInput[];
    upsert?: Prisma.condicion_del_predioUpsertWithWhereUniqueWithoutGeorefInput | Prisma.condicion_del_predioUpsertWithWhereUniqueWithoutGeorefInput[];
    createMany?: Prisma.condicion_del_predioCreateManyGeorefInputEnvelope;
    set?: Prisma.condicion_del_predioWhereUniqueInput | Prisma.condicion_del_predioWhereUniqueInput[];
    disconnect?: Prisma.condicion_del_predioWhereUniqueInput | Prisma.condicion_del_predioWhereUniqueInput[];
    delete?: Prisma.condicion_del_predioWhereUniqueInput | Prisma.condicion_del_predioWhereUniqueInput[];
    connect?: Prisma.condicion_del_predioWhereUniqueInput | Prisma.condicion_del_predioWhereUniqueInput[];
    update?: Prisma.condicion_del_predioUpdateWithWhereUniqueWithoutGeorefInput | Prisma.condicion_del_predioUpdateWithWhereUniqueWithoutGeorefInput[];
    updateMany?: Prisma.condicion_del_predioUpdateManyWithWhereWithoutGeorefInput | Prisma.condicion_del_predioUpdateManyWithWhereWithoutGeorefInput[];
    deleteMany?: Prisma.condicion_del_predioScalarWhereInput | Prisma.condicion_del_predioScalarWhereInput[];
};
export type condicion_del_predioCreateNestedOneWithoutMedidoresInput = {
    create?: Prisma.XOR<Prisma.condicion_del_predioCreateWithoutMedidoresInput, Prisma.condicion_del_predioUncheckedCreateWithoutMedidoresInput>;
    connectOrCreate?: Prisma.condicion_del_predioCreateOrConnectWithoutMedidoresInput;
    connect?: Prisma.condicion_del_predioWhereUniqueInput;
};
export type condicion_del_predioUpdateOneWithoutMedidoresNestedInput = {
    create?: Prisma.XOR<Prisma.condicion_del_predioCreateWithoutMedidoresInput, Prisma.condicion_del_predioUncheckedCreateWithoutMedidoresInput>;
    connectOrCreate?: Prisma.condicion_del_predioCreateOrConnectWithoutMedidoresInput;
    upsert?: Prisma.condicion_del_predioUpsertWithoutMedidoresInput;
    disconnect?: Prisma.condicion_del_predioWhereInput | boolean;
    delete?: Prisma.condicion_del_predioWhereInput | boolean;
    connect?: Prisma.condicion_del_predioWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.condicion_del_predioUpdateToOneWithWhereWithoutMedidoresInput, Prisma.condicion_del_predioUpdateWithoutMedidoresInput>, Prisma.condicion_del_predioUncheckedUpdateWithoutMedidoresInput>;
};
export type condicion_del_predioCreateWithoutEpsInput = {
    predio_habitado?: boolean | null;
    evidencia_predio?: string | null;
    ficha?: Prisma.fichaCreateNestedOneWithoutCondiciones_predioInput;
    tipo_predio?: Prisma.tipo_predioCreateNestedOneWithoutCondicionesInput;
    actividad?: Prisma.actividad_del_predioCreateNestedOneWithoutCondicionesInput;
    georef?: Prisma.georeferencia_predioCreateNestedOneWithoutCondicionesInput;
    medidores?: Prisma.medidor_predioCreateNestedManyWithoutCondicionInput;
};
export type condicion_del_predioUncheckedCreateWithoutEpsInput = {
    id_condicion_predio?: number;
    id_ficha?: number | null;
    id_tPredio?: number | null;
    predio_habitado?: boolean | null;
    id_acPredio?: number | null;
    evidencia_predio?: string | null;
    id_geoPredio?: number | null;
    medidores?: Prisma.medidor_predioUncheckedCreateNestedManyWithoutCondicionInput;
};
export type condicion_del_predioCreateOrConnectWithoutEpsInput = {
    where: Prisma.condicion_del_predioWhereUniqueInput;
    create: Prisma.XOR<Prisma.condicion_del_predioCreateWithoutEpsInput, Prisma.condicion_del_predioUncheckedCreateWithoutEpsInput>;
};
export type condicion_del_predioCreateManyEpsInputEnvelope = {
    data: Prisma.condicion_del_predioCreateManyEpsInput | Prisma.condicion_del_predioCreateManyEpsInput[];
    skipDuplicates?: boolean;
};
export type condicion_del_predioUpsertWithWhereUniqueWithoutEpsInput = {
    where: Prisma.condicion_del_predioWhereUniqueInput;
    update: Prisma.XOR<Prisma.condicion_del_predioUpdateWithoutEpsInput, Prisma.condicion_del_predioUncheckedUpdateWithoutEpsInput>;
    create: Prisma.XOR<Prisma.condicion_del_predioCreateWithoutEpsInput, Prisma.condicion_del_predioUncheckedCreateWithoutEpsInput>;
};
export type condicion_del_predioUpdateWithWhereUniqueWithoutEpsInput = {
    where: Prisma.condicion_del_predioWhereUniqueInput;
    data: Prisma.XOR<Prisma.condicion_del_predioUpdateWithoutEpsInput, Prisma.condicion_del_predioUncheckedUpdateWithoutEpsInput>;
};
export type condicion_del_predioUpdateManyWithWhereWithoutEpsInput = {
    where: Prisma.condicion_del_predioScalarWhereInput;
    data: Prisma.XOR<Prisma.condicion_del_predioUpdateManyMutationInput, Prisma.condicion_del_predioUncheckedUpdateManyWithoutEpsInput>;
};
export type condicion_del_predioScalarWhereInput = {
    AND?: Prisma.condicion_del_predioScalarWhereInput | Prisma.condicion_del_predioScalarWhereInput[];
    OR?: Prisma.condicion_del_predioScalarWhereInput[];
    NOT?: Prisma.condicion_del_predioScalarWhereInput | Prisma.condicion_del_predioScalarWhereInput[];
    id_condicion_predio?: Prisma.IntFilter<"condicion_del_predio"> | number;
    id_ficha?: Prisma.IntNullableFilter<"condicion_del_predio"> | number | null;
    id_tPredio?: Prisma.IntNullableFilter<"condicion_del_predio"> | number | null;
    predio_habitado?: Prisma.BoolNullableFilter<"condicion_del_predio"> | boolean | null;
    id_acPredio?: Prisma.IntNullableFilter<"condicion_del_predio"> | number | null;
    evidencia_predio?: Prisma.StringNullableFilter<"condicion_del_predio"> | string | null;
    id_geoPredio?: Prisma.IntNullableFilter<"condicion_del_predio"> | number | null;
    id_eps?: Prisma.IntNullableFilter<"condicion_del_predio"> | number | null;
};
export type condicion_del_predioCreateWithoutFichaInput = {
    predio_habitado?: boolean | null;
    evidencia_predio?: string | null;
    tipo_predio?: Prisma.tipo_predioCreateNestedOneWithoutCondicionesInput;
    actividad?: Prisma.actividad_del_predioCreateNestedOneWithoutCondicionesInput;
    georef?: Prisma.georeferencia_predioCreateNestedOneWithoutCondicionesInput;
    eps?: Prisma.epsCreateNestedOneWithoutCondicionDelPrediosInput;
    medidores?: Prisma.medidor_predioCreateNestedManyWithoutCondicionInput;
};
export type condicion_del_predioUncheckedCreateWithoutFichaInput = {
    id_condicion_predio?: number;
    id_tPredio?: number | null;
    predio_habitado?: boolean | null;
    id_acPredio?: number | null;
    evidencia_predio?: string | null;
    id_geoPredio?: number | null;
    id_eps?: number | null;
    medidores?: Prisma.medidor_predioUncheckedCreateNestedManyWithoutCondicionInput;
};
export type condicion_del_predioCreateOrConnectWithoutFichaInput = {
    where: Prisma.condicion_del_predioWhereUniqueInput;
    create: Prisma.XOR<Prisma.condicion_del_predioCreateWithoutFichaInput, Prisma.condicion_del_predioUncheckedCreateWithoutFichaInput>;
};
export type condicion_del_predioCreateManyFichaInputEnvelope = {
    data: Prisma.condicion_del_predioCreateManyFichaInput | Prisma.condicion_del_predioCreateManyFichaInput[];
    skipDuplicates?: boolean;
};
export type condicion_del_predioUpsertWithWhereUniqueWithoutFichaInput = {
    where: Prisma.condicion_del_predioWhereUniqueInput;
    update: Prisma.XOR<Prisma.condicion_del_predioUpdateWithoutFichaInput, Prisma.condicion_del_predioUncheckedUpdateWithoutFichaInput>;
    create: Prisma.XOR<Prisma.condicion_del_predioCreateWithoutFichaInput, Prisma.condicion_del_predioUncheckedCreateWithoutFichaInput>;
};
export type condicion_del_predioUpdateWithWhereUniqueWithoutFichaInput = {
    where: Prisma.condicion_del_predioWhereUniqueInput;
    data: Prisma.XOR<Prisma.condicion_del_predioUpdateWithoutFichaInput, Prisma.condicion_del_predioUncheckedUpdateWithoutFichaInput>;
};
export type condicion_del_predioUpdateManyWithWhereWithoutFichaInput = {
    where: Prisma.condicion_del_predioScalarWhereInput;
    data: Prisma.XOR<Prisma.condicion_del_predioUpdateManyMutationInput, Prisma.condicion_del_predioUncheckedUpdateManyWithoutFichaInput>;
};
export type condicion_del_predioCreateWithoutTipo_predioInput = {
    predio_habitado?: boolean | null;
    evidencia_predio?: string | null;
    ficha?: Prisma.fichaCreateNestedOneWithoutCondiciones_predioInput;
    actividad?: Prisma.actividad_del_predioCreateNestedOneWithoutCondicionesInput;
    georef?: Prisma.georeferencia_predioCreateNestedOneWithoutCondicionesInput;
    eps?: Prisma.epsCreateNestedOneWithoutCondicionDelPrediosInput;
    medidores?: Prisma.medidor_predioCreateNestedManyWithoutCondicionInput;
};
export type condicion_del_predioUncheckedCreateWithoutTipo_predioInput = {
    id_condicion_predio?: number;
    id_ficha?: number | null;
    predio_habitado?: boolean | null;
    id_acPredio?: number | null;
    evidencia_predio?: string | null;
    id_geoPredio?: number | null;
    id_eps?: number | null;
    medidores?: Prisma.medidor_predioUncheckedCreateNestedManyWithoutCondicionInput;
};
export type condicion_del_predioCreateOrConnectWithoutTipo_predioInput = {
    where: Prisma.condicion_del_predioWhereUniqueInput;
    create: Prisma.XOR<Prisma.condicion_del_predioCreateWithoutTipo_predioInput, Prisma.condicion_del_predioUncheckedCreateWithoutTipo_predioInput>;
};
export type condicion_del_predioCreateManyTipo_predioInputEnvelope = {
    data: Prisma.condicion_del_predioCreateManyTipo_predioInput | Prisma.condicion_del_predioCreateManyTipo_predioInput[];
    skipDuplicates?: boolean;
};
export type condicion_del_predioUpsertWithWhereUniqueWithoutTipo_predioInput = {
    where: Prisma.condicion_del_predioWhereUniqueInput;
    update: Prisma.XOR<Prisma.condicion_del_predioUpdateWithoutTipo_predioInput, Prisma.condicion_del_predioUncheckedUpdateWithoutTipo_predioInput>;
    create: Prisma.XOR<Prisma.condicion_del_predioCreateWithoutTipo_predioInput, Prisma.condicion_del_predioUncheckedCreateWithoutTipo_predioInput>;
};
export type condicion_del_predioUpdateWithWhereUniqueWithoutTipo_predioInput = {
    where: Prisma.condicion_del_predioWhereUniqueInput;
    data: Prisma.XOR<Prisma.condicion_del_predioUpdateWithoutTipo_predioInput, Prisma.condicion_del_predioUncheckedUpdateWithoutTipo_predioInput>;
};
export type condicion_del_predioUpdateManyWithWhereWithoutTipo_predioInput = {
    where: Prisma.condicion_del_predioScalarWhereInput;
    data: Prisma.XOR<Prisma.condicion_del_predioUpdateManyMutationInput, Prisma.condicion_del_predioUncheckedUpdateManyWithoutTipo_predioInput>;
};
export type condicion_del_predioCreateWithoutActividadInput = {
    predio_habitado?: boolean | null;
    evidencia_predio?: string | null;
    ficha?: Prisma.fichaCreateNestedOneWithoutCondiciones_predioInput;
    tipo_predio?: Prisma.tipo_predioCreateNestedOneWithoutCondicionesInput;
    georef?: Prisma.georeferencia_predioCreateNestedOneWithoutCondicionesInput;
    eps?: Prisma.epsCreateNestedOneWithoutCondicionDelPrediosInput;
    medidores?: Prisma.medidor_predioCreateNestedManyWithoutCondicionInput;
};
export type condicion_del_predioUncheckedCreateWithoutActividadInput = {
    id_condicion_predio?: number;
    id_ficha?: number | null;
    id_tPredio?: number | null;
    predio_habitado?: boolean | null;
    evidencia_predio?: string | null;
    id_geoPredio?: number | null;
    id_eps?: number | null;
    medidores?: Prisma.medidor_predioUncheckedCreateNestedManyWithoutCondicionInput;
};
export type condicion_del_predioCreateOrConnectWithoutActividadInput = {
    where: Prisma.condicion_del_predioWhereUniqueInput;
    create: Prisma.XOR<Prisma.condicion_del_predioCreateWithoutActividadInput, Prisma.condicion_del_predioUncheckedCreateWithoutActividadInput>;
};
export type condicion_del_predioCreateManyActividadInputEnvelope = {
    data: Prisma.condicion_del_predioCreateManyActividadInput | Prisma.condicion_del_predioCreateManyActividadInput[];
    skipDuplicates?: boolean;
};
export type condicion_del_predioUpsertWithWhereUniqueWithoutActividadInput = {
    where: Prisma.condicion_del_predioWhereUniqueInput;
    update: Prisma.XOR<Prisma.condicion_del_predioUpdateWithoutActividadInput, Prisma.condicion_del_predioUncheckedUpdateWithoutActividadInput>;
    create: Prisma.XOR<Prisma.condicion_del_predioCreateWithoutActividadInput, Prisma.condicion_del_predioUncheckedCreateWithoutActividadInput>;
};
export type condicion_del_predioUpdateWithWhereUniqueWithoutActividadInput = {
    where: Prisma.condicion_del_predioWhereUniqueInput;
    data: Prisma.XOR<Prisma.condicion_del_predioUpdateWithoutActividadInput, Prisma.condicion_del_predioUncheckedUpdateWithoutActividadInput>;
};
export type condicion_del_predioUpdateManyWithWhereWithoutActividadInput = {
    where: Prisma.condicion_del_predioScalarWhereInput;
    data: Prisma.XOR<Prisma.condicion_del_predioUpdateManyMutationInput, Prisma.condicion_del_predioUncheckedUpdateManyWithoutActividadInput>;
};
export type condicion_del_predioCreateWithoutGeorefInput = {
    predio_habitado?: boolean | null;
    evidencia_predio?: string | null;
    ficha?: Prisma.fichaCreateNestedOneWithoutCondiciones_predioInput;
    tipo_predio?: Prisma.tipo_predioCreateNestedOneWithoutCondicionesInput;
    actividad?: Prisma.actividad_del_predioCreateNestedOneWithoutCondicionesInput;
    eps?: Prisma.epsCreateNestedOneWithoutCondicionDelPrediosInput;
    medidores?: Prisma.medidor_predioCreateNestedManyWithoutCondicionInput;
};
export type condicion_del_predioUncheckedCreateWithoutGeorefInput = {
    id_condicion_predio?: number;
    id_ficha?: number | null;
    id_tPredio?: number | null;
    predio_habitado?: boolean | null;
    id_acPredio?: number | null;
    evidencia_predio?: string | null;
    id_eps?: number | null;
    medidores?: Prisma.medidor_predioUncheckedCreateNestedManyWithoutCondicionInput;
};
export type condicion_del_predioCreateOrConnectWithoutGeorefInput = {
    where: Prisma.condicion_del_predioWhereUniqueInput;
    create: Prisma.XOR<Prisma.condicion_del_predioCreateWithoutGeorefInput, Prisma.condicion_del_predioUncheckedCreateWithoutGeorefInput>;
};
export type condicion_del_predioCreateManyGeorefInputEnvelope = {
    data: Prisma.condicion_del_predioCreateManyGeorefInput | Prisma.condicion_del_predioCreateManyGeorefInput[];
    skipDuplicates?: boolean;
};
export type condicion_del_predioUpsertWithWhereUniqueWithoutGeorefInput = {
    where: Prisma.condicion_del_predioWhereUniqueInput;
    update: Prisma.XOR<Prisma.condicion_del_predioUpdateWithoutGeorefInput, Prisma.condicion_del_predioUncheckedUpdateWithoutGeorefInput>;
    create: Prisma.XOR<Prisma.condicion_del_predioCreateWithoutGeorefInput, Prisma.condicion_del_predioUncheckedCreateWithoutGeorefInput>;
};
export type condicion_del_predioUpdateWithWhereUniqueWithoutGeorefInput = {
    where: Prisma.condicion_del_predioWhereUniqueInput;
    data: Prisma.XOR<Prisma.condicion_del_predioUpdateWithoutGeorefInput, Prisma.condicion_del_predioUncheckedUpdateWithoutGeorefInput>;
};
export type condicion_del_predioUpdateManyWithWhereWithoutGeorefInput = {
    where: Prisma.condicion_del_predioScalarWhereInput;
    data: Prisma.XOR<Prisma.condicion_del_predioUpdateManyMutationInput, Prisma.condicion_del_predioUncheckedUpdateManyWithoutGeorefInput>;
};
export type condicion_del_predioCreateWithoutMedidoresInput = {
    predio_habitado?: boolean | null;
    evidencia_predio?: string | null;
    ficha?: Prisma.fichaCreateNestedOneWithoutCondiciones_predioInput;
    tipo_predio?: Prisma.tipo_predioCreateNestedOneWithoutCondicionesInput;
    actividad?: Prisma.actividad_del_predioCreateNestedOneWithoutCondicionesInput;
    georef?: Prisma.georeferencia_predioCreateNestedOneWithoutCondicionesInput;
    eps?: Prisma.epsCreateNestedOneWithoutCondicionDelPrediosInput;
};
export type condicion_del_predioUncheckedCreateWithoutMedidoresInput = {
    id_condicion_predio?: number;
    id_ficha?: number | null;
    id_tPredio?: number | null;
    predio_habitado?: boolean | null;
    id_acPredio?: number | null;
    evidencia_predio?: string | null;
    id_geoPredio?: number | null;
    id_eps?: number | null;
};
export type condicion_del_predioCreateOrConnectWithoutMedidoresInput = {
    where: Prisma.condicion_del_predioWhereUniqueInput;
    create: Prisma.XOR<Prisma.condicion_del_predioCreateWithoutMedidoresInput, Prisma.condicion_del_predioUncheckedCreateWithoutMedidoresInput>;
};
export type condicion_del_predioUpsertWithoutMedidoresInput = {
    update: Prisma.XOR<Prisma.condicion_del_predioUpdateWithoutMedidoresInput, Prisma.condicion_del_predioUncheckedUpdateWithoutMedidoresInput>;
    create: Prisma.XOR<Prisma.condicion_del_predioCreateWithoutMedidoresInput, Prisma.condicion_del_predioUncheckedCreateWithoutMedidoresInput>;
    where?: Prisma.condicion_del_predioWhereInput;
};
export type condicion_del_predioUpdateToOneWithWhereWithoutMedidoresInput = {
    where?: Prisma.condicion_del_predioWhereInput;
    data: Prisma.XOR<Prisma.condicion_del_predioUpdateWithoutMedidoresInput, Prisma.condicion_del_predioUncheckedUpdateWithoutMedidoresInput>;
};
export type condicion_del_predioUpdateWithoutMedidoresInput = {
    predio_habitado?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    evidencia_predio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ficha?: Prisma.fichaUpdateOneWithoutCondiciones_predioNestedInput;
    tipo_predio?: Prisma.tipo_predioUpdateOneWithoutCondicionesNestedInput;
    actividad?: Prisma.actividad_del_predioUpdateOneWithoutCondicionesNestedInput;
    georef?: Prisma.georeferencia_predioUpdateOneWithoutCondicionesNestedInput;
    eps?: Prisma.epsUpdateOneWithoutCondicionDelPrediosNestedInput;
};
export type condicion_del_predioUncheckedUpdateWithoutMedidoresInput = {
    id_condicion_predio?: Prisma.IntFieldUpdateOperationsInput | number;
    id_ficha?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_tPredio?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    predio_habitado?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    id_acPredio?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    evidencia_predio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    id_geoPredio?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type condicion_del_predioCreateManyEpsInput = {
    id_condicion_predio?: number;
    id_ficha?: number | null;
    id_tPredio?: number | null;
    predio_habitado?: boolean | null;
    id_acPredio?: number | null;
    evidencia_predio?: string | null;
    id_geoPredio?: number | null;
};
export type condicion_del_predioUpdateWithoutEpsInput = {
    predio_habitado?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    evidencia_predio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ficha?: Prisma.fichaUpdateOneWithoutCondiciones_predioNestedInput;
    tipo_predio?: Prisma.tipo_predioUpdateOneWithoutCondicionesNestedInput;
    actividad?: Prisma.actividad_del_predioUpdateOneWithoutCondicionesNestedInput;
    georef?: Prisma.georeferencia_predioUpdateOneWithoutCondicionesNestedInput;
    medidores?: Prisma.medidor_predioUpdateManyWithoutCondicionNestedInput;
};
export type condicion_del_predioUncheckedUpdateWithoutEpsInput = {
    id_condicion_predio?: Prisma.IntFieldUpdateOperationsInput | number;
    id_ficha?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_tPredio?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    predio_habitado?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    id_acPredio?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    evidencia_predio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    id_geoPredio?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    medidores?: Prisma.medidor_predioUncheckedUpdateManyWithoutCondicionNestedInput;
};
export type condicion_del_predioUncheckedUpdateManyWithoutEpsInput = {
    id_condicion_predio?: Prisma.IntFieldUpdateOperationsInput | number;
    id_ficha?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_tPredio?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    predio_habitado?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    id_acPredio?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    evidencia_predio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    id_geoPredio?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type condicion_del_predioCreateManyFichaInput = {
    id_condicion_predio?: number;
    id_tPredio?: number | null;
    predio_habitado?: boolean | null;
    id_acPredio?: number | null;
    evidencia_predio?: string | null;
    id_geoPredio?: number | null;
    id_eps?: number | null;
};
export type condicion_del_predioUpdateWithoutFichaInput = {
    predio_habitado?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    evidencia_predio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    tipo_predio?: Prisma.tipo_predioUpdateOneWithoutCondicionesNestedInput;
    actividad?: Prisma.actividad_del_predioUpdateOneWithoutCondicionesNestedInput;
    georef?: Prisma.georeferencia_predioUpdateOneWithoutCondicionesNestedInput;
    eps?: Prisma.epsUpdateOneWithoutCondicionDelPrediosNestedInput;
    medidores?: Prisma.medidor_predioUpdateManyWithoutCondicionNestedInput;
};
export type condicion_del_predioUncheckedUpdateWithoutFichaInput = {
    id_condicion_predio?: Prisma.IntFieldUpdateOperationsInput | number;
    id_tPredio?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    predio_habitado?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    id_acPredio?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    evidencia_predio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    id_geoPredio?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    medidores?: Prisma.medidor_predioUncheckedUpdateManyWithoutCondicionNestedInput;
};
export type condicion_del_predioUncheckedUpdateManyWithoutFichaInput = {
    id_condicion_predio?: Prisma.IntFieldUpdateOperationsInput | number;
    id_tPredio?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    predio_habitado?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    id_acPredio?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    evidencia_predio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    id_geoPredio?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type condicion_del_predioCreateManyTipo_predioInput = {
    id_condicion_predio?: number;
    id_ficha?: number | null;
    predio_habitado?: boolean | null;
    id_acPredio?: number | null;
    evidencia_predio?: string | null;
    id_geoPredio?: number | null;
    id_eps?: number | null;
};
export type condicion_del_predioUpdateWithoutTipo_predioInput = {
    predio_habitado?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    evidencia_predio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ficha?: Prisma.fichaUpdateOneWithoutCondiciones_predioNestedInput;
    actividad?: Prisma.actividad_del_predioUpdateOneWithoutCondicionesNestedInput;
    georef?: Prisma.georeferencia_predioUpdateOneWithoutCondicionesNestedInput;
    eps?: Prisma.epsUpdateOneWithoutCondicionDelPrediosNestedInput;
    medidores?: Prisma.medidor_predioUpdateManyWithoutCondicionNestedInput;
};
export type condicion_del_predioUncheckedUpdateWithoutTipo_predioInput = {
    id_condicion_predio?: Prisma.IntFieldUpdateOperationsInput | number;
    id_ficha?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    predio_habitado?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    id_acPredio?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    evidencia_predio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    id_geoPredio?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    medidores?: Prisma.medidor_predioUncheckedUpdateManyWithoutCondicionNestedInput;
};
export type condicion_del_predioUncheckedUpdateManyWithoutTipo_predioInput = {
    id_condicion_predio?: Prisma.IntFieldUpdateOperationsInput | number;
    id_ficha?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    predio_habitado?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    id_acPredio?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    evidencia_predio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    id_geoPredio?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type condicion_del_predioCreateManyActividadInput = {
    id_condicion_predio?: number;
    id_ficha?: number | null;
    id_tPredio?: number | null;
    predio_habitado?: boolean | null;
    evidencia_predio?: string | null;
    id_geoPredio?: number | null;
    id_eps?: number | null;
};
export type condicion_del_predioUpdateWithoutActividadInput = {
    predio_habitado?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    evidencia_predio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ficha?: Prisma.fichaUpdateOneWithoutCondiciones_predioNestedInput;
    tipo_predio?: Prisma.tipo_predioUpdateOneWithoutCondicionesNestedInput;
    georef?: Prisma.georeferencia_predioUpdateOneWithoutCondicionesNestedInput;
    eps?: Prisma.epsUpdateOneWithoutCondicionDelPrediosNestedInput;
    medidores?: Prisma.medidor_predioUpdateManyWithoutCondicionNestedInput;
};
export type condicion_del_predioUncheckedUpdateWithoutActividadInput = {
    id_condicion_predio?: Prisma.IntFieldUpdateOperationsInput | number;
    id_ficha?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_tPredio?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    predio_habitado?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    evidencia_predio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    id_geoPredio?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    medidores?: Prisma.medidor_predioUncheckedUpdateManyWithoutCondicionNestedInput;
};
export type condicion_del_predioUncheckedUpdateManyWithoutActividadInput = {
    id_condicion_predio?: Prisma.IntFieldUpdateOperationsInput | number;
    id_ficha?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_tPredio?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    predio_habitado?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    evidencia_predio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    id_geoPredio?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type condicion_del_predioCreateManyGeorefInput = {
    id_condicion_predio?: number;
    id_ficha?: number | null;
    id_tPredio?: number | null;
    predio_habitado?: boolean | null;
    id_acPredio?: number | null;
    evidencia_predio?: string | null;
    id_eps?: number | null;
};
export type condicion_del_predioUpdateWithoutGeorefInput = {
    predio_habitado?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    evidencia_predio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ficha?: Prisma.fichaUpdateOneWithoutCondiciones_predioNestedInput;
    tipo_predio?: Prisma.tipo_predioUpdateOneWithoutCondicionesNestedInput;
    actividad?: Prisma.actividad_del_predioUpdateOneWithoutCondicionesNestedInput;
    eps?: Prisma.epsUpdateOneWithoutCondicionDelPrediosNestedInput;
    medidores?: Prisma.medidor_predioUpdateManyWithoutCondicionNestedInput;
};
export type condicion_del_predioUncheckedUpdateWithoutGeorefInput = {
    id_condicion_predio?: Prisma.IntFieldUpdateOperationsInput | number;
    id_ficha?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_tPredio?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    predio_habitado?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    id_acPredio?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    evidencia_predio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    medidores?: Prisma.medidor_predioUncheckedUpdateManyWithoutCondicionNestedInput;
};
export type condicion_del_predioUncheckedUpdateManyWithoutGeorefInput = {
    id_condicion_predio?: Prisma.IntFieldUpdateOperationsInput | number;
    id_ficha?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_tPredio?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    predio_habitado?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    id_acPredio?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    evidencia_predio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
/**
 * Count Type Condicion_del_predioCountOutputType
 */
export type Condicion_del_predioCountOutputType = {
    medidores: number;
};
export type Condicion_del_predioCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    medidores?: boolean | Condicion_del_predioCountOutputTypeCountMedidoresArgs;
};
/**
 * Condicion_del_predioCountOutputType without action
 */
export type Condicion_del_predioCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Condicion_del_predioCountOutputType
     */
    select?: Prisma.Condicion_del_predioCountOutputTypeSelect<ExtArgs> | null;
};
/**
 * Condicion_del_predioCountOutputType without action
 */
export type Condicion_del_predioCountOutputTypeCountMedidoresArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.medidor_predioWhereInput;
};
export type condicion_del_predioSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id_condicion_predio?: boolean;
    id_ficha?: boolean;
    id_tPredio?: boolean;
    predio_habitado?: boolean;
    id_acPredio?: boolean;
    evidencia_predio?: boolean;
    id_geoPredio?: boolean;
    id_eps?: boolean;
    ficha?: boolean | Prisma.condicion_del_predio$fichaArgs<ExtArgs>;
    tipo_predio?: boolean | Prisma.condicion_del_predio$tipo_predioArgs<ExtArgs>;
    actividad?: boolean | Prisma.condicion_del_predio$actividadArgs<ExtArgs>;
    georef?: boolean | Prisma.condicion_del_predio$georefArgs<ExtArgs>;
    eps?: boolean | Prisma.condicion_del_predio$epsArgs<ExtArgs>;
    medidores?: boolean | Prisma.condicion_del_predio$medidoresArgs<ExtArgs>;
    _count?: boolean | Prisma.Condicion_del_predioCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["condicion_del_predio"]>;
export type condicion_del_predioSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id_condicion_predio?: boolean;
    id_ficha?: boolean;
    id_tPredio?: boolean;
    predio_habitado?: boolean;
    id_acPredio?: boolean;
    evidencia_predio?: boolean;
    id_geoPredio?: boolean;
    id_eps?: boolean;
    ficha?: boolean | Prisma.condicion_del_predio$fichaArgs<ExtArgs>;
    tipo_predio?: boolean | Prisma.condicion_del_predio$tipo_predioArgs<ExtArgs>;
    actividad?: boolean | Prisma.condicion_del_predio$actividadArgs<ExtArgs>;
    georef?: boolean | Prisma.condicion_del_predio$georefArgs<ExtArgs>;
    eps?: boolean | Prisma.condicion_del_predio$epsArgs<ExtArgs>;
}, ExtArgs["result"]["condicion_del_predio"]>;
export type condicion_del_predioSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id_condicion_predio?: boolean;
    id_ficha?: boolean;
    id_tPredio?: boolean;
    predio_habitado?: boolean;
    id_acPredio?: boolean;
    evidencia_predio?: boolean;
    id_geoPredio?: boolean;
    id_eps?: boolean;
    ficha?: boolean | Prisma.condicion_del_predio$fichaArgs<ExtArgs>;
    tipo_predio?: boolean | Prisma.condicion_del_predio$tipo_predioArgs<ExtArgs>;
    actividad?: boolean | Prisma.condicion_del_predio$actividadArgs<ExtArgs>;
    georef?: boolean | Prisma.condicion_del_predio$georefArgs<ExtArgs>;
    eps?: boolean | Prisma.condicion_del_predio$epsArgs<ExtArgs>;
}, ExtArgs["result"]["condicion_del_predio"]>;
export type condicion_del_predioSelectScalar = {
    id_condicion_predio?: boolean;
    id_ficha?: boolean;
    id_tPredio?: boolean;
    predio_habitado?: boolean;
    id_acPredio?: boolean;
    evidencia_predio?: boolean;
    id_geoPredio?: boolean;
    id_eps?: boolean;
};
export type condicion_del_predioOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id_condicion_predio" | "id_ficha" | "id_tPredio" | "predio_habitado" | "id_acPredio" | "evidencia_predio" | "id_geoPredio" | "id_eps", ExtArgs["result"]["condicion_del_predio"]>;
export type condicion_del_predioInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    ficha?: boolean | Prisma.condicion_del_predio$fichaArgs<ExtArgs>;
    tipo_predio?: boolean | Prisma.condicion_del_predio$tipo_predioArgs<ExtArgs>;
    actividad?: boolean | Prisma.condicion_del_predio$actividadArgs<ExtArgs>;
    georef?: boolean | Prisma.condicion_del_predio$georefArgs<ExtArgs>;
    eps?: boolean | Prisma.condicion_del_predio$epsArgs<ExtArgs>;
    medidores?: boolean | Prisma.condicion_del_predio$medidoresArgs<ExtArgs>;
    _count?: boolean | Prisma.Condicion_del_predioCountOutputTypeDefaultArgs<ExtArgs>;
};
export type condicion_del_predioIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    ficha?: boolean | Prisma.condicion_del_predio$fichaArgs<ExtArgs>;
    tipo_predio?: boolean | Prisma.condicion_del_predio$tipo_predioArgs<ExtArgs>;
    actividad?: boolean | Prisma.condicion_del_predio$actividadArgs<ExtArgs>;
    georef?: boolean | Prisma.condicion_del_predio$georefArgs<ExtArgs>;
    eps?: boolean | Prisma.condicion_del_predio$epsArgs<ExtArgs>;
};
export type condicion_del_predioIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    ficha?: boolean | Prisma.condicion_del_predio$fichaArgs<ExtArgs>;
    tipo_predio?: boolean | Prisma.condicion_del_predio$tipo_predioArgs<ExtArgs>;
    actividad?: boolean | Prisma.condicion_del_predio$actividadArgs<ExtArgs>;
    georef?: boolean | Prisma.condicion_del_predio$georefArgs<ExtArgs>;
    eps?: boolean | Prisma.condicion_del_predio$epsArgs<ExtArgs>;
};
export type $condicion_del_predioPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "condicion_del_predio";
    objects: {
        ficha: Prisma.$fichaPayload<ExtArgs> | null;
        tipo_predio: Prisma.$tipo_predioPayload<ExtArgs> | null;
        actividad: Prisma.$actividad_del_predioPayload<ExtArgs> | null;
        georef: Prisma.$georeferencia_predioPayload<ExtArgs> | null;
        eps: Prisma.$epsPayload<ExtArgs> | null;
        medidores: Prisma.$medidor_predioPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id_condicion_predio: number;
        id_ficha: number | null;
        id_tPredio: number | null;
        predio_habitado: boolean | null;
        id_acPredio: number | null;
        evidencia_predio: string | null;
        id_geoPredio: number | null;
        id_eps: number | null;
    }, ExtArgs["result"]["condicion_del_predio"]>;
    composites: {};
};
export type condicion_del_predioGetPayload<S extends boolean | null | undefined | condicion_del_predioDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$condicion_del_predioPayload, S>;
export type condicion_del_predioCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<condicion_del_predioFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: Condicion_del_predioCountAggregateInputType | true;
};
export interface condicion_del_predioDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['condicion_del_predio'];
        meta: {
            name: 'condicion_del_predio';
        };
    };
    /**
     * Find zero or one Condicion_del_predio that matches the filter.
     * @param {condicion_del_predioFindUniqueArgs} args - Arguments to find a Condicion_del_predio
     * @example
     * // Get one Condicion_del_predio
     * const condicion_del_predio = await prisma.condicion_del_predio.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends condicion_del_predioFindUniqueArgs>(args: Prisma.SelectSubset<T, condicion_del_predioFindUniqueArgs<ExtArgs>>): Prisma.Prisma__condicion_del_predioClient<runtime.Types.Result.GetResult<Prisma.$condicion_del_predioPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one Condicion_del_predio that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {condicion_del_predioFindUniqueOrThrowArgs} args - Arguments to find a Condicion_del_predio
     * @example
     * // Get one Condicion_del_predio
     * const condicion_del_predio = await prisma.condicion_del_predio.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends condicion_del_predioFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, condicion_del_predioFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__condicion_del_predioClient<runtime.Types.Result.GetResult<Prisma.$condicion_del_predioPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Condicion_del_predio that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {condicion_del_predioFindFirstArgs} args - Arguments to find a Condicion_del_predio
     * @example
     * // Get one Condicion_del_predio
     * const condicion_del_predio = await prisma.condicion_del_predio.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends condicion_del_predioFindFirstArgs>(args?: Prisma.SelectSubset<T, condicion_del_predioFindFirstArgs<ExtArgs>>): Prisma.Prisma__condicion_del_predioClient<runtime.Types.Result.GetResult<Prisma.$condicion_del_predioPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Condicion_del_predio that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {condicion_del_predioFindFirstOrThrowArgs} args - Arguments to find a Condicion_del_predio
     * @example
     * // Get one Condicion_del_predio
     * const condicion_del_predio = await prisma.condicion_del_predio.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends condicion_del_predioFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, condicion_del_predioFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__condicion_del_predioClient<runtime.Types.Result.GetResult<Prisma.$condicion_del_predioPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more Condicion_del_predios that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {condicion_del_predioFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Condicion_del_predios
     * const condicion_del_predios = await prisma.condicion_del_predio.findMany()
     *
     * // Get first 10 Condicion_del_predios
     * const condicion_del_predios = await prisma.condicion_del_predio.findMany({ take: 10 })
     *
     * // Only select the `id_condicion_predio`
     * const condicion_del_predioWithId_condicion_predioOnly = await prisma.condicion_del_predio.findMany({ select: { id_condicion_predio: true } })
     *
     */
    findMany<T extends condicion_del_predioFindManyArgs>(args?: Prisma.SelectSubset<T, condicion_del_predioFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$condicion_del_predioPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a Condicion_del_predio.
     * @param {condicion_del_predioCreateArgs} args - Arguments to create a Condicion_del_predio.
     * @example
     * // Create one Condicion_del_predio
     * const Condicion_del_predio = await prisma.condicion_del_predio.create({
     *   data: {
     *     // ... data to create a Condicion_del_predio
     *   }
     * })
     *
     */
    create<T extends condicion_del_predioCreateArgs>(args: Prisma.SelectSubset<T, condicion_del_predioCreateArgs<ExtArgs>>): Prisma.Prisma__condicion_del_predioClient<runtime.Types.Result.GetResult<Prisma.$condicion_del_predioPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many Condicion_del_predios.
     * @param {condicion_del_predioCreateManyArgs} args - Arguments to create many Condicion_del_predios.
     * @example
     * // Create many Condicion_del_predios
     * const condicion_del_predio = await prisma.condicion_del_predio.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends condicion_del_predioCreateManyArgs>(args?: Prisma.SelectSubset<T, condicion_del_predioCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create many Condicion_del_predios and returns the data saved in the database.
     * @param {condicion_del_predioCreateManyAndReturnArgs} args - Arguments to create many Condicion_del_predios.
     * @example
     * // Create many Condicion_del_predios
     * const condicion_del_predio = await prisma.condicion_del_predio.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many Condicion_del_predios and only return the `id_condicion_predio`
     * const condicion_del_predioWithId_condicion_predioOnly = await prisma.condicion_del_predio.createManyAndReturn({
     *   select: { id_condicion_predio: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends condicion_del_predioCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, condicion_del_predioCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$condicion_del_predioPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    /**
     * Delete a Condicion_del_predio.
     * @param {condicion_del_predioDeleteArgs} args - Arguments to delete one Condicion_del_predio.
     * @example
     * // Delete one Condicion_del_predio
     * const Condicion_del_predio = await prisma.condicion_del_predio.delete({
     *   where: {
     *     // ... filter to delete one Condicion_del_predio
     *   }
     * })
     *
     */
    delete<T extends condicion_del_predioDeleteArgs>(args: Prisma.SelectSubset<T, condicion_del_predioDeleteArgs<ExtArgs>>): Prisma.Prisma__condicion_del_predioClient<runtime.Types.Result.GetResult<Prisma.$condicion_del_predioPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one Condicion_del_predio.
     * @param {condicion_del_predioUpdateArgs} args - Arguments to update one Condicion_del_predio.
     * @example
     * // Update one Condicion_del_predio
     * const condicion_del_predio = await prisma.condicion_del_predio.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends condicion_del_predioUpdateArgs>(args: Prisma.SelectSubset<T, condicion_del_predioUpdateArgs<ExtArgs>>): Prisma.Prisma__condicion_del_predioClient<runtime.Types.Result.GetResult<Prisma.$condicion_del_predioPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more Condicion_del_predios.
     * @param {condicion_del_predioDeleteManyArgs} args - Arguments to filter Condicion_del_predios to delete.
     * @example
     * // Delete a few Condicion_del_predios
     * const { count } = await prisma.condicion_del_predio.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends condicion_del_predioDeleteManyArgs>(args?: Prisma.SelectSubset<T, condicion_del_predioDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Condicion_del_predios.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {condicion_del_predioUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Condicion_del_predios
     * const condicion_del_predio = await prisma.condicion_del_predio.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends condicion_del_predioUpdateManyArgs>(args: Prisma.SelectSubset<T, condicion_del_predioUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Condicion_del_predios and returns the data updated in the database.
     * @param {condicion_del_predioUpdateManyAndReturnArgs} args - Arguments to update many Condicion_del_predios.
     * @example
     * // Update many Condicion_del_predios
     * const condicion_del_predio = await prisma.condicion_del_predio.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more Condicion_del_predios and only return the `id_condicion_predio`
     * const condicion_del_predioWithId_condicion_predioOnly = await prisma.condicion_del_predio.updateManyAndReturn({
     *   select: { id_condicion_predio: true },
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
    updateManyAndReturn<T extends condicion_del_predioUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, condicion_del_predioUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$condicion_del_predioPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    /**
     * Create or update one Condicion_del_predio.
     * @param {condicion_del_predioUpsertArgs} args - Arguments to update or create a Condicion_del_predio.
     * @example
     * // Update or create a Condicion_del_predio
     * const condicion_del_predio = await prisma.condicion_del_predio.upsert({
     *   create: {
     *     // ... data to create a Condicion_del_predio
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Condicion_del_predio we want to update
     *   }
     * })
     */
    upsert<T extends condicion_del_predioUpsertArgs>(args: Prisma.SelectSubset<T, condicion_del_predioUpsertArgs<ExtArgs>>): Prisma.Prisma__condicion_del_predioClient<runtime.Types.Result.GetResult<Prisma.$condicion_del_predioPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of Condicion_del_predios.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {condicion_del_predioCountArgs} args - Arguments to filter Condicion_del_predios to count.
     * @example
     * // Count the number of Condicion_del_predios
     * const count = await prisma.condicion_del_predio.count({
     *   where: {
     *     // ... the filter for the Condicion_del_predios we want to count
     *   }
     * })
    **/
    count<T extends condicion_del_predioCountArgs>(args?: Prisma.Subset<T, condicion_del_predioCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], Condicion_del_predioCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a Condicion_del_predio.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Condicion_del_predioAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends Condicion_del_predioAggregateArgs>(args: Prisma.Subset<T, Condicion_del_predioAggregateArgs>): Prisma.PrismaPromise<GetCondicion_del_predioAggregateType<T>>;
    /**
     * Group by Condicion_del_predio.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {condicion_del_predioGroupByArgs} args - Group by arguments.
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
    groupBy<T extends condicion_del_predioGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: condicion_del_predioGroupByArgs['orderBy'];
    } : {
        orderBy?: condicion_del_predioGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, condicion_del_predioGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCondicion_del_predioGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the condicion_del_predio model
     */
    readonly fields: condicion_del_predioFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for condicion_del_predio.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__condicion_del_predioClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    ficha<T extends Prisma.condicion_del_predio$fichaArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.condicion_del_predio$fichaArgs<ExtArgs>>): Prisma.Prisma__fichaClient<runtime.Types.Result.GetResult<Prisma.$fichaPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    tipo_predio<T extends Prisma.condicion_del_predio$tipo_predioArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.condicion_del_predio$tipo_predioArgs<ExtArgs>>): Prisma.Prisma__tipo_predioClient<runtime.Types.Result.GetResult<Prisma.$tipo_predioPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    actividad<T extends Prisma.condicion_del_predio$actividadArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.condicion_del_predio$actividadArgs<ExtArgs>>): Prisma.Prisma__actividad_del_predioClient<runtime.Types.Result.GetResult<Prisma.$actividad_del_predioPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    georef<T extends Prisma.condicion_del_predio$georefArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.condicion_del_predio$georefArgs<ExtArgs>>): Prisma.Prisma__georeferencia_predioClient<runtime.Types.Result.GetResult<Prisma.$georeferencia_predioPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    eps<T extends Prisma.condicion_del_predio$epsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.condicion_del_predio$epsArgs<ExtArgs>>): Prisma.Prisma__epsClient<runtime.Types.Result.GetResult<Prisma.$epsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    medidores<T extends Prisma.condicion_del_predio$medidoresArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.condicion_del_predio$medidoresArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$medidor_predioPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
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
 * Fields of the condicion_del_predio model
 */
export interface condicion_del_predioFieldRefs {
    readonly id_condicion_predio: Prisma.FieldRef<"condicion_del_predio", 'Int'>;
    readonly id_ficha: Prisma.FieldRef<"condicion_del_predio", 'Int'>;
    readonly id_tPredio: Prisma.FieldRef<"condicion_del_predio", 'Int'>;
    readonly predio_habitado: Prisma.FieldRef<"condicion_del_predio", 'Boolean'>;
    readonly id_acPredio: Prisma.FieldRef<"condicion_del_predio", 'Int'>;
    readonly evidencia_predio: Prisma.FieldRef<"condicion_del_predio", 'String'>;
    readonly id_geoPredio: Prisma.FieldRef<"condicion_del_predio", 'Int'>;
    readonly id_eps: Prisma.FieldRef<"condicion_del_predio", 'Int'>;
}
/**
 * condicion_del_predio findUnique
 */
export type condicion_del_predioFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which condicion_del_predio to fetch.
     */
    where: Prisma.condicion_del_predioWhereUniqueInput;
};
/**
 * condicion_del_predio findUniqueOrThrow
 */
export type condicion_del_predioFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which condicion_del_predio to fetch.
     */
    where: Prisma.condicion_del_predioWhereUniqueInput;
};
/**
 * condicion_del_predio findFirst
 */
export type condicion_del_predioFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which condicion_del_predio to fetch.
     */
    where?: Prisma.condicion_del_predioWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of condicion_del_predios to fetch.
     */
    orderBy?: Prisma.condicion_del_predioOrderByWithRelationInput | Prisma.condicion_del_predioOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for condicion_del_predios.
     */
    cursor?: Prisma.condicion_del_predioWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` condicion_del_predios from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` condicion_del_predios.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of condicion_del_predios.
     */
    distinct?: Prisma.Condicion_del_predioScalarFieldEnum | Prisma.Condicion_del_predioScalarFieldEnum[];
};
/**
 * condicion_del_predio findFirstOrThrow
 */
export type condicion_del_predioFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which condicion_del_predio to fetch.
     */
    where?: Prisma.condicion_del_predioWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of condicion_del_predios to fetch.
     */
    orderBy?: Prisma.condicion_del_predioOrderByWithRelationInput | Prisma.condicion_del_predioOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for condicion_del_predios.
     */
    cursor?: Prisma.condicion_del_predioWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` condicion_del_predios from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` condicion_del_predios.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of condicion_del_predios.
     */
    distinct?: Prisma.Condicion_del_predioScalarFieldEnum | Prisma.Condicion_del_predioScalarFieldEnum[];
};
/**
 * condicion_del_predio findMany
 */
export type condicion_del_predioFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which condicion_del_predios to fetch.
     */
    where?: Prisma.condicion_del_predioWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of condicion_del_predios to fetch.
     */
    orderBy?: Prisma.condicion_del_predioOrderByWithRelationInput | Prisma.condicion_del_predioOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing condicion_del_predios.
     */
    cursor?: Prisma.condicion_del_predioWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` condicion_del_predios from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` condicion_del_predios.
     */
    skip?: number;
    distinct?: Prisma.Condicion_del_predioScalarFieldEnum | Prisma.Condicion_del_predioScalarFieldEnum[];
};
/**
 * condicion_del_predio create
 */
export type condicion_del_predioCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to create a condicion_del_predio.
     */
    data?: Prisma.XOR<Prisma.condicion_del_predioCreateInput, Prisma.condicion_del_predioUncheckedCreateInput>;
};
/**
 * condicion_del_predio createMany
 */
export type condicion_del_predioCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many condicion_del_predios.
     */
    data: Prisma.condicion_del_predioCreateManyInput | Prisma.condicion_del_predioCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * condicion_del_predio createManyAndReturn
 */
export type condicion_del_predioCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the condicion_del_predio
     */
    select?: Prisma.condicion_del_predioSelectCreateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the condicion_del_predio
     */
    omit?: Prisma.condicion_del_predioOmit<ExtArgs> | null;
    /**
     * The data used to create many condicion_del_predios.
     */
    data: Prisma.condicion_del_predioCreateManyInput | Prisma.condicion_del_predioCreateManyInput[];
    skipDuplicates?: boolean;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.condicion_del_predioIncludeCreateManyAndReturn<ExtArgs> | null;
};
/**
 * condicion_del_predio update
 */
export type condicion_del_predioUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to update a condicion_del_predio.
     */
    data: Prisma.XOR<Prisma.condicion_del_predioUpdateInput, Prisma.condicion_del_predioUncheckedUpdateInput>;
    /**
     * Choose, which condicion_del_predio to update.
     */
    where: Prisma.condicion_del_predioWhereUniqueInput;
};
/**
 * condicion_del_predio updateMany
 */
export type condicion_del_predioUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update condicion_del_predios.
     */
    data: Prisma.XOR<Prisma.condicion_del_predioUpdateManyMutationInput, Prisma.condicion_del_predioUncheckedUpdateManyInput>;
    /**
     * Filter which condicion_del_predios to update
     */
    where?: Prisma.condicion_del_predioWhereInput;
    /**
     * Limit how many condicion_del_predios to update.
     */
    limit?: number;
};
/**
 * condicion_del_predio updateManyAndReturn
 */
export type condicion_del_predioUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the condicion_del_predio
     */
    select?: Prisma.condicion_del_predioSelectUpdateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the condicion_del_predio
     */
    omit?: Prisma.condicion_del_predioOmit<ExtArgs> | null;
    /**
     * The data used to update condicion_del_predios.
     */
    data: Prisma.XOR<Prisma.condicion_del_predioUpdateManyMutationInput, Prisma.condicion_del_predioUncheckedUpdateManyInput>;
    /**
     * Filter which condicion_del_predios to update
     */
    where?: Prisma.condicion_del_predioWhereInput;
    /**
     * Limit how many condicion_del_predios to update.
     */
    limit?: number;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.condicion_del_predioIncludeUpdateManyAndReturn<ExtArgs> | null;
};
/**
 * condicion_del_predio upsert
 */
export type condicion_del_predioUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The filter to search for the condicion_del_predio to update in case it exists.
     */
    where: Prisma.condicion_del_predioWhereUniqueInput;
    /**
     * In case the condicion_del_predio found by the `where` argument doesn't exist, create a new condicion_del_predio with this data.
     */
    create: Prisma.XOR<Prisma.condicion_del_predioCreateInput, Prisma.condicion_del_predioUncheckedCreateInput>;
    /**
     * In case the condicion_del_predio was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.condicion_del_predioUpdateInput, Prisma.condicion_del_predioUncheckedUpdateInput>;
};
/**
 * condicion_del_predio delete
 */
export type condicion_del_predioDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter which condicion_del_predio to delete.
     */
    where: Prisma.condicion_del_predioWhereUniqueInput;
};
/**
 * condicion_del_predio deleteMany
 */
export type condicion_del_predioDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which condicion_del_predios to delete
     */
    where?: Prisma.condicion_del_predioWhereInput;
    /**
     * Limit how many condicion_del_predios to delete.
     */
    limit?: number;
};
/**
 * condicion_del_predio.ficha
 */
export type condicion_del_predio$fichaArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * condicion_del_predio.tipo_predio
 */
export type condicion_del_predio$tipo_predioArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the tipo_predio
     */
    select?: Prisma.tipo_predioSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the tipo_predio
     */
    omit?: Prisma.tipo_predioOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.tipo_predioInclude<ExtArgs> | null;
    where?: Prisma.tipo_predioWhereInput;
};
/**
 * condicion_del_predio.actividad
 */
export type condicion_del_predio$actividadArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the actividad_del_predio
     */
    select?: Prisma.actividad_del_predioSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the actividad_del_predio
     */
    omit?: Prisma.actividad_del_predioOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.actividad_del_predioInclude<ExtArgs> | null;
    where?: Prisma.actividad_del_predioWhereInput;
};
/**
 * condicion_del_predio.georef
 */
export type condicion_del_predio$georefArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    where?: Prisma.georeferencia_predioWhereInput;
};
/**
 * condicion_del_predio.eps
 */
export type condicion_del_predio$epsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * condicion_del_predio.medidores
 */
export type condicion_del_predio$medidoresArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the medidor_predio
     */
    select?: Prisma.medidor_predioSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the medidor_predio
     */
    omit?: Prisma.medidor_predioOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.medidor_predioInclude<ExtArgs> | null;
    where?: Prisma.medidor_predioWhereInput;
    orderBy?: Prisma.medidor_predioOrderByWithRelationInput | Prisma.medidor_predioOrderByWithRelationInput[];
    cursor?: Prisma.medidor_predioWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.Medidor_predioScalarFieldEnum | Prisma.Medidor_predioScalarFieldEnum[];
};
/**
 * condicion_del_predio without action
 */
export type condicion_del_predioDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
};
export {};
//# sourceMappingURL=condicion_del_predio.d.ts.map