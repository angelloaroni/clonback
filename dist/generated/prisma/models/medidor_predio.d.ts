import type * as runtime from "@prisma/client/runtime/library";
import type * as Prisma from "../internal/prismaNamespace.js";
/**
 * Model medidor_predio
 *
 */
export type medidor_predioModel = runtime.Types.Result.DefaultSelection<Prisma.$medidor_predioPayload>;
export type AggregateMedidor_predio = {
    _count: Medidor_predioCountAggregateOutputType | null;
    _avg: Medidor_predioAvgAggregateOutputType | null;
    _sum: Medidor_predioSumAggregateOutputType | null;
    _min: Medidor_predioMinAggregateOutputType | null;
    _max: Medidor_predioMaxAggregateOutputType | null;
};
export type Medidor_predioAvgAggregateOutputType = {
    id_medidor_predio: number | null;
    id_condicion_predio: number | null;
    lectura_medidor: runtime.Decimal | null;
    id_eps: number | null;
};
export type Medidor_predioSumAggregateOutputType = {
    id_medidor_predio: number | null;
    id_condicion_predio: number | null;
    lectura_medidor: runtime.Decimal | null;
    id_eps: number | null;
};
export type Medidor_predioMinAggregateOutputType = {
    id_medidor_predio: number | null;
    id_condicion_predio: number | null;
    numero_medidor: string | null;
    lectura_medidor: runtime.Decimal | null;
    evidencia_medidor: string | null;
    id_eps: number | null;
};
export type Medidor_predioMaxAggregateOutputType = {
    id_medidor_predio: number | null;
    id_condicion_predio: number | null;
    numero_medidor: string | null;
    lectura_medidor: runtime.Decimal | null;
    evidencia_medidor: string | null;
    id_eps: number | null;
};
export type Medidor_predioCountAggregateOutputType = {
    id_medidor_predio: number;
    id_condicion_predio: number;
    numero_medidor: number;
    lectura_medidor: number;
    evidencia_medidor: number;
    id_eps: number;
    _all: number;
};
export type Medidor_predioAvgAggregateInputType = {
    id_medidor_predio?: true;
    id_condicion_predio?: true;
    lectura_medidor?: true;
    id_eps?: true;
};
export type Medidor_predioSumAggregateInputType = {
    id_medidor_predio?: true;
    id_condicion_predio?: true;
    lectura_medidor?: true;
    id_eps?: true;
};
export type Medidor_predioMinAggregateInputType = {
    id_medidor_predio?: true;
    id_condicion_predio?: true;
    numero_medidor?: true;
    lectura_medidor?: true;
    evidencia_medidor?: true;
    id_eps?: true;
};
export type Medidor_predioMaxAggregateInputType = {
    id_medidor_predio?: true;
    id_condicion_predio?: true;
    numero_medidor?: true;
    lectura_medidor?: true;
    evidencia_medidor?: true;
    id_eps?: true;
};
export type Medidor_predioCountAggregateInputType = {
    id_medidor_predio?: true;
    id_condicion_predio?: true;
    numero_medidor?: true;
    lectura_medidor?: true;
    evidencia_medidor?: true;
    id_eps?: true;
    _all?: true;
};
export type Medidor_predioAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which medidor_predio to aggregate.
     */
    where?: Prisma.medidor_predioWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of medidor_predios to fetch.
     */
    orderBy?: Prisma.medidor_predioOrderByWithRelationInput | Prisma.medidor_predioOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.medidor_predioWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` medidor_predios from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` medidor_predios.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned medidor_predios
    **/
    _count?: true | Medidor_predioCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
    **/
    _avg?: Medidor_predioAvgAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
    **/
    _sum?: Medidor_predioSumAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: Medidor_predioMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: Medidor_predioMaxAggregateInputType;
};
export type GetMedidor_predioAggregateType<T extends Medidor_predioAggregateArgs> = {
    [P in keyof T & keyof AggregateMedidor_predio]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateMedidor_predio[P]> : Prisma.GetScalarType<T[P], AggregateMedidor_predio[P]>;
};
export type medidor_predioGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.medidor_predioWhereInput;
    orderBy?: Prisma.medidor_predioOrderByWithAggregationInput | Prisma.medidor_predioOrderByWithAggregationInput[];
    by: Prisma.Medidor_predioScalarFieldEnum[] | Prisma.Medidor_predioScalarFieldEnum;
    having?: Prisma.medidor_predioScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: Medidor_predioCountAggregateInputType | true;
    _avg?: Medidor_predioAvgAggregateInputType;
    _sum?: Medidor_predioSumAggregateInputType;
    _min?: Medidor_predioMinAggregateInputType;
    _max?: Medidor_predioMaxAggregateInputType;
};
export type Medidor_predioGroupByOutputType = {
    id_medidor_predio: number;
    id_condicion_predio: number | null;
    numero_medidor: string | null;
    lectura_medidor: runtime.Decimal | null;
    evidencia_medidor: string | null;
    id_eps: number | null;
    _count: Medidor_predioCountAggregateOutputType | null;
    _avg: Medidor_predioAvgAggregateOutputType | null;
    _sum: Medidor_predioSumAggregateOutputType | null;
    _min: Medidor_predioMinAggregateOutputType | null;
    _max: Medidor_predioMaxAggregateOutputType | null;
};
type GetMedidor_predioGroupByPayload<T extends medidor_predioGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<Medidor_predioGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof Medidor_predioGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], Medidor_predioGroupByOutputType[P]> : Prisma.GetScalarType<T[P], Medidor_predioGroupByOutputType[P]>;
}>>;
export type medidor_predioWhereInput = {
    AND?: Prisma.medidor_predioWhereInput | Prisma.medidor_predioWhereInput[];
    OR?: Prisma.medidor_predioWhereInput[];
    NOT?: Prisma.medidor_predioWhereInput | Prisma.medidor_predioWhereInput[];
    id_medidor_predio?: Prisma.IntFilter<"medidor_predio"> | number;
    id_condicion_predio?: Prisma.IntNullableFilter<"medidor_predio"> | number | null;
    numero_medidor?: Prisma.StringNullableFilter<"medidor_predio"> | string | null;
    lectura_medidor?: Prisma.DecimalNullableFilter<"medidor_predio"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    evidencia_medidor?: Prisma.StringNullableFilter<"medidor_predio"> | string | null;
    id_eps?: Prisma.IntNullableFilter<"medidor_predio"> | number | null;
    condicion?: Prisma.XOR<Prisma.Condicion_del_predioNullableScalarRelationFilter, Prisma.condicion_del_predioWhereInput> | null;
    eps?: Prisma.XOR<Prisma.EpsNullableScalarRelationFilter, Prisma.epsWhereInput> | null;
};
export type medidor_predioOrderByWithRelationInput = {
    id_medidor_predio?: Prisma.SortOrder;
    id_condicion_predio?: Prisma.SortOrderInput | Prisma.SortOrder;
    numero_medidor?: Prisma.SortOrderInput | Prisma.SortOrder;
    lectura_medidor?: Prisma.SortOrderInput | Prisma.SortOrder;
    evidencia_medidor?: Prisma.SortOrderInput | Prisma.SortOrder;
    id_eps?: Prisma.SortOrderInput | Prisma.SortOrder;
    condicion?: Prisma.condicion_del_predioOrderByWithRelationInput;
    eps?: Prisma.epsOrderByWithRelationInput;
};
export type medidor_predioWhereUniqueInput = Prisma.AtLeast<{
    id_medidor_predio?: number;
    AND?: Prisma.medidor_predioWhereInput | Prisma.medidor_predioWhereInput[];
    OR?: Prisma.medidor_predioWhereInput[];
    NOT?: Prisma.medidor_predioWhereInput | Prisma.medidor_predioWhereInput[];
    id_condicion_predio?: Prisma.IntNullableFilter<"medidor_predio"> | number | null;
    numero_medidor?: Prisma.StringNullableFilter<"medidor_predio"> | string | null;
    lectura_medidor?: Prisma.DecimalNullableFilter<"medidor_predio"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    evidencia_medidor?: Prisma.StringNullableFilter<"medidor_predio"> | string | null;
    id_eps?: Prisma.IntNullableFilter<"medidor_predio"> | number | null;
    condicion?: Prisma.XOR<Prisma.Condicion_del_predioNullableScalarRelationFilter, Prisma.condicion_del_predioWhereInput> | null;
    eps?: Prisma.XOR<Prisma.EpsNullableScalarRelationFilter, Prisma.epsWhereInput> | null;
}, "id_medidor_predio">;
export type medidor_predioOrderByWithAggregationInput = {
    id_medidor_predio?: Prisma.SortOrder;
    id_condicion_predio?: Prisma.SortOrderInput | Prisma.SortOrder;
    numero_medidor?: Prisma.SortOrderInput | Prisma.SortOrder;
    lectura_medidor?: Prisma.SortOrderInput | Prisma.SortOrder;
    evidencia_medidor?: Prisma.SortOrderInput | Prisma.SortOrder;
    id_eps?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.medidor_predioCountOrderByAggregateInput;
    _avg?: Prisma.medidor_predioAvgOrderByAggregateInput;
    _max?: Prisma.medidor_predioMaxOrderByAggregateInput;
    _min?: Prisma.medidor_predioMinOrderByAggregateInput;
    _sum?: Prisma.medidor_predioSumOrderByAggregateInput;
};
export type medidor_predioScalarWhereWithAggregatesInput = {
    AND?: Prisma.medidor_predioScalarWhereWithAggregatesInput | Prisma.medidor_predioScalarWhereWithAggregatesInput[];
    OR?: Prisma.medidor_predioScalarWhereWithAggregatesInput[];
    NOT?: Prisma.medidor_predioScalarWhereWithAggregatesInput | Prisma.medidor_predioScalarWhereWithAggregatesInput[];
    id_medidor_predio?: Prisma.IntWithAggregatesFilter<"medidor_predio"> | number;
    id_condicion_predio?: Prisma.IntNullableWithAggregatesFilter<"medidor_predio"> | number | null;
    numero_medidor?: Prisma.StringNullableWithAggregatesFilter<"medidor_predio"> | string | null;
    lectura_medidor?: Prisma.DecimalNullableWithAggregatesFilter<"medidor_predio"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    evidencia_medidor?: Prisma.StringNullableWithAggregatesFilter<"medidor_predio"> | string | null;
    id_eps?: Prisma.IntNullableWithAggregatesFilter<"medidor_predio"> | number | null;
};
export type medidor_predioCreateInput = {
    numero_medidor?: string | null;
    lectura_medidor?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    evidencia_medidor?: string | null;
    condicion?: Prisma.condicion_del_predioCreateNestedOneWithoutMedidoresInput;
    eps?: Prisma.epsCreateNestedOneWithoutMedidorPrediosInput;
};
export type medidor_predioUncheckedCreateInput = {
    id_medidor_predio?: number;
    id_condicion_predio?: number | null;
    numero_medidor?: string | null;
    lectura_medidor?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    evidencia_medidor?: string | null;
    id_eps?: number | null;
};
export type medidor_predioUpdateInput = {
    numero_medidor?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lectura_medidor?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    evidencia_medidor?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    condicion?: Prisma.condicion_del_predioUpdateOneWithoutMedidoresNestedInput;
    eps?: Prisma.epsUpdateOneWithoutMedidorPrediosNestedInput;
};
export type medidor_predioUncheckedUpdateInput = {
    id_medidor_predio?: Prisma.IntFieldUpdateOperationsInput | number;
    id_condicion_predio?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    numero_medidor?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lectura_medidor?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    evidencia_medidor?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type medidor_predioCreateManyInput = {
    id_medidor_predio?: number;
    id_condicion_predio?: number | null;
    numero_medidor?: string | null;
    lectura_medidor?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    evidencia_medidor?: string | null;
    id_eps?: number | null;
};
export type medidor_predioUpdateManyMutationInput = {
    numero_medidor?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lectura_medidor?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    evidencia_medidor?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type medidor_predioUncheckedUpdateManyInput = {
    id_medidor_predio?: Prisma.IntFieldUpdateOperationsInput | number;
    id_condicion_predio?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    numero_medidor?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lectura_medidor?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    evidencia_medidor?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type Medidor_predioListRelationFilter = {
    every?: Prisma.medidor_predioWhereInput;
    some?: Prisma.medidor_predioWhereInput;
    none?: Prisma.medidor_predioWhereInput;
};
export type medidor_predioOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type medidor_predioCountOrderByAggregateInput = {
    id_medidor_predio?: Prisma.SortOrder;
    id_condicion_predio?: Prisma.SortOrder;
    numero_medidor?: Prisma.SortOrder;
    lectura_medidor?: Prisma.SortOrder;
    evidencia_medidor?: Prisma.SortOrder;
    id_eps?: Prisma.SortOrder;
};
export type medidor_predioAvgOrderByAggregateInput = {
    id_medidor_predio?: Prisma.SortOrder;
    id_condicion_predio?: Prisma.SortOrder;
    lectura_medidor?: Prisma.SortOrder;
    id_eps?: Prisma.SortOrder;
};
export type medidor_predioMaxOrderByAggregateInput = {
    id_medidor_predio?: Prisma.SortOrder;
    id_condicion_predio?: Prisma.SortOrder;
    numero_medidor?: Prisma.SortOrder;
    lectura_medidor?: Prisma.SortOrder;
    evidencia_medidor?: Prisma.SortOrder;
    id_eps?: Prisma.SortOrder;
};
export type medidor_predioMinOrderByAggregateInput = {
    id_medidor_predio?: Prisma.SortOrder;
    id_condicion_predio?: Prisma.SortOrder;
    numero_medidor?: Prisma.SortOrder;
    lectura_medidor?: Prisma.SortOrder;
    evidencia_medidor?: Prisma.SortOrder;
    id_eps?: Prisma.SortOrder;
};
export type medidor_predioSumOrderByAggregateInput = {
    id_medidor_predio?: Prisma.SortOrder;
    id_condicion_predio?: Prisma.SortOrder;
    lectura_medidor?: Prisma.SortOrder;
    id_eps?: Prisma.SortOrder;
};
export type medidor_predioCreateNestedManyWithoutEpsInput = {
    create?: Prisma.XOR<Prisma.medidor_predioCreateWithoutEpsInput, Prisma.medidor_predioUncheckedCreateWithoutEpsInput> | Prisma.medidor_predioCreateWithoutEpsInput[] | Prisma.medidor_predioUncheckedCreateWithoutEpsInput[];
    connectOrCreate?: Prisma.medidor_predioCreateOrConnectWithoutEpsInput | Prisma.medidor_predioCreateOrConnectWithoutEpsInput[];
    createMany?: Prisma.medidor_predioCreateManyEpsInputEnvelope;
    connect?: Prisma.medidor_predioWhereUniqueInput | Prisma.medidor_predioWhereUniqueInput[];
};
export type medidor_predioUncheckedCreateNestedManyWithoutEpsInput = {
    create?: Prisma.XOR<Prisma.medidor_predioCreateWithoutEpsInput, Prisma.medidor_predioUncheckedCreateWithoutEpsInput> | Prisma.medidor_predioCreateWithoutEpsInput[] | Prisma.medidor_predioUncheckedCreateWithoutEpsInput[];
    connectOrCreate?: Prisma.medidor_predioCreateOrConnectWithoutEpsInput | Prisma.medidor_predioCreateOrConnectWithoutEpsInput[];
    createMany?: Prisma.medidor_predioCreateManyEpsInputEnvelope;
    connect?: Prisma.medidor_predioWhereUniqueInput | Prisma.medidor_predioWhereUniqueInput[];
};
export type medidor_predioUpdateManyWithoutEpsNestedInput = {
    create?: Prisma.XOR<Prisma.medidor_predioCreateWithoutEpsInput, Prisma.medidor_predioUncheckedCreateWithoutEpsInput> | Prisma.medidor_predioCreateWithoutEpsInput[] | Prisma.medidor_predioUncheckedCreateWithoutEpsInput[];
    connectOrCreate?: Prisma.medidor_predioCreateOrConnectWithoutEpsInput | Prisma.medidor_predioCreateOrConnectWithoutEpsInput[];
    upsert?: Prisma.medidor_predioUpsertWithWhereUniqueWithoutEpsInput | Prisma.medidor_predioUpsertWithWhereUniqueWithoutEpsInput[];
    createMany?: Prisma.medidor_predioCreateManyEpsInputEnvelope;
    set?: Prisma.medidor_predioWhereUniqueInput | Prisma.medidor_predioWhereUniqueInput[];
    disconnect?: Prisma.medidor_predioWhereUniqueInput | Prisma.medidor_predioWhereUniqueInput[];
    delete?: Prisma.medidor_predioWhereUniqueInput | Prisma.medidor_predioWhereUniqueInput[];
    connect?: Prisma.medidor_predioWhereUniqueInput | Prisma.medidor_predioWhereUniqueInput[];
    update?: Prisma.medidor_predioUpdateWithWhereUniqueWithoutEpsInput | Prisma.medidor_predioUpdateWithWhereUniqueWithoutEpsInput[];
    updateMany?: Prisma.medidor_predioUpdateManyWithWhereWithoutEpsInput | Prisma.medidor_predioUpdateManyWithWhereWithoutEpsInput[];
    deleteMany?: Prisma.medidor_predioScalarWhereInput | Prisma.medidor_predioScalarWhereInput[];
};
export type medidor_predioUncheckedUpdateManyWithoutEpsNestedInput = {
    create?: Prisma.XOR<Prisma.medidor_predioCreateWithoutEpsInput, Prisma.medidor_predioUncheckedCreateWithoutEpsInput> | Prisma.medidor_predioCreateWithoutEpsInput[] | Prisma.medidor_predioUncheckedCreateWithoutEpsInput[];
    connectOrCreate?: Prisma.medidor_predioCreateOrConnectWithoutEpsInput | Prisma.medidor_predioCreateOrConnectWithoutEpsInput[];
    upsert?: Prisma.medidor_predioUpsertWithWhereUniqueWithoutEpsInput | Prisma.medidor_predioUpsertWithWhereUniqueWithoutEpsInput[];
    createMany?: Prisma.medidor_predioCreateManyEpsInputEnvelope;
    set?: Prisma.medidor_predioWhereUniqueInput | Prisma.medidor_predioWhereUniqueInput[];
    disconnect?: Prisma.medidor_predioWhereUniqueInput | Prisma.medidor_predioWhereUniqueInput[];
    delete?: Prisma.medidor_predioWhereUniqueInput | Prisma.medidor_predioWhereUniqueInput[];
    connect?: Prisma.medidor_predioWhereUniqueInput | Prisma.medidor_predioWhereUniqueInput[];
    update?: Prisma.medidor_predioUpdateWithWhereUniqueWithoutEpsInput | Prisma.medidor_predioUpdateWithWhereUniqueWithoutEpsInput[];
    updateMany?: Prisma.medidor_predioUpdateManyWithWhereWithoutEpsInput | Prisma.medidor_predioUpdateManyWithWhereWithoutEpsInput[];
    deleteMany?: Prisma.medidor_predioScalarWhereInput | Prisma.medidor_predioScalarWhereInput[];
};
export type medidor_predioCreateNestedManyWithoutCondicionInput = {
    create?: Prisma.XOR<Prisma.medidor_predioCreateWithoutCondicionInput, Prisma.medidor_predioUncheckedCreateWithoutCondicionInput> | Prisma.medidor_predioCreateWithoutCondicionInput[] | Prisma.medidor_predioUncheckedCreateWithoutCondicionInput[];
    connectOrCreate?: Prisma.medidor_predioCreateOrConnectWithoutCondicionInput | Prisma.medidor_predioCreateOrConnectWithoutCondicionInput[];
    createMany?: Prisma.medidor_predioCreateManyCondicionInputEnvelope;
    connect?: Prisma.medidor_predioWhereUniqueInput | Prisma.medidor_predioWhereUniqueInput[];
};
export type medidor_predioUncheckedCreateNestedManyWithoutCondicionInput = {
    create?: Prisma.XOR<Prisma.medidor_predioCreateWithoutCondicionInput, Prisma.medidor_predioUncheckedCreateWithoutCondicionInput> | Prisma.medidor_predioCreateWithoutCondicionInput[] | Prisma.medidor_predioUncheckedCreateWithoutCondicionInput[];
    connectOrCreate?: Prisma.medidor_predioCreateOrConnectWithoutCondicionInput | Prisma.medidor_predioCreateOrConnectWithoutCondicionInput[];
    createMany?: Prisma.medidor_predioCreateManyCondicionInputEnvelope;
    connect?: Prisma.medidor_predioWhereUniqueInput | Prisma.medidor_predioWhereUniqueInput[];
};
export type medidor_predioUpdateManyWithoutCondicionNestedInput = {
    create?: Prisma.XOR<Prisma.medidor_predioCreateWithoutCondicionInput, Prisma.medidor_predioUncheckedCreateWithoutCondicionInput> | Prisma.medidor_predioCreateWithoutCondicionInput[] | Prisma.medidor_predioUncheckedCreateWithoutCondicionInput[];
    connectOrCreate?: Prisma.medidor_predioCreateOrConnectWithoutCondicionInput | Prisma.medidor_predioCreateOrConnectWithoutCondicionInput[];
    upsert?: Prisma.medidor_predioUpsertWithWhereUniqueWithoutCondicionInput | Prisma.medidor_predioUpsertWithWhereUniqueWithoutCondicionInput[];
    createMany?: Prisma.medidor_predioCreateManyCondicionInputEnvelope;
    set?: Prisma.medidor_predioWhereUniqueInput | Prisma.medidor_predioWhereUniqueInput[];
    disconnect?: Prisma.medidor_predioWhereUniqueInput | Prisma.medidor_predioWhereUniqueInput[];
    delete?: Prisma.medidor_predioWhereUniqueInput | Prisma.medidor_predioWhereUniqueInput[];
    connect?: Prisma.medidor_predioWhereUniqueInput | Prisma.medidor_predioWhereUniqueInput[];
    update?: Prisma.medidor_predioUpdateWithWhereUniqueWithoutCondicionInput | Prisma.medidor_predioUpdateWithWhereUniqueWithoutCondicionInput[];
    updateMany?: Prisma.medidor_predioUpdateManyWithWhereWithoutCondicionInput | Prisma.medidor_predioUpdateManyWithWhereWithoutCondicionInput[];
    deleteMany?: Prisma.medidor_predioScalarWhereInput | Prisma.medidor_predioScalarWhereInput[];
};
export type medidor_predioUncheckedUpdateManyWithoutCondicionNestedInput = {
    create?: Prisma.XOR<Prisma.medidor_predioCreateWithoutCondicionInput, Prisma.medidor_predioUncheckedCreateWithoutCondicionInput> | Prisma.medidor_predioCreateWithoutCondicionInput[] | Prisma.medidor_predioUncheckedCreateWithoutCondicionInput[];
    connectOrCreate?: Prisma.medidor_predioCreateOrConnectWithoutCondicionInput | Prisma.medidor_predioCreateOrConnectWithoutCondicionInput[];
    upsert?: Prisma.medidor_predioUpsertWithWhereUniqueWithoutCondicionInput | Prisma.medidor_predioUpsertWithWhereUniqueWithoutCondicionInput[];
    createMany?: Prisma.medidor_predioCreateManyCondicionInputEnvelope;
    set?: Prisma.medidor_predioWhereUniqueInput | Prisma.medidor_predioWhereUniqueInput[];
    disconnect?: Prisma.medidor_predioWhereUniqueInput | Prisma.medidor_predioWhereUniqueInput[];
    delete?: Prisma.medidor_predioWhereUniqueInput | Prisma.medidor_predioWhereUniqueInput[];
    connect?: Prisma.medidor_predioWhereUniqueInput | Prisma.medidor_predioWhereUniqueInput[];
    update?: Prisma.medidor_predioUpdateWithWhereUniqueWithoutCondicionInput | Prisma.medidor_predioUpdateWithWhereUniqueWithoutCondicionInput[];
    updateMany?: Prisma.medidor_predioUpdateManyWithWhereWithoutCondicionInput | Prisma.medidor_predioUpdateManyWithWhereWithoutCondicionInput[];
    deleteMany?: Prisma.medidor_predioScalarWhereInput | Prisma.medidor_predioScalarWhereInput[];
};
export type medidor_predioCreateWithoutEpsInput = {
    numero_medidor?: string | null;
    lectura_medidor?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    evidencia_medidor?: string | null;
    condicion?: Prisma.condicion_del_predioCreateNestedOneWithoutMedidoresInput;
};
export type medidor_predioUncheckedCreateWithoutEpsInput = {
    id_medidor_predio?: number;
    id_condicion_predio?: number | null;
    numero_medidor?: string | null;
    lectura_medidor?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    evidencia_medidor?: string | null;
};
export type medidor_predioCreateOrConnectWithoutEpsInput = {
    where: Prisma.medidor_predioWhereUniqueInput;
    create: Prisma.XOR<Prisma.medidor_predioCreateWithoutEpsInput, Prisma.medidor_predioUncheckedCreateWithoutEpsInput>;
};
export type medidor_predioCreateManyEpsInputEnvelope = {
    data: Prisma.medidor_predioCreateManyEpsInput | Prisma.medidor_predioCreateManyEpsInput[];
    skipDuplicates?: boolean;
};
export type medidor_predioUpsertWithWhereUniqueWithoutEpsInput = {
    where: Prisma.medidor_predioWhereUniqueInput;
    update: Prisma.XOR<Prisma.medidor_predioUpdateWithoutEpsInput, Prisma.medidor_predioUncheckedUpdateWithoutEpsInput>;
    create: Prisma.XOR<Prisma.medidor_predioCreateWithoutEpsInput, Prisma.medidor_predioUncheckedCreateWithoutEpsInput>;
};
export type medidor_predioUpdateWithWhereUniqueWithoutEpsInput = {
    where: Prisma.medidor_predioWhereUniqueInput;
    data: Prisma.XOR<Prisma.medidor_predioUpdateWithoutEpsInput, Prisma.medidor_predioUncheckedUpdateWithoutEpsInput>;
};
export type medidor_predioUpdateManyWithWhereWithoutEpsInput = {
    where: Prisma.medidor_predioScalarWhereInput;
    data: Prisma.XOR<Prisma.medidor_predioUpdateManyMutationInput, Prisma.medidor_predioUncheckedUpdateManyWithoutEpsInput>;
};
export type medidor_predioScalarWhereInput = {
    AND?: Prisma.medidor_predioScalarWhereInput | Prisma.medidor_predioScalarWhereInput[];
    OR?: Prisma.medidor_predioScalarWhereInput[];
    NOT?: Prisma.medidor_predioScalarWhereInput | Prisma.medidor_predioScalarWhereInput[];
    id_medidor_predio?: Prisma.IntFilter<"medidor_predio"> | number;
    id_condicion_predio?: Prisma.IntNullableFilter<"medidor_predio"> | number | null;
    numero_medidor?: Prisma.StringNullableFilter<"medidor_predio"> | string | null;
    lectura_medidor?: Prisma.DecimalNullableFilter<"medidor_predio"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    evidencia_medidor?: Prisma.StringNullableFilter<"medidor_predio"> | string | null;
    id_eps?: Prisma.IntNullableFilter<"medidor_predio"> | number | null;
};
export type medidor_predioCreateWithoutCondicionInput = {
    numero_medidor?: string | null;
    lectura_medidor?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    evidencia_medidor?: string | null;
    eps?: Prisma.epsCreateNestedOneWithoutMedidorPrediosInput;
};
export type medidor_predioUncheckedCreateWithoutCondicionInput = {
    id_medidor_predio?: number;
    numero_medidor?: string | null;
    lectura_medidor?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    evidencia_medidor?: string | null;
    id_eps?: number | null;
};
export type medidor_predioCreateOrConnectWithoutCondicionInput = {
    where: Prisma.medidor_predioWhereUniqueInput;
    create: Prisma.XOR<Prisma.medidor_predioCreateWithoutCondicionInput, Prisma.medidor_predioUncheckedCreateWithoutCondicionInput>;
};
export type medidor_predioCreateManyCondicionInputEnvelope = {
    data: Prisma.medidor_predioCreateManyCondicionInput | Prisma.medidor_predioCreateManyCondicionInput[];
    skipDuplicates?: boolean;
};
export type medidor_predioUpsertWithWhereUniqueWithoutCondicionInput = {
    where: Prisma.medidor_predioWhereUniqueInput;
    update: Prisma.XOR<Prisma.medidor_predioUpdateWithoutCondicionInput, Prisma.medidor_predioUncheckedUpdateWithoutCondicionInput>;
    create: Prisma.XOR<Prisma.medidor_predioCreateWithoutCondicionInput, Prisma.medidor_predioUncheckedCreateWithoutCondicionInput>;
};
export type medidor_predioUpdateWithWhereUniqueWithoutCondicionInput = {
    where: Prisma.medidor_predioWhereUniqueInput;
    data: Prisma.XOR<Prisma.medidor_predioUpdateWithoutCondicionInput, Prisma.medidor_predioUncheckedUpdateWithoutCondicionInput>;
};
export type medidor_predioUpdateManyWithWhereWithoutCondicionInput = {
    where: Prisma.medidor_predioScalarWhereInput;
    data: Prisma.XOR<Prisma.medidor_predioUpdateManyMutationInput, Prisma.medidor_predioUncheckedUpdateManyWithoutCondicionInput>;
};
export type medidor_predioCreateManyEpsInput = {
    id_medidor_predio?: number;
    id_condicion_predio?: number | null;
    numero_medidor?: string | null;
    lectura_medidor?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    evidencia_medidor?: string | null;
};
export type medidor_predioUpdateWithoutEpsInput = {
    numero_medidor?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lectura_medidor?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    evidencia_medidor?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    condicion?: Prisma.condicion_del_predioUpdateOneWithoutMedidoresNestedInput;
};
export type medidor_predioUncheckedUpdateWithoutEpsInput = {
    id_medidor_predio?: Prisma.IntFieldUpdateOperationsInput | number;
    id_condicion_predio?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    numero_medidor?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lectura_medidor?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    evidencia_medidor?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type medidor_predioUncheckedUpdateManyWithoutEpsInput = {
    id_medidor_predio?: Prisma.IntFieldUpdateOperationsInput | number;
    id_condicion_predio?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    numero_medidor?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lectura_medidor?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    evidencia_medidor?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type medidor_predioCreateManyCondicionInput = {
    id_medidor_predio?: number;
    numero_medidor?: string | null;
    lectura_medidor?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    evidencia_medidor?: string | null;
    id_eps?: number | null;
};
export type medidor_predioUpdateWithoutCondicionInput = {
    numero_medidor?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lectura_medidor?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    evidencia_medidor?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    eps?: Prisma.epsUpdateOneWithoutMedidorPrediosNestedInput;
};
export type medidor_predioUncheckedUpdateWithoutCondicionInput = {
    id_medidor_predio?: Prisma.IntFieldUpdateOperationsInput | number;
    numero_medidor?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lectura_medidor?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    evidencia_medidor?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type medidor_predioUncheckedUpdateManyWithoutCondicionInput = {
    id_medidor_predio?: Prisma.IntFieldUpdateOperationsInput | number;
    numero_medidor?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lectura_medidor?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    evidencia_medidor?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type medidor_predioSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id_medidor_predio?: boolean;
    id_condicion_predio?: boolean;
    numero_medidor?: boolean;
    lectura_medidor?: boolean;
    evidencia_medidor?: boolean;
    id_eps?: boolean;
    condicion?: boolean | Prisma.medidor_predio$condicionArgs<ExtArgs>;
    eps?: boolean | Prisma.medidor_predio$epsArgs<ExtArgs>;
}, ExtArgs["result"]["medidor_predio"]>;
export type medidor_predioSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id_medidor_predio?: boolean;
    id_condicion_predio?: boolean;
    numero_medidor?: boolean;
    lectura_medidor?: boolean;
    evidencia_medidor?: boolean;
    id_eps?: boolean;
    condicion?: boolean | Prisma.medidor_predio$condicionArgs<ExtArgs>;
    eps?: boolean | Prisma.medidor_predio$epsArgs<ExtArgs>;
}, ExtArgs["result"]["medidor_predio"]>;
export type medidor_predioSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id_medidor_predio?: boolean;
    id_condicion_predio?: boolean;
    numero_medidor?: boolean;
    lectura_medidor?: boolean;
    evidencia_medidor?: boolean;
    id_eps?: boolean;
    condicion?: boolean | Prisma.medidor_predio$condicionArgs<ExtArgs>;
    eps?: boolean | Prisma.medidor_predio$epsArgs<ExtArgs>;
}, ExtArgs["result"]["medidor_predio"]>;
export type medidor_predioSelectScalar = {
    id_medidor_predio?: boolean;
    id_condicion_predio?: boolean;
    numero_medidor?: boolean;
    lectura_medidor?: boolean;
    evidencia_medidor?: boolean;
    id_eps?: boolean;
};
export type medidor_predioOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id_medidor_predio" | "id_condicion_predio" | "numero_medidor" | "lectura_medidor" | "evidencia_medidor" | "id_eps", ExtArgs["result"]["medidor_predio"]>;
export type medidor_predioInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    condicion?: boolean | Prisma.medidor_predio$condicionArgs<ExtArgs>;
    eps?: boolean | Prisma.medidor_predio$epsArgs<ExtArgs>;
};
export type medidor_predioIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    condicion?: boolean | Prisma.medidor_predio$condicionArgs<ExtArgs>;
    eps?: boolean | Prisma.medidor_predio$epsArgs<ExtArgs>;
};
export type medidor_predioIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    condicion?: boolean | Prisma.medidor_predio$condicionArgs<ExtArgs>;
    eps?: boolean | Prisma.medidor_predio$epsArgs<ExtArgs>;
};
export type $medidor_predioPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "medidor_predio";
    objects: {
        condicion: Prisma.$condicion_del_predioPayload<ExtArgs> | null;
        eps: Prisma.$epsPayload<ExtArgs> | null;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id_medidor_predio: number;
        id_condicion_predio: number | null;
        numero_medidor: string | null;
        lectura_medidor: runtime.Decimal | null;
        evidencia_medidor: string | null;
        id_eps: number | null;
    }, ExtArgs["result"]["medidor_predio"]>;
    composites: {};
};
export type medidor_predioGetPayload<S extends boolean | null | undefined | medidor_predioDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$medidor_predioPayload, S>;
export type medidor_predioCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<medidor_predioFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: Medidor_predioCountAggregateInputType | true;
};
export interface medidor_predioDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['medidor_predio'];
        meta: {
            name: 'medidor_predio';
        };
    };
    /**
     * Find zero or one Medidor_predio that matches the filter.
     * @param {medidor_predioFindUniqueArgs} args - Arguments to find a Medidor_predio
     * @example
     * // Get one Medidor_predio
     * const medidor_predio = await prisma.medidor_predio.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends medidor_predioFindUniqueArgs>(args: Prisma.SelectSubset<T, medidor_predioFindUniqueArgs<ExtArgs>>): Prisma.Prisma__medidor_predioClient<runtime.Types.Result.GetResult<Prisma.$medidor_predioPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one Medidor_predio that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {medidor_predioFindUniqueOrThrowArgs} args - Arguments to find a Medidor_predio
     * @example
     * // Get one Medidor_predio
     * const medidor_predio = await prisma.medidor_predio.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends medidor_predioFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, medidor_predioFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__medidor_predioClient<runtime.Types.Result.GetResult<Prisma.$medidor_predioPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Medidor_predio that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {medidor_predioFindFirstArgs} args - Arguments to find a Medidor_predio
     * @example
     * // Get one Medidor_predio
     * const medidor_predio = await prisma.medidor_predio.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends medidor_predioFindFirstArgs>(args?: Prisma.SelectSubset<T, medidor_predioFindFirstArgs<ExtArgs>>): Prisma.Prisma__medidor_predioClient<runtime.Types.Result.GetResult<Prisma.$medidor_predioPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Medidor_predio that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {medidor_predioFindFirstOrThrowArgs} args - Arguments to find a Medidor_predio
     * @example
     * // Get one Medidor_predio
     * const medidor_predio = await prisma.medidor_predio.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends medidor_predioFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, medidor_predioFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__medidor_predioClient<runtime.Types.Result.GetResult<Prisma.$medidor_predioPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more Medidor_predios that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {medidor_predioFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Medidor_predios
     * const medidor_predios = await prisma.medidor_predio.findMany()
     *
     * // Get first 10 Medidor_predios
     * const medidor_predios = await prisma.medidor_predio.findMany({ take: 10 })
     *
     * // Only select the `id_medidor_predio`
     * const medidor_predioWithId_medidor_predioOnly = await prisma.medidor_predio.findMany({ select: { id_medidor_predio: true } })
     *
     */
    findMany<T extends medidor_predioFindManyArgs>(args?: Prisma.SelectSubset<T, medidor_predioFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$medidor_predioPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a Medidor_predio.
     * @param {medidor_predioCreateArgs} args - Arguments to create a Medidor_predio.
     * @example
     * // Create one Medidor_predio
     * const Medidor_predio = await prisma.medidor_predio.create({
     *   data: {
     *     // ... data to create a Medidor_predio
     *   }
     * })
     *
     */
    create<T extends medidor_predioCreateArgs>(args: Prisma.SelectSubset<T, medidor_predioCreateArgs<ExtArgs>>): Prisma.Prisma__medidor_predioClient<runtime.Types.Result.GetResult<Prisma.$medidor_predioPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many Medidor_predios.
     * @param {medidor_predioCreateManyArgs} args - Arguments to create many Medidor_predios.
     * @example
     * // Create many Medidor_predios
     * const medidor_predio = await prisma.medidor_predio.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends medidor_predioCreateManyArgs>(args?: Prisma.SelectSubset<T, medidor_predioCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create many Medidor_predios and returns the data saved in the database.
     * @param {medidor_predioCreateManyAndReturnArgs} args - Arguments to create many Medidor_predios.
     * @example
     * // Create many Medidor_predios
     * const medidor_predio = await prisma.medidor_predio.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many Medidor_predios and only return the `id_medidor_predio`
     * const medidor_predioWithId_medidor_predioOnly = await prisma.medidor_predio.createManyAndReturn({
     *   select: { id_medidor_predio: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends medidor_predioCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, medidor_predioCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$medidor_predioPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    /**
     * Delete a Medidor_predio.
     * @param {medidor_predioDeleteArgs} args - Arguments to delete one Medidor_predio.
     * @example
     * // Delete one Medidor_predio
     * const Medidor_predio = await prisma.medidor_predio.delete({
     *   where: {
     *     // ... filter to delete one Medidor_predio
     *   }
     * })
     *
     */
    delete<T extends medidor_predioDeleteArgs>(args: Prisma.SelectSubset<T, medidor_predioDeleteArgs<ExtArgs>>): Prisma.Prisma__medidor_predioClient<runtime.Types.Result.GetResult<Prisma.$medidor_predioPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one Medidor_predio.
     * @param {medidor_predioUpdateArgs} args - Arguments to update one Medidor_predio.
     * @example
     * // Update one Medidor_predio
     * const medidor_predio = await prisma.medidor_predio.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends medidor_predioUpdateArgs>(args: Prisma.SelectSubset<T, medidor_predioUpdateArgs<ExtArgs>>): Prisma.Prisma__medidor_predioClient<runtime.Types.Result.GetResult<Prisma.$medidor_predioPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more Medidor_predios.
     * @param {medidor_predioDeleteManyArgs} args - Arguments to filter Medidor_predios to delete.
     * @example
     * // Delete a few Medidor_predios
     * const { count } = await prisma.medidor_predio.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends medidor_predioDeleteManyArgs>(args?: Prisma.SelectSubset<T, medidor_predioDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Medidor_predios.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {medidor_predioUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Medidor_predios
     * const medidor_predio = await prisma.medidor_predio.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends medidor_predioUpdateManyArgs>(args: Prisma.SelectSubset<T, medidor_predioUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Medidor_predios and returns the data updated in the database.
     * @param {medidor_predioUpdateManyAndReturnArgs} args - Arguments to update many Medidor_predios.
     * @example
     * // Update many Medidor_predios
     * const medidor_predio = await prisma.medidor_predio.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more Medidor_predios and only return the `id_medidor_predio`
     * const medidor_predioWithId_medidor_predioOnly = await prisma.medidor_predio.updateManyAndReturn({
     *   select: { id_medidor_predio: true },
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
    updateManyAndReturn<T extends medidor_predioUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, medidor_predioUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$medidor_predioPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    /**
     * Create or update one Medidor_predio.
     * @param {medidor_predioUpsertArgs} args - Arguments to update or create a Medidor_predio.
     * @example
     * // Update or create a Medidor_predio
     * const medidor_predio = await prisma.medidor_predio.upsert({
     *   create: {
     *     // ... data to create a Medidor_predio
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Medidor_predio we want to update
     *   }
     * })
     */
    upsert<T extends medidor_predioUpsertArgs>(args: Prisma.SelectSubset<T, medidor_predioUpsertArgs<ExtArgs>>): Prisma.Prisma__medidor_predioClient<runtime.Types.Result.GetResult<Prisma.$medidor_predioPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of Medidor_predios.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {medidor_predioCountArgs} args - Arguments to filter Medidor_predios to count.
     * @example
     * // Count the number of Medidor_predios
     * const count = await prisma.medidor_predio.count({
     *   where: {
     *     // ... the filter for the Medidor_predios we want to count
     *   }
     * })
    **/
    count<T extends medidor_predioCountArgs>(args?: Prisma.Subset<T, medidor_predioCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], Medidor_predioCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a Medidor_predio.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Medidor_predioAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends Medidor_predioAggregateArgs>(args: Prisma.Subset<T, Medidor_predioAggregateArgs>): Prisma.PrismaPromise<GetMedidor_predioAggregateType<T>>;
    /**
     * Group by Medidor_predio.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {medidor_predioGroupByArgs} args - Group by arguments.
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
    groupBy<T extends medidor_predioGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: medidor_predioGroupByArgs['orderBy'];
    } : {
        orderBy?: medidor_predioGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, medidor_predioGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetMedidor_predioGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the medidor_predio model
     */
    readonly fields: medidor_predioFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for medidor_predio.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__medidor_predioClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    condicion<T extends Prisma.medidor_predio$condicionArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.medidor_predio$condicionArgs<ExtArgs>>): Prisma.Prisma__condicion_del_predioClient<runtime.Types.Result.GetResult<Prisma.$condicion_del_predioPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    eps<T extends Prisma.medidor_predio$epsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.medidor_predio$epsArgs<ExtArgs>>): Prisma.Prisma__epsClient<runtime.Types.Result.GetResult<Prisma.$epsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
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
 * Fields of the medidor_predio model
 */
export interface medidor_predioFieldRefs {
    readonly id_medidor_predio: Prisma.FieldRef<"medidor_predio", 'Int'>;
    readonly id_condicion_predio: Prisma.FieldRef<"medidor_predio", 'Int'>;
    readonly numero_medidor: Prisma.FieldRef<"medidor_predio", 'String'>;
    readonly lectura_medidor: Prisma.FieldRef<"medidor_predio", 'Decimal'>;
    readonly evidencia_medidor: Prisma.FieldRef<"medidor_predio", 'String'>;
    readonly id_eps: Prisma.FieldRef<"medidor_predio", 'Int'>;
}
/**
 * medidor_predio findUnique
 */
export type medidor_predioFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which medidor_predio to fetch.
     */
    where: Prisma.medidor_predioWhereUniqueInput;
};
/**
 * medidor_predio findUniqueOrThrow
 */
export type medidor_predioFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which medidor_predio to fetch.
     */
    where: Prisma.medidor_predioWhereUniqueInput;
};
/**
 * medidor_predio findFirst
 */
export type medidor_predioFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which medidor_predio to fetch.
     */
    where?: Prisma.medidor_predioWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of medidor_predios to fetch.
     */
    orderBy?: Prisma.medidor_predioOrderByWithRelationInput | Prisma.medidor_predioOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for medidor_predios.
     */
    cursor?: Prisma.medidor_predioWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` medidor_predios from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` medidor_predios.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of medidor_predios.
     */
    distinct?: Prisma.Medidor_predioScalarFieldEnum | Prisma.Medidor_predioScalarFieldEnum[];
};
/**
 * medidor_predio findFirstOrThrow
 */
export type medidor_predioFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which medidor_predio to fetch.
     */
    where?: Prisma.medidor_predioWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of medidor_predios to fetch.
     */
    orderBy?: Prisma.medidor_predioOrderByWithRelationInput | Prisma.medidor_predioOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for medidor_predios.
     */
    cursor?: Prisma.medidor_predioWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` medidor_predios from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` medidor_predios.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of medidor_predios.
     */
    distinct?: Prisma.Medidor_predioScalarFieldEnum | Prisma.Medidor_predioScalarFieldEnum[];
};
/**
 * medidor_predio findMany
 */
export type medidor_predioFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which medidor_predios to fetch.
     */
    where?: Prisma.medidor_predioWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of medidor_predios to fetch.
     */
    orderBy?: Prisma.medidor_predioOrderByWithRelationInput | Prisma.medidor_predioOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing medidor_predios.
     */
    cursor?: Prisma.medidor_predioWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` medidor_predios from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` medidor_predios.
     */
    skip?: number;
    distinct?: Prisma.Medidor_predioScalarFieldEnum | Prisma.Medidor_predioScalarFieldEnum[];
};
/**
 * medidor_predio create
 */
export type medidor_predioCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to create a medidor_predio.
     */
    data?: Prisma.XOR<Prisma.medidor_predioCreateInput, Prisma.medidor_predioUncheckedCreateInput>;
};
/**
 * medidor_predio createMany
 */
export type medidor_predioCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many medidor_predios.
     */
    data: Prisma.medidor_predioCreateManyInput | Prisma.medidor_predioCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * medidor_predio createManyAndReturn
 */
export type medidor_predioCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the medidor_predio
     */
    select?: Prisma.medidor_predioSelectCreateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the medidor_predio
     */
    omit?: Prisma.medidor_predioOmit<ExtArgs> | null;
    /**
     * The data used to create many medidor_predios.
     */
    data: Prisma.medidor_predioCreateManyInput | Prisma.medidor_predioCreateManyInput[];
    skipDuplicates?: boolean;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.medidor_predioIncludeCreateManyAndReturn<ExtArgs> | null;
};
/**
 * medidor_predio update
 */
export type medidor_predioUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to update a medidor_predio.
     */
    data: Prisma.XOR<Prisma.medidor_predioUpdateInput, Prisma.medidor_predioUncheckedUpdateInput>;
    /**
     * Choose, which medidor_predio to update.
     */
    where: Prisma.medidor_predioWhereUniqueInput;
};
/**
 * medidor_predio updateMany
 */
export type medidor_predioUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update medidor_predios.
     */
    data: Prisma.XOR<Prisma.medidor_predioUpdateManyMutationInput, Prisma.medidor_predioUncheckedUpdateManyInput>;
    /**
     * Filter which medidor_predios to update
     */
    where?: Prisma.medidor_predioWhereInput;
    /**
     * Limit how many medidor_predios to update.
     */
    limit?: number;
};
/**
 * medidor_predio updateManyAndReturn
 */
export type medidor_predioUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the medidor_predio
     */
    select?: Prisma.medidor_predioSelectUpdateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the medidor_predio
     */
    omit?: Prisma.medidor_predioOmit<ExtArgs> | null;
    /**
     * The data used to update medidor_predios.
     */
    data: Prisma.XOR<Prisma.medidor_predioUpdateManyMutationInput, Prisma.medidor_predioUncheckedUpdateManyInput>;
    /**
     * Filter which medidor_predios to update
     */
    where?: Prisma.medidor_predioWhereInput;
    /**
     * Limit how many medidor_predios to update.
     */
    limit?: number;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.medidor_predioIncludeUpdateManyAndReturn<ExtArgs> | null;
};
/**
 * medidor_predio upsert
 */
export type medidor_predioUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The filter to search for the medidor_predio to update in case it exists.
     */
    where: Prisma.medidor_predioWhereUniqueInput;
    /**
     * In case the medidor_predio found by the `where` argument doesn't exist, create a new medidor_predio with this data.
     */
    create: Prisma.XOR<Prisma.medidor_predioCreateInput, Prisma.medidor_predioUncheckedCreateInput>;
    /**
     * In case the medidor_predio was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.medidor_predioUpdateInput, Prisma.medidor_predioUncheckedUpdateInput>;
};
/**
 * medidor_predio delete
 */
export type medidor_predioDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter which medidor_predio to delete.
     */
    where: Prisma.medidor_predioWhereUniqueInput;
};
/**
 * medidor_predio deleteMany
 */
export type medidor_predioDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which medidor_predios to delete
     */
    where?: Prisma.medidor_predioWhereInput;
    /**
     * Limit how many medidor_predios to delete.
     */
    limit?: number;
};
/**
 * medidor_predio.condicion
 */
export type medidor_predio$condicionArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
};
/**
 * medidor_predio.eps
 */
export type medidor_predio$epsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * medidor_predio without action
 */
export type medidor_predioDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
};
export {};
//# sourceMappingURL=medidor_predio.d.ts.map