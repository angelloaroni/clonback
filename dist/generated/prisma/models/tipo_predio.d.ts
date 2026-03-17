import type * as runtime from "@prisma/client/runtime/library";
import type * as Prisma from "../internal/prismaNamespace.js";
/**
 * Model tipo_predio
 *
 */
export type tipo_predioModel = runtime.Types.Result.DefaultSelection<Prisma.$tipo_predioPayload>;
export type AggregateTipo_predio = {
    _count: Tipo_predioCountAggregateOutputType | null;
    _avg: Tipo_predioAvgAggregateOutputType | null;
    _sum: Tipo_predioSumAggregateOutputType | null;
    _min: Tipo_predioMinAggregateOutputType | null;
    _max: Tipo_predioMaxAggregateOutputType | null;
};
export type Tipo_predioAvgAggregateOutputType = {
    id_tPredio: number | null;
    id_eps: number | null;
};
export type Tipo_predioSumAggregateOutputType = {
    id_tPredio: number | null;
    id_eps: number | null;
};
export type Tipo_predioMinAggregateOutputType = {
    id_tPredio: number | null;
    nombre_tPredio: string | null;
    id_eps: number | null;
};
export type Tipo_predioMaxAggregateOutputType = {
    id_tPredio: number | null;
    nombre_tPredio: string | null;
    id_eps: number | null;
};
export type Tipo_predioCountAggregateOutputType = {
    id_tPredio: number;
    nombre_tPredio: number;
    id_eps: number;
    _all: number;
};
export type Tipo_predioAvgAggregateInputType = {
    id_tPredio?: true;
    id_eps?: true;
};
export type Tipo_predioSumAggregateInputType = {
    id_tPredio?: true;
    id_eps?: true;
};
export type Tipo_predioMinAggregateInputType = {
    id_tPredio?: true;
    nombre_tPredio?: true;
    id_eps?: true;
};
export type Tipo_predioMaxAggregateInputType = {
    id_tPredio?: true;
    nombre_tPredio?: true;
    id_eps?: true;
};
export type Tipo_predioCountAggregateInputType = {
    id_tPredio?: true;
    nombre_tPredio?: true;
    id_eps?: true;
    _all?: true;
};
export type Tipo_predioAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which tipo_predio to aggregate.
     */
    where?: Prisma.tipo_predioWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of tipo_predios to fetch.
     */
    orderBy?: Prisma.tipo_predioOrderByWithRelationInput | Prisma.tipo_predioOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.tipo_predioWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` tipo_predios from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` tipo_predios.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned tipo_predios
    **/
    _count?: true | Tipo_predioCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
    **/
    _avg?: Tipo_predioAvgAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
    **/
    _sum?: Tipo_predioSumAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: Tipo_predioMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: Tipo_predioMaxAggregateInputType;
};
export type GetTipo_predioAggregateType<T extends Tipo_predioAggregateArgs> = {
    [P in keyof T & keyof AggregateTipo_predio]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateTipo_predio[P]> : Prisma.GetScalarType<T[P], AggregateTipo_predio[P]>;
};
export type tipo_predioGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.tipo_predioWhereInput;
    orderBy?: Prisma.tipo_predioOrderByWithAggregationInput | Prisma.tipo_predioOrderByWithAggregationInput[];
    by: Prisma.Tipo_predioScalarFieldEnum[] | Prisma.Tipo_predioScalarFieldEnum;
    having?: Prisma.tipo_predioScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: Tipo_predioCountAggregateInputType | true;
    _avg?: Tipo_predioAvgAggregateInputType;
    _sum?: Tipo_predioSumAggregateInputType;
    _min?: Tipo_predioMinAggregateInputType;
    _max?: Tipo_predioMaxAggregateInputType;
};
export type Tipo_predioGroupByOutputType = {
    id_tPredio: number;
    nombre_tPredio: string | null;
    id_eps: number | null;
    _count: Tipo_predioCountAggregateOutputType | null;
    _avg: Tipo_predioAvgAggregateOutputType | null;
    _sum: Tipo_predioSumAggregateOutputType | null;
    _min: Tipo_predioMinAggregateOutputType | null;
    _max: Tipo_predioMaxAggregateOutputType | null;
};
type GetTipo_predioGroupByPayload<T extends tipo_predioGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<Tipo_predioGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof Tipo_predioGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], Tipo_predioGroupByOutputType[P]> : Prisma.GetScalarType<T[P], Tipo_predioGroupByOutputType[P]>;
}>>;
export type tipo_predioWhereInput = {
    AND?: Prisma.tipo_predioWhereInput | Prisma.tipo_predioWhereInput[];
    OR?: Prisma.tipo_predioWhereInput[];
    NOT?: Prisma.tipo_predioWhereInput | Prisma.tipo_predioWhereInput[];
    id_tPredio?: Prisma.IntFilter<"tipo_predio"> | number;
    nombre_tPredio?: Prisma.StringNullableFilter<"tipo_predio"> | string | null;
    id_eps?: Prisma.IntNullableFilter<"tipo_predio"> | number | null;
    eps?: Prisma.XOR<Prisma.EpsNullableScalarRelationFilter, Prisma.epsWhereInput> | null;
    condiciones?: Prisma.Condicion_del_predioListRelationFilter;
};
export type tipo_predioOrderByWithRelationInput = {
    id_tPredio?: Prisma.SortOrder;
    nombre_tPredio?: Prisma.SortOrderInput | Prisma.SortOrder;
    id_eps?: Prisma.SortOrderInput | Prisma.SortOrder;
    eps?: Prisma.epsOrderByWithRelationInput;
    condiciones?: Prisma.condicion_del_predioOrderByRelationAggregateInput;
};
export type tipo_predioWhereUniqueInput = Prisma.AtLeast<{
    id_tPredio?: number;
    AND?: Prisma.tipo_predioWhereInput | Prisma.tipo_predioWhereInput[];
    OR?: Prisma.tipo_predioWhereInput[];
    NOT?: Prisma.tipo_predioWhereInput | Prisma.tipo_predioWhereInput[];
    nombre_tPredio?: Prisma.StringNullableFilter<"tipo_predio"> | string | null;
    id_eps?: Prisma.IntNullableFilter<"tipo_predio"> | number | null;
    eps?: Prisma.XOR<Prisma.EpsNullableScalarRelationFilter, Prisma.epsWhereInput> | null;
    condiciones?: Prisma.Condicion_del_predioListRelationFilter;
}, "id_tPredio">;
export type tipo_predioOrderByWithAggregationInput = {
    id_tPredio?: Prisma.SortOrder;
    nombre_tPredio?: Prisma.SortOrderInput | Prisma.SortOrder;
    id_eps?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.tipo_predioCountOrderByAggregateInput;
    _avg?: Prisma.tipo_predioAvgOrderByAggregateInput;
    _max?: Prisma.tipo_predioMaxOrderByAggregateInput;
    _min?: Prisma.tipo_predioMinOrderByAggregateInput;
    _sum?: Prisma.tipo_predioSumOrderByAggregateInput;
};
export type tipo_predioScalarWhereWithAggregatesInput = {
    AND?: Prisma.tipo_predioScalarWhereWithAggregatesInput | Prisma.tipo_predioScalarWhereWithAggregatesInput[];
    OR?: Prisma.tipo_predioScalarWhereWithAggregatesInput[];
    NOT?: Prisma.tipo_predioScalarWhereWithAggregatesInput | Prisma.tipo_predioScalarWhereWithAggregatesInput[];
    id_tPredio?: Prisma.IntWithAggregatesFilter<"tipo_predio"> | number;
    nombre_tPredio?: Prisma.StringNullableWithAggregatesFilter<"tipo_predio"> | string | null;
    id_eps?: Prisma.IntNullableWithAggregatesFilter<"tipo_predio"> | number | null;
};
export type tipo_predioCreateInput = {
    nombre_tPredio?: string | null;
    eps?: Prisma.epsCreateNestedOneWithoutTipoPrediosInput;
    condiciones?: Prisma.condicion_del_predioCreateNestedManyWithoutTipo_predioInput;
};
export type tipo_predioUncheckedCreateInput = {
    id_tPredio?: number;
    nombre_tPredio?: string | null;
    id_eps?: number | null;
    condiciones?: Prisma.condicion_del_predioUncheckedCreateNestedManyWithoutTipo_predioInput;
};
export type tipo_predioUpdateInput = {
    nombre_tPredio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    eps?: Prisma.epsUpdateOneWithoutTipoPrediosNestedInput;
    condiciones?: Prisma.condicion_del_predioUpdateManyWithoutTipo_predioNestedInput;
};
export type tipo_predioUncheckedUpdateInput = {
    id_tPredio?: Prisma.IntFieldUpdateOperationsInput | number;
    nombre_tPredio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    condiciones?: Prisma.condicion_del_predioUncheckedUpdateManyWithoutTipo_predioNestedInput;
};
export type tipo_predioCreateManyInput = {
    id_tPredio?: number;
    nombre_tPredio?: string | null;
    id_eps?: number | null;
};
export type tipo_predioUpdateManyMutationInput = {
    nombre_tPredio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type tipo_predioUncheckedUpdateManyInput = {
    id_tPredio?: Prisma.IntFieldUpdateOperationsInput | number;
    nombre_tPredio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type Tipo_predioListRelationFilter = {
    every?: Prisma.tipo_predioWhereInput;
    some?: Prisma.tipo_predioWhereInput;
    none?: Prisma.tipo_predioWhereInput;
};
export type tipo_predioOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type tipo_predioCountOrderByAggregateInput = {
    id_tPredio?: Prisma.SortOrder;
    nombre_tPredio?: Prisma.SortOrder;
    id_eps?: Prisma.SortOrder;
};
export type tipo_predioAvgOrderByAggregateInput = {
    id_tPredio?: Prisma.SortOrder;
    id_eps?: Prisma.SortOrder;
};
export type tipo_predioMaxOrderByAggregateInput = {
    id_tPredio?: Prisma.SortOrder;
    nombre_tPredio?: Prisma.SortOrder;
    id_eps?: Prisma.SortOrder;
};
export type tipo_predioMinOrderByAggregateInput = {
    id_tPredio?: Prisma.SortOrder;
    nombre_tPredio?: Prisma.SortOrder;
    id_eps?: Prisma.SortOrder;
};
export type tipo_predioSumOrderByAggregateInput = {
    id_tPredio?: Prisma.SortOrder;
    id_eps?: Prisma.SortOrder;
};
export type Tipo_predioNullableScalarRelationFilter = {
    is?: Prisma.tipo_predioWhereInput | null;
    isNot?: Prisma.tipo_predioWhereInput | null;
};
export type tipo_predioCreateNestedManyWithoutEpsInput = {
    create?: Prisma.XOR<Prisma.tipo_predioCreateWithoutEpsInput, Prisma.tipo_predioUncheckedCreateWithoutEpsInput> | Prisma.tipo_predioCreateWithoutEpsInput[] | Prisma.tipo_predioUncheckedCreateWithoutEpsInput[];
    connectOrCreate?: Prisma.tipo_predioCreateOrConnectWithoutEpsInput | Prisma.tipo_predioCreateOrConnectWithoutEpsInput[];
    createMany?: Prisma.tipo_predioCreateManyEpsInputEnvelope;
    connect?: Prisma.tipo_predioWhereUniqueInput | Prisma.tipo_predioWhereUniqueInput[];
};
export type tipo_predioUncheckedCreateNestedManyWithoutEpsInput = {
    create?: Prisma.XOR<Prisma.tipo_predioCreateWithoutEpsInput, Prisma.tipo_predioUncheckedCreateWithoutEpsInput> | Prisma.tipo_predioCreateWithoutEpsInput[] | Prisma.tipo_predioUncheckedCreateWithoutEpsInput[];
    connectOrCreate?: Prisma.tipo_predioCreateOrConnectWithoutEpsInput | Prisma.tipo_predioCreateOrConnectWithoutEpsInput[];
    createMany?: Prisma.tipo_predioCreateManyEpsInputEnvelope;
    connect?: Prisma.tipo_predioWhereUniqueInput | Prisma.tipo_predioWhereUniqueInput[];
};
export type tipo_predioUpdateManyWithoutEpsNestedInput = {
    create?: Prisma.XOR<Prisma.tipo_predioCreateWithoutEpsInput, Prisma.tipo_predioUncheckedCreateWithoutEpsInput> | Prisma.tipo_predioCreateWithoutEpsInput[] | Prisma.tipo_predioUncheckedCreateWithoutEpsInput[];
    connectOrCreate?: Prisma.tipo_predioCreateOrConnectWithoutEpsInput | Prisma.tipo_predioCreateOrConnectWithoutEpsInput[];
    upsert?: Prisma.tipo_predioUpsertWithWhereUniqueWithoutEpsInput | Prisma.tipo_predioUpsertWithWhereUniqueWithoutEpsInput[];
    createMany?: Prisma.tipo_predioCreateManyEpsInputEnvelope;
    set?: Prisma.tipo_predioWhereUniqueInput | Prisma.tipo_predioWhereUniqueInput[];
    disconnect?: Prisma.tipo_predioWhereUniqueInput | Prisma.tipo_predioWhereUniqueInput[];
    delete?: Prisma.tipo_predioWhereUniqueInput | Prisma.tipo_predioWhereUniqueInput[];
    connect?: Prisma.tipo_predioWhereUniqueInput | Prisma.tipo_predioWhereUniqueInput[];
    update?: Prisma.tipo_predioUpdateWithWhereUniqueWithoutEpsInput | Prisma.tipo_predioUpdateWithWhereUniqueWithoutEpsInput[];
    updateMany?: Prisma.tipo_predioUpdateManyWithWhereWithoutEpsInput | Prisma.tipo_predioUpdateManyWithWhereWithoutEpsInput[];
    deleteMany?: Prisma.tipo_predioScalarWhereInput | Prisma.tipo_predioScalarWhereInput[];
};
export type tipo_predioUncheckedUpdateManyWithoutEpsNestedInput = {
    create?: Prisma.XOR<Prisma.tipo_predioCreateWithoutEpsInput, Prisma.tipo_predioUncheckedCreateWithoutEpsInput> | Prisma.tipo_predioCreateWithoutEpsInput[] | Prisma.tipo_predioUncheckedCreateWithoutEpsInput[];
    connectOrCreate?: Prisma.tipo_predioCreateOrConnectWithoutEpsInput | Prisma.tipo_predioCreateOrConnectWithoutEpsInput[];
    upsert?: Prisma.tipo_predioUpsertWithWhereUniqueWithoutEpsInput | Prisma.tipo_predioUpsertWithWhereUniqueWithoutEpsInput[];
    createMany?: Prisma.tipo_predioCreateManyEpsInputEnvelope;
    set?: Prisma.tipo_predioWhereUniqueInput | Prisma.tipo_predioWhereUniqueInput[];
    disconnect?: Prisma.tipo_predioWhereUniqueInput | Prisma.tipo_predioWhereUniqueInput[];
    delete?: Prisma.tipo_predioWhereUniqueInput | Prisma.tipo_predioWhereUniqueInput[];
    connect?: Prisma.tipo_predioWhereUniqueInput | Prisma.tipo_predioWhereUniqueInput[];
    update?: Prisma.tipo_predioUpdateWithWhereUniqueWithoutEpsInput | Prisma.tipo_predioUpdateWithWhereUniqueWithoutEpsInput[];
    updateMany?: Prisma.tipo_predioUpdateManyWithWhereWithoutEpsInput | Prisma.tipo_predioUpdateManyWithWhereWithoutEpsInput[];
    deleteMany?: Prisma.tipo_predioScalarWhereInput | Prisma.tipo_predioScalarWhereInput[];
};
export type tipo_predioCreateNestedOneWithoutCondicionesInput = {
    create?: Prisma.XOR<Prisma.tipo_predioCreateWithoutCondicionesInput, Prisma.tipo_predioUncheckedCreateWithoutCondicionesInput>;
    connectOrCreate?: Prisma.tipo_predioCreateOrConnectWithoutCondicionesInput;
    connect?: Prisma.tipo_predioWhereUniqueInput;
};
export type tipo_predioUpdateOneWithoutCondicionesNestedInput = {
    create?: Prisma.XOR<Prisma.tipo_predioCreateWithoutCondicionesInput, Prisma.tipo_predioUncheckedCreateWithoutCondicionesInput>;
    connectOrCreate?: Prisma.tipo_predioCreateOrConnectWithoutCondicionesInput;
    upsert?: Prisma.tipo_predioUpsertWithoutCondicionesInput;
    disconnect?: Prisma.tipo_predioWhereInput | boolean;
    delete?: Prisma.tipo_predioWhereInput | boolean;
    connect?: Prisma.tipo_predioWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.tipo_predioUpdateToOneWithWhereWithoutCondicionesInput, Prisma.tipo_predioUpdateWithoutCondicionesInput>, Prisma.tipo_predioUncheckedUpdateWithoutCondicionesInput>;
};
export type tipo_predioCreateWithoutEpsInput = {
    nombre_tPredio?: string | null;
    condiciones?: Prisma.condicion_del_predioCreateNestedManyWithoutTipo_predioInput;
};
export type tipo_predioUncheckedCreateWithoutEpsInput = {
    id_tPredio?: number;
    nombre_tPredio?: string | null;
    condiciones?: Prisma.condicion_del_predioUncheckedCreateNestedManyWithoutTipo_predioInput;
};
export type tipo_predioCreateOrConnectWithoutEpsInput = {
    where: Prisma.tipo_predioWhereUniqueInput;
    create: Prisma.XOR<Prisma.tipo_predioCreateWithoutEpsInput, Prisma.tipo_predioUncheckedCreateWithoutEpsInput>;
};
export type tipo_predioCreateManyEpsInputEnvelope = {
    data: Prisma.tipo_predioCreateManyEpsInput | Prisma.tipo_predioCreateManyEpsInput[];
    skipDuplicates?: boolean;
};
export type tipo_predioUpsertWithWhereUniqueWithoutEpsInput = {
    where: Prisma.tipo_predioWhereUniqueInput;
    update: Prisma.XOR<Prisma.tipo_predioUpdateWithoutEpsInput, Prisma.tipo_predioUncheckedUpdateWithoutEpsInput>;
    create: Prisma.XOR<Prisma.tipo_predioCreateWithoutEpsInput, Prisma.tipo_predioUncheckedCreateWithoutEpsInput>;
};
export type tipo_predioUpdateWithWhereUniqueWithoutEpsInput = {
    where: Prisma.tipo_predioWhereUniqueInput;
    data: Prisma.XOR<Prisma.tipo_predioUpdateWithoutEpsInput, Prisma.tipo_predioUncheckedUpdateWithoutEpsInput>;
};
export type tipo_predioUpdateManyWithWhereWithoutEpsInput = {
    where: Prisma.tipo_predioScalarWhereInput;
    data: Prisma.XOR<Prisma.tipo_predioUpdateManyMutationInput, Prisma.tipo_predioUncheckedUpdateManyWithoutEpsInput>;
};
export type tipo_predioScalarWhereInput = {
    AND?: Prisma.tipo_predioScalarWhereInput | Prisma.tipo_predioScalarWhereInput[];
    OR?: Prisma.tipo_predioScalarWhereInput[];
    NOT?: Prisma.tipo_predioScalarWhereInput | Prisma.tipo_predioScalarWhereInput[];
    id_tPredio?: Prisma.IntFilter<"tipo_predio"> | number;
    nombre_tPredio?: Prisma.StringNullableFilter<"tipo_predio"> | string | null;
    id_eps?: Prisma.IntNullableFilter<"tipo_predio"> | number | null;
};
export type tipo_predioCreateWithoutCondicionesInput = {
    nombre_tPredio?: string | null;
    eps?: Prisma.epsCreateNestedOneWithoutTipoPrediosInput;
};
export type tipo_predioUncheckedCreateWithoutCondicionesInput = {
    id_tPredio?: number;
    nombre_tPredio?: string | null;
    id_eps?: number | null;
};
export type tipo_predioCreateOrConnectWithoutCondicionesInput = {
    where: Prisma.tipo_predioWhereUniqueInput;
    create: Prisma.XOR<Prisma.tipo_predioCreateWithoutCondicionesInput, Prisma.tipo_predioUncheckedCreateWithoutCondicionesInput>;
};
export type tipo_predioUpsertWithoutCondicionesInput = {
    update: Prisma.XOR<Prisma.tipo_predioUpdateWithoutCondicionesInput, Prisma.tipo_predioUncheckedUpdateWithoutCondicionesInput>;
    create: Prisma.XOR<Prisma.tipo_predioCreateWithoutCondicionesInput, Prisma.tipo_predioUncheckedCreateWithoutCondicionesInput>;
    where?: Prisma.tipo_predioWhereInput;
};
export type tipo_predioUpdateToOneWithWhereWithoutCondicionesInput = {
    where?: Prisma.tipo_predioWhereInput;
    data: Prisma.XOR<Prisma.tipo_predioUpdateWithoutCondicionesInput, Prisma.tipo_predioUncheckedUpdateWithoutCondicionesInput>;
};
export type tipo_predioUpdateWithoutCondicionesInput = {
    nombre_tPredio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    eps?: Prisma.epsUpdateOneWithoutTipoPrediosNestedInput;
};
export type tipo_predioUncheckedUpdateWithoutCondicionesInput = {
    id_tPredio?: Prisma.IntFieldUpdateOperationsInput | number;
    nombre_tPredio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type tipo_predioCreateManyEpsInput = {
    id_tPredio?: number;
    nombre_tPredio?: string | null;
};
export type tipo_predioUpdateWithoutEpsInput = {
    nombre_tPredio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    condiciones?: Prisma.condicion_del_predioUpdateManyWithoutTipo_predioNestedInput;
};
export type tipo_predioUncheckedUpdateWithoutEpsInput = {
    id_tPredio?: Prisma.IntFieldUpdateOperationsInput | number;
    nombre_tPredio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    condiciones?: Prisma.condicion_del_predioUncheckedUpdateManyWithoutTipo_predioNestedInput;
};
export type tipo_predioUncheckedUpdateManyWithoutEpsInput = {
    id_tPredio?: Prisma.IntFieldUpdateOperationsInput | number;
    nombre_tPredio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
/**
 * Count Type Tipo_predioCountOutputType
 */
export type Tipo_predioCountOutputType = {
    condiciones: number;
};
export type Tipo_predioCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    condiciones?: boolean | Tipo_predioCountOutputTypeCountCondicionesArgs;
};
/**
 * Tipo_predioCountOutputType without action
 */
export type Tipo_predioCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Tipo_predioCountOutputType
     */
    select?: Prisma.Tipo_predioCountOutputTypeSelect<ExtArgs> | null;
};
/**
 * Tipo_predioCountOutputType without action
 */
export type Tipo_predioCountOutputTypeCountCondicionesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.condicion_del_predioWhereInput;
};
export type tipo_predioSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id_tPredio?: boolean;
    nombre_tPredio?: boolean;
    id_eps?: boolean;
    eps?: boolean | Prisma.tipo_predio$epsArgs<ExtArgs>;
    condiciones?: boolean | Prisma.tipo_predio$condicionesArgs<ExtArgs>;
    _count?: boolean | Prisma.Tipo_predioCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["tipo_predio"]>;
export type tipo_predioSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id_tPredio?: boolean;
    nombre_tPredio?: boolean;
    id_eps?: boolean;
    eps?: boolean | Prisma.tipo_predio$epsArgs<ExtArgs>;
}, ExtArgs["result"]["tipo_predio"]>;
export type tipo_predioSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id_tPredio?: boolean;
    nombre_tPredio?: boolean;
    id_eps?: boolean;
    eps?: boolean | Prisma.tipo_predio$epsArgs<ExtArgs>;
}, ExtArgs["result"]["tipo_predio"]>;
export type tipo_predioSelectScalar = {
    id_tPredio?: boolean;
    nombre_tPredio?: boolean;
    id_eps?: boolean;
};
export type tipo_predioOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id_tPredio" | "nombre_tPredio" | "id_eps", ExtArgs["result"]["tipo_predio"]>;
export type tipo_predioInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    eps?: boolean | Prisma.tipo_predio$epsArgs<ExtArgs>;
    condiciones?: boolean | Prisma.tipo_predio$condicionesArgs<ExtArgs>;
    _count?: boolean | Prisma.Tipo_predioCountOutputTypeDefaultArgs<ExtArgs>;
};
export type tipo_predioIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    eps?: boolean | Prisma.tipo_predio$epsArgs<ExtArgs>;
};
export type tipo_predioIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    eps?: boolean | Prisma.tipo_predio$epsArgs<ExtArgs>;
};
export type $tipo_predioPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "tipo_predio";
    objects: {
        eps: Prisma.$epsPayload<ExtArgs> | null;
        condiciones: Prisma.$condicion_del_predioPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id_tPredio: number;
        nombre_tPredio: string | null;
        id_eps: number | null;
    }, ExtArgs["result"]["tipo_predio"]>;
    composites: {};
};
export type tipo_predioGetPayload<S extends boolean | null | undefined | tipo_predioDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$tipo_predioPayload, S>;
export type tipo_predioCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<tipo_predioFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: Tipo_predioCountAggregateInputType | true;
};
export interface tipo_predioDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['tipo_predio'];
        meta: {
            name: 'tipo_predio';
        };
    };
    /**
     * Find zero or one Tipo_predio that matches the filter.
     * @param {tipo_predioFindUniqueArgs} args - Arguments to find a Tipo_predio
     * @example
     * // Get one Tipo_predio
     * const tipo_predio = await prisma.tipo_predio.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends tipo_predioFindUniqueArgs>(args: Prisma.SelectSubset<T, tipo_predioFindUniqueArgs<ExtArgs>>): Prisma.Prisma__tipo_predioClient<runtime.Types.Result.GetResult<Prisma.$tipo_predioPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one Tipo_predio that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {tipo_predioFindUniqueOrThrowArgs} args - Arguments to find a Tipo_predio
     * @example
     * // Get one Tipo_predio
     * const tipo_predio = await prisma.tipo_predio.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends tipo_predioFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, tipo_predioFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__tipo_predioClient<runtime.Types.Result.GetResult<Prisma.$tipo_predioPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Tipo_predio that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {tipo_predioFindFirstArgs} args - Arguments to find a Tipo_predio
     * @example
     * // Get one Tipo_predio
     * const tipo_predio = await prisma.tipo_predio.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends tipo_predioFindFirstArgs>(args?: Prisma.SelectSubset<T, tipo_predioFindFirstArgs<ExtArgs>>): Prisma.Prisma__tipo_predioClient<runtime.Types.Result.GetResult<Prisma.$tipo_predioPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Tipo_predio that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {tipo_predioFindFirstOrThrowArgs} args - Arguments to find a Tipo_predio
     * @example
     * // Get one Tipo_predio
     * const tipo_predio = await prisma.tipo_predio.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends tipo_predioFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, tipo_predioFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__tipo_predioClient<runtime.Types.Result.GetResult<Prisma.$tipo_predioPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more Tipo_predios that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {tipo_predioFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Tipo_predios
     * const tipo_predios = await prisma.tipo_predio.findMany()
     *
     * // Get first 10 Tipo_predios
     * const tipo_predios = await prisma.tipo_predio.findMany({ take: 10 })
     *
     * // Only select the `id_tPredio`
     * const tipo_predioWithId_tPredioOnly = await prisma.tipo_predio.findMany({ select: { id_tPredio: true } })
     *
     */
    findMany<T extends tipo_predioFindManyArgs>(args?: Prisma.SelectSubset<T, tipo_predioFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$tipo_predioPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a Tipo_predio.
     * @param {tipo_predioCreateArgs} args - Arguments to create a Tipo_predio.
     * @example
     * // Create one Tipo_predio
     * const Tipo_predio = await prisma.tipo_predio.create({
     *   data: {
     *     // ... data to create a Tipo_predio
     *   }
     * })
     *
     */
    create<T extends tipo_predioCreateArgs>(args: Prisma.SelectSubset<T, tipo_predioCreateArgs<ExtArgs>>): Prisma.Prisma__tipo_predioClient<runtime.Types.Result.GetResult<Prisma.$tipo_predioPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many Tipo_predios.
     * @param {tipo_predioCreateManyArgs} args - Arguments to create many Tipo_predios.
     * @example
     * // Create many Tipo_predios
     * const tipo_predio = await prisma.tipo_predio.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends tipo_predioCreateManyArgs>(args?: Prisma.SelectSubset<T, tipo_predioCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create many Tipo_predios and returns the data saved in the database.
     * @param {tipo_predioCreateManyAndReturnArgs} args - Arguments to create many Tipo_predios.
     * @example
     * // Create many Tipo_predios
     * const tipo_predio = await prisma.tipo_predio.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many Tipo_predios and only return the `id_tPredio`
     * const tipo_predioWithId_tPredioOnly = await prisma.tipo_predio.createManyAndReturn({
     *   select: { id_tPredio: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends tipo_predioCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, tipo_predioCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$tipo_predioPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    /**
     * Delete a Tipo_predio.
     * @param {tipo_predioDeleteArgs} args - Arguments to delete one Tipo_predio.
     * @example
     * // Delete one Tipo_predio
     * const Tipo_predio = await prisma.tipo_predio.delete({
     *   where: {
     *     // ... filter to delete one Tipo_predio
     *   }
     * })
     *
     */
    delete<T extends tipo_predioDeleteArgs>(args: Prisma.SelectSubset<T, tipo_predioDeleteArgs<ExtArgs>>): Prisma.Prisma__tipo_predioClient<runtime.Types.Result.GetResult<Prisma.$tipo_predioPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one Tipo_predio.
     * @param {tipo_predioUpdateArgs} args - Arguments to update one Tipo_predio.
     * @example
     * // Update one Tipo_predio
     * const tipo_predio = await prisma.tipo_predio.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends tipo_predioUpdateArgs>(args: Prisma.SelectSubset<T, tipo_predioUpdateArgs<ExtArgs>>): Prisma.Prisma__tipo_predioClient<runtime.Types.Result.GetResult<Prisma.$tipo_predioPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more Tipo_predios.
     * @param {tipo_predioDeleteManyArgs} args - Arguments to filter Tipo_predios to delete.
     * @example
     * // Delete a few Tipo_predios
     * const { count } = await prisma.tipo_predio.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends tipo_predioDeleteManyArgs>(args?: Prisma.SelectSubset<T, tipo_predioDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Tipo_predios.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {tipo_predioUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Tipo_predios
     * const tipo_predio = await prisma.tipo_predio.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends tipo_predioUpdateManyArgs>(args: Prisma.SelectSubset<T, tipo_predioUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Tipo_predios and returns the data updated in the database.
     * @param {tipo_predioUpdateManyAndReturnArgs} args - Arguments to update many Tipo_predios.
     * @example
     * // Update many Tipo_predios
     * const tipo_predio = await prisma.tipo_predio.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more Tipo_predios and only return the `id_tPredio`
     * const tipo_predioWithId_tPredioOnly = await prisma.tipo_predio.updateManyAndReturn({
     *   select: { id_tPredio: true },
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
    updateManyAndReturn<T extends tipo_predioUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, tipo_predioUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$tipo_predioPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    /**
     * Create or update one Tipo_predio.
     * @param {tipo_predioUpsertArgs} args - Arguments to update or create a Tipo_predio.
     * @example
     * // Update or create a Tipo_predio
     * const tipo_predio = await prisma.tipo_predio.upsert({
     *   create: {
     *     // ... data to create a Tipo_predio
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Tipo_predio we want to update
     *   }
     * })
     */
    upsert<T extends tipo_predioUpsertArgs>(args: Prisma.SelectSubset<T, tipo_predioUpsertArgs<ExtArgs>>): Prisma.Prisma__tipo_predioClient<runtime.Types.Result.GetResult<Prisma.$tipo_predioPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of Tipo_predios.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {tipo_predioCountArgs} args - Arguments to filter Tipo_predios to count.
     * @example
     * // Count the number of Tipo_predios
     * const count = await prisma.tipo_predio.count({
     *   where: {
     *     // ... the filter for the Tipo_predios we want to count
     *   }
     * })
    **/
    count<T extends tipo_predioCountArgs>(args?: Prisma.Subset<T, tipo_predioCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], Tipo_predioCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a Tipo_predio.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Tipo_predioAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends Tipo_predioAggregateArgs>(args: Prisma.Subset<T, Tipo_predioAggregateArgs>): Prisma.PrismaPromise<GetTipo_predioAggregateType<T>>;
    /**
     * Group by Tipo_predio.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {tipo_predioGroupByArgs} args - Group by arguments.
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
    groupBy<T extends tipo_predioGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: tipo_predioGroupByArgs['orderBy'];
    } : {
        orderBy?: tipo_predioGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, tipo_predioGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetTipo_predioGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the tipo_predio model
     */
    readonly fields: tipo_predioFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for tipo_predio.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__tipo_predioClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    eps<T extends Prisma.tipo_predio$epsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.tipo_predio$epsArgs<ExtArgs>>): Prisma.Prisma__epsClient<runtime.Types.Result.GetResult<Prisma.$epsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    condiciones<T extends Prisma.tipo_predio$condicionesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.tipo_predio$condicionesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$condicion_del_predioPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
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
 * Fields of the tipo_predio model
 */
export interface tipo_predioFieldRefs {
    readonly id_tPredio: Prisma.FieldRef<"tipo_predio", 'Int'>;
    readonly nombre_tPredio: Prisma.FieldRef<"tipo_predio", 'String'>;
    readonly id_eps: Prisma.FieldRef<"tipo_predio", 'Int'>;
}
/**
 * tipo_predio findUnique
 */
export type tipo_predioFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which tipo_predio to fetch.
     */
    where: Prisma.tipo_predioWhereUniqueInput;
};
/**
 * tipo_predio findUniqueOrThrow
 */
export type tipo_predioFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which tipo_predio to fetch.
     */
    where: Prisma.tipo_predioWhereUniqueInput;
};
/**
 * tipo_predio findFirst
 */
export type tipo_predioFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which tipo_predio to fetch.
     */
    where?: Prisma.tipo_predioWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of tipo_predios to fetch.
     */
    orderBy?: Prisma.tipo_predioOrderByWithRelationInput | Prisma.tipo_predioOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for tipo_predios.
     */
    cursor?: Prisma.tipo_predioWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` tipo_predios from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` tipo_predios.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of tipo_predios.
     */
    distinct?: Prisma.Tipo_predioScalarFieldEnum | Prisma.Tipo_predioScalarFieldEnum[];
};
/**
 * tipo_predio findFirstOrThrow
 */
export type tipo_predioFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which tipo_predio to fetch.
     */
    where?: Prisma.tipo_predioWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of tipo_predios to fetch.
     */
    orderBy?: Prisma.tipo_predioOrderByWithRelationInput | Prisma.tipo_predioOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for tipo_predios.
     */
    cursor?: Prisma.tipo_predioWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` tipo_predios from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` tipo_predios.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of tipo_predios.
     */
    distinct?: Prisma.Tipo_predioScalarFieldEnum | Prisma.Tipo_predioScalarFieldEnum[];
};
/**
 * tipo_predio findMany
 */
export type tipo_predioFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which tipo_predios to fetch.
     */
    where?: Prisma.tipo_predioWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of tipo_predios to fetch.
     */
    orderBy?: Prisma.tipo_predioOrderByWithRelationInput | Prisma.tipo_predioOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing tipo_predios.
     */
    cursor?: Prisma.tipo_predioWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` tipo_predios from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` tipo_predios.
     */
    skip?: number;
    distinct?: Prisma.Tipo_predioScalarFieldEnum | Prisma.Tipo_predioScalarFieldEnum[];
};
/**
 * tipo_predio create
 */
export type tipo_predioCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to create a tipo_predio.
     */
    data?: Prisma.XOR<Prisma.tipo_predioCreateInput, Prisma.tipo_predioUncheckedCreateInput>;
};
/**
 * tipo_predio createMany
 */
export type tipo_predioCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many tipo_predios.
     */
    data: Prisma.tipo_predioCreateManyInput | Prisma.tipo_predioCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * tipo_predio createManyAndReturn
 */
export type tipo_predioCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the tipo_predio
     */
    select?: Prisma.tipo_predioSelectCreateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the tipo_predio
     */
    omit?: Prisma.tipo_predioOmit<ExtArgs> | null;
    /**
     * The data used to create many tipo_predios.
     */
    data: Prisma.tipo_predioCreateManyInput | Prisma.tipo_predioCreateManyInput[];
    skipDuplicates?: boolean;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.tipo_predioIncludeCreateManyAndReturn<ExtArgs> | null;
};
/**
 * tipo_predio update
 */
export type tipo_predioUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to update a tipo_predio.
     */
    data: Prisma.XOR<Prisma.tipo_predioUpdateInput, Prisma.tipo_predioUncheckedUpdateInput>;
    /**
     * Choose, which tipo_predio to update.
     */
    where: Prisma.tipo_predioWhereUniqueInput;
};
/**
 * tipo_predio updateMany
 */
export type tipo_predioUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update tipo_predios.
     */
    data: Prisma.XOR<Prisma.tipo_predioUpdateManyMutationInput, Prisma.tipo_predioUncheckedUpdateManyInput>;
    /**
     * Filter which tipo_predios to update
     */
    where?: Prisma.tipo_predioWhereInput;
    /**
     * Limit how many tipo_predios to update.
     */
    limit?: number;
};
/**
 * tipo_predio updateManyAndReturn
 */
export type tipo_predioUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the tipo_predio
     */
    select?: Prisma.tipo_predioSelectUpdateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the tipo_predio
     */
    omit?: Prisma.tipo_predioOmit<ExtArgs> | null;
    /**
     * The data used to update tipo_predios.
     */
    data: Prisma.XOR<Prisma.tipo_predioUpdateManyMutationInput, Prisma.tipo_predioUncheckedUpdateManyInput>;
    /**
     * Filter which tipo_predios to update
     */
    where?: Prisma.tipo_predioWhereInput;
    /**
     * Limit how many tipo_predios to update.
     */
    limit?: number;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.tipo_predioIncludeUpdateManyAndReturn<ExtArgs> | null;
};
/**
 * tipo_predio upsert
 */
export type tipo_predioUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The filter to search for the tipo_predio to update in case it exists.
     */
    where: Prisma.tipo_predioWhereUniqueInput;
    /**
     * In case the tipo_predio found by the `where` argument doesn't exist, create a new tipo_predio with this data.
     */
    create: Prisma.XOR<Prisma.tipo_predioCreateInput, Prisma.tipo_predioUncheckedCreateInput>;
    /**
     * In case the tipo_predio was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.tipo_predioUpdateInput, Prisma.tipo_predioUncheckedUpdateInput>;
};
/**
 * tipo_predio delete
 */
export type tipo_predioDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter which tipo_predio to delete.
     */
    where: Prisma.tipo_predioWhereUniqueInput;
};
/**
 * tipo_predio deleteMany
 */
export type tipo_predioDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which tipo_predios to delete
     */
    where?: Prisma.tipo_predioWhereInput;
    /**
     * Limit how many tipo_predios to delete.
     */
    limit?: number;
};
/**
 * tipo_predio.eps
 */
export type tipo_predio$epsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * tipo_predio.condiciones
 */
export type tipo_predio$condicionesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * tipo_predio without action
 */
export type tipo_predioDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
};
export {};
//# sourceMappingURL=tipo_predio.d.ts.map