import type * as runtime from "@prisma/client/runtime/library";
import type * as Prisma from "../internal/prismaNamespace.js";
/**
 * Model actividad_del_predio
 *
 */
export type actividad_del_predioModel = runtime.Types.Result.DefaultSelection<Prisma.$actividad_del_predioPayload>;
export type AggregateActividad_del_predio = {
    _count: Actividad_del_predioCountAggregateOutputType | null;
    _avg: Actividad_del_predioAvgAggregateOutputType | null;
    _sum: Actividad_del_predioSumAggregateOutputType | null;
    _min: Actividad_del_predioMinAggregateOutputType | null;
    _max: Actividad_del_predioMaxAggregateOutputType | null;
};
export type Actividad_del_predioAvgAggregateOutputType = {
    id_acPredio: number | null;
    id_eps: number | null;
};
export type Actividad_del_predioSumAggregateOutputType = {
    id_acPredio: number | null;
    id_eps: number | null;
};
export type Actividad_del_predioMinAggregateOutputType = {
    id_acPredio: number | null;
    nombre_acPredio: string | null;
    id_eps: number | null;
};
export type Actividad_del_predioMaxAggregateOutputType = {
    id_acPredio: number | null;
    nombre_acPredio: string | null;
    id_eps: number | null;
};
export type Actividad_del_predioCountAggregateOutputType = {
    id_acPredio: number;
    nombre_acPredio: number;
    id_eps: number;
    _all: number;
};
export type Actividad_del_predioAvgAggregateInputType = {
    id_acPredio?: true;
    id_eps?: true;
};
export type Actividad_del_predioSumAggregateInputType = {
    id_acPredio?: true;
    id_eps?: true;
};
export type Actividad_del_predioMinAggregateInputType = {
    id_acPredio?: true;
    nombre_acPredio?: true;
    id_eps?: true;
};
export type Actividad_del_predioMaxAggregateInputType = {
    id_acPredio?: true;
    nombre_acPredio?: true;
    id_eps?: true;
};
export type Actividad_del_predioCountAggregateInputType = {
    id_acPredio?: true;
    nombre_acPredio?: true;
    id_eps?: true;
    _all?: true;
};
export type Actividad_del_predioAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which actividad_del_predio to aggregate.
     */
    where?: Prisma.actividad_del_predioWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of actividad_del_predios to fetch.
     */
    orderBy?: Prisma.actividad_del_predioOrderByWithRelationInput | Prisma.actividad_del_predioOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.actividad_del_predioWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` actividad_del_predios from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` actividad_del_predios.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned actividad_del_predios
    **/
    _count?: true | Actividad_del_predioCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
    **/
    _avg?: Actividad_del_predioAvgAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
    **/
    _sum?: Actividad_del_predioSumAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: Actividad_del_predioMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: Actividad_del_predioMaxAggregateInputType;
};
export type GetActividad_del_predioAggregateType<T extends Actividad_del_predioAggregateArgs> = {
    [P in keyof T & keyof AggregateActividad_del_predio]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateActividad_del_predio[P]> : Prisma.GetScalarType<T[P], AggregateActividad_del_predio[P]>;
};
export type actividad_del_predioGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.actividad_del_predioWhereInput;
    orderBy?: Prisma.actividad_del_predioOrderByWithAggregationInput | Prisma.actividad_del_predioOrderByWithAggregationInput[];
    by: Prisma.Actividad_del_predioScalarFieldEnum[] | Prisma.Actividad_del_predioScalarFieldEnum;
    having?: Prisma.actividad_del_predioScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: Actividad_del_predioCountAggregateInputType | true;
    _avg?: Actividad_del_predioAvgAggregateInputType;
    _sum?: Actividad_del_predioSumAggregateInputType;
    _min?: Actividad_del_predioMinAggregateInputType;
    _max?: Actividad_del_predioMaxAggregateInputType;
};
export type Actividad_del_predioGroupByOutputType = {
    id_acPredio: number;
    nombre_acPredio: string | null;
    id_eps: number | null;
    _count: Actividad_del_predioCountAggregateOutputType | null;
    _avg: Actividad_del_predioAvgAggregateOutputType | null;
    _sum: Actividad_del_predioSumAggregateOutputType | null;
    _min: Actividad_del_predioMinAggregateOutputType | null;
    _max: Actividad_del_predioMaxAggregateOutputType | null;
};
type GetActividad_del_predioGroupByPayload<T extends actividad_del_predioGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<Actividad_del_predioGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof Actividad_del_predioGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], Actividad_del_predioGroupByOutputType[P]> : Prisma.GetScalarType<T[P], Actividad_del_predioGroupByOutputType[P]>;
}>>;
export type actividad_del_predioWhereInput = {
    AND?: Prisma.actividad_del_predioWhereInput | Prisma.actividad_del_predioWhereInput[];
    OR?: Prisma.actividad_del_predioWhereInput[];
    NOT?: Prisma.actividad_del_predioWhereInput | Prisma.actividad_del_predioWhereInput[];
    id_acPredio?: Prisma.IntFilter<"actividad_del_predio"> | number;
    nombre_acPredio?: Prisma.StringNullableFilter<"actividad_del_predio"> | string | null;
    id_eps?: Prisma.IntNullableFilter<"actividad_del_predio"> | number | null;
    eps?: Prisma.XOR<Prisma.EpsNullableScalarRelationFilter, Prisma.epsWhereInput> | null;
    condiciones?: Prisma.Condicion_del_predioListRelationFilter;
};
export type actividad_del_predioOrderByWithRelationInput = {
    id_acPredio?: Prisma.SortOrder;
    nombre_acPredio?: Prisma.SortOrderInput | Prisma.SortOrder;
    id_eps?: Prisma.SortOrderInput | Prisma.SortOrder;
    eps?: Prisma.epsOrderByWithRelationInput;
    condiciones?: Prisma.condicion_del_predioOrderByRelationAggregateInput;
};
export type actividad_del_predioWhereUniqueInput = Prisma.AtLeast<{
    id_acPredio?: number;
    AND?: Prisma.actividad_del_predioWhereInput | Prisma.actividad_del_predioWhereInput[];
    OR?: Prisma.actividad_del_predioWhereInput[];
    NOT?: Prisma.actividad_del_predioWhereInput | Prisma.actividad_del_predioWhereInput[];
    nombre_acPredio?: Prisma.StringNullableFilter<"actividad_del_predio"> | string | null;
    id_eps?: Prisma.IntNullableFilter<"actividad_del_predio"> | number | null;
    eps?: Prisma.XOR<Prisma.EpsNullableScalarRelationFilter, Prisma.epsWhereInput> | null;
    condiciones?: Prisma.Condicion_del_predioListRelationFilter;
}, "id_acPredio">;
export type actividad_del_predioOrderByWithAggregationInput = {
    id_acPredio?: Prisma.SortOrder;
    nombre_acPredio?: Prisma.SortOrderInput | Prisma.SortOrder;
    id_eps?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.actividad_del_predioCountOrderByAggregateInput;
    _avg?: Prisma.actividad_del_predioAvgOrderByAggregateInput;
    _max?: Prisma.actividad_del_predioMaxOrderByAggregateInput;
    _min?: Prisma.actividad_del_predioMinOrderByAggregateInput;
    _sum?: Prisma.actividad_del_predioSumOrderByAggregateInput;
};
export type actividad_del_predioScalarWhereWithAggregatesInput = {
    AND?: Prisma.actividad_del_predioScalarWhereWithAggregatesInput | Prisma.actividad_del_predioScalarWhereWithAggregatesInput[];
    OR?: Prisma.actividad_del_predioScalarWhereWithAggregatesInput[];
    NOT?: Prisma.actividad_del_predioScalarWhereWithAggregatesInput | Prisma.actividad_del_predioScalarWhereWithAggregatesInput[];
    id_acPredio?: Prisma.IntWithAggregatesFilter<"actividad_del_predio"> | number;
    nombre_acPredio?: Prisma.StringNullableWithAggregatesFilter<"actividad_del_predio"> | string | null;
    id_eps?: Prisma.IntNullableWithAggregatesFilter<"actividad_del_predio"> | number | null;
};
export type actividad_del_predioCreateInput = {
    nombre_acPredio?: string | null;
    eps?: Prisma.epsCreateNestedOneWithoutActividadDelPrediosInput;
    condiciones?: Prisma.condicion_del_predioCreateNestedManyWithoutActividadInput;
};
export type actividad_del_predioUncheckedCreateInput = {
    id_acPredio?: number;
    nombre_acPredio?: string | null;
    id_eps?: number | null;
    condiciones?: Prisma.condicion_del_predioUncheckedCreateNestedManyWithoutActividadInput;
};
export type actividad_del_predioUpdateInput = {
    nombre_acPredio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    eps?: Prisma.epsUpdateOneWithoutActividadDelPrediosNestedInput;
    condiciones?: Prisma.condicion_del_predioUpdateManyWithoutActividadNestedInput;
};
export type actividad_del_predioUncheckedUpdateInput = {
    id_acPredio?: Prisma.IntFieldUpdateOperationsInput | number;
    nombre_acPredio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    condiciones?: Prisma.condicion_del_predioUncheckedUpdateManyWithoutActividadNestedInput;
};
export type actividad_del_predioCreateManyInput = {
    id_acPredio?: number;
    nombre_acPredio?: string | null;
    id_eps?: number | null;
};
export type actividad_del_predioUpdateManyMutationInput = {
    nombre_acPredio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type actividad_del_predioUncheckedUpdateManyInput = {
    id_acPredio?: Prisma.IntFieldUpdateOperationsInput | number;
    nombre_acPredio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type Actividad_del_predioListRelationFilter = {
    every?: Prisma.actividad_del_predioWhereInput;
    some?: Prisma.actividad_del_predioWhereInput;
    none?: Prisma.actividad_del_predioWhereInput;
};
export type actividad_del_predioOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type actividad_del_predioCountOrderByAggregateInput = {
    id_acPredio?: Prisma.SortOrder;
    nombre_acPredio?: Prisma.SortOrder;
    id_eps?: Prisma.SortOrder;
};
export type actividad_del_predioAvgOrderByAggregateInput = {
    id_acPredio?: Prisma.SortOrder;
    id_eps?: Prisma.SortOrder;
};
export type actividad_del_predioMaxOrderByAggregateInput = {
    id_acPredio?: Prisma.SortOrder;
    nombre_acPredio?: Prisma.SortOrder;
    id_eps?: Prisma.SortOrder;
};
export type actividad_del_predioMinOrderByAggregateInput = {
    id_acPredio?: Prisma.SortOrder;
    nombre_acPredio?: Prisma.SortOrder;
    id_eps?: Prisma.SortOrder;
};
export type actividad_del_predioSumOrderByAggregateInput = {
    id_acPredio?: Prisma.SortOrder;
    id_eps?: Prisma.SortOrder;
};
export type Actividad_del_predioNullableScalarRelationFilter = {
    is?: Prisma.actividad_del_predioWhereInput | null;
    isNot?: Prisma.actividad_del_predioWhereInput | null;
};
export type actividad_del_predioCreateNestedManyWithoutEpsInput = {
    create?: Prisma.XOR<Prisma.actividad_del_predioCreateWithoutEpsInput, Prisma.actividad_del_predioUncheckedCreateWithoutEpsInput> | Prisma.actividad_del_predioCreateWithoutEpsInput[] | Prisma.actividad_del_predioUncheckedCreateWithoutEpsInput[];
    connectOrCreate?: Prisma.actividad_del_predioCreateOrConnectWithoutEpsInput | Prisma.actividad_del_predioCreateOrConnectWithoutEpsInput[];
    createMany?: Prisma.actividad_del_predioCreateManyEpsInputEnvelope;
    connect?: Prisma.actividad_del_predioWhereUniqueInput | Prisma.actividad_del_predioWhereUniqueInput[];
};
export type actividad_del_predioUncheckedCreateNestedManyWithoutEpsInput = {
    create?: Prisma.XOR<Prisma.actividad_del_predioCreateWithoutEpsInput, Prisma.actividad_del_predioUncheckedCreateWithoutEpsInput> | Prisma.actividad_del_predioCreateWithoutEpsInput[] | Prisma.actividad_del_predioUncheckedCreateWithoutEpsInput[];
    connectOrCreate?: Prisma.actividad_del_predioCreateOrConnectWithoutEpsInput | Prisma.actividad_del_predioCreateOrConnectWithoutEpsInput[];
    createMany?: Prisma.actividad_del_predioCreateManyEpsInputEnvelope;
    connect?: Prisma.actividad_del_predioWhereUniqueInput | Prisma.actividad_del_predioWhereUniqueInput[];
};
export type actividad_del_predioUpdateManyWithoutEpsNestedInput = {
    create?: Prisma.XOR<Prisma.actividad_del_predioCreateWithoutEpsInput, Prisma.actividad_del_predioUncheckedCreateWithoutEpsInput> | Prisma.actividad_del_predioCreateWithoutEpsInput[] | Prisma.actividad_del_predioUncheckedCreateWithoutEpsInput[];
    connectOrCreate?: Prisma.actividad_del_predioCreateOrConnectWithoutEpsInput | Prisma.actividad_del_predioCreateOrConnectWithoutEpsInput[];
    upsert?: Prisma.actividad_del_predioUpsertWithWhereUniqueWithoutEpsInput | Prisma.actividad_del_predioUpsertWithWhereUniqueWithoutEpsInput[];
    createMany?: Prisma.actividad_del_predioCreateManyEpsInputEnvelope;
    set?: Prisma.actividad_del_predioWhereUniqueInput | Prisma.actividad_del_predioWhereUniqueInput[];
    disconnect?: Prisma.actividad_del_predioWhereUniqueInput | Prisma.actividad_del_predioWhereUniqueInput[];
    delete?: Prisma.actividad_del_predioWhereUniqueInput | Prisma.actividad_del_predioWhereUniqueInput[];
    connect?: Prisma.actividad_del_predioWhereUniqueInput | Prisma.actividad_del_predioWhereUniqueInput[];
    update?: Prisma.actividad_del_predioUpdateWithWhereUniqueWithoutEpsInput | Prisma.actividad_del_predioUpdateWithWhereUniqueWithoutEpsInput[];
    updateMany?: Prisma.actividad_del_predioUpdateManyWithWhereWithoutEpsInput | Prisma.actividad_del_predioUpdateManyWithWhereWithoutEpsInput[];
    deleteMany?: Prisma.actividad_del_predioScalarWhereInput | Prisma.actividad_del_predioScalarWhereInput[];
};
export type actividad_del_predioUncheckedUpdateManyWithoutEpsNestedInput = {
    create?: Prisma.XOR<Prisma.actividad_del_predioCreateWithoutEpsInput, Prisma.actividad_del_predioUncheckedCreateWithoutEpsInput> | Prisma.actividad_del_predioCreateWithoutEpsInput[] | Prisma.actividad_del_predioUncheckedCreateWithoutEpsInput[];
    connectOrCreate?: Prisma.actividad_del_predioCreateOrConnectWithoutEpsInput | Prisma.actividad_del_predioCreateOrConnectWithoutEpsInput[];
    upsert?: Prisma.actividad_del_predioUpsertWithWhereUniqueWithoutEpsInput | Prisma.actividad_del_predioUpsertWithWhereUniqueWithoutEpsInput[];
    createMany?: Prisma.actividad_del_predioCreateManyEpsInputEnvelope;
    set?: Prisma.actividad_del_predioWhereUniqueInput | Prisma.actividad_del_predioWhereUniqueInput[];
    disconnect?: Prisma.actividad_del_predioWhereUniqueInput | Prisma.actividad_del_predioWhereUniqueInput[];
    delete?: Prisma.actividad_del_predioWhereUniqueInput | Prisma.actividad_del_predioWhereUniqueInput[];
    connect?: Prisma.actividad_del_predioWhereUniqueInput | Prisma.actividad_del_predioWhereUniqueInput[];
    update?: Prisma.actividad_del_predioUpdateWithWhereUniqueWithoutEpsInput | Prisma.actividad_del_predioUpdateWithWhereUniqueWithoutEpsInput[];
    updateMany?: Prisma.actividad_del_predioUpdateManyWithWhereWithoutEpsInput | Prisma.actividad_del_predioUpdateManyWithWhereWithoutEpsInput[];
    deleteMany?: Prisma.actividad_del_predioScalarWhereInput | Prisma.actividad_del_predioScalarWhereInput[];
};
export type actividad_del_predioCreateNestedOneWithoutCondicionesInput = {
    create?: Prisma.XOR<Prisma.actividad_del_predioCreateWithoutCondicionesInput, Prisma.actividad_del_predioUncheckedCreateWithoutCondicionesInput>;
    connectOrCreate?: Prisma.actividad_del_predioCreateOrConnectWithoutCondicionesInput;
    connect?: Prisma.actividad_del_predioWhereUniqueInput;
};
export type actividad_del_predioUpdateOneWithoutCondicionesNestedInput = {
    create?: Prisma.XOR<Prisma.actividad_del_predioCreateWithoutCondicionesInput, Prisma.actividad_del_predioUncheckedCreateWithoutCondicionesInput>;
    connectOrCreate?: Prisma.actividad_del_predioCreateOrConnectWithoutCondicionesInput;
    upsert?: Prisma.actividad_del_predioUpsertWithoutCondicionesInput;
    disconnect?: Prisma.actividad_del_predioWhereInput | boolean;
    delete?: Prisma.actividad_del_predioWhereInput | boolean;
    connect?: Prisma.actividad_del_predioWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.actividad_del_predioUpdateToOneWithWhereWithoutCondicionesInput, Prisma.actividad_del_predioUpdateWithoutCondicionesInput>, Prisma.actividad_del_predioUncheckedUpdateWithoutCondicionesInput>;
};
export type actividad_del_predioCreateWithoutEpsInput = {
    nombre_acPredio?: string | null;
    condiciones?: Prisma.condicion_del_predioCreateNestedManyWithoutActividadInput;
};
export type actividad_del_predioUncheckedCreateWithoutEpsInput = {
    id_acPredio?: number;
    nombre_acPredio?: string | null;
    condiciones?: Prisma.condicion_del_predioUncheckedCreateNestedManyWithoutActividadInput;
};
export type actividad_del_predioCreateOrConnectWithoutEpsInput = {
    where: Prisma.actividad_del_predioWhereUniqueInput;
    create: Prisma.XOR<Prisma.actividad_del_predioCreateWithoutEpsInput, Prisma.actividad_del_predioUncheckedCreateWithoutEpsInput>;
};
export type actividad_del_predioCreateManyEpsInputEnvelope = {
    data: Prisma.actividad_del_predioCreateManyEpsInput | Prisma.actividad_del_predioCreateManyEpsInput[];
    skipDuplicates?: boolean;
};
export type actividad_del_predioUpsertWithWhereUniqueWithoutEpsInput = {
    where: Prisma.actividad_del_predioWhereUniqueInput;
    update: Prisma.XOR<Prisma.actividad_del_predioUpdateWithoutEpsInput, Prisma.actividad_del_predioUncheckedUpdateWithoutEpsInput>;
    create: Prisma.XOR<Prisma.actividad_del_predioCreateWithoutEpsInput, Prisma.actividad_del_predioUncheckedCreateWithoutEpsInput>;
};
export type actividad_del_predioUpdateWithWhereUniqueWithoutEpsInput = {
    where: Prisma.actividad_del_predioWhereUniqueInput;
    data: Prisma.XOR<Prisma.actividad_del_predioUpdateWithoutEpsInput, Prisma.actividad_del_predioUncheckedUpdateWithoutEpsInput>;
};
export type actividad_del_predioUpdateManyWithWhereWithoutEpsInput = {
    where: Prisma.actividad_del_predioScalarWhereInput;
    data: Prisma.XOR<Prisma.actividad_del_predioUpdateManyMutationInput, Prisma.actividad_del_predioUncheckedUpdateManyWithoutEpsInput>;
};
export type actividad_del_predioScalarWhereInput = {
    AND?: Prisma.actividad_del_predioScalarWhereInput | Prisma.actividad_del_predioScalarWhereInput[];
    OR?: Prisma.actividad_del_predioScalarWhereInput[];
    NOT?: Prisma.actividad_del_predioScalarWhereInput | Prisma.actividad_del_predioScalarWhereInput[];
    id_acPredio?: Prisma.IntFilter<"actividad_del_predio"> | number;
    nombre_acPredio?: Prisma.StringNullableFilter<"actividad_del_predio"> | string | null;
    id_eps?: Prisma.IntNullableFilter<"actividad_del_predio"> | number | null;
};
export type actividad_del_predioCreateWithoutCondicionesInput = {
    nombre_acPredio?: string | null;
    eps?: Prisma.epsCreateNestedOneWithoutActividadDelPrediosInput;
};
export type actividad_del_predioUncheckedCreateWithoutCondicionesInput = {
    id_acPredio?: number;
    nombre_acPredio?: string | null;
    id_eps?: number | null;
};
export type actividad_del_predioCreateOrConnectWithoutCondicionesInput = {
    where: Prisma.actividad_del_predioWhereUniqueInput;
    create: Prisma.XOR<Prisma.actividad_del_predioCreateWithoutCondicionesInput, Prisma.actividad_del_predioUncheckedCreateWithoutCondicionesInput>;
};
export type actividad_del_predioUpsertWithoutCondicionesInput = {
    update: Prisma.XOR<Prisma.actividad_del_predioUpdateWithoutCondicionesInput, Prisma.actividad_del_predioUncheckedUpdateWithoutCondicionesInput>;
    create: Prisma.XOR<Prisma.actividad_del_predioCreateWithoutCondicionesInput, Prisma.actividad_del_predioUncheckedCreateWithoutCondicionesInput>;
    where?: Prisma.actividad_del_predioWhereInput;
};
export type actividad_del_predioUpdateToOneWithWhereWithoutCondicionesInput = {
    where?: Prisma.actividad_del_predioWhereInput;
    data: Prisma.XOR<Prisma.actividad_del_predioUpdateWithoutCondicionesInput, Prisma.actividad_del_predioUncheckedUpdateWithoutCondicionesInput>;
};
export type actividad_del_predioUpdateWithoutCondicionesInput = {
    nombre_acPredio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    eps?: Prisma.epsUpdateOneWithoutActividadDelPrediosNestedInput;
};
export type actividad_del_predioUncheckedUpdateWithoutCondicionesInput = {
    id_acPredio?: Prisma.IntFieldUpdateOperationsInput | number;
    nombre_acPredio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type actividad_del_predioCreateManyEpsInput = {
    id_acPredio?: number;
    nombre_acPredio?: string | null;
};
export type actividad_del_predioUpdateWithoutEpsInput = {
    nombre_acPredio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    condiciones?: Prisma.condicion_del_predioUpdateManyWithoutActividadNestedInput;
};
export type actividad_del_predioUncheckedUpdateWithoutEpsInput = {
    id_acPredio?: Prisma.IntFieldUpdateOperationsInput | number;
    nombre_acPredio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    condiciones?: Prisma.condicion_del_predioUncheckedUpdateManyWithoutActividadNestedInput;
};
export type actividad_del_predioUncheckedUpdateManyWithoutEpsInput = {
    id_acPredio?: Prisma.IntFieldUpdateOperationsInput | number;
    nombre_acPredio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
/**
 * Count Type Actividad_del_predioCountOutputType
 */
export type Actividad_del_predioCountOutputType = {
    condiciones: number;
};
export type Actividad_del_predioCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    condiciones?: boolean | Actividad_del_predioCountOutputTypeCountCondicionesArgs;
};
/**
 * Actividad_del_predioCountOutputType without action
 */
export type Actividad_del_predioCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Actividad_del_predioCountOutputType
     */
    select?: Prisma.Actividad_del_predioCountOutputTypeSelect<ExtArgs> | null;
};
/**
 * Actividad_del_predioCountOutputType without action
 */
export type Actividad_del_predioCountOutputTypeCountCondicionesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.condicion_del_predioWhereInput;
};
export type actividad_del_predioSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id_acPredio?: boolean;
    nombre_acPredio?: boolean;
    id_eps?: boolean;
    eps?: boolean | Prisma.actividad_del_predio$epsArgs<ExtArgs>;
    condiciones?: boolean | Prisma.actividad_del_predio$condicionesArgs<ExtArgs>;
    _count?: boolean | Prisma.Actividad_del_predioCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["actividad_del_predio"]>;
export type actividad_del_predioSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id_acPredio?: boolean;
    nombre_acPredio?: boolean;
    id_eps?: boolean;
    eps?: boolean | Prisma.actividad_del_predio$epsArgs<ExtArgs>;
}, ExtArgs["result"]["actividad_del_predio"]>;
export type actividad_del_predioSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id_acPredio?: boolean;
    nombre_acPredio?: boolean;
    id_eps?: boolean;
    eps?: boolean | Prisma.actividad_del_predio$epsArgs<ExtArgs>;
}, ExtArgs["result"]["actividad_del_predio"]>;
export type actividad_del_predioSelectScalar = {
    id_acPredio?: boolean;
    nombre_acPredio?: boolean;
    id_eps?: boolean;
};
export type actividad_del_predioOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id_acPredio" | "nombre_acPredio" | "id_eps", ExtArgs["result"]["actividad_del_predio"]>;
export type actividad_del_predioInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    eps?: boolean | Prisma.actividad_del_predio$epsArgs<ExtArgs>;
    condiciones?: boolean | Prisma.actividad_del_predio$condicionesArgs<ExtArgs>;
    _count?: boolean | Prisma.Actividad_del_predioCountOutputTypeDefaultArgs<ExtArgs>;
};
export type actividad_del_predioIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    eps?: boolean | Prisma.actividad_del_predio$epsArgs<ExtArgs>;
};
export type actividad_del_predioIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    eps?: boolean | Prisma.actividad_del_predio$epsArgs<ExtArgs>;
};
export type $actividad_del_predioPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "actividad_del_predio";
    objects: {
        eps: Prisma.$epsPayload<ExtArgs> | null;
        condiciones: Prisma.$condicion_del_predioPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id_acPredio: number;
        nombre_acPredio: string | null;
        id_eps: number | null;
    }, ExtArgs["result"]["actividad_del_predio"]>;
    composites: {};
};
export type actividad_del_predioGetPayload<S extends boolean | null | undefined | actividad_del_predioDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$actividad_del_predioPayload, S>;
export type actividad_del_predioCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<actividad_del_predioFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: Actividad_del_predioCountAggregateInputType | true;
};
export interface actividad_del_predioDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['actividad_del_predio'];
        meta: {
            name: 'actividad_del_predio';
        };
    };
    /**
     * Find zero or one Actividad_del_predio that matches the filter.
     * @param {actividad_del_predioFindUniqueArgs} args - Arguments to find a Actividad_del_predio
     * @example
     * // Get one Actividad_del_predio
     * const actividad_del_predio = await prisma.actividad_del_predio.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends actividad_del_predioFindUniqueArgs>(args: Prisma.SelectSubset<T, actividad_del_predioFindUniqueArgs<ExtArgs>>): Prisma.Prisma__actividad_del_predioClient<runtime.Types.Result.GetResult<Prisma.$actividad_del_predioPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one Actividad_del_predio that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {actividad_del_predioFindUniqueOrThrowArgs} args - Arguments to find a Actividad_del_predio
     * @example
     * // Get one Actividad_del_predio
     * const actividad_del_predio = await prisma.actividad_del_predio.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends actividad_del_predioFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, actividad_del_predioFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__actividad_del_predioClient<runtime.Types.Result.GetResult<Prisma.$actividad_del_predioPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Actividad_del_predio that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {actividad_del_predioFindFirstArgs} args - Arguments to find a Actividad_del_predio
     * @example
     * // Get one Actividad_del_predio
     * const actividad_del_predio = await prisma.actividad_del_predio.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends actividad_del_predioFindFirstArgs>(args?: Prisma.SelectSubset<T, actividad_del_predioFindFirstArgs<ExtArgs>>): Prisma.Prisma__actividad_del_predioClient<runtime.Types.Result.GetResult<Prisma.$actividad_del_predioPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Actividad_del_predio that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {actividad_del_predioFindFirstOrThrowArgs} args - Arguments to find a Actividad_del_predio
     * @example
     * // Get one Actividad_del_predio
     * const actividad_del_predio = await prisma.actividad_del_predio.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends actividad_del_predioFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, actividad_del_predioFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__actividad_del_predioClient<runtime.Types.Result.GetResult<Prisma.$actividad_del_predioPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more Actividad_del_predios that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {actividad_del_predioFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Actividad_del_predios
     * const actividad_del_predios = await prisma.actividad_del_predio.findMany()
     *
     * // Get first 10 Actividad_del_predios
     * const actividad_del_predios = await prisma.actividad_del_predio.findMany({ take: 10 })
     *
     * // Only select the `id_acPredio`
     * const actividad_del_predioWithId_acPredioOnly = await prisma.actividad_del_predio.findMany({ select: { id_acPredio: true } })
     *
     */
    findMany<T extends actividad_del_predioFindManyArgs>(args?: Prisma.SelectSubset<T, actividad_del_predioFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$actividad_del_predioPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a Actividad_del_predio.
     * @param {actividad_del_predioCreateArgs} args - Arguments to create a Actividad_del_predio.
     * @example
     * // Create one Actividad_del_predio
     * const Actividad_del_predio = await prisma.actividad_del_predio.create({
     *   data: {
     *     // ... data to create a Actividad_del_predio
     *   }
     * })
     *
     */
    create<T extends actividad_del_predioCreateArgs>(args: Prisma.SelectSubset<T, actividad_del_predioCreateArgs<ExtArgs>>): Prisma.Prisma__actividad_del_predioClient<runtime.Types.Result.GetResult<Prisma.$actividad_del_predioPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many Actividad_del_predios.
     * @param {actividad_del_predioCreateManyArgs} args - Arguments to create many Actividad_del_predios.
     * @example
     * // Create many Actividad_del_predios
     * const actividad_del_predio = await prisma.actividad_del_predio.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends actividad_del_predioCreateManyArgs>(args?: Prisma.SelectSubset<T, actividad_del_predioCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create many Actividad_del_predios and returns the data saved in the database.
     * @param {actividad_del_predioCreateManyAndReturnArgs} args - Arguments to create many Actividad_del_predios.
     * @example
     * // Create many Actividad_del_predios
     * const actividad_del_predio = await prisma.actividad_del_predio.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many Actividad_del_predios and only return the `id_acPredio`
     * const actividad_del_predioWithId_acPredioOnly = await prisma.actividad_del_predio.createManyAndReturn({
     *   select: { id_acPredio: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends actividad_del_predioCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, actividad_del_predioCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$actividad_del_predioPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    /**
     * Delete a Actividad_del_predio.
     * @param {actividad_del_predioDeleteArgs} args - Arguments to delete one Actividad_del_predio.
     * @example
     * // Delete one Actividad_del_predio
     * const Actividad_del_predio = await prisma.actividad_del_predio.delete({
     *   where: {
     *     // ... filter to delete one Actividad_del_predio
     *   }
     * })
     *
     */
    delete<T extends actividad_del_predioDeleteArgs>(args: Prisma.SelectSubset<T, actividad_del_predioDeleteArgs<ExtArgs>>): Prisma.Prisma__actividad_del_predioClient<runtime.Types.Result.GetResult<Prisma.$actividad_del_predioPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one Actividad_del_predio.
     * @param {actividad_del_predioUpdateArgs} args - Arguments to update one Actividad_del_predio.
     * @example
     * // Update one Actividad_del_predio
     * const actividad_del_predio = await prisma.actividad_del_predio.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends actividad_del_predioUpdateArgs>(args: Prisma.SelectSubset<T, actividad_del_predioUpdateArgs<ExtArgs>>): Prisma.Prisma__actividad_del_predioClient<runtime.Types.Result.GetResult<Prisma.$actividad_del_predioPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more Actividad_del_predios.
     * @param {actividad_del_predioDeleteManyArgs} args - Arguments to filter Actividad_del_predios to delete.
     * @example
     * // Delete a few Actividad_del_predios
     * const { count } = await prisma.actividad_del_predio.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends actividad_del_predioDeleteManyArgs>(args?: Prisma.SelectSubset<T, actividad_del_predioDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Actividad_del_predios.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {actividad_del_predioUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Actividad_del_predios
     * const actividad_del_predio = await prisma.actividad_del_predio.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends actividad_del_predioUpdateManyArgs>(args: Prisma.SelectSubset<T, actividad_del_predioUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Actividad_del_predios and returns the data updated in the database.
     * @param {actividad_del_predioUpdateManyAndReturnArgs} args - Arguments to update many Actividad_del_predios.
     * @example
     * // Update many Actividad_del_predios
     * const actividad_del_predio = await prisma.actividad_del_predio.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more Actividad_del_predios and only return the `id_acPredio`
     * const actividad_del_predioWithId_acPredioOnly = await prisma.actividad_del_predio.updateManyAndReturn({
     *   select: { id_acPredio: true },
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
    updateManyAndReturn<T extends actividad_del_predioUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, actividad_del_predioUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$actividad_del_predioPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    /**
     * Create or update one Actividad_del_predio.
     * @param {actividad_del_predioUpsertArgs} args - Arguments to update or create a Actividad_del_predio.
     * @example
     * // Update or create a Actividad_del_predio
     * const actividad_del_predio = await prisma.actividad_del_predio.upsert({
     *   create: {
     *     // ... data to create a Actividad_del_predio
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Actividad_del_predio we want to update
     *   }
     * })
     */
    upsert<T extends actividad_del_predioUpsertArgs>(args: Prisma.SelectSubset<T, actividad_del_predioUpsertArgs<ExtArgs>>): Prisma.Prisma__actividad_del_predioClient<runtime.Types.Result.GetResult<Prisma.$actividad_del_predioPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of Actividad_del_predios.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {actividad_del_predioCountArgs} args - Arguments to filter Actividad_del_predios to count.
     * @example
     * // Count the number of Actividad_del_predios
     * const count = await prisma.actividad_del_predio.count({
     *   where: {
     *     // ... the filter for the Actividad_del_predios we want to count
     *   }
     * })
    **/
    count<T extends actividad_del_predioCountArgs>(args?: Prisma.Subset<T, actividad_del_predioCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], Actividad_del_predioCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a Actividad_del_predio.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Actividad_del_predioAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends Actividad_del_predioAggregateArgs>(args: Prisma.Subset<T, Actividad_del_predioAggregateArgs>): Prisma.PrismaPromise<GetActividad_del_predioAggregateType<T>>;
    /**
     * Group by Actividad_del_predio.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {actividad_del_predioGroupByArgs} args - Group by arguments.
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
    groupBy<T extends actividad_del_predioGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: actividad_del_predioGroupByArgs['orderBy'];
    } : {
        orderBy?: actividad_del_predioGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, actividad_del_predioGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetActividad_del_predioGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the actividad_del_predio model
     */
    readonly fields: actividad_del_predioFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for actividad_del_predio.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__actividad_del_predioClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    eps<T extends Prisma.actividad_del_predio$epsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.actividad_del_predio$epsArgs<ExtArgs>>): Prisma.Prisma__epsClient<runtime.Types.Result.GetResult<Prisma.$epsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    condiciones<T extends Prisma.actividad_del_predio$condicionesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.actividad_del_predio$condicionesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$condicion_del_predioPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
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
 * Fields of the actividad_del_predio model
 */
export interface actividad_del_predioFieldRefs {
    readonly id_acPredio: Prisma.FieldRef<"actividad_del_predio", 'Int'>;
    readonly nombre_acPredio: Prisma.FieldRef<"actividad_del_predio", 'String'>;
    readonly id_eps: Prisma.FieldRef<"actividad_del_predio", 'Int'>;
}
/**
 * actividad_del_predio findUnique
 */
export type actividad_del_predioFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which actividad_del_predio to fetch.
     */
    where: Prisma.actividad_del_predioWhereUniqueInput;
};
/**
 * actividad_del_predio findUniqueOrThrow
 */
export type actividad_del_predioFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which actividad_del_predio to fetch.
     */
    where: Prisma.actividad_del_predioWhereUniqueInput;
};
/**
 * actividad_del_predio findFirst
 */
export type actividad_del_predioFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which actividad_del_predio to fetch.
     */
    where?: Prisma.actividad_del_predioWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of actividad_del_predios to fetch.
     */
    orderBy?: Prisma.actividad_del_predioOrderByWithRelationInput | Prisma.actividad_del_predioOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for actividad_del_predios.
     */
    cursor?: Prisma.actividad_del_predioWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` actividad_del_predios from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` actividad_del_predios.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of actividad_del_predios.
     */
    distinct?: Prisma.Actividad_del_predioScalarFieldEnum | Prisma.Actividad_del_predioScalarFieldEnum[];
};
/**
 * actividad_del_predio findFirstOrThrow
 */
export type actividad_del_predioFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which actividad_del_predio to fetch.
     */
    where?: Prisma.actividad_del_predioWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of actividad_del_predios to fetch.
     */
    orderBy?: Prisma.actividad_del_predioOrderByWithRelationInput | Prisma.actividad_del_predioOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for actividad_del_predios.
     */
    cursor?: Prisma.actividad_del_predioWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` actividad_del_predios from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` actividad_del_predios.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of actividad_del_predios.
     */
    distinct?: Prisma.Actividad_del_predioScalarFieldEnum | Prisma.Actividad_del_predioScalarFieldEnum[];
};
/**
 * actividad_del_predio findMany
 */
export type actividad_del_predioFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which actividad_del_predios to fetch.
     */
    where?: Prisma.actividad_del_predioWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of actividad_del_predios to fetch.
     */
    orderBy?: Prisma.actividad_del_predioOrderByWithRelationInput | Prisma.actividad_del_predioOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing actividad_del_predios.
     */
    cursor?: Prisma.actividad_del_predioWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` actividad_del_predios from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` actividad_del_predios.
     */
    skip?: number;
    distinct?: Prisma.Actividad_del_predioScalarFieldEnum | Prisma.Actividad_del_predioScalarFieldEnum[];
};
/**
 * actividad_del_predio create
 */
export type actividad_del_predioCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to create a actividad_del_predio.
     */
    data?: Prisma.XOR<Prisma.actividad_del_predioCreateInput, Prisma.actividad_del_predioUncheckedCreateInput>;
};
/**
 * actividad_del_predio createMany
 */
export type actividad_del_predioCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many actividad_del_predios.
     */
    data: Prisma.actividad_del_predioCreateManyInput | Prisma.actividad_del_predioCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * actividad_del_predio createManyAndReturn
 */
export type actividad_del_predioCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the actividad_del_predio
     */
    select?: Prisma.actividad_del_predioSelectCreateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the actividad_del_predio
     */
    omit?: Prisma.actividad_del_predioOmit<ExtArgs> | null;
    /**
     * The data used to create many actividad_del_predios.
     */
    data: Prisma.actividad_del_predioCreateManyInput | Prisma.actividad_del_predioCreateManyInput[];
    skipDuplicates?: boolean;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.actividad_del_predioIncludeCreateManyAndReturn<ExtArgs> | null;
};
/**
 * actividad_del_predio update
 */
export type actividad_del_predioUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to update a actividad_del_predio.
     */
    data: Prisma.XOR<Prisma.actividad_del_predioUpdateInput, Prisma.actividad_del_predioUncheckedUpdateInput>;
    /**
     * Choose, which actividad_del_predio to update.
     */
    where: Prisma.actividad_del_predioWhereUniqueInput;
};
/**
 * actividad_del_predio updateMany
 */
export type actividad_del_predioUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update actividad_del_predios.
     */
    data: Prisma.XOR<Prisma.actividad_del_predioUpdateManyMutationInput, Prisma.actividad_del_predioUncheckedUpdateManyInput>;
    /**
     * Filter which actividad_del_predios to update
     */
    where?: Prisma.actividad_del_predioWhereInput;
    /**
     * Limit how many actividad_del_predios to update.
     */
    limit?: number;
};
/**
 * actividad_del_predio updateManyAndReturn
 */
export type actividad_del_predioUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the actividad_del_predio
     */
    select?: Prisma.actividad_del_predioSelectUpdateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the actividad_del_predio
     */
    omit?: Prisma.actividad_del_predioOmit<ExtArgs> | null;
    /**
     * The data used to update actividad_del_predios.
     */
    data: Prisma.XOR<Prisma.actividad_del_predioUpdateManyMutationInput, Prisma.actividad_del_predioUncheckedUpdateManyInput>;
    /**
     * Filter which actividad_del_predios to update
     */
    where?: Prisma.actividad_del_predioWhereInput;
    /**
     * Limit how many actividad_del_predios to update.
     */
    limit?: number;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.actividad_del_predioIncludeUpdateManyAndReturn<ExtArgs> | null;
};
/**
 * actividad_del_predio upsert
 */
export type actividad_del_predioUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The filter to search for the actividad_del_predio to update in case it exists.
     */
    where: Prisma.actividad_del_predioWhereUniqueInput;
    /**
     * In case the actividad_del_predio found by the `where` argument doesn't exist, create a new actividad_del_predio with this data.
     */
    create: Prisma.XOR<Prisma.actividad_del_predioCreateInput, Prisma.actividad_del_predioUncheckedCreateInput>;
    /**
     * In case the actividad_del_predio was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.actividad_del_predioUpdateInput, Prisma.actividad_del_predioUncheckedUpdateInput>;
};
/**
 * actividad_del_predio delete
 */
export type actividad_del_predioDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter which actividad_del_predio to delete.
     */
    where: Prisma.actividad_del_predioWhereUniqueInput;
};
/**
 * actividad_del_predio deleteMany
 */
export type actividad_del_predioDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which actividad_del_predios to delete
     */
    where?: Prisma.actividad_del_predioWhereInput;
    /**
     * Limit how many actividad_del_predios to delete.
     */
    limit?: number;
};
/**
 * actividad_del_predio.eps
 */
export type actividad_del_predio$epsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * actividad_del_predio.condiciones
 */
export type actividad_del_predio$condicionesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * actividad_del_predio without action
 */
export type actividad_del_predioDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
};
export {};
//# sourceMappingURL=actividad_del_predio.d.ts.map