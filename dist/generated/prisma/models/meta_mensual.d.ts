import type * as runtime from "@prisma/client/runtime/library";
import type * as Prisma from "../internal/prismaNamespace.js";
/**
 * Model meta_mensual
 *
 */
export type meta_mensualModel = runtime.Types.Result.DefaultSelection<Prisma.$meta_mensualPayload>;
export type AggregateMeta_mensual = {
    _count: Meta_mensualCountAggregateOutputType | null;
    _avg: Meta_mensualAvgAggregateOutputType | null;
    _sum: Meta_mensualSumAggregateOutputType | null;
    _min: Meta_mensualMinAggregateOutputType | null;
    _max: Meta_mensualMaxAggregateOutputType | null;
};
export type Meta_mensualAvgAggregateOutputType = {
    id_meta: number | null;
    id_indicador: number | null;
    anio: number | null;
    mes: number | null;
    valor_meta: runtime.Decimal | null;
    rango_tolerancia: runtime.Decimal | null;
};
export type Meta_mensualSumAggregateOutputType = {
    id_meta: number | null;
    id_indicador: number | null;
    anio: number | null;
    mes: number | null;
    valor_meta: runtime.Decimal | null;
    rango_tolerancia: runtime.Decimal | null;
};
export type Meta_mensualMinAggregateOutputType = {
    id_meta: number | null;
    id_indicador: number | null;
    anio: number | null;
    mes: number | null;
    valor_meta: runtime.Decimal | null;
    rango_tolerancia: runtime.Decimal | null;
    fecha_registro: Date | null;
};
export type Meta_mensualMaxAggregateOutputType = {
    id_meta: number | null;
    id_indicador: number | null;
    anio: number | null;
    mes: number | null;
    valor_meta: runtime.Decimal | null;
    rango_tolerancia: runtime.Decimal | null;
    fecha_registro: Date | null;
};
export type Meta_mensualCountAggregateOutputType = {
    id_meta: number;
    id_indicador: number;
    anio: number;
    mes: number;
    valor_meta: number;
    rango_tolerancia: number;
    fecha_registro: number;
    _all: number;
};
export type Meta_mensualAvgAggregateInputType = {
    id_meta?: true;
    id_indicador?: true;
    anio?: true;
    mes?: true;
    valor_meta?: true;
    rango_tolerancia?: true;
};
export type Meta_mensualSumAggregateInputType = {
    id_meta?: true;
    id_indicador?: true;
    anio?: true;
    mes?: true;
    valor_meta?: true;
    rango_tolerancia?: true;
};
export type Meta_mensualMinAggregateInputType = {
    id_meta?: true;
    id_indicador?: true;
    anio?: true;
    mes?: true;
    valor_meta?: true;
    rango_tolerancia?: true;
    fecha_registro?: true;
};
export type Meta_mensualMaxAggregateInputType = {
    id_meta?: true;
    id_indicador?: true;
    anio?: true;
    mes?: true;
    valor_meta?: true;
    rango_tolerancia?: true;
    fecha_registro?: true;
};
export type Meta_mensualCountAggregateInputType = {
    id_meta?: true;
    id_indicador?: true;
    anio?: true;
    mes?: true;
    valor_meta?: true;
    rango_tolerancia?: true;
    fecha_registro?: true;
    _all?: true;
};
export type Meta_mensualAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which meta_mensual to aggregate.
     */
    where?: Prisma.meta_mensualWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of meta_mensuals to fetch.
     */
    orderBy?: Prisma.meta_mensualOrderByWithRelationInput | Prisma.meta_mensualOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.meta_mensualWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` meta_mensuals from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` meta_mensuals.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned meta_mensuals
    **/
    _count?: true | Meta_mensualCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
    **/
    _avg?: Meta_mensualAvgAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
    **/
    _sum?: Meta_mensualSumAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: Meta_mensualMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: Meta_mensualMaxAggregateInputType;
};
export type GetMeta_mensualAggregateType<T extends Meta_mensualAggregateArgs> = {
    [P in keyof T & keyof AggregateMeta_mensual]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateMeta_mensual[P]> : Prisma.GetScalarType<T[P], AggregateMeta_mensual[P]>;
};
export type meta_mensualGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.meta_mensualWhereInput;
    orderBy?: Prisma.meta_mensualOrderByWithAggregationInput | Prisma.meta_mensualOrderByWithAggregationInput[];
    by: Prisma.Meta_mensualScalarFieldEnum[] | Prisma.Meta_mensualScalarFieldEnum;
    having?: Prisma.meta_mensualScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: Meta_mensualCountAggregateInputType | true;
    _avg?: Meta_mensualAvgAggregateInputType;
    _sum?: Meta_mensualSumAggregateInputType;
    _min?: Meta_mensualMinAggregateInputType;
    _max?: Meta_mensualMaxAggregateInputType;
};
export type Meta_mensualGroupByOutputType = {
    id_meta: number;
    id_indicador: number | null;
    anio: number | null;
    mes: number | null;
    valor_meta: runtime.Decimal | null;
    rango_tolerancia: runtime.Decimal | null;
    fecha_registro: Date | null;
    _count: Meta_mensualCountAggregateOutputType | null;
    _avg: Meta_mensualAvgAggregateOutputType | null;
    _sum: Meta_mensualSumAggregateOutputType | null;
    _min: Meta_mensualMinAggregateOutputType | null;
    _max: Meta_mensualMaxAggregateOutputType | null;
};
type GetMeta_mensualGroupByPayload<T extends meta_mensualGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<Meta_mensualGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof Meta_mensualGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], Meta_mensualGroupByOutputType[P]> : Prisma.GetScalarType<T[P], Meta_mensualGroupByOutputType[P]>;
}>>;
export type meta_mensualWhereInput = {
    AND?: Prisma.meta_mensualWhereInput | Prisma.meta_mensualWhereInput[];
    OR?: Prisma.meta_mensualWhereInput[];
    NOT?: Prisma.meta_mensualWhereInput | Prisma.meta_mensualWhereInput[];
    id_meta?: Prisma.IntFilter<"meta_mensual"> | number;
    id_indicador?: Prisma.IntNullableFilter<"meta_mensual"> | number | null;
    anio?: Prisma.IntNullableFilter<"meta_mensual"> | number | null;
    mes?: Prisma.IntNullableFilter<"meta_mensual"> | number | null;
    valor_meta?: Prisma.DecimalNullableFilter<"meta_mensual"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    rango_tolerancia?: Prisma.DecimalNullableFilter<"meta_mensual"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    fecha_registro?: Prisma.DateTimeNullableFilter<"meta_mensual"> | Date | string | null;
    indicador?: Prisma.XOR<Prisma.IndicadorNullableScalarRelationFilter, Prisma.indicadorWhereInput> | null;
};
export type meta_mensualOrderByWithRelationInput = {
    id_meta?: Prisma.SortOrder;
    id_indicador?: Prisma.SortOrderInput | Prisma.SortOrder;
    anio?: Prisma.SortOrderInput | Prisma.SortOrder;
    mes?: Prisma.SortOrderInput | Prisma.SortOrder;
    valor_meta?: Prisma.SortOrderInput | Prisma.SortOrder;
    rango_tolerancia?: Prisma.SortOrderInput | Prisma.SortOrder;
    fecha_registro?: Prisma.SortOrderInput | Prisma.SortOrder;
    indicador?: Prisma.indicadorOrderByWithRelationInput;
};
export type meta_mensualWhereUniqueInput = Prisma.AtLeast<{
    id_meta?: number;
    AND?: Prisma.meta_mensualWhereInput | Prisma.meta_mensualWhereInput[];
    OR?: Prisma.meta_mensualWhereInput[];
    NOT?: Prisma.meta_mensualWhereInput | Prisma.meta_mensualWhereInput[];
    id_indicador?: Prisma.IntNullableFilter<"meta_mensual"> | number | null;
    anio?: Prisma.IntNullableFilter<"meta_mensual"> | number | null;
    mes?: Prisma.IntNullableFilter<"meta_mensual"> | number | null;
    valor_meta?: Prisma.DecimalNullableFilter<"meta_mensual"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    rango_tolerancia?: Prisma.DecimalNullableFilter<"meta_mensual"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    fecha_registro?: Prisma.DateTimeNullableFilter<"meta_mensual"> | Date | string | null;
    indicador?: Prisma.XOR<Prisma.IndicadorNullableScalarRelationFilter, Prisma.indicadorWhereInput> | null;
}, "id_meta">;
export type meta_mensualOrderByWithAggregationInput = {
    id_meta?: Prisma.SortOrder;
    id_indicador?: Prisma.SortOrderInput | Prisma.SortOrder;
    anio?: Prisma.SortOrderInput | Prisma.SortOrder;
    mes?: Prisma.SortOrderInput | Prisma.SortOrder;
    valor_meta?: Prisma.SortOrderInput | Prisma.SortOrder;
    rango_tolerancia?: Prisma.SortOrderInput | Prisma.SortOrder;
    fecha_registro?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.meta_mensualCountOrderByAggregateInput;
    _avg?: Prisma.meta_mensualAvgOrderByAggregateInput;
    _max?: Prisma.meta_mensualMaxOrderByAggregateInput;
    _min?: Prisma.meta_mensualMinOrderByAggregateInput;
    _sum?: Prisma.meta_mensualSumOrderByAggregateInput;
};
export type meta_mensualScalarWhereWithAggregatesInput = {
    AND?: Prisma.meta_mensualScalarWhereWithAggregatesInput | Prisma.meta_mensualScalarWhereWithAggregatesInput[];
    OR?: Prisma.meta_mensualScalarWhereWithAggregatesInput[];
    NOT?: Prisma.meta_mensualScalarWhereWithAggregatesInput | Prisma.meta_mensualScalarWhereWithAggregatesInput[];
    id_meta?: Prisma.IntWithAggregatesFilter<"meta_mensual"> | number;
    id_indicador?: Prisma.IntNullableWithAggregatesFilter<"meta_mensual"> | number | null;
    anio?: Prisma.IntNullableWithAggregatesFilter<"meta_mensual"> | number | null;
    mes?: Prisma.IntNullableWithAggregatesFilter<"meta_mensual"> | number | null;
    valor_meta?: Prisma.DecimalNullableWithAggregatesFilter<"meta_mensual"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    rango_tolerancia?: Prisma.DecimalNullableWithAggregatesFilter<"meta_mensual"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    fecha_registro?: Prisma.DateTimeNullableWithAggregatesFilter<"meta_mensual"> | Date | string | null;
};
export type meta_mensualCreateInput = {
    anio?: number | null;
    mes?: number | null;
    valor_meta?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    rango_tolerancia?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    fecha_registro?: Date | string | null;
    indicador?: Prisma.indicadorCreateNestedOneWithoutMetasInput;
};
export type meta_mensualUncheckedCreateInput = {
    id_meta?: number;
    id_indicador?: number | null;
    anio?: number | null;
    mes?: number | null;
    valor_meta?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    rango_tolerancia?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    fecha_registro?: Date | string | null;
};
export type meta_mensualUpdateInput = {
    anio?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    mes?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    valor_meta?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    rango_tolerancia?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    fecha_registro?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    indicador?: Prisma.indicadorUpdateOneWithoutMetasNestedInput;
};
export type meta_mensualUncheckedUpdateInput = {
    id_meta?: Prisma.IntFieldUpdateOperationsInput | number;
    id_indicador?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    anio?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    mes?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    valor_meta?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    rango_tolerancia?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    fecha_registro?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type meta_mensualCreateManyInput = {
    id_meta?: number;
    id_indicador?: number | null;
    anio?: number | null;
    mes?: number | null;
    valor_meta?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    rango_tolerancia?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    fecha_registro?: Date | string | null;
};
export type meta_mensualUpdateManyMutationInput = {
    anio?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    mes?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    valor_meta?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    rango_tolerancia?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    fecha_registro?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type meta_mensualUncheckedUpdateManyInput = {
    id_meta?: Prisma.IntFieldUpdateOperationsInput | number;
    id_indicador?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    anio?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    mes?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    valor_meta?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    rango_tolerancia?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    fecha_registro?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type Meta_mensualListRelationFilter = {
    every?: Prisma.meta_mensualWhereInput;
    some?: Prisma.meta_mensualWhereInput;
    none?: Prisma.meta_mensualWhereInput;
};
export type meta_mensualOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type meta_mensualCountOrderByAggregateInput = {
    id_meta?: Prisma.SortOrder;
    id_indicador?: Prisma.SortOrder;
    anio?: Prisma.SortOrder;
    mes?: Prisma.SortOrder;
    valor_meta?: Prisma.SortOrder;
    rango_tolerancia?: Prisma.SortOrder;
    fecha_registro?: Prisma.SortOrder;
};
export type meta_mensualAvgOrderByAggregateInput = {
    id_meta?: Prisma.SortOrder;
    id_indicador?: Prisma.SortOrder;
    anio?: Prisma.SortOrder;
    mes?: Prisma.SortOrder;
    valor_meta?: Prisma.SortOrder;
    rango_tolerancia?: Prisma.SortOrder;
};
export type meta_mensualMaxOrderByAggregateInput = {
    id_meta?: Prisma.SortOrder;
    id_indicador?: Prisma.SortOrder;
    anio?: Prisma.SortOrder;
    mes?: Prisma.SortOrder;
    valor_meta?: Prisma.SortOrder;
    rango_tolerancia?: Prisma.SortOrder;
    fecha_registro?: Prisma.SortOrder;
};
export type meta_mensualMinOrderByAggregateInput = {
    id_meta?: Prisma.SortOrder;
    id_indicador?: Prisma.SortOrder;
    anio?: Prisma.SortOrder;
    mes?: Prisma.SortOrder;
    valor_meta?: Prisma.SortOrder;
    rango_tolerancia?: Prisma.SortOrder;
    fecha_registro?: Prisma.SortOrder;
};
export type meta_mensualSumOrderByAggregateInput = {
    id_meta?: Prisma.SortOrder;
    id_indicador?: Prisma.SortOrder;
    anio?: Prisma.SortOrder;
    mes?: Prisma.SortOrder;
    valor_meta?: Prisma.SortOrder;
    rango_tolerancia?: Prisma.SortOrder;
};
export type meta_mensualCreateNestedManyWithoutIndicadorInput = {
    create?: Prisma.XOR<Prisma.meta_mensualCreateWithoutIndicadorInput, Prisma.meta_mensualUncheckedCreateWithoutIndicadorInput> | Prisma.meta_mensualCreateWithoutIndicadorInput[] | Prisma.meta_mensualUncheckedCreateWithoutIndicadorInput[];
    connectOrCreate?: Prisma.meta_mensualCreateOrConnectWithoutIndicadorInput | Prisma.meta_mensualCreateOrConnectWithoutIndicadorInput[];
    createMany?: Prisma.meta_mensualCreateManyIndicadorInputEnvelope;
    connect?: Prisma.meta_mensualWhereUniqueInput | Prisma.meta_mensualWhereUniqueInput[];
};
export type meta_mensualUncheckedCreateNestedManyWithoutIndicadorInput = {
    create?: Prisma.XOR<Prisma.meta_mensualCreateWithoutIndicadorInput, Prisma.meta_mensualUncheckedCreateWithoutIndicadorInput> | Prisma.meta_mensualCreateWithoutIndicadorInput[] | Prisma.meta_mensualUncheckedCreateWithoutIndicadorInput[];
    connectOrCreate?: Prisma.meta_mensualCreateOrConnectWithoutIndicadorInput | Prisma.meta_mensualCreateOrConnectWithoutIndicadorInput[];
    createMany?: Prisma.meta_mensualCreateManyIndicadorInputEnvelope;
    connect?: Prisma.meta_mensualWhereUniqueInput | Prisma.meta_mensualWhereUniqueInput[];
};
export type meta_mensualUpdateManyWithoutIndicadorNestedInput = {
    create?: Prisma.XOR<Prisma.meta_mensualCreateWithoutIndicadorInput, Prisma.meta_mensualUncheckedCreateWithoutIndicadorInput> | Prisma.meta_mensualCreateWithoutIndicadorInput[] | Prisma.meta_mensualUncheckedCreateWithoutIndicadorInput[];
    connectOrCreate?: Prisma.meta_mensualCreateOrConnectWithoutIndicadorInput | Prisma.meta_mensualCreateOrConnectWithoutIndicadorInput[];
    upsert?: Prisma.meta_mensualUpsertWithWhereUniqueWithoutIndicadorInput | Prisma.meta_mensualUpsertWithWhereUniqueWithoutIndicadorInput[];
    createMany?: Prisma.meta_mensualCreateManyIndicadorInputEnvelope;
    set?: Prisma.meta_mensualWhereUniqueInput | Prisma.meta_mensualWhereUniqueInput[];
    disconnect?: Prisma.meta_mensualWhereUniqueInput | Prisma.meta_mensualWhereUniqueInput[];
    delete?: Prisma.meta_mensualWhereUniqueInput | Prisma.meta_mensualWhereUniqueInput[];
    connect?: Prisma.meta_mensualWhereUniqueInput | Prisma.meta_mensualWhereUniqueInput[];
    update?: Prisma.meta_mensualUpdateWithWhereUniqueWithoutIndicadorInput | Prisma.meta_mensualUpdateWithWhereUniqueWithoutIndicadorInput[];
    updateMany?: Prisma.meta_mensualUpdateManyWithWhereWithoutIndicadorInput | Prisma.meta_mensualUpdateManyWithWhereWithoutIndicadorInput[];
    deleteMany?: Prisma.meta_mensualScalarWhereInput | Prisma.meta_mensualScalarWhereInput[];
};
export type meta_mensualUncheckedUpdateManyWithoutIndicadorNestedInput = {
    create?: Prisma.XOR<Prisma.meta_mensualCreateWithoutIndicadorInput, Prisma.meta_mensualUncheckedCreateWithoutIndicadorInput> | Prisma.meta_mensualCreateWithoutIndicadorInput[] | Prisma.meta_mensualUncheckedCreateWithoutIndicadorInput[];
    connectOrCreate?: Prisma.meta_mensualCreateOrConnectWithoutIndicadorInput | Prisma.meta_mensualCreateOrConnectWithoutIndicadorInput[];
    upsert?: Prisma.meta_mensualUpsertWithWhereUniqueWithoutIndicadorInput | Prisma.meta_mensualUpsertWithWhereUniqueWithoutIndicadorInput[];
    createMany?: Prisma.meta_mensualCreateManyIndicadorInputEnvelope;
    set?: Prisma.meta_mensualWhereUniqueInput | Prisma.meta_mensualWhereUniqueInput[];
    disconnect?: Prisma.meta_mensualWhereUniqueInput | Prisma.meta_mensualWhereUniqueInput[];
    delete?: Prisma.meta_mensualWhereUniqueInput | Prisma.meta_mensualWhereUniqueInput[];
    connect?: Prisma.meta_mensualWhereUniqueInput | Prisma.meta_mensualWhereUniqueInput[];
    update?: Prisma.meta_mensualUpdateWithWhereUniqueWithoutIndicadorInput | Prisma.meta_mensualUpdateWithWhereUniqueWithoutIndicadorInput[];
    updateMany?: Prisma.meta_mensualUpdateManyWithWhereWithoutIndicadorInput | Prisma.meta_mensualUpdateManyWithWhereWithoutIndicadorInput[];
    deleteMany?: Prisma.meta_mensualScalarWhereInput | Prisma.meta_mensualScalarWhereInput[];
};
export type meta_mensualCreateWithoutIndicadorInput = {
    anio?: number | null;
    mes?: number | null;
    valor_meta?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    rango_tolerancia?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    fecha_registro?: Date | string | null;
};
export type meta_mensualUncheckedCreateWithoutIndicadorInput = {
    id_meta?: number;
    anio?: number | null;
    mes?: number | null;
    valor_meta?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    rango_tolerancia?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    fecha_registro?: Date | string | null;
};
export type meta_mensualCreateOrConnectWithoutIndicadorInput = {
    where: Prisma.meta_mensualWhereUniqueInput;
    create: Prisma.XOR<Prisma.meta_mensualCreateWithoutIndicadorInput, Prisma.meta_mensualUncheckedCreateWithoutIndicadorInput>;
};
export type meta_mensualCreateManyIndicadorInputEnvelope = {
    data: Prisma.meta_mensualCreateManyIndicadorInput | Prisma.meta_mensualCreateManyIndicadorInput[];
    skipDuplicates?: boolean;
};
export type meta_mensualUpsertWithWhereUniqueWithoutIndicadorInput = {
    where: Prisma.meta_mensualWhereUniqueInput;
    update: Prisma.XOR<Prisma.meta_mensualUpdateWithoutIndicadorInput, Prisma.meta_mensualUncheckedUpdateWithoutIndicadorInput>;
    create: Prisma.XOR<Prisma.meta_mensualCreateWithoutIndicadorInput, Prisma.meta_mensualUncheckedCreateWithoutIndicadorInput>;
};
export type meta_mensualUpdateWithWhereUniqueWithoutIndicadorInput = {
    where: Prisma.meta_mensualWhereUniqueInput;
    data: Prisma.XOR<Prisma.meta_mensualUpdateWithoutIndicadorInput, Prisma.meta_mensualUncheckedUpdateWithoutIndicadorInput>;
};
export type meta_mensualUpdateManyWithWhereWithoutIndicadorInput = {
    where: Prisma.meta_mensualScalarWhereInput;
    data: Prisma.XOR<Prisma.meta_mensualUpdateManyMutationInput, Prisma.meta_mensualUncheckedUpdateManyWithoutIndicadorInput>;
};
export type meta_mensualScalarWhereInput = {
    AND?: Prisma.meta_mensualScalarWhereInput | Prisma.meta_mensualScalarWhereInput[];
    OR?: Prisma.meta_mensualScalarWhereInput[];
    NOT?: Prisma.meta_mensualScalarWhereInput | Prisma.meta_mensualScalarWhereInput[];
    id_meta?: Prisma.IntFilter<"meta_mensual"> | number;
    id_indicador?: Prisma.IntNullableFilter<"meta_mensual"> | number | null;
    anio?: Prisma.IntNullableFilter<"meta_mensual"> | number | null;
    mes?: Prisma.IntNullableFilter<"meta_mensual"> | number | null;
    valor_meta?: Prisma.DecimalNullableFilter<"meta_mensual"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    rango_tolerancia?: Prisma.DecimalNullableFilter<"meta_mensual"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    fecha_registro?: Prisma.DateTimeNullableFilter<"meta_mensual"> | Date | string | null;
};
export type meta_mensualCreateManyIndicadorInput = {
    id_meta?: number;
    anio?: number | null;
    mes?: number | null;
    valor_meta?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    rango_tolerancia?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    fecha_registro?: Date | string | null;
};
export type meta_mensualUpdateWithoutIndicadorInput = {
    anio?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    mes?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    valor_meta?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    rango_tolerancia?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    fecha_registro?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type meta_mensualUncheckedUpdateWithoutIndicadorInput = {
    id_meta?: Prisma.IntFieldUpdateOperationsInput | number;
    anio?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    mes?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    valor_meta?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    rango_tolerancia?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    fecha_registro?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type meta_mensualUncheckedUpdateManyWithoutIndicadorInput = {
    id_meta?: Prisma.IntFieldUpdateOperationsInput | number;
    anio?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    mes?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    valor_meta?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    rango_tolerancia?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    fecha_registro?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type meta_mensualSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id_meta?: boolean;
    id_indicador?: boolean;
    anio?: boolean;
    mes?: boolean;
    valor_meta?: boolean;
    rango_tolerancia?: boolean;
    fecha_registro?: boolean;
    indicador?: boolean | Prisma.meta_mensual$indicadorArgs<ExtArgs>;
}, ExtArgs["result"]["meta_mensual"]>;
export type meta_mensualSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id_meta?: boolean;
    id_indicador?: boolean;
    anio?: boolean;
    mes?: boolean;
    valor_meta?: boolean;
    rango_tolerancia?: boolean;
    fecha_registro?: boolean;
    indicador?: boolean | Prisma.meta_mensual$indicadorArgs<ExtArgs>;
}, ExtArgs["result"]["meta_mensual"]>;
export type meta_mensualSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id_meta?: boolean;
    id_indicador?: boolean;
    anio?: boolean;
    mes?: boolean;
    valor_meta?: boolean;
    rango_tolerancia?: boolean;
    fecha_registro?: boolean;
    indicador?: boolean | Prisma.meta_mensual$indicadorArgs<ExtArgs>;
}, ExtArgs["result"]["meta_mensual"]>;
export type meta_mensualSelectScalar = {
    id_meta?: boolean;
    id_indicador?: boolean;
    anio?: boolean;
    mes?: boolean;
    valor_meta?: boolean;
    rango_tolerancia?: boolean;
    fecha_registro?: boolean;
};
export type meta_mensualOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id_meta" | "id_indicador" | "anio" | "mes" | "valor_meta" | "rango_tolerancia" | "fecha_registro", ExtArgs["result"]["meta_mensual"]>;
export type meta_mensualInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    indicador?: boolean | Prisma.meta_mensual$indicadorArgs<ExtArgs>;
};
export type meta_mensualIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    indicador?: boolean | Prisma.meta_mensual$indicadorArgs<ExtArgs>;
};
export type meta_mensualIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    indicador?: boolean | Prisma.meta_mensual$indicadorArgs<ExtArgs>;
};
export type $meta_mensualPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "meta_mensual";
    objects: {
        indicador: Prisma.$indicadorPayload<ExtArgs> | null;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id_meta: number;
        id_indicador: number | null;
        anio: number | null;
        mes: number | null;
        valor_meta: runtime.Decimal | null;
        rango_tolerancia: runtime.Decimal | null;
        fecha_registro: Date | null;
    }, ExtArgs["result"]["meta_mensual"]>;
    composites: {};
};
export type meta_mensualGetPayload<S extends boolean | null | undefined | meta_mensualDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$meta_mensualPayload, S>;
export type meta_mensualCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<meta_mensualFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: Meta_mensualCountAggregateInputType | true;
};
export interface meta_mensualDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['meta_mensual'];
        meta: {
            name: 'meta_mensual';
        };
    };
    /**
     * Find zero or one Meta_mensual that matches the filter.
     * @param {meta_mensualFindUniqueArgs} args - Arguments to find a Meta_mensual
     * @example
     * // Get one Meta_mensual
     * const meta_mensual = await prisma.meta_mensual.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends meta_mensualFindUniqueArgs>(args: Prisma.SelectSubset<T, meta_mensualFindUniqueArgs<ExtArgs>>): Prisma.Prisma__meta_mensualClient<runtime.Types.Result.GetResult<Prisma.$meta_mensualPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one Meta_mensual that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {meta_mensualFindUniqueOrThrowArgs} args - Arguments to find a Meta_mensual
     * @example
     * // Get one Meta_mensual
     * const meta_mensual = await prisma.meta_mensual.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends meta_mensualFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, meta_mensualFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__meta_mensualClient<runtime.Types.Result.GetResult<Prisma.$meta_mensualPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Meta_mensual that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {meta_mensualFindFirstArgs} args - Arguments to find a Meta_mensual
     * @example
     * // Get one Meta_mensual
     * const meta_mensual = await prisma.meta_mensual.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends meta_mensualFindFirstArgs>(args?: Prisma.SelectSubset<T, meta_mensualFindFirstArgs<ExtArgs>>): Prisma.Prisma__meta_mensualClient<runtime.Types.Result.GetResult<Prisma.$meta_mensualPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Meta_mensual that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {meta_mensualFindFirstOrThrowArgs} args - Arguments to find a Meta_mensual
     * @example
     * // Get one Meta_mensual
     * const meta_mensual = await prisma.meta_mensual.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends meta_mensualFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, meta_mensualFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__meta_mensualClient<runtime.Types.Result.GetResult<Prisma.$meta_mensualPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more Meta_mensuals that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {meta_mensualFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Meta_mensuals
     * const meta_mensuals = await prisma.meta_mensual.findMany()
     *
     * // Get first 10 Meta_mensuals
     * const meta_mensuals = await prisma.meta_mensual.findMany({ take: 10 })
     *
     * // Only select the `id_meta`
     * const meta_mensualWithId_metaOnly = await prisma.meta_mensual.findMany({ select: { id_meta: true } })
     *
     */
    findMany<T extends meta_mensualFindManyArgs>(args?: Prisma.SelectSubset<T, meta_mensualFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$meta_mensualPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a Meta_mensual.
     * @param {meta_mensualCreateArgs} args - Arguments to create a Meta_mensual.
     * @example
     * // Create one Meta_mensual
     * const Meta_mensual = await prisma.meta_mensual.create({
     *   data: {
     *     // ... data to create a Meta_mensual
     *   }
     * })
     *
     */
    create<T extends meta_mensualCreateArgs>(args: Prisma.SelectSubset<T, meta_mensualCreateArgs<ExtArgs>>): Prisma.Prisma__meta_mensualClient<runtime.Types.Result.GetResult<Prisma.$meta_mensualPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many Meta_mensuals.
     * @param {meta_mensualCreateManyArgs} args - Arguments to create many Meta_mensuals.
     * @example
     * // Create many Meta_mensuals
     * const meta_mensual = await prisma.meta_mensual.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends meta_mensualCreateManyArgs>(args?: Prisma.SelectSubset<T, meta_mensualCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create many Meta_mensuals and returns the data saved in the database.
     * @param {meta_mensualCreateManyAndReturnArgs} args - Arguments to create many Meta_mensuals.
     * @example
     * // Create many Meta_mensuals
     * const meta_mensual = await prisma.meta_mensual.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many Meta_mensuals and only return the `id_meta`
     * const meta_mensualWithId_metaOnly = await prisma.meta_mensual.createManyAndReturn({
     *   select: { id_meta: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends meta_mensualCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, meta_mensualCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$meta_mensualPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    /**
     * Delete a Meta_mensual.
     * @param {meta_mensualDeleteArgs} args - Arguments to delete one Meta_mensual.
     * @example
     * // Delete one Meta_mensual
     * const Meta_mensual = await prisma.meta_mensual.delete({
     *   where: {
     *     // ... filter to delete one Meta_mensual
     *   }
     * })
     *
     */
    delete<T extends meta_mensualDeleteArgs>(args: Prisma.SelectSubset<T, meta_mensualDeleteArgs<ExtArgs>>): Prisma.Prisma__meta_mensualClient<runtime.Types.Result.GetResult<Prisma.$meta_mensualPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one Meta_mensual.
     * @param {meta_mensualUpdateArgs} args - Arguments to update one Meta_mensual.
     * @example
     * // Update one Meta_mensual
     * const meta_mensual = await prisma.meta_mensual.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends meta_mensualUpdateArgs>(args: Prisma.SelectSubset<T, meta_mensualUpdateArgs<ExtArgs>>): Prisma.Prisma__meta_mensualClient<runtime.Types.Result.GetResult<Prisma.$meta_mensualPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more Meta_mensuals.
     * @param {meta_mensualDeleteManyArgs} args - Arguments to filter Meta_mensuals to delete.
     * @example
     * // Delete a few Meta_mensuals
     * const { count } = await prisma.meta_mensual.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends meta_mensualDeleteManyArgs>(args?: Prisma.SelectSubset<T, meta_mensualDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Meta_mensuals.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {meta_mensualUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Meta_mensuals
     * const meta_mensual = await prisma.meta_mensual.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends meta_mensualUpdateManyArgs>(args: Prisma.SelectSubset<T, meta_mensualUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Meta_mensuals and returns the data updated in the database.
     * @param {meta_mensualUpdateManyAndReturnArgs} args - Arguments to update many Meta_mensuals.
     * @example
     * // Update many Meta_mensuals
     * const meta_mensual = await prisma.meta_mensual.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more Meta_mensuals and only return the `id_meta`
     * const meta_mensualWithId_metaOnly = await prisma.meta_mensual.updateManyAndReturn({
     *   select: { id_meta: true },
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
    updateManyAndReturn<T extends meta_mensualUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, meta_mensualUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$meta_mensualPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    /**
     * Create or update one Meta_mensual.
     * @param {meta_mensualUpsertArgs} args - Arguments to update or create a Meta_mensual.
     * @example
     * // Update or create a Meta_mensual
     * const meta_mensual = await prisma.meta_mensual.upsert({
     *   create: {
     *     // ... data to create a Meta_mensual
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Meta_mensual we want to update
     *   }
     * })
     */
    upsert<T extends meta_mensualUpsertArgs>(args: Prisma.SelectSubset<T, meta_mensualUpsertArgs<ExtArgs>>): Prisma.Prisma__meta_mensualClient<runtime.Types.Result.GetResult<Prisma.$meta_mensualPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of Meta_mensuals.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {meta_mensualCountArgs} args - Arguments to filter Meta_mensuals to count.
     * @example
     * // Count the number of Meta_mensuals
     * const count = await prisma.meta_mensual.count({
     *   where: {
     *     // ... the filter for the Meta_mensuals we want to count
     *   }
     * })
    **/
    count<T extends meta_mensualCountArgs>(args?: Prisma.Subset<T, meta_mensualCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], Meta_mensualCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a Meta_mensual.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Meta_mensualAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends Meta_mensualAggregateArgs>(args: Prisma.Subset<T, Meta_mensualAggregateArgs>): Prisma.PrismaPromise<GetMeta_mensualAggregateType<T>>;
    /**
     * Group by Meta_mensual.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {meta_mensualGroupByArgs} args - Group by arguments.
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
    groupBy<T extends meta_mensualGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: meta_mensualGroupByArgs['orderBy'];
    } : {
        orderBy?: meta_mensualGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, meta_mensualGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetMeta_mensualGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the meta_mensual model
     */
    readonly fields: meta_mensualFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for meta_mensual.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__meta_mensualClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    indicador<T extends Prisma.meta_mensual$indicadorArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.meta_mensual$indicadorArgs<ExtArgs>>): Prisma.Prisma__indicadorClient<runtime.Types.Result.GetResult<Prisma.$indicadorPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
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
 * Fields of the meta_mensual model
 */
export interface meta_mensualFieldRefs {
    readonly id_meta: Prisma.FieldRef<"meta_mensual", 'Int'>;
    readonly id_indicador: Prisma.FieldRef<"meta_mensual", 'Int'>;
    readonly anio: Prisma.FieldRef<"meta_mensual", 'Int'>;
    readonly mes: Prisma.FieldRef<"meta_mensual", 'Int'>;
    readonly valor_meta: Prisma.FieldRef<"meta_mensual", 'Decimal'>;
    readonly rango_tolerancia: Prisma.FieldRef<"meta_mensual", 'Decimal'>;
    readonly fecha_registro: Prisma.FieldRef<"meta_mensual", 'DateTime'>;
}
/**
 * meta_mensual findUnique
 */
export type meta_mensualFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the meta_mensual
     */
    select?: Prisma.meta_mensualSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the meta_mensual
     */
    omit?: Prisma.meta_mensualOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.meta_mensualInclude<ExtArgs> | null;
    /**
     * Filter, which meta_mensual to fetch.
     */
    where: Prisma.meta_mensualWhereUniqueInput;
};
/**
 * meta_mensual findUniqueOrThrow
 */
export type meta_mensualFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the meta_mensual
     */
    select?: Prisma.meta_mensualSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the meta_mensual
     */
    omit?: Prisma.meta_mensualOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.meta_mensualInclude<ExtArgs> | null;
    /**
     * Filter, which meta_mensual to fetch.
     */
    where: Prisma.meta_mensualWhereUniqueInput;
};
/**
 * meta_mensual findFirst
 */
export type meta_mensualFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the meta_mensual
     */
    select?: Prisma.meta_mensualSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the meta_mensual
     */
    omit?: Prisma.meta_mensualOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.meta_mensualInclude<ExtArgs> | null;
    /**
     * Filter, which meta_mensual to fetch.
     */
    where?: Prisma.meta_mensualWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of meta_mensuals to fetch.
     */
    orderBy?: Prisma.meta_mensualOrderByWithRelationInput | Prisma.meta_mensualOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for meta_mensuals.
     */
    cursor?: Prisma.meta_mensualWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` meta_mensuals from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` meta_mensuals.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of meta_mensuals.
     */
    distinct?: Prisma.Meta_mensualScalarFieldEnum | Prisma.Meta_mensualScalarFieldEnum[];
};
/**
 * meta_mensual findFirstOrThrow
 */
export type meta_mensualFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the meta_mensual
     */
    select?: Prisma.meta_mensualSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the meta_mensual
     */
    omit?: Prisma.meta_mensualOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.meta_mensualInclude<ExtArgs> | null;
    /**
     * Filter, which meta_mensual to fetch.
     */
    where?: Prisma.meta_mensualWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of meta_mensuals to fetch.
     */
    orderBy?: Prisma.meta_mensualOrderByWithRelationInput | Prisma.meta_mensualOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for meta_mensuals.
     */
    cursor?: Prisma.meta_mensualWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` meta_mensuals from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` meta_mensuals.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of meta_mensuals.
     */
    distinct?: Prisma.Meta_mensualScalarFieldEnum | Prisma.Meta_mensualScalarFieldEnum[];
};
/**
 * meta_mensual findMany
 */
export type meta_mensualFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the meta_mensual
     */
    select?: Prisma.meta_mensualSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the meta_mensual
     */
    omit?: Prisma.meta_mensualOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.meta_mensualInclude<ExtArgs> | null;
    /**
     * Filter, which meta_mensuals to fetch.
     */
    where?: Prisma.meta_mensualWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of meta_mensuals to fetch.
     */
    orderBy?: Prisma.meta_mensualOrderByWithRelationInput | Prisma.meta_mensualOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing meta_mensuals.
     */
    cursor?: Prisma.meta_mensualWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` meta_mensuals from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` meta_mensuals.
     */
    skip?: number;
    distinct?: Prisma.Meta_mensualScalarFieldEnum | Prisma.Meta_mensualScalarFieldEnum[];
};
/**
 * meta_mensual create
 */
export type meta_mensualCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the meta_mensual
     */
    select?: Prisma.meta_mensualSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the meta_mensual
     */
    omit?: Prisma.meta_mensualOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.meta_mensualInclude<ExtArgs> | null;
    /**
     * The data needed to create a meta_mensual.
     */
    data?: Prisma.XOR<Prisma.meta_mensualCreateInput, Prisma.meta_mensualUncheckedCreateInput>;
};
/**
 * meta_mensual createMany
 */
export type meta_mensualCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many meta_mensuals.
     */
    data: Prisma.meta_mensualCreateManyInput | Prisma.meta_mensualCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * meta_mensual createManyAndReturn
 */
export type meta_mensualCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the meta_mensual
     */
    select?: Prisma.meta_mensualSelectCreateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the meta_mensual
     */
    omit?: Prisma.meta_mensualOmit<ExtArgs> | null;
    /**
     * The data used to create many meta_mensuals.
     */
    data: Prisma.meta_mensualCreateManyInput | Prisma.meta_mensualCreateManyInput[];
    skipDuplicates?: boolean;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.meta_mensualIncludeCreateManyAndReturn<ExtArgs> | null;
};
/**
 * meta_mensual update
 */
export type meta_mensualUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the meta_mensual
     */
    select?: Prisma.meta_mensualSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the meta_mensual
     */
    omit?: Prisma.meta_mensualOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.meta_mensualInclude<ExtArgs> | null;
    /**
     * The data needed to update a meta_mensual.
     */
    data: Prisma.XOR<Prisma.meta_mensualUpdateInput, Prisma.meta_mensualUncheckedUpdateInput>;
    /**
     * Choose, which meta_mensual to update.
     */
    where: Prisma.meta_mensualWhereUniqueInput;
};
/**
 * meta_mensual updateMany
 */
export type meta_mensualUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update meta_mensuals.
     */
    data: Prisma.XOR<Prisma.meta_mensualUpdateManyMutationInput, Prisma.meta_mensualUncheckedUpdateManyInput>;
    /**
     * Filter which meta_mensuals to update
     */
    where?: Prisma.meta_mensualWhereInput;
    /**
     * Limit how many meta_mensuals to update.
     */
    limit?: number;
};
/**
 * meta_mensual updateManyAndReturn
 */
export type meta_mensualUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the meta_mensual
     */
    select?: Prisma.meta_mensualSelectUpdateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the meta_mensual
     */
    omit?: Prisma.meta_mensualOmit<ExtArgs> | null;
    /**
     * The data used to update meta_mensuals.
     */
    data: Prisma.XOR<Prisma.meta_mensualUpdateManyMutationInput, Prisma.meta_mensualUncheckedUpdateManyInput>;
    /**
     * Filter which meta_mensuals to update
     */
    where?: Prisma.meta_mensualWhereInput;
    /**
     * Limit how many meta_mensuals to update.
     */
    limit?: number;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.meta_mensualIncludeUpdateManyAndReturn<ExtArgs> | null;
};
/**
 * meta_mensual upsert
 */
export type meta_mensualUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the meta_mensual
     */
    select?: Prisma.meta_mensualSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the meta_mensual
     */
    omit?: Prisma.meta_mensualOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.meta_mensualInclude<ExtArgs> | null;
    /**
     * The filter to search for the meta_mensual to update in case it exists.
     */
    where: Prisma.meta_mensualWhereUniqueInput;
    /**
     * In case the meta_mensual found by the `where` argument doesn't exist, create a new meta_mensual with this data.
     */
    create: Prisma.XOR<Prisma.meta_mensualCreateInput, Prisma.meta_mensualUncheckedCreateInput>;
    /**
     * In case the meta_mensual was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.meta_mensualUpdateInput, Prisma.meta_mensualUncheckedUpdateInput>;
};
/**
 * meta_mensual delete
 */
export type meta_mensualDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the meta_mensual
     */
    select?: Prisma.meta_mensualSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the meta_mensual
     */
    omit?: Prisma.meta_mensualOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.meta_mensualInclude<ExtArgs> | null;
    /**
     * Filter which meta_mensual to delete.
     */
    where: Prisma.meta_mensualWhereUniqueInput;
};
/**
 * meta_mensual deleteMany
 */
export type meta_mensualDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which meta_mensuals to delete
     */
    where?: Prisma.meta_mensualWhereInput;
    /**
     * Limit how many meta_mensuals to delete.
     */
    limit?: number;
};
/**
 * meta_mensual.indicador
 */
export type meta_mensual$indicadorArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the indicador
     */
    select?: Prisma.indicadorSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the indicador
     */
    omit?: Prisma.indicadorOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.indicadorInclude<ExtArgs> | null;
    where?: Prisma.indicadorWhereInput;
};
/**
 * meta_mensual without action
 */
export type meta_mensualDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the meta_mensual
     */
    select?: Prisma.meta_mensualSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the meta_mensual
     */
    omit?: Prisma.meta_mensualOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.meta_mensualInclude<ExtArgs> | null;
};
export {};
//# sourceMappingURL=meta_mensual.d.ts.map