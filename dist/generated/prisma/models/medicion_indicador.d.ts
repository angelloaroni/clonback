import type * as runtime from "@prisma/client/runtime/library";
import type * as Prisma from "../internal/prismaNamespace.js";
/**
 * Model medicion_indicador
 *
 */
export type medicion_indicadorModel = runtime.Types.Result.DefaultSelection<Prisma.$medicion_indicadorPayload>;
export type AggregateMedicion_indicador = {
    _count: Medicion_indicadorCountAggregateOutputType | null;
    _avg: Medicion_indicadorAvgAggregateOutputType | null;
    _sum: Medicion_indicadorSumAggregateOutputType | null;
    _min: Medicion_indicadorMinAggregateOutputType | null;
    _max: Medicion_indicadorMaxAggregateOutputType | null;
};
export type Medicion_indicadorAvgAggregateOutputType = {
    id_medicion: number | null;
    id_indicador: number | null;
    anio: number | null;
    mes: number | null;
    valor_real: runtime.Decimal | null;
    porcentaje_cumplimiento: runtime.Decimal | null;
};
export type Medicion_indicadorSumAggregateOutputType = {
    id_medicion: number | null;
    id_indicador: number | null;
    anio: number | null;
    mes: number | null;
    valor_real: runtime.Decimal | null;
    porcentaje_cumplimiento: runtime.Decimal | null;
};
export type Medicion_indicadorMinAggregateOutputType = {
    id_medicion: number | null;
    id_indicador: number | null;
    anio: number | null;
    mes: number | null;
    valor_real: runtime.Decimal | null;
    porcentaje_cumplimiento: runtime.Decimal | null;
    fecha_calculo: Date | null;
};
export type Medicion_indicadorMaxAggregateOutputType = {
    id_medicion: number | null;
    id_indicador: number | null;
    anio: number | null;
    mes: number | null;
    valor_real: runtime.Decimal | null;
    porcentaje_cumplimiento: runtime.Decimal | null;
    fecha_calculo: Date | null;
};
export type Medicion_indicadorCountAggregateOutputType = {
    id_medicion: number;
    id_indicador: number;
    anio: number;
    mes: number;
    valor_real: number;
    porcentaje_cumplimiento: number;
    fecha_calculo: number;
    _all: number;
};
export type Medicion_indicadorAvgAggregateInputType = {
    id_medicion?: true;
    id_indicador?: true;
    anio?: true;
    mes?: true;
    valor_real?: true;
    porcentaje_cumplimiento?: true;
};
export type Medicion_indicadorSumAggregateInputType = {
    id_medicion?: true;
    id_indicador?: true;
    anio?: true;
    mes?: true;
    valor_real?: true;
    porcentaje_cumplimiento?: true;
};
export type Medicion_indicadorMinAggregateInputType = {
    id_medicion?: true;
    id_indicador?: true;
    anio?: true;
    mes?: true;
    valor_real?: true;
    porcentaje_cumplimiento?: true;
    fecha_calculo?: true;
};
export type Medicion_indicadorMaxAggregateInputType = {
    id_medicion?: true;
    id_indicador?: true;
    anio?: true;
    mes?: true;
    valor_real?: true;
    porcentaje_cumplimiento?: true;
    fecha_calculo?: true;
};
export type Medicion_indicadorCountAggregateInputType = {
    id_medicion?: true;
    id_indicador?: true;
    anio?: true;
    mes?: true;
    valor_real?: true;
    porcentaje_cumplimiento?: true;
    fecha_calculo?: true;
    _all?: true;
};
export type Medicion_indicadorAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which medicion_indicador to aggregate.
     */
    where?: Prisma.medicion_indicadorWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of medicion_indicadors to fetch.
     */
    orderBy?: Prisma.medicion_indicadorOrderByWithRelationInput | Prisma.medicion_indicadorOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.medicion_indicadorWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` medicion_indicadors from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` medicion_indicadors.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned medicion_indicadors
    **/
    _count?: true | Medicion_indicadorCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
    **/
    _avg?: Medicion_indicadorAvgAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
    **/
    _sum?: Medicion_indicadorSumAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: Medicion_indicadorMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: Medicion_indicadorMaxAggregateInputType;
};
export type GetMedicion_indicadorAggregateType<T extends Medicion_indicadorAggregateArgs> = {
    [P in keyof T & keyof AggregateMedicion_indicador]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateMedicion_indicador[P]> : Prisma.GetScalarType<T[P], AggregateMedicion_indicador[P]>;
};
export type medicion_indicadorGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.medicion_indicadorWhereInput;
    orderBy?: Prisma.medicion_indicadorOrderByWithAggregationInput | Prisma.medicion_indicadorOrderByWithAggregationInput[];
    by: Prisma.Medicion_indicadorScalarFieldEnum[] | Prisma.Medicion_indicadorScalarFieldEnum;
    having?: Prisma.medicion_indicadorScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: Medicion_indicadorCountAggregateInputType | true;
    _avg?: Medicion_indicadorAvgAggregateInputType;
    _sum?: Medicion_indicadorSumAggregateInputType;
    _min?: Medicion_indicadorMinAggregateInputType;
    _max?: Medicion_indicadorMaxAggregateInputType;
};
export type Medicion_indicadorGroupByOutputType = {
    id_medicion: number;
    id_indicador: number | null;
    anio: number | null;
    mes: number | null;
    valor_real: runtime.Decimal | null;
    porcentaje_cumplimiento: runtime.Decimal | null;
    fecha_calculo: Date | null;
    _count: Medicion_indicadorCountAggregateOutputType | null;
    _avg: Medicion_indicadorAvgAggregateOutputType | null;
    _sum: Medicion_indicadorSumAggregateOutputType | null;
    _min: Medicion_indicadorMinAggregateOutputType | null;
    _max: Medicion_indicadorMaxAggregateOutputType | null;
};
type GetMedicion_indicadorGroupByPayload<T extends medicion_indicadorGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<Medicion_indicadorGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof Medicion_indicadorGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], Medicion_indicadorGroupByOutputType[P]> : Prisma.GetScalarType<T[P], Medicion_indicadorGroupByOutputType[P]>;
}>>;
export type medicion_indicadorWhereInput = {
    AND?: Prisma.medicion_indicadorWhereInput | Prisma.medicion_indicadorWhereInput[];
    OR?: Prisma.medicion_indicadorWhereInput[];
    NOT?: Prisma.medicion_indicadorWhereInput | Prisma.medicion_indicadorWhereInput[];
    id_medicion?: Prisma.IntFilter<"medicion_indicador"> | number;
    id_indicador?: Prisma.IntNullableFilter<"medicion_indicador"> | number | null;
    anio?: Prisma.IntNullableFilter<"medicion_indicador"> | number | null;
    mes?: Prisma.IntNullableFilter<"medicion_indicador"> | number | null;
    valor_real?: Prisma.DecimalNullableFilter<"medicion_indicador"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    porcentaje_cumplimiento?: Prisma.DecimalNullableFilter<"medicion_indicador"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    fecha_calculo?: Prisma.DateTimeNullableFilter<"medicion_indicador"> | Date | string | null;
    indicador?: Prisma.XOR<Prisma.IndicadorNullableScalarRelationFilter, Prisma.indicadorWhereInput> | null;
    resultados?: Prisma.Resultado_incentivoListRelationFilter;
};
export type medicion_indicadorOrderByWithRelationInput = {
    id_medicion?: Prisma.SortOrder;
    id_indicador?: Prisma.SortOrderInput | Prisma.SortOrder;
    anio?: Prisma.SortOrderInput | Prisma.SortOrder;
    mes?: Prisma.SortOrderInput | Prisma.SortOrder;
    valor_real?: Prisma.SortOrderInput | Prisma.SortOrder;
    porcentaje_cumplimiento?: Prisma.SortOrderInput | Prisma.SortOrder;
    fecha_calculo?: Prisma.SortOrderInput | Prisma.SortOrder;
    indicador?: Prisma.indicadorOrderByWithRelationInput;
    resultados?: Prisma.resultado_incentivoOrderByRelationAggregateInput;
};
export type medicion_indicadorWhereUniqueInput = Prisma.AtLeast<{
    id_medicion?: number;
    AND?: Prisma.medicion_indicadorWhereInput | Prisma.medicion_indicadorWhereInput[];
    OR?: Prisma.medicion_indicadorWhereInput[];
    NOT?: Prisma.medicion_indicadorWhereInput | Prisma.medicion_indicadorWhereInput[];
    id_indicador?: Prisma.IntNullableFilter<"medicion_indicador"> | number | null;
    anio?: Prisma.IntNullableFilter<"medicion_indicador"> | number | null;
    mes?: Prisma.IntNullableFilter<"medicion_indicador"> | number | null;
    valor_real?: Prisma.DecimalNullableFilter<"medicion_indicador"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    porcentaje_cumplimiento?: Prisma.DecimalNullableFilter<"medicion_indicador"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    fecha_calculo?: Prisma.DateTimeNullableFilter<"medicion_indicador"> | Date | string | null;
    indicador?: Prisma.XOR<Prisma.IndicadorNullableScalarRelationFilter, Prisma.indicadorWhereInput> | null;
    resultados?: Prisma.Resultado_incentivoListRelationFilter;
}, "id_medicion">;
export type medicion_indicadorOrderByWithAggregationInput = {
    id_medicion?: Prisma.SortOrder;
    id_indicador?: Prisma.SortOrderInput | Prisma.SortOrder;
    anio?: Prisma.SortOrderInput | Prisma.SortOrder;
    mes?: Prisma.SortOrderInput | Prisma.SortOrder;
    valor_real?: Prisma.SortOrderInput | Prisma.SortOrder;
    porcentaje_cumplimiento?: Prisma.SortOrderInput | Prisma.SortOrder;
    fecha_calculo?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.medicion_indicadorCountOrderByAggregateInput;
    _avg?: Prisma.medicion_indicadorAvgOrderByAggregateInput;
    _max?: Prisma.medicion_indicadorMaxOrderByAggregateInput;
    _min?: Prisma.medicion_indicadorMinOrderByAggregateInput;
    _sum?: Prisma.medicion_indicadorSumOrderByAggregateInput;
};
export type medicion_indicadorScalarWhereWithAggregatesInput = {
    AND?: Prisma.medicion_indicadorScalarWhereWithAggregatesInput | Prisma.medicion_indicadorScalarWhereWithAggregatesInput[];
    OR?: Prisma.medicion_indicadorScalarWhereWithAggregatesInput[];
    NOT?: Prisma.medicion_indicadorScalarWhereWithAggregatesInput | Prisma.medicion_indicadorScalarWhereWithAggregatesInput[];
    id_medicion?: Prisma.IntWithAggregatesFilter<"medicion_indicador"> | number;
    id_indicador?: Prisma.IntNullableWithAggregatesFilter<"medicion_indicador"> | number | null;
    anio?: Prisma.IntNullableWithAggregatesFilter<"medicion_indicador"> | number | null;
    mes?: Prisma.IntNullableWithAggregatesFilter<"medicion_indicador"> | number | null;
    valor_real?: Prisma.DecimalNullableWithAggregatesFilter<"medicion_indicador"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    porcentaje_cumplimiento?: Prisma.DecimalNullableWithAggregatesFilter<"medicion_indicador"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    fecha_calculo?: Prisma.DateTimeNullableWithAggregatesFilter<"medicion_indicador"> | Date | string | null;
};
export type medicion_indicadorCreateInput = {
    anio?: number | null;
    mes?: number | null;
    valor_real?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    porcentaje_cumplimiento?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    fecha_calculo?: Date | string | null;
    indicador?: Prisma.indicadorCreateNestedOneWithoutMedicionesInput;
    resultados?: Prisma.resultado_incentivoCreateNestedManyWithoutMedicionInput;
};
export type medicion_indicadorUncheckedCreateInput = {
    id_medicion?: number;
    id_indicador?: number | null;
    anio?: number | null;
    mes?: number | null;
    valor_real?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    porcentaje_cumplimiento?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    fecha_calculo?: Date | string | null;
    resultados?: Prisma.resultado_incentivoUncheckedCreateNestedManyWithoutMedicionInput;
};
export type medicion_indicadorUpdateInput = {
    anio?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    mes?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    valor_real?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    porcentaje_cumplimiento?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    fecha_calculo?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    indicador?: Prisma.indicadorUpdateOneWithoutMedicionesNestedInput;
    resultados?: Prisma.resultado_incentivoUpdateManyWithoutMedicionNestedInput;
};
export type medicion_indicadorUncheckedUpdateInput = {
    id_medicion?: Prisma.IntFieldUpdateOperationsInput | number;
    id_indicador?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    anio?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    mes?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    valor_real?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    porcentaje_cumplimiento?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    fecha_calculo?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    resultados?: Prisma.resultado_incentivoUncheckedUpdateManyWithoutMedicionNestedInput;
};
export type medicion_indicadorCreateManyInput = {
    id_medicion?: number;
    id_indicador?: number | null;
    anio?: number | null;
    mes?: number | null;
    valor_real?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    porcentaje_cumplimiento?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    fecha_calculo?: Date | string | null;
};
export type medicion_indicadorUpdateManyMutationInput = {
    anio?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    mes?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    valor_real?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    porcentaje_cumplimiento?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    fecha_calculo?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type medicion_indicadorUncheckedUpdateManyInput = {
    id_medicion?: Prisma.IntFieldUpdateOperationsInput | number;
    id_indicador?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    anio?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    mes?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    valor_real?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    porcentaje_cumplimiento?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    fecha_calculo?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type Medicion_indicadorListRelationFilter = {
    every?: Prisma.medicion_indicadorWhereInput;
    some?: Prisma.medicion_indicadorWhereInput;
    none?: Prisma.medicion_indicadorWhereInput;
};
export type medicion_indicadorOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type medicion_indicadorCountOrderByAggregateInput = {
    id_medicion?: Prisma.SortOrder;
    id_indicador?: Prisma.SortOrder;
    anio?: Prisma.SortOrder;
    mes?: Prisma.SortOrder;
    valor_real?: Prisma.SortOrder;
    porcentaje_cumplimiento?: Prisma.SortOrder;
    fecha_calculo?: Prisma.SortOrder;
};
export type medicion_indicadorAvgOrderByAggregateInput = {
    id_medicion?: Prisma.SortOrder;
    id_indicador?: Prisma.SortOrder;
    anio?: Prisma.SortOrder;
    mes?: Prisma.SortOrder;
    valor_real?: Prisma.SortOrder;
    porcentaje_cumplimiento?: Prisma.SortOrder;
};
export type medicion_indicadorMaxOrderByAggregateInput = {
    id_medicion?: Prisma.SortOrder;
    id_indicador?: Prisma.SortOrder;
    anio?: Prisma.SortOrder;
    mes?: Prisma.SortOrder;
    valor_real?: Prisma.SortOrder;
    porcentaje_cumplimiento?: Prisma.SortOrder;
    fecha_calculo?: Prisma.SortOrder;
};
export type medicion_indicadorMinOrderByAggregateInput = {
    id_medicion?: Prisma.SortOrder;
    id_indicador?: Prisma.SortOrder;
    anio?: Prisma.SortOrder;
    mes?: Prisma.SortOrder;
    valor_real?: Prisma.SortOrder;
    porcentaje_cumplimiento?: Prisma.SortOrder;
    fecha_calculo?: Prisma.SortOrder;
};
export type medicion_indicadorSumOrderByAggregateInput = {
    id_medicion?: Prisma.SortOrder;
    id_indicador?: Prisma.SortOrder;
    anio?: Prisma.SortOrder;
    mes?: Prisma.SortOrder;
    valor_real?: Prisma.SortOrder;
    porcentaje_cumplimiento?: Prisma.SortOrder;
};
export type Medicion_indicadorNullableScalarRelationFilter = {
    is?: Prisma.medicion_indicadorWhereInput | null;
    isNot?: Prisma.medicion_indicadorWhereInput | null;
};
export type medicion_indicadorCreateNestedManyWithoutIndicadorInput = {
    create?: Prisma.XOR<Prisma.medicion_indicadorCreateWithoutIndicadorInput, Prisma.medicion_indicadorUncheckedCreateWithoutIndicadorInput> | Prisma.medicion_indicadorCreateWithoutIndicadorInput[] | Prisma.medicion_indicadorUncheckedCreateWithoutIndicadorInput[];
    connectOrCreate?: Prisma.medicion_indicadorCreateOrConnectWithoutIndicadorInput | Prisma.medicion_indicadorCreateOrConnectWithoutIndicadorInput[];
    createMany?: Prisma.medicion_indicadorCreateManyIndicadorInputEnvelope;
    connect?: Prisma.medicion_indicadorWhereUniqueInput | Prisma.medicion_indicadorWhereUniqueInput[];
};
export type medicion_indicadorUncheckedCreateNestedManyWithoutIndicadorInput = {
    create?: Prisma.XOR<Prisma.medicion_indicadorCreateWithoutIndicadorInput, Prisma.medicion_indicadorUncheckedCreateWithoutIndicadorInput> | Prisma.medicion_indicadorCreateWithoutIndicadorInput[] | Prisma.medicion_indicadorUncheckedCreateWithoutIndicadorInput[];
    connectOrCreate?: Prisma.medicion_indicadorCreateOrConnectWithoutIndicadorInput | Prisma.medicion_indicadorCreateOrConnectWithoutIndicadorInput[];
    createMany?: Prisma.medicion_indicadorCreateManyIndicadorInputEnvelope;
    connect?: Prisma.medicion_indicadorWhereUniqueInput | Prisma.medicion_indicadorWhereUniqueInput[];
};
export type medicion_indicadorUpdateManyWithoutIndicadorNestedInput = {
    create?: Prisma.XOR<Prisma.medicion_indicadorCreateWithoutIndicadorInput, Prisma.medicion_indicadorUncheckedCreateWithoutIndicadorInput> | Prisma.medicion_indicadorCreateWithoutIndicadorInput[] | Prisma.medicion_indicadorUncheckedCreateWithoutIndicadorInput[];
    connectOrCreate?: Prisma.medicion_indicadorCreateOrConnectWithoutIndicadorInput | Prisma.medicion_indicadorCreateOrConnectWithoutIndicadorInput[];
    upsert?: Prisma.medicion_indicadorUpsertWithWhereUniqueWithoutIndicadorInput | Prisma.medicion_indicadorUpsertWithWhereUniqueWithoutIndicadorInput[];
    createMany?: Prisma.medicion_indicadorCreateManyIndicadorInputEnvelope;
    set?: Prisma.medicion_indicadorWhereUniqueInput | Prisma.medicion_indicadorWhereUniqueInput[];
    disconnect?: Prisma.medicion_indicadorWhereUniqueInput | Prisma.medicion_indicadorWhereUniqueInput[];
    delete?: Prisma.medicion_indicadorWhereUniqueInput | Prisma.medicion_indicadorWhereUniqueInput[];
    connect?: Prisma.medicion_indicadorWhereUniqueInput | Prisma.medicion_indicadorWhereUniqueInput[];
    update?: Prisma.medicion_indicadorUpdateWithWhereUniqueWithoutIndicadorInput | Prisma.medicion_indicadorUpdateWithWhereUniqueWithoutIndicadorInput[];
    updateMany?: Prisma.medicion_indicadorUpdateManyWithWhereWithoutIndicadorInput | Prisma.medicion_indicadorUpdateManyWithWhereWithoutIndicadorInput[];
    deleteMany?: Prisma.medicion_indicadorScalarWhereInput | Prisma.medicion_indicadorScalarWhereInput[];
};
export type medicion_indicadorUncheckedUpdateManyWithoutIndicadorNestedInput = {
    create?: Prisma.XOR<Prisma.medicion_indicadorCreateWithoutIndicadorInput, Prisma.medicion_indicadorUncheckedCreateWithoutIndicadorInput> | Prisma.medicion_indicadorCreateWithoutIndicadorInput[] | Prisma.medicion_indicadorUncheckedCreateWithoutIndicadorInput[];
    connectOrCreate?: Prisma.medicion_indicadorCreateOrConnectWithoutIndicadorInput | Prisma.medicion_indicadorCreateOrConnectWithoutIndicadorInput[];
    upsert?: Prisma.medicion_indicadorUpsertWithWhereUniqueWithoutIndicadorInput | Prisma.medicion_indicadorUpsertWithWhereUniqueWithoutIndicadorInput[];
    createMany?: Prisma.medicion_indicadorCreateManyIndicadorInputEnvelope;
    set?: Prisma.medicion_indicadorWhereUniqueInput | Prisma.medicion_indicadorWhereUniqueInput[];
    disconnect?: Prisma.medicion_indicadorWhereUniqueInput | Prisma.medicion_indicadorWhereUniqueInput[];
    delete?: Prisma.medicion_indicadorWhereUniqueInput | Prisma.medicion_indicadorWhereUniqueInput[];
    connect?: Prisma.medicion_indicadorWhereUniqueInput | Prisma.medicion_indicadorWhereUniqueInput[];
    update?: Prisma.medicion_indicadorUpdateWithWhereUniqueWithoutIndicadorInput | Prisma.medicion_indicadorUpdateWithWhereUniqueWithoutIndicadorInput[];
    updateMany?: Prisma.medicion_indicadorUpdateManyWithWhereWithoutIndicadorInput | Prisma.medicion_indicadorUpdateManyWithWhereWithoutIndicadorInput[];
    deleteMany?: Prisma.medicion_indicadorScalarWhereInput | Prisma.medicion_indicadorScalarWhereInput[];
};
export type medicion_indicadorCreateNestedOneWithoutResultadosInput = {
    create?: Prisma.XOR<Prisma.medicion_indicadorCreateWithoutResultadosInput, Prisma.medicion_indicadorUncheckedCreateWithoutResultadosInput>;
    connectOrCreate?: Prisma.medicion_indicadorCreateOrConnectWithoutResultadosInput;
    connect?: Prisma.medicion_indicadorWhereUniqueInput;
};
export type medicion_indicadorUpdateOneWithoutResultadosNestedInput = {
    create?: Prisma.XOR<Prisma.medicion_indicadorCreateWithoutResultadosInput, Prisma.medicion_indicadorUncheckedCreateWithoutResultadosInput>;
    connectOrCreate?: Prisma.medicion_indicadorCreateOrConnectWithoutResultadosInput;
    upsert?: Prisma.medicion_indicadorUpsertWithoutResultadosInput;
    disconnect?: Prisma.medicion_indicadorWhereInput | boolean;
    delete?: Prisma.medicion_indicadorWhereInput | boolean;
    connect?: Prisma.medicion_indicadorWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.medicion_indicadorUpdateToOneWithWhereWithoutResultadosInput, Prisma.medicion_indicadorUpdateWithoutResultadosInput>, Prisma.medicion_indicadorUncheckedUpdateWithoutResultadosInput>;
};
export type medicion_indicadorCreateWithoutIndicadorInput = {
    anio?: number | null;
    mes?: number | null;
    valor_real?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    porcentaje_cumplimiento?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    fecha_calculo?: Date | string | null;
    resultados?: Prisma.resultado_incentivoCreateNestedManyWithoutMedicionInput;
};
export type medicion_indicadorUncheckedCreateWithoutIndicadorInput = {
    id_medicion?: number;
    anio?: number | null;
    mes?: number | null;
    valor_real?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    porcentaje_cumplimiento?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    fecha_calculo?: Date | string | null;
    resultados?: Prisma.resultado_incentivoUncheckedCreateNestedManyWithoutMedicionInput;
};
export type medicion_indicadorCreateOrConnectWithoutIndicadorInput = {
    where: Prisma.medicion_indicadorWhereUniqueInput;
    create: Prisma.XOR<Prisma.medicion_indicadorCreateWithoutIndicadorInput, Prisma.medicion_indicadorUncheckedCreateWithoutIndicadorInput>;
};
export type medicion_indicadorCreateManyIndicadorInputEnvelope = {
    data: Prisma.medicion_indicadorCreateManyIndicadorInput | Prisma.medicion_indicadorCreateManyIndicadorInput[];
    skipDuplicates?: boolean;
};
export type medicion_indicadorUpsertWithWhereUniqueWithoutIndicadorInput = {
    where: Prisma.medicion_indicadorWhereUniqueInput;
    update: Prisma.XOR<Prisma.medicion_indicadorUpdateWithoutIndicadorInput, Prisma.medicion_indicadorUncheckedUpdateWithoutIndicadorInput>;
    create: Prisma.XOR<Prisma.medicion_indicadorCreateWithoutIndicadorInput, Prisma.medicion_indicadorUncheckedCreateWithoutIndicadorInput>;
};
export type medicion_indicadorUpdateWithWhereUniqueWithoutIndicadorInput = {
    where: Prisma.medicion_indicadorWhereUniqueInput;
    data: Prisma.XOR<Prisma.medicion_indicadorUpdateWithoutIndicadorInput, Prisma.medicion_indicadorUncheckedUpdateWithoutIndicadorInput>;
};
export type medicion_indicadorUpdateManyWithWhereWithoutIndicadorInput = {
    where: Prisma.medicion_indicadorScalarWhereInput;
    data: Prisma.XOR<Prisma.medicion_indicadorUpdateManyMutationInput, Prisma.medicion_indicadorUncheckedUpdateManyWithoutIndicadorInput>;
};
export type medicion_indicadorScalarWhereInput = {
    AND?: Prisma.medicion_indicadorScalarWhereInput | Prisma.medicion_indicadorScalarWhereInput[];
    OR?: Prisma.medicion_indicadorScalarWhereInput[];
    NOT?: Prisma.medicion_indicadorScalarWhereInput | Prisma.medicion_indicadorScalarWhereInput[];
    id_medicion?: Prisma.IntFilter<"medicion_indicador"> | number;
    id_indicador?: Prisma.IntNullableFilter<"medicion_indicador"> | number | null;
    anio?: Prisma.IntNullableFilter<"medicion_indicador"> | number | null;
    mes?: Prisma.IntNullableFilter<"medicion_indicador"> | number | null;
    valor_real?: Prisma.DecimalNullableFilter<"medicion_indicador"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    porcentaje_cumplimiento?: Prisma.DecimalNullableFilter<"medicion_indicador"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    fecha_calculo?: Prisma.DateTimeNullableFilter<"medicion_indicador"> | Date | string | null;
};
export type medicion_indicadorCreateWithoutResultadosInput = {
    anio?: number | null;
    mes?: number | null;
    valor_real?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    porcentaje_cumplimiento?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    fecha_calculo?: Date | string | null;
    indicador?: Prisma.indicadorCreateNestedOneWithoutMedicionesInput;
};
export type medicion_indicadorUncheckedCreateWithoutResultadosInput = {
    id_medicion?: number;
    id_indicador?: number | null;
    anio?: number | null;
    mes?: number | null;
    valor_real?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    porcentaje_cumplimiento?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    fecha_calculo?: Date | string | null;
};
export type medicion_indicadorCreateOrConnectWithoutResultadosInput = {
    where: Prisma.medicion_indicadorWhereUniqueInput;
    create: Prisma.XOR<Prisma.medicion_indicadorCreateWithoutResultadosInput, Prisma.medicion_indicadorUncheckedCreateWithoutResultadosInput>;
};
export type medicion_indicadorUpsertWithoutResultadosInput = {
    update: Prisma.XOR<Prisma.medicion_indicadorUpdateWithoutResultadosInput, Prisma.medicion_indicadorUncheckedUpdateWithoutResultadosInput>;
    create: Prisma.XOR<Prisma.medicion_indicadorCreateWithoutResultadosInput, Prisma.medicion_indicadorUncheckedCreateWithoutResultadosInput>;
    where?: Prisma.medicion_indicadorWhereInput;
};
export type medicion_indicadorUpdateToOneWithWhereWithoutResultadosInput = {
    where?: Prisma.medicion_indicadorWhereInput;
    data: Prisma.XOR<Prisma.medicion_indicadorUpdateWithoutResultadosInput, Prisma.medicion_indicadorUncheckedUpdateWithoutResultadosInput>;
};
export type medicion_indicadorUpdateWithoutResultadosInput = {
    anio?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    mes?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    valor_real?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    porcentaje_cumplimiento?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    fecha_calculo?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    indicador?: Prisma.indicadorUpdateOneWithoutMedicionesNestedInput;
};
export type medicion_indicadorUncheckedUpdateWithoutResultadosInput = {
    id_medicion?: Prisma.IntFieldUpdateOperationsInput | number;
    id_indicador?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    anio?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    mes?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    valor_real?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    porcentaje_cumplimiento?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    fecha_calculo?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type medicion_indicadorCreateManyIndicadorInput = {
    id_medicion?: number;
    anio?: number | null;
    mes?: number | null;
    valor_real?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    porcentaje_cumplimiento?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    fecha_calculo?: Date | string | null;
};
export type medicion_indicadorUpdateWithoutIndicadorInput = {
    anio?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    mes?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    valor_real?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    porcentaje_cumplimiento?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    fecha_calculo?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    resultados?: Prisma.resultado_incentivoUpdateManyWithoutMedicionNestedInput;
};
export type medicion_indicadorUncheckedUpdateWithoutIndicadorInput = {
    id_medicion?: Prisma.IntFieldUpdateOperationsInput | number;
    anio?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    mes?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    valor_real?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    porcentaje_cumplimiento?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    fecha_calculo?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    resultados?: Prisma.resultado_incentivoUncheckedUpdateManyWithoutMedicionNestedInput;
};
export type medicion_indicadorUncheckedUpdateManyWithoutIndicadorInput = {
    id_medicion?: Prisma.IntFieldUpdateOperationsInput | number;
    anio?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    mes?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    valor_real?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    porcentaje_cumplimiento?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    fecha_calculo?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
/**
 * Count Type Medicion_indicadorCountOutputType
 */
export type Medicion_indicadorCountOutputType = {
    resultados: number;
};
export type Medicion_indicadorCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    resultados?: boolean | Medicion_indicadorCountOutputTypeCountResultadosArgs;
};
/**
 * Medicion_indicadorCountOutputType without action
 */
export type Medicion_indicadorCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Medicion_indicadorCountOutputType
     */
    select?: Prisma.Medicion_indicadorCountOutputTypeSelect<ExtArgs> | null;
};
/**
 * Medicion_indicadorCountOutputType without action
 */
export type Medicion_indicadorCountOutputTypeCountResultadosArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.resultado_incentivoWhereInput;
};
export type medicion_indicadorSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id_medicion?: boolean;
    id_indicador?: boolean;
    anio?: boolean;
    mes?: boolean;
    valor_real?: boolean;
    porcentaje_cumplimiento?: boolean;
    fecha_calculo?: boolean;
    indicador?: boolean | Prisma.medicion_indicador$indicadorArgs<ExtArgs>;
    resultados?: boolean | Prisma.medicion_indicador$resultadosArgs<ExtArgs>;
    _count?: boolean | Prisma.Medicion_indicadorCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["medicion_indicador"]>;
export type medicion_indicadorSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id_medicion?: boolean;
    id_indicador?: boolean;
    anio?: boolean;
    mes?: boolean;
    valor_real?: boolean;
    porcentaje_cumplimiento?: boolean;
    fecha_calculo?: boolean;
    indicador?: boolean | Prisma.medicion_indicador$indicadorArgs<ExtArgs>;
}, ExtArgs["result"]["medicion_indicador"]>;
export type medicion_indicadorSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id_medicion?: boolean;
    id_indicador?: boolean;
    anio?: boolean;
    mes?: boolean;
    valor_real?: boolean;
    porcentaje_cumplimiento?: boolean;
    fecha_calculo?: boolean;
    indicador?: boolean | Prisma.medicion_indicador$indicadorArgs<ExtArgs>;
}, ExtArgs["result"]["medicion_indicador"]>;
export type medicion_indicadorSelectScalar = {
    id_medicion?: boolean;
    id_indicador?: boolean;
    anio?: boolean;
    mes?: boolean;
    valor_real?: boolean;
    porcentaje_cumplimiento?: boolean;
    fecha_calculo?: boolean;
};
export type medicion_indicadorOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id_medicion" | "id_indicador" | "anio" | "mes" | "valor_real" | "porcentaje_cumplimiento" | "fecha_calculo", ExtArgs["result"]["medicion_indicador"]>;
export type medicion_indicadorInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    indicador?: boolean | Prisma.medicion_indicador$indicadorArgs<ExtArgs>;
    resultados?: boolean | Prisma.medicion_indicador$resultadosArgs<ExtArgs>;
    _count?: boolean | Prisma.Medicion_indicadorCountOutputTypeDefaultArgs<ExtArgs>;
};
export type medicion_indicadorIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    indicador?: boolean | Prisma.medicion_indicador$indicadorArgs<ExtArgs>;
};
export type medicion_indicadorIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    indicador?: boolean | Prisma.medicion_indicador$indicadorArgs<ExtArgs>;
};
export type $medicion_indicadorPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "medicion_indicador";
    objects: {
        indicador: Prisma.$indicadorPayload<ExtArgs> | null;
        resultados: Prisma.$resultado_incentivoPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id_medicion: number;
        id_indicador: number | null;
        anio: number | null;
        mes: number | null;
        valor_real: runtime.Decimal | null;
        porcentaje_cumplimiento: runtime.Decimal | null;
        fecha_calculo: Date | null;
    }, ExtArgs["result"]["medicion_indicador"]>;
    composites: {};
};
export type medicion_indicadorGetPayload<S extends boolean | null | undefined | medicion_indicadorDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$medicion_indicadorPayload, S>;
export type medicion_indicadorCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<medicion_indicadorFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: Medicion_indicadorCountAggregateInputType | true;
};
export interface medicion_indicadorDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['medicion_indicador'];
        meta: {
            name: 'medicion_indicador';
        };
    };
    /**
     * Find zero or one Medicion_indicador that matches the filter.
     * @param {medicion_indicadorFindUniqueArgs} args - Arguments to find a Medicion_indicador
     * @example
     * // Get one Medicion_indicador
     * const medicion_indicador = await prisma.medicion_indicador.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends medicion_indicadorFindUniqueArgs>(args: Prisma.SelectSubset<T, medicion_indicadorFindUniqueArgs<ExtArgs>>): Prisma.Prisma__medicion_indicadorClient<runtime.Types.Result.GetResult<Prisma.$medicion_indicadorPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one Medicion_indicador that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {medicion_indicadorFindUniqueOrThrowArgs} args - Arguments to find a Medicion_indicador
     * @example
     * // Get one Medicion_indicador
     * const medicion_indicador = await prisma.medicion_indicador.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends medicion_indicadorFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, medicion_indicadorFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__medicion_indicadorClient<runtime.Types.Result.GetResult<Prisma.$medicion_indicadorPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Medicion_indicador that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {medicion_indicadorFindFirstArgs} args - Arguments to find a Medicion_indicador
     * @example
     * // Get one Medicion_indicador
     * const medicion_indicador = await prisma.medicion_indicador.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends medicion_indicadorFindFirstArgs>(args?: Prisma.SelectSubset<T, medicion_indicadorFindFirstArgs<ExtArgs>>): Prisma.Prisma__medicion_indicadorClient<runtime.Types.Result.GetResult<Prisma.$medicion_indicadorPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Medicion_indicador that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {medicion_indicadorFindFirstOrThrowArgs} args - Arguments to find a Medicion_indicador
     * @example
     * // Get one Medicion_indicador
     * const medicion_indicador = await prisma.medicion_indicador.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends medicion_indicadorFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, medicion_indicadorFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__medicion_indicadorClient<runtime.Types.Result.GetResult<Prisma.$medicion_indicadorPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more Medicion_indicadors that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {medicion_indicadorFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Medicion_indicadors
     * const medicion_indicadors = await prisma.medicion_indicador.findMany()
     *
     * // Get first 10 Medicion_indicadors
     * const medicion_indicadors = await prisma.medicion_indicador.findMany({ take: 10 })
     *
     * // Only select the `id_medicion`
     * const medicion_indicadorWithId_medicionOnly = await prisma.medicion_indicador.findMany({ select: { id_medicion: true } })
     *
     */
    findMany<T extends medicion_indicadorFindManyArgs>(args?: Prisma.SelectSubset<T, medicion_indicadorFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$medicion_indicadorPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a Medicion_indicador.
     * @param {medicion_indicadorCreateArgs} args - Arguments to create a Medicion_indicador.
     * @example
     * // Create one Medicion_indicador
     * const Medicion_indicador = await prisma.medicion_indicador.create({
     *   data: {
     *     // ... data to create a Medicion_indicador
     *   }
     * })
     *
     */
    create<T extends medicion_indicadorCreateArgs>(args: Prisma.SelectSubset<T, medicion_indicadorCreateArgs<ExtArgs>>): Prisma.Prisma__medicion_indicadorClient<runtime.Types.Result.GetResult<Prisma.$medicion_indicadorPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many Medicion_indicadors.
     * @param {medicion_indicadorCreateManyArgs} args - Arguments to create many Medicion_indicadors.
     * @example
     * // Create many Medicion_indicadors
     * const medicion_indicador = await prisma.medicion_indicador.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends medicion_indicadorCreateManyArgs>(args?: Prisma.SelectSubset<T, medicion_indicadorCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create many Medicion_indicadors and returns the data saved in the database.
     * @param {medicion_indicadorCreateManyAndReturnArgs} args - Arguments to create many Medicion_indicadors.
     * @example
     * // Create many Medicion_indicadors
     * const medicion_indicador = await prisma.medicion_indicador.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many Medicion_indicadors and only return the `id_medicion`
     * const medicion_indicadorWithId_medicionOnly = await prisma.medicion_indicador.createManyAndReturn({
     *   select: { id_medicion: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends medicion_indicadorCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, medicion_indicadorCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$medicion_indicadorPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    /**
     * Delete a Medicion_indicador.
     * @param {medicion_indicadorDeleteArgs} args - Arguments to delete one Medicion_indicador.
     * @example
     * // Delete one Medicion_indicador
     * const Medicion_indicador = await prisma.medicion_indicador.delete({
     *   where: {
     *     // ... filter to delete one Medicion_indicador
     *   }
     * })
     *
     */
    delete<T extends medicion_indicadorDeleteArgs>(args: Prisma.SelectSubset<T, medicion_indicadorDeleteArgs<ExtArgs>>): Prisma.Prisma__medicion_indicadorClient<runtime.Types.Result.GetResult<Prisma.$medicion_indicadorPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one Medicion_indicador.
     * @param {medicion_indicadorUpdateArgs} args - Arguments to update one Medicion_indicador.
     * @example
     * // Update one Medicion_indicador
     * const medicion_indicador = await prisma.medicion_indicador.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends medicion_indicadorUpdateArgs>(args: Prisma.SelectSubset<T, medicion_indicadorUpdateArgs<ExtArgs>>): Prisma.Prisma__medicion_indicadorClient<runtime.Types.Result.GetResult<Prisma.$medicion_indicadorPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more Medicion_indicadors.
     * @param {medicion_indicadorDeleteManyArgs} args - Arguments to filter Medicion_indicadors to delete.
     * @example
     * // Delete a few Medicion_indicadors
     * const { count } = await prisma.medicion_indicador.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends medicion_indicadorDeleteManyArgs>(args?: Prisma.SelectSubset<T, medicion_indicadorDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Medicion_indicadors.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {medicion_indicadorUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Medicion_indicadors
     * const medicion_indicador = await prisma.medicion_indicador.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends medicion_indicadorUpdateManyArgs>(args: Prisma.SelectSubset<T, medicion_indicadorUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Medicion_indicadors and returns the data updated in the database.
     * @param {medicion_indicadorUpdateManyAndReturnArgs} args - Arguments to update many Medicion_indicadors.
     * @example
     * // Update many Medicion_indicadors
     * const medicion_indicador = await prisma.medicion_indicador.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more Medicion_indicadors and only return the `id_medicion`
     * const medicion_indicadorWithId_medicionOnly = await prisma.medicion_indicador.updateManyAndReturn({
     *   select: { id_medicion: true },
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
    updateManyAndReturn<T extends medicion_indicadorUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, medicion_indicadorUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$medicion_indicadorPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    /**
     * Create or update one Medicion_indicador.
     * @param {medicion_indicadorUpsertArgs} args - Arguments to update or create a Medicion_indicador.
     * @example
     * // Update or create a Medicion_indicador
     * const medicion_indicador = await prisma.medicion_indicador.upsert({
     *   create: {
     *     // ... data to create a Medicion_indicador
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Medicion_indicador we want to update
     *   }
     * })
     */
    upsert<T extends medicion_indicadorUpsertArgs>(args: Prisma.SelectSubset<T, medicion_indicadorUpsertArgs<ExtArgs>>): Prisma.Prisma__medicion_indicadorClient<runtime.Types.Result.GetResult<Prisma.$medicion_indicadorPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of Medicion_indicadors.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {medicion_indicadorCountArgs} args - Arguments to filter Medicion_indicadors to count.
     * @example
     * // Count the number of Medicion_indicadors
     * const count = await prisma.medicion_indicador.count({
     *   where: {
     *     // ... the filter for the Medicion_indicadors we want to count
     *   }
     * })
    **/
    count<T extends medicion_indicadorCountArgs>(args?: Prisma.Subset<T, medicion_indicadorCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], Medicion_indicadorCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a Medicion_indicador.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Medicion_indicadorAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends Medicion_indicadorAggregateArgs>(args: Prisma.Subset<T, Medicion_indicadorAggregateArgs>): Prisma.PrismaPromise<GetMedicion_indicadorAggregateType<T>>;
    /**
     * Group by Medicion_indicador.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {medicion_indicadorGroupByArgs} args - Group by arguments.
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
    groupBy<T extends medicion_indicadorGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: medicion_indicadorGroupByArgs['orderBy'];
    } : {
        orderBy?: medicion_indicadorGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, medicion_indicadorGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetMedicion_indicadorGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the medicion_indicador model
     */
    readonly fields: medicion_indicadorFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for medicion_indicador.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__medicion_indicadorClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    indicador<T extends Prisma.medicion_indicador$indicadorArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.medicion_indicador$indicadorArgs<ExtArgs>>): Prisma.Prisma__indicadorClient<runtime.Types.Result.GetResult<Prisma.$indicadorPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    resultados<T extends Prisma.medicion_indicador$resultadosArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.medicion_indicador$resultadosArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$resultado_incentivoPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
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
 * Fields of the medicion_indicador model
 */
export interface medicion_indicadorFieldRefs {
    readonly id_medicion: Prisma.FieldRef<"medicion_indicador", 'Int'>;
    readonly id_indicador: Prisma.FieldRef<"medicion_indicador", 'Int'>;
    readonly anio: Prisma.FieldRef<"medicion_indicador", 'Int'>;
    readonly mes: Prisma.FieldRef<"medicion_indicador", 'Int'>;
    readonly valor_real: Prisma.FieldRef<"medicion_indicador", 'Decimal'>;
    readonly porcentaje_cumplimiento: Prisma.FieldRef<"medicion_indicador", 'Decimal'>;
    readonly fecha_calculo: Prisma.FieldRef<"medicion_indicador", 'DateTime'>;
}
/**
 * medicion_indicador findUnique
 */
export type medicion_indicadorFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the medicion_indicador
     */
    select?: Prisma.medicion_indicadorSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the medicion_indicador
     */
    omit?: Prisma.medicion_indicadorOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.medicion_indicadorInclude<ExtArgs> | null;
    /**
     * Filter, which medicion_indicador to fetch.
     */
    where: Prisma.medicion_indicadorWhereUniqueInput;
};
/**
 * medicion_indicador findUniqueOrThrow
 */
export type medicion_indicadorFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the medicion_indicador
     */
    select?: Prisma.medicion_indicadorSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the medicion_indicador
     */
    omit?: Prisma.medicion_indicadorOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.medicion_indicadorInclude<ExtArgs> | null;
    /**
     * Filter, which medicion_indicador to fetch.
     */
    where: Prisma.medicion_indicadorWhereUniqueInput;
};
/**
 * medicion_indicador findFirst
 */
export type medicion_indicadorFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the medicion_indicador
     */
    select?: Prisma.medicion_indicadorSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the medicion_indicador
     */
    omit?: Prisma.medicion_indicadorOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.medicion_indicadorInclude<ExtArgs> | null;
    /**
     * Filter, which medicion_indicador to fetch.
     */
    where?: Prisma.medicion_indicadorWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of medicion_indicadors to fetch.
     */
    orderBy?: Prisma.medicion_indicadorOrderByWithRelationInput | Prisma.medicion_indicadorOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for medicion_indicadors.
     */
    cursor?: Prisma.medicion_indicadorWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` medicion_indicadors from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` medicion_indicadors.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of medicion_indicadors.
     */
    distinct?: Prisma.Medicion_indicadorScalarFieldEnum | Prisma.Medicion_indicadorScalarFieldEnum[];
};
/**
 * medicion_indicador findFirstOrThrow
 */
export type medicion_indicadorFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the medicion_indicador
     */
    select?: Prisma.medicion_indicadorSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the medicion_indicador
     */
    omit?: Prisma.medicion_indicadorOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.medicion_indicadorInclude<ExtArgs> | null;
    /**
     * Filter, which medicion_indicador to fetch.
     */
    where?: Prisma.medicion_indicadorWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of medicion_indicadors to fetch.
     */
    orderBy?: Prisma.medicion_indicadorOrderByWithRelationInput | Prisma.medicion_indicadorOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for medicion_indicadors.
     */
    cursor?: Prisma.medicion_indicadorWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` medicion_indicadors from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` medicion_indicadors.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of medicion_indicadors.
     */
    distinct?: Prisma.Medicion_indicadorScalarFieldEnum | Prisma.Medicion_indicadorScalarFieldEnum[];
};
/**
 * medicion_indicador findMany
 */
export type medicion_indicadorFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the medicion_indicador
     */
    select?: Prisma.medicion_indicadorSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the medicion_indicador
     */
    omit?: Prisma.medicion_indicadorOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.medicion_indicadorInclude<ExtArgs> | null;
    /**
     * Filter, which medicion_indicadors to fetch.
     */
    where?: Prisma.medicion_indicadorWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of medicion_indicadors to fetch.
     */
    orderBy?: Prisma.medicion_indicadorOrderByWithRelationInput | Prisma.medicion_indicadorOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing medicion_indicadors.
     */
    cursor?: Prisma.medicion_indicadorWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` medicion_indicadors from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` medicion_indicadors.
     */
    skip?: number;
    distinct?: Prisma.Medicion_indicadorScalarFieldEnum | Prisma.Medicion_indicadorScalarFieldEnum[];
};
/**
 * medicion_indicador create
 */
export type medicion_indicadorCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the medicion_indicador
     */
    select?: Prisma.medicion_indicadorSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the medicion_indicador
     */
    omit?: Prisma.medicion_indicadorOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.medicion_indicadorInclude<ExtArgs> | null;
    /**
     * The data needed to create a medicion_indicador.
     */
    data?: Prisma.XOR<Prisma.medicion_indicadorCreateInput, Prisma.medicion_indicadorUncheckedCreateInput>;
};
/**
 * medicion_indicador createMany
 */
export type medicion_indicadorCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many medicion_indicadors.
     */
    data: Prisma.medicion_indicadorCreateManyInput | Prisma.medicion_indicadorCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * medicion_indicador createManyAndReturn
 */
export type medicion_indicadorCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the medicion_indicador
     */
    select?: Prisma.medicion_indicadorSelectCreateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the medicion_indicador
     */
    omit?: Prisma.medicion_indicadorOmit<ExtArgs> | null;
    /**
     * The data used to create many medicion_indicadors.
     */
    data: Prisma.medicion_indicadorCreateManyInput | Prisma.medicion_indicadorCreateManyInput[];
    skipDuplicates?: boolean;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.medicion_indicadorIncludeCreateManyAndReturn<ExtArgs> | null;
};
/**
 * medicion_indicador update
 */
export type medicion_indicadorUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the medicion_indicador
     */
    select?: Prisma.medicion_indicadorSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the medicion_indicador
     */
    omit?: Prisma.medicion_indicadorOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.medicion_indicadorInclude<ExtArgs> | null;
    /**
     * The data needed to update a medicion_indicador.
     */
    data: Prisma.XOR<Prisma.medicion_indicadorUpdateInput, Prisma.medicion_indicadorUncheckedUpdateInput>;
    /**
     * Choose, which medicion_indicador to update.
     */
    where: Prisma.medicion_indicadorWhereUniqueInput;
};
/**
 * medicion_indicador updateMany
 */
export type medicion_indicadorUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update medicion_indicadors.
     */
    data: Prisma.XOR<Prisma.medicion_indicadorUpdateManyMutationInput, Prisma.medicion_indicadorUncheckedUpdateManyInput>;
    /**
     * Filter which medicion_indicadors to update
     */
    where?: Prisma.medicion_indicadorWhereInput;
    /**
     * Limit how many medicion_indicadors to update.
     */
    limit?: number;
};
/**
 * medicion_indicador updateManyAndReturn
 */
export type medicion_indicadorUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the medicion_indicador
     */
    select?: Prisma.medicion_indicadorSelectUpdateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the medicion_indicador
     */
    omit?: Prisma.medicion_indicadorOmit<ExtArgs> | null;
    /**
     * The data used to update medicion_indicadors.
     */
    data: Prisma.XOR<Prisma.medicion_indicadorUpdateManyMutationInput, Prisma.medicion_indicadorUncheckedUpdateManyInput>;
    /**
     * Filter which medicion_indicadors to update
     */
    where?: Prisma.medicion_indicadorWhereInput;
    /**
     * Limit how many medicion_indicadors to update.
     */
    limit?: number;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.medicion_indicadorIncludeUpdateManyAndReturn<ExtArgs> | null;
};
/**
 * medicion_indicador upsert
 */
export type medicion_indicadorUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the medicion_indicador
     */
    select?: Prisma.medicion_indicadorSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the medicion_indicador
     */
    omit?: Prisma.medicion_indicadorOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.medicion_indicadorInclude<ExtArgs> | null;
    /**
     * The filter to search for the medicion_indicador to update in case it exists.
     */
    where: Prisma.medicion_indicadorWhereUniqueInput;
    /**
     * In case the medicion_indicador found by the `where` argument doesn't exist, create a new medicion_indicador with this data.
     */
    create: Prisma.XOR<Prisma.medicion_indicadorCreateInput, Prisma.medicion_indicadorUncheckedCreateInput>;
    /**
     * In case the medicion_indicador was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.medicion_indicadorUpdateInput, Prisma.medicion_indicadorUncheckedUpdateInput>;
};
/**
 * medicion_indicador delete
 */
export type medicion_indicadorDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the medicion_indicador
     */
    select?: Prisma.medicion_indicadorSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the medicion_indicador
     */
    omit?: Prisma.medicion_indicadorOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.medicion_indicadorInclude<ExtArgs> | null;
    /**
     * Filter which medicion_indicador to delete.
     */
    where: Prisma.medicion_indicadorWhereUniqueInput;
};
/**
 * medicion_indicador deleteMany
 */
export type medicion_indicadorDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which medicion_indicadors to delete
     */
    where?: Prisma.medicion_indicadorWhereInput;
    /**
     * Limit how many medicion_indicadors to delete.
     */
    limit?: number;
};
/**
 * medicion_indicador.indicador
 */
export type medicion_indicador$indicadorArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * medicion_indicador.resultados
 */
export type medicion_indicador$resultadosArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the resultado_incentivo
     */
    select?: Prisma.resultado_incentivoSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the resultado_incentivo
     */
    omit?: Prisma.resultado_incentivoOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.resultado_incentivoInclude<ExtArgs> | null;
    where?: Prisma.resultado_incentivoWhereInput;
    orderBy?: Prisma.resultado_incentivoOrderByWithRelationInput | Prisma.resultado_incentivoOrderByWithRelationInput[];
    cursor?: Prisma.resultado_incentivoWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.Resultado_incentivoScalarFieldEnum | Prisma.Resultado_incentivoScalarFieldEnum[];
};
/**
 * medicion_indicador without action
 */
export type medicion_indicadorDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the medicion_indicador
     */
    select?: Prisma.medicion_indicadorSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the medicion_indicador
     */
    omit?: Prisma.medicion_indicadorOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.medicion_indicadorInclude<ExtArgs> | null;
};
export {};
//# sourceMappingURL=medicion_indicador.d.ts.map