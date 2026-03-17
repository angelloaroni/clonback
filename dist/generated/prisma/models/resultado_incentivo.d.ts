import type * as runtime from "@prisma/client/runtime/library";
import type * as Prisma from "../internal/prismaNamespace.js";
/**
 * Model resultado_incentivo
 *
 */
export type resultado_incentivoModel = runtime.Types.Result.DefaultSelection<Prisma.$resultado_incentivoPayload>;
export type AggregateResultado_incentivo = {
    _count: Resultado_incentivoCountAggregateOutputType | null;
    _avg: Resultado_incentivoAvgAggregateOutputType | null;
    _sum: Resultado_incentivoSumAggregateOutputType | null;
    _min: Resultado_incentivoMinAggregateOutputType | null;
    _max: Resultado_incentivoMaxAggregateOutputType | null;
};
export type Resultado_incentivoAvgAggregateOutputType = {
    id_resultado: number | null;
    id_medicion: number | null;
    monto_calculado: runtime.Decimal | null;
};
export type Resultado_incentivoSumAggregateOutputType = {
    id_resultado: number | null;
    id_medicion: number | null;
    monto_calculado: runtime.Decimal | null;
};
export type Resultado_incentivoMinAggregateOutputType = {
    id_resultado: number | null;
    id_medicion: number | null;
    tipo_resultado: string | null;
    monto_calculado: runtime.Decimal | null;
    estado_aprobacion: string | null;
    fecha_aprobacion: Date | null;
};
export type Resultado_incentivoMaxAggregateOutputType = {
    id_resultado: number | null;
    id_medicion: number | null;
    tipo_resultado: string | null;
    monto_calculado: runtime.Decimal | null;
    estado_aprobacion: string | null;
    fecha_aprobacion: Date | null;
};
export type Resultado_incentivoCountAggregateOutputType = {
    id_resultado: number;
    id_medicion: number;
    tipo_resultado: number;
    monto_calculado: number;
    estado_aprobacion: number;
    fecha_aprobacion: number;
    _all: number;
};
export type Resultado_incentivoAvgAggregateInputType = {
    id_resultado?: true;
    id_medicion?: true;
    monto_calculado?: true;
};
export type Resultado_incentivoSumAggregateInputType = {
    id_resultado?: true;
    id_medicion?: true;
    monto_calculado?: true;
};
export type Resultado_incentivoMinAggregateInputType = {
    id_resultado?: true;
    id_medicion?: true;
    tipo_resultado?: true;
    monto_calculado?: true;
    estado_aprobacion?: true;
    fecha_aprobacion?: true;
};
export type Resultado_incentivoMaxAggregateInputType = {
    id_resultado?: true;
    id_medicion?: true;
    tipo_resultado?: true;
    monto_calculado?: true;
    estado_aprobacion?: true;
    fecha_aprobacion?: true;
};
export type Resultado_incentivoCountAggregateInputType = {
    id_resultado?: true;
    id_medicion?: true;
    tipo_resultado?: true;
    monto_calculado?: true;
    estado_aprobacion?: true;
    fecha_aprobacion?: true;
    _all?: true;
};
export type Resultado_incentivoAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which resultado_incentivo to aggregate.
     */
    where?: Prisma.resultado_incentivoWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of resultado_incentivos to fetch.
     */
    orderBy?: Prisma.resultado_incentivoOrderByWithRelationInput | Prisma.resultado_incentivoOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.resultado_incentivoWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` resultado_incentivos from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` resultado_incentivos.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned resultado_incentivos
    **/
    _count?: true | Resultado_incentivoCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
    **/
    _avg?: Resultado_incentivoAvgAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
    **/
    _sum?: Resultado_incentivoSumAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: Resultado_incentivoMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: Resultado_incentivoMaxAggregateInputType;
};
export type GetResultado_incentivoAggregateType<T extends Resultado_incentivoAggregateArgs> = {
    [P in keyof T & keyof AggregateResultado_incentivo]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateResultado_incentivo[P]> : Prisma.GetScalarType<T[P], AggregateResultado_incentivo[P]>;
};
export type resultado_incentivoGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.resultado_incentivoWhereInput;
    orderBy?: Prisma.resultado_incentivoOrderByWithAggregationInput | Prisma.resultado_incentivoOrderByWithAggregationInput[];
    by: Prisma.Resultado_incentivoScalarFieldEnum[] | Prisma.Resultado_incentivoScalarFieldEnum;
    having?: Prisma.resultado_incentivoScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: Resultado_incentivoCountAggregateInputType | true;
    _avg?: Resultado_incentivoAvgAggregateInputType;
    _sum?: Resultado_incentivoSumAggregateInputType;
    _min?: Resultado_incentivoMinAggregateInputType;
    _max?: Resultado_incentivoMaxAggregateInputType;
};
export type Resultado_incentivoGroupByOutputType = {
    id_resultado: number;
    id_medicion: number | null;
    tipo_resultado: string | null;
    monto_calculado: runtime.Decimal | null;
    estado_aprobacion: string | null;
    fecha_aprobacion: Date | null;
    _count: Resultado_incentivoCountAggregateOutputType | null;
    _avg: Resultado_incentivoAvgAggregateOutputType | null;
    _sum: Resultado_incentivoSumAggregateOutputType | null;
    _min: Resultado_incentivoMinAggregateOutputType | null;
    _max: Resultado_incentivoMaxAggregateOutputType | null;
};
type GetResultado_incentivoGroupByPayload<T extends resultado_incentivoGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<Resultado_incentivoGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof Resultado_incentivoGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], Resultado_incentivoGroupByOutputType[P]> : Prisma.GetScalarType<T[P], Resultado_incentivoGroupByOutputType[P]>;
}>>;
export type resultado_incentivoWhereInput = {
    AND?: Prisma.resultado_incentivoWhereInput | Prisma.resultado_incentivoWhereInput[];
    OR?: Prisma.resultado_incentivoWhereInput[];
    NOT?: Prisma.resultado_incentivoWhereInput | Prisma.resultado_incentivoWhereInput[];
    id_resultado?: Prisma.IntFilter<"resultado_incentivo"> | number;
    id_medicion?: Prisma.IntNullableFilter<"resultado_incentivo"> | number | null;
    tipo_resultado?: Prisma.StringNullableFilter<"resultado_incentivo"> | string | null;
    monto_calculado?: Prisma.DecimalNullableFilter<"resultado_incentivo"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    estado_aprobacion?: Prisma.StringNullableFilter<"resultado_incentivo"> | string | null;
    fecha_aprobacion?: Prisma.DateTimeNullableFilter<"resultado_incentivo"> | Date | string | null;
    medicion?: Prisma.XOR<Prisma.Medicion_indicadorNullableScalarRelationFilter, Prisma.medicion_indicadorWhereInput> | null;
};
export type resultado_incentivoOrderByWithRelationInput = {
    id_resultado?: Prisma.SortOrder;
    id_medicion?: Prisma.SortOrderInput | Prisma.SortOrder;
    tipo_resultado?: Prisma.SortOrderInput | Prisma.SortOrder;
    monto_calculado?: Prisma.SortOrderInput | Prisma.SortOrder;
    estado_aprobacion?: Prisma.SortOrderInput | Prisma.SortOrder;
    fecha_aprobacion?: Prisma.SortOrderInput | Prisma.SortOrder;
    medicion?: Prisma.medicion_indicadorOrderByWithRelationInput;
};
export type resultado_incentivoWhereUniqueInput = Prisma.AtLeast<{
    id_resultado?: number;
    AND?: Prisma.resultado_incentivoWhereInput | Prisma.resultado_incentivoWhereInput[];
    OR?: Prisma.resultado_incentivoWhereInput[];
    NOT?: Prisma.resultado_incentivoWhereInput | Prisma.resultado_incentivoWhereInput[];
    id_medicion?: Prisma.IntNullableFilter<"resultado_incentivo"> | number | null;
    tipo_resultado?: Prisma.StringNullableFilter<"resultado_incentivo"> | string | null;
    monto_calculado?: Prisma.DecimalNullableFilter<"resultado_incentivo"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    estado_aprobacion?: Prisma.StringNullableFilter<"resultado_incentivo"> | string | null;
    fecha_aprobacion?: Prisma.DateTimeNullableFilter<"resultado_incentivo"> | Date | string | null;
    medicion?: Prisma.XOR<Prisma.Medicion_indicadorNullableScalarRelationFilter, Prisma.medicion_indicadorWhereInput> | null;
}, "id_resultado">;
export type resultado_incentivoOrderByWithAggregationInput = {
    id_resultado?: Prisma.SortOrder;
    id_medicion?: Prisma.SortOrderInput | Prisma.SortOrder;
    tipo_resultado?: Prisma.SortOrderInput | Prisma.SortOrder;
    monto_calculado?: Prisma.SortOrderInput | Prisma.SortOrder;
    estado_aprobacion?: Prisma.SortOrderInput | Prisma.SortOrder;
    fecha_aprobacion?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.resultado_incentivoCountOrderByAggregateInput;
    _avg?: Prisma.resultado_incentivoAvgOrderByAggregateInput;
    _max?: Prisma.resultado_incentivoMaxOrderByAggregateInput;
    _min?: Prisma.resultado_incentivoMinOrderByAggregateInput;
    _sum?: Prisma.resultado_incentivoSumOrderByAggregateInput;
};
export type resultado_incentivoScalarWhereWithAggregatesInput = {
    AND?: Prisma.resultado_incentivoScalarWhereWithAggregatesInput | Prisma.resultado_incentivoScalarWhereWithAggregatesInput[];
    OR?: Prisma.resultado_incentivoScalarWhereWithAggregatesInput[];
    NOT?: Prisma.resultado_incentivoScalarWhereWithAggregatesInput | Prisma.resultado_incentivoScalarWhereWithAggregatesInput[];
    id_resultado?: Prisma.IntWithAggregatesFilter<"resultado_incentivo"> | number;
    id_medicion?: Prisma.IntNullableWithAggregatesFilter<"resultado_incentivo"> | number | null;
    tipo_resultado?: Prisma.StringNullableWithAggregatesFilter<"resultado_incentivo"> | string | null;
    monto_calculado?: Prisma.DecimalNullableWithAggregatesFilter<"resultado_incentivo"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    estado_aprobacion?: Prisma.StringNullableWithAggregatesFilter<"resultado_incentivo"> | string | null;
    fecha_aprobacion?: Prisma.DateTimeNullableWithAggregatesFilter<"resultado_incentivo"> | Date | string | null;
};
export type resultado_incentivoCreateInput = {
    tipo_resultado?: string | null;
    monto_calculado?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    estado_aprobacion?: string | null;
    fecha_aprobacion?: Date | string | null;
    medicion?: Prisma.medicion_indicadorCreateNestedOneWithoutResultadosInput;
};
export type resultado_incentivoUncheckedCreateInput = {
    id_resultado?: number;
    id_medicion?: number | null;
    tipo_resultado?: string | null;
    monto_calculado?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    estado_aprobacion?: string | null;
    fecha_aprobacion?: Date | string | null;
};
export type resultado_incentivoUpdateInput = {
    tipo_resultado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    monto_calculado?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    estado_aprobacion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    fecha_aprobacion?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    medicion?: Prisma.medicion_indicadorUpdateOneWithoutResultadosNestedInput;
};
export type resultado_incentivoUncheckedUpdateInput = {
    id_resultado?: Prisma.IntFieldUpdateOperationsInput | number;
    id_medicion?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    tipo_resultado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    monto_calculado?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    estado_aprobacion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    fecha_aprobacion?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type resultado_incentivoCreateManyInput = {
    id_resultado?: number;
    id_medicion?: number | null;
    tipo_resultado?: string | null;
    monto_calculado?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    estado_aprobacion?: string | null;
    fecha_aprobacion?: Date | string | null;
};
export type resultado_incentivoUpdateManyMutationInput = {
    tipo_resultado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    monto_calculado?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    estado_aprobacion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    fecha_aprobacion?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type resultado_incentivoUncheckedUpdateManyInput = {
    id_resultado?: Prisma.IntFieldUpdateOperationsInput | number;
    id_medicion?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    tipo_resultado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    monto_calculado?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    estado_aprobacion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    fecha_aprobacion?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type Resultado_incentivoListRelationFilter = {
    every?: Prisma.resultado_incentivoWhereInput;
    some?: Prisma.resultado_incentivoWhereInput;
    none?: Prisma.resultado_incentivoWhereInput;
};
export type resultado_incentivoOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type resultado_incentivoCountOrderByAggregateInput = {
    id_resultado?: Prisma.SortOrder;
    id_medicion?: Prisma.SortOrder;
    tipo_resultado?: Prisma.SortOrder;
    monto_calculado?: Prisma.SortOrder;
    estado_aprobacion?: Prisma.SortOrder;
    fecha_aprobacion?: Prisma.SortOrder;
};
export type resultado_incentivoAvgOrderByAggregateInput = {
    id_resultado?: Prisma.SortOrder;
    id_medicion?: Prisma.SortOrder;
    monto_calculado?: Prisma.SortOrder;
};
export type resultado_incentivoMaxOrderByAggregateInput = {
    id_resultado?: Prisma.SortOrder;
    id_medicion?: Prisma.SortOrder;
    tipo_resultado?: Prisma.SortOrder;
    monto_calculado?: Prisma.SortOrder;
    estado_aprobacion?: Prisma.SortOrder;
    fecha_aprobacion?: Prisma.SortOrder;
};
export type resultado_incentivoMinOrderByAggregateInput = {
    id_resultado?: Prisma.SortOrder;
    id_medicion?: Prisma.SortOrder;
    tipo_resultado?: Prisma.SortOrder;
    monto_calculado?: Prisma.SortOrder;
    estado_aprobacion?: Prisma.SortOrder;
    fecha_aprobacion?: Prisma.SortOrder;
};
export type resultado_incentivoSumOrderByAggregateInput = {
    id_resultado?: Prisma.SortOrder;
    id_medicion?: Prisma.SortOrder;
    monto_calculado?: Prisma.SortOrder;
};
export type resultado_incentivoCreateNestedManyWithoutMedicionInput = {
    create?: Prisma.XOR<Prisma.resultado_incentivoCreateWithoutMedicionInput, Prisma.resultado_incentivoUncheckedCreateWithoutMedicionInput> | Prisma.resultado_incentivoCreateWithoutMedicionInput[] | Prisma.resultado_incentivoUncheckedCreateWithoutMedicionInput[];
    connectOrCreate?: Prisma.resultado_incentivoCreateOrConnectWithoutMedicionInput | Prisma.resultado_incentivoCreateOrConnectWithoutMedicionInput[];
    createMany?: Prisma.resultado_incentivoCreateManyMedicionInputEnvelope;
    connect?: Prisma.resultado_incentivoWhereUniqueInput | Prisma.resultado_incentivoWhereUniqueInput[];
};
export type resultado_incentivoUncheckedCreateNestedManyWithoutMedicionInput = {
    create?: Prisma.XOR<Prisma.resultado_incentivoCreateWithoutMedicionInput, Prisma.resultado_incentivoUncheckedCreateWithoutMedicionInput> | Prisma.resultado_incentivoCreateWithoutMedicionInput[] | Prisma.resultado_incentivoUncheckedCreateWithoutMedicionInput[];
    connectOrCreate?: Prisma.resultado_incentivoCreateOrConnectWithoutMedicionInput | Prisma.resultado_incentivoCreateOrConnectWithoutMedicionInput[];
    createMany?: Prisma.resultado_incentivoCreateManyMedicionInputEnvelope;
    connect?: Prisma.resultado_incentivoWhereUniqueInput | Prisma.resultado_incentivoWhereUniqueInput[];
};
export type resultado_incentivoUpdateManyWithoutMedicionNestedInput = {
    create?: Prisma.XOR<Prisma.resultado_incentivoCreateWithoutMedicionInput, Prisma.resultado_incentivoUncheckedCreateWithoutMedicionInput> | Prisma.resultado_incentivoCreateWithoutMedicionInput[] | Prisma.resultado_incentivoUncheckedCreateWithoutMedicionInput[];
    connectOrCreate?: Prisma.resultado_incentivoCreateOrConnectWithoutMedicionInput | Prisma.resultado_incentivoCreateOrConnectWithoutMedicionInput[];
    upsert?: Prisma.resultado_incentivoUpsertWithWhereUniqueWithoutMedicionInput | Prisma.resultado_incentivoUpsertWithWhereUniqueWithoutMedicionInput[];
    createMany?: Prisma.resultado_incentivoCreateManyMedicionInputEnvelope;
    set?: Prisma.resultado_incentivoWhereUniqueInput | Prisma.resultado_incentivoWhereUniqueInput[];
    disconnect?: Prisma.resultado_incentivoWhereUniqueInput | Prisma.resultado_incentivoWhereUniqueInput[];
    delete?: Prisma.resultado_incentivoWhereUniqueInput | Prisma.resultado_incentivoWhereUniqueInput[];
    connect?: Prisma.resultado_incentivoWhereUniqueInput | Prisma.resultado_incentivoWhereUniqueInput[];
    update?: Prisma.resultado_incentivoUpdateWithWhereUniqueWithoutMedicionInput | Prisma.resultado_incentivoUpdateWithWhereUniqueWithoutMedicionInput[];
    updateMany?: Prisma.resultado_incentivoUpdateManyWithWhereWithoutMedicionInput | Prisma.resultado_incentivoUpdateManyWithWhereWithoutMedicionInput[];
    deleteMany?: Prisma.resultado_incentivoScalarWhereInput | Prisma.resultado_incentivoScalarWhereInput[];
};
export type resultado_incentivoUncheckedUpdateManyWithoutMedicionNestedInput = {
    create?: Prisma.XOR<Prisma.resultado_incentivoCreateWithoutMedicionInput, Prisma.resultado_incentivoUncheckedCreateWithoutMedicionInput> | Prisma.resultado_incentivoCreateWithoutMedicionInput[] | Prisma.resultado_incentivoUncheckedCreateWithoutMedicionInput[];
    connectOrCreate?: Prisma.resultado_incentivoCreateOrConnectWithoutMedicionInput | Prisma.resultado_incentivoCreateOrConnectWithoutMedicionInput[];
    upsert?: Prisma.resultado_incentivoUpsertWithWhereUniqueWithoutMedicionInput | Prisma.resultado_incentivoUpsertWithWhereUniqueWithoutMedicionInput[];
    createMany?: Prisma.resultado_incentivoCreateManyMedicionInputEnvelope;
    set?: Prisma.resultado_incentivoWhereUniqueInput | Prisma.resultado_incentivoWhereUniqueInput[];
    disconnect?: Prisma.resultado_incentivoWhereUniqueInput | Prisma.resultado_incentivoWhereUniqueInput[];
    delete?: Prisma.resultado_incentivoWhereUniqueInput | Prisma.resultado_incentivoWhereUniqueInput[];
    connect?: Prisma.resultado_incentivoWhereUniqueInput | Prisma.resultado_incentivoWhereUniqueInput[];
    update?: Prisma.resultado_incentivoUpdateWithWhereUniqueWithoutMedicionInput | Prisma.resultado_incentivoUpdateWithWhereUniqueWithoutMedicionInput[];
    updateMany?: Prisma.resultado_incentivoUpdateManyWithWhereWithoutMedicionInput | Prisma.resultado_incentivoUpdateManyWithWhereWithoutMedicionInput[];
    deleteMany?: Prisma.resultado_incentivoScalarWhereInput | Prisma.resultado_incentivoScalarWhereInput[];
};
export type resultado_incentivoCreateWithoutMedicionInput = {
    tipo_resultado?: string | null;
    monto_calculado?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    estado_aprobacion?: string | null;
    fecha_aprobacion?: Date | string | null;
};
export type resultado_incentivoUncheckedCreateWithoutMedicionInput = {
    id_resultado?: number;
    tipo_resultado?: string | null;
    monto_calculado?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    estado_aprobacion?: string | null;
    fecha_aprobacion?: Date | string | null;
};
export type resultado_incentivoCreateOrConnectWithoutMedicionInput = {
    where: Prisma.resultado_incentivoWhereUniqueInput;
    create: Prisma.XOR<Prisma.resultado_incentivoCreateWithoutMedicionInput, Prisma.resultado_incentivoUncheckedCreateWithoutMedicionInput>;
};
export type resultado_incentivoCreateManyMedicionInputEnvelope = {
    data: Prisma.resultado_incentivoCreateManyMedicionInput | Prisma.resultado_incentivoCreateManyMedicionInput[];
    skipDuplicates?: boolean;
};
export type resultado_incentivoUpsertWithWhereUniqueWithoutMedicionInput = {
    where: Prisma.resultado_incentivoWhereUniqueInput;
    update: Prisma.XOR<Prisma.resultado_incentivoUpdateWithoutMedicionInput, Prisma.resultado_incentivoUncheckedUpdateWithoutMedicionInput>;
    create: Prisma.XOR<Prisma.resultado_incentivoCreateWithoutMedicionInput, Prisma.resultado_incentivoUncheckedCreateWithoutMedicionInput>;
};
export type resultado_incentivoUpdateWithWhereUniqueWithoutMedicionInput = {
    where: Prisma.resultado_incentivoWhereUniqueInput;
    data: Prisma.XOR<Prisma.resultado_incentivoUpdateWithoutMedicionInput, Prisma.resultado_incentivoUncheckedUpdateWithoutMedicionInput>;
};
export type resultado_incentivoUpdateManyWithWhereWithoutMedicionInput = {
    where: Prisma.resultado_incentivoScalarWhereInput;
    data: Prisma.XOR<Prisma.resultado_incentivoUpdateManyMutationInput, Prisma.resultado_incentivoUncheckedUpdateManyWithoutMedicionInput>;
};
export type resultado_incentivoScalarWhereInput = {
    AND?: Prisma.resultado_incentivoScalarWhereInput | Prisma.resultado_incentivoScalarWhereInput[];
    OR?: Prisma.resultado_incentivoScalarWhereInput[];
    NOT?: Prisma.resultado_incentivoScalarWhereInput | Prisma.resultado_incentivoScalarWhereInput[];
    id_resultado?: Prisma.IntFilter<"resultado_incentivo"> | number;
    id_medicion?: Prisma.IntNullableFilter<"resultado_incentivo"> | number | null;
    tipo_resultado?: Prisma.StringNullableFilter<"resultado_incentivo"> | string | null;
    monto_calculado?: Prisma.DecimalNullableFilter<"resultado_incentivo"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    estado_aprobacion?: Prisma.StringNullableFilter<"resultado_incentivo"> | string | null;
    fecha_aprobacion?: Prisma.DateTimeNullableFilter<"resultado_incentivo"> | Date | string | null;
};
export type resultado_incentivoCreateManyMedicionInput = {
    id_resultado?: number;
    tipo_resultado?: string | null;
    monto_calculado?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    estado_aprobacion?: string | null;
    fecha_aprobacion?: Date | string | null;
};
export type resultado_incentivoUpdateWithoutMedicionInput = {
    tipo_resultado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    monto_calculado?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    estado_aprobacion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    fecha_aprobacion?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type resultado_incentivoUncheckedUpdateWithoutMedicionInput = {
    id_resultado?: Prisma.IntFieldUpdateOperationsInput | number;
    tipo_resultado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    monto_calculado?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    estado_aprobacion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    fecha_aprobacion?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type resultado_incentivoUncheckedUpdateManyWithoutMedicionInput = {
    id_resultado?: Prisma.IntFieldUpdateOperationsInput | number;
    tipo_resultado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    monto_calculado?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    estado_aprobacion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    fecha_aprobacion?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type resultado_incentivoSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id_resultado?: boolean;
    id_medicion?: boolean;
    tipo_resultado?: boolean;
    monto_calculado?: boolean;
    estado_aprobacion?: boolean;
    fecha_aprobacion?: boolean;
    medicion?: boolean | Prisma.resultado_incentivo$medicionArgs<ExtArgs>;
}, ExtArgs["result"]["resultado_incentivo"]>;
export type resultado_incentivoSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id_resultado?: boolean;
    id_medicion?: boolean;
    tipo_resultado?: boolean;
    monto_calculado?: boolean;
    estado_aprobacion?: boolean;
    fecha_aprobacion?: boolean;
    medicion?: boolean | Prisma.resultado_incentivo$medicionArgs<ExtArgs>;
}, ExtArgs["result"]["resultado_incentivo"]>;
export type resultado_incentivoSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id_resultado?: boolean;
    id_medicion?: boolean;
    tipo_resultado?: boolean;
    monto_calculado?: boolean;
    estado_aprobacion?: boolean;
    fecha_aprobacion?: boolean;
    medicion?: boolean | Prisma.resultado_incentivo$medicionArgs<ExtArgs>;
}, ExtArgs["result"]["resultado_incentivo"]>;
export type resultado_incentivoSelectScalar = {
    id_resultado?: boolean;
    id_medicion?: boolean;
    tipo_resultado?: boolean;
    monto_calculado?: boolean;
    estado_aprobacion?: boolean;
    fecha_aprobacion?: boolean;
};
export type resultado_incentivoOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id_resultado" | "id_medicion" | "tipo_resultado" | "monto_calculado" | "estado_aprobacion" | "fecha_aprobacion", ExtArgs["result"]["resultado_incentivo"]>;
export type resultado_incentivoInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    medicion?: boolean | Prisma.resultado_incentivo$medicionArgs<ExtArgs>;
};
export type resultado_incentivoIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    medicion?: boolean | Prisma.resultado_incentivo$medicionArgs<ExtArgs>;
};
export type resultado_incentivoIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    medicion?: boolean | Prisma.resultado_incentivo$medicionArgs<ExtArgs>;
};
export type $resultado_incentivoPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "resultado_incentivo";
    objects: {
        medicion: Prisma.$medicion_indicadorPayload<ExtArgs> | null;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id_resultado: number;
        id_medicion: number | null;
        tipo_resultado: string | null;
        monto_calculado: runtime.Decimal | null;
        estado_aprobacion: string | null;
        fecha_aprobacion: Date | null;
    }, ExtArgs["result"]["resultado_incentivo"]>;
    composites: {};
};
export type resultado_incentivoGetPayload<S extends boolean | null | undefined | resultado_incentivoDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$resultado_incentivoPayload, S>;
export type resultado_incentivoCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<resultado_incentivoFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: Resultado_incentivoCountAggregateInputType | true;
};
export interface resultado_incentivoDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['resultado_incentivo'];
        meta: {
            name: 'resultado_incentivo';
        };
    };
    /**
     * Find zero or one Resultado_incentivo that matches the filter.
     * @param {resultado_incentivoFindUniqueArgs} args - Arguments to find a Resultado_incentivo
     * @example
     * // Get one Resultado_incentivo
     * const resultado_incentivo = await prisma.resultado_incentivo.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends resultado_incentivoFindUniqueArgs>(args: Prisma.SelectSubset<T, resultado_incentivoFindUniqueArgs<ExtArgs>>): Prisma.Prisma__resultado_incentivoClient<runtime.Types.Result.GetResult<Prisma.$resultado_incentivoPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one Resultado_incentivo that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {resultado_incentivoFindUniqueOrThrowArgs} args - Arguments to find a Resultado_incentivo
     * @example
     * // Get one Resultado_incentivo
     * const resultado_incentivo = await prisma.resultado_incentivo.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends resultado_incentivoFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, resultado_incentivoFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__resultado_incentivoClient<runtime.Types.Result.GetResult<Prisma.$resultado_incentivoPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Resultado_incentivo that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {resultado_incentivoFindFirstArgs} args - Arguments to find a Resultado_incentivo
     * @example
     * // Get one Resultado_incentivo
     * const resultado_incentivo = await prisma.resultado_incentivo.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends resultado_incentivoFindFirstArgs>(args?: Prisma.SelectSubset<T, resultado_incentivoFindFirstArgs<ExtArgs>>): Prisma.Prisma__resultado_incentivoClient<runtime.Types.Result.GetResult<Prisma.$resultado_incentivoPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Resultado_incentivo that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {resultado_incentivoFindFirstOrThrowArgs} args - Arguments to find a Resultado_incentivo
     * @example
     * // Get one Resultado_incentivo
     * const resultado_incentivo = await prisma.resultado_incentivo.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends resultado_incentivoFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, resultado_incentivoFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__resultado_incentivoClient<runtime.Types.Result.GetResult<Prisma.$resultado_incentivoPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more Resultado_incentivos that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {resultado_incentivoFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Resultado_incentivos
     * const resultado_incentivos = await prisma.resultado_incentivo.findMany()
     *
     * // Get first 10 Resultado_incentivos
     * const resultado_incentivos = await prisma.resultado_incentivo.findMany({ take: 10 })
     *
     * // Only select the `id_resultado`
     * const resultado_incentivoWithId_resultadoOnly = await prisma.resultado_incentivo.findMany({ select: { id_resultado: true } })
     *
     */
    findMany<T extends resultado_incentivoFindManyArgs>(args?: Prisma.SelectSubset<T, resultado_incentivoFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$resultado_incentivoPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a Resultado_incentivo.
     * @param {resultado_incentivoCreateArgs} args - Arguments to create a Resultado_incentivo.
     * @example
     * // Create one Resultado_incentivo
     * const Resultado_incentivo = await prisma.resultado_incentivo.create({
     *   data: {
     *     // ... data to create a Resultado_incentivo
     *   }
     * })
     *
     */
    create<T extends resultado_incentivoCreateArgs>(args: Prisma.SelectSubset<T, resultado_incentivoCreateArgs<ExtArgs>>): Prisma.Prisma__resultado_incentivoClient<runtime.Types.Result.GetResult<Prisma.$resultado_incentivoPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many Resultado_incentivos.
     * @param {resultado_incentivoCreateManyArgs} args - Arguments to create many Resultado_incentivos.
     * @example
     * // Create many Resultado_incentivos
     * const resultado_incentivo = await prisma.resultado_incentivo.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends resultado_incentivoCreateManyArgs>(args?: Prisma.SelectSubset<T, resultado_incentivoCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create many Resultado_incentivos and returns the data saved in the database.
     * @param {resultado_incentivoCreateManyAndReturnArgs} args - Arguments to create many Resultado_incentivos.
     * @example
     * // Create many Resultado_incentivos
     * const resultado_incentivo = await prisma.resultado_incentivo.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many Resultado_incentivos and only return the `id_resultado`
     * const resultado_incentivoWithId_resultadoOnly = await prisma.resultado_incentivo.createManyAndReturn({
     *   select: { id_resultado: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends resultado_incentivoCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, resultado_incentivoCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$resultado_incentivoPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    /**
     * Delete a Resultado_incentivo.
     * @param {resultado_incentivoDeleteArgs} args - Arguments to delete one Resultado_incentivo.
     * @example
     * // Delete one Resultado_incentivo
     * const Resultado_incentivo = await prisma.resultado_incentivo.delete({
     *   where: {
     *     // ... filter to delete one Resultado_incentivo
     *   }
     * })
     *
     */
    delete<T extends resultado_incentivoDeleteArgs>(args: Prisma.SelectSubset<T, resultado_incentivoDeleteArgs<ExtArgs>>): Prisma.Prisma__resultado_incentivoClient<runtime.Types.Result.GetResult<Prisma.$resultado_incentivoPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one Resultado_incentivo.
     * @param {resultado_incentivoUpdateArgs} args - Arguments to update one Resultado_incentivo.
     * @example
     * // Update one Resultado_incentivo
     * const resultado_incentivo = await prisma.resultado_incentivo.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends resultado_incentivoUpdateArgs>(args: Prisma.SelectSubset<T, resultado_incentivoUpdateArgs<ExtArgs>>): Prisma.Prisma__resultado_incentivoClient<runtime.Types.Result.GetResult<Prisma.$resultado_incentivoPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more Resultado_incentivos.
     * @param {resultado_incentivoDeleteManyArgs} args - Arguments to filter Resultado_incentivos to delete.
     * @example
     * // Delete a few Resultado_incentivos
     * const { count } = await prisma.resultado_incentivo.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends resultado_incentivoDeleteManyArgs>(args?: Prisma.SelectSubset<T, resultado_incentivoDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Resultado_incentivos.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {resultado_incentivoUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Resultado_incentivos
     * const resultado_incentivo = await prisma.resultado_incentivo.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends resultado_incentivoUpdateManyArgs>(args: Prisma.SelectSubset<T, resultado_incentivoUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Resultado_incentivos and returns the data updated in the database.
     * @param {resultado_incentivoUpdateManyAndReturnArgs} args - Arguments to update many Resultado_incentivos.
     * @example
     * // Update many Resultado_incentivos
     * const resultado_incentivo = await prisma.resultado_incentivo.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more Resultado_incentivos and only return the `id_resultado`
     * const resultado_incentivoWithId_resultadoOnly = await prisma.resultado_incentivo.updateManyAndReturn({
     *   select: { id_resultado: true },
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
    updateManyAndReturn<T extends resultado_incentivoUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, resultado_incentivoUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$resultado_incentivoPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    /**
     * Create or update one Resultado_incentivo.
     * @param {resultado_incentivoUpsertArgs} args - Arguments to update or create a Resultado_incentivo.
     * @example
     * // Update or create a Resultado_incentivo
     * const resultado_incentivo = await prisma.resultado_incentivo.upsert({
     *   create: {
     *     // ... data to create a Resultado_incentivo
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Resultado_incentivo we want to update
     *   }
     * })
     */
    upsert<T extends resultado_incentivoUpsertArgs>(args: Prisma.SelectSubset<T, resultado_incentivoUpsertArgs<ExtArgs>>): Prisma.Prisma__resultado_incentivoClient<runtime.Types.Result.GetResult<Prisma.$resultado_incentivoPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of Resultado_incentivos.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {resultado_incentivoCountArgs} args - Arguments to filter Resultado_incentivos to count.
     * @example
     * // Count the number of Resultado_incentivos
     * const count = await prisma.resultado_incentivo.count({
     *   where: {
     *     // ... the filter for the Resultado_incentivos we want to count
     *   }
     * })
    **/
    count<T extends resultado_incentivoCountArgs>(args?: Prisma.Subset<T, resultado_incentivoCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], Resultado_incentivoCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a Resultado_incentivo.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Resultado_incentivoAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends Resultado_incentivoAggregateArgs>(args: Prisma.Subset<T, Resultado_incentivoAggregateArgs>): Prisma.PrismaPromise<GetResultado_incentivoAggregateType<T>>;
    /**
     * Group by Resultado_incentivo.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {resultado_incentivoGroupByArgs} args - Group by arguments.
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
    groupBy<T extends resultado_incentivoGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: resultado_incentivoGroupByArgs['orderBy'];
    } : {
        orderBy?: resultado_incentivoGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, resultado_incentivoGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetResultado_incentivoGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the resultado_incentivo model
     */
    readonly fields: resultado_incentivoFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for resultado_incentivo.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__resultado_incentivoClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    medicion<T extends Prisma.resultado_incentivo$medicionArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.resultado_incentivo$medicionArgs<ExtArgs>>): Prisma.Prisma__medicion_indicadorClient<runtime.Types.Result.GetResult<Prisma.$medicion_indicadorPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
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
 * Fields of the resultado_incentivo model
 */
export interface resultado_incentivoFieldRefs {
    readonly id_resultado: Prisma.FieldRef<"resultado_incentivo", 'Int'>;
    readonly id_medicion: Prisma.FieldRef<"resultado_incentivo", 'Int'>;
    readonly tipo_resultado: Prisma.FieldRef<"resultado_incentivo", 'String'>;
    readonly monto_calculado: Prisma.FieldRef<"resultado_incentivo", 'Decimal'>;
    readonly estado_aprobacion: Prisma.FieldRef<"resultado_incentivo", 'String'>;
    readonly fecha_aprobacion: Prisma.FieldRef<"resultado_incentivo", 'DateTime'>;
}
/**
 * resultado_incentivo findUnique
 */
export type resultado_incentivoFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which resultado_incentivo to fetch.
     */
    where: Prisma.resultado_incentivoWhereUniqueInput;
};
/**
 * resultado_incentivo findUniqueOrThrow
 */
export type resultado_incentivoFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which resultado_incentivo to fetch.
     */
    where: Prisma.resultado_incentivoWhereUniqueInput;
};
/**
 * resultado_incentivo findFirst
 */
export type resultado_incentivoFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which resultado_incentivo to fetch.
     */
    where?: Prisma.resultado_incentivoWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of resultado_incentivos to fetch.
     */
    orderBy?: Prisma.resultado_incentivoOrderByWithRelationInput | Prisma.resultado_incentivoOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for resultado_incentivos.
     */
    cursor?: Prisma.resultado_incentivoWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` resultado_incentivos from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` resultado_incentivos.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of resultado_incentivos.
     */
    distinct?: Prisma.Resultado_incentivoScalarFieldEnum | Prisma.Resultado_incentivoScalarFieldEnum[];
};
/**
 * resultado_incentivo findFirstOrThrow
 */
export type resultado_incentivoFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which resultado_incentivo to fetch.
     */
    where?: Prisma.resultado_incentivoWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of resultado_incentivos to fetch.
     */
    orderBy?: Prisma.resultado_incentivoOrderByWithRelationInput | Prisma.resultado_incentivoOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for resultado_incentivos.
     */
    cursor?: Prisma.resultado_incentivoWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` resultado_incentivos from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` resultado_incentivos.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of resultado_incentivos.
     */
    distinct?: Prisma.Resultado_incentivoScalarFieldEnum | Prisma.Resultado_incentivoScalarFieldEnum[];
};
/**
 * resultado_incentivo findMany
 */
export type resultado_incentivoFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which resultado_incentivos to fetch.
     */
    where?: Prisma.resultado_incentivoWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of resultado_incentivos to fetch.
     */
    orderBy?: Prisma.resultado_incentivoOrderByWithRelationInput | Prisma.resultado_incentivoOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing resultado_incentivos.
     */
    cursor?: Prisma.resultado_incentivoWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` resultado_incentivos from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` resultado_incentivos.
     */
    skip?: number;
    distinct?: Prisma.Resultado_incentivoScalarFieldEnum | Prisma.Resultado_incentivoScalarFieldEnum[];
};
/**
 * resultado_incentivo create
 */
export type resultado_incentivoCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to create a resultado_incentivo.
     */
    data?: Prisma.XOR<Prisma.resultado_incentivoCreateInput, Prisma.resultado_incentivoUncheckedCreateInput>;
};
/**
 * resultado_incentivo createMany
 */
export type resultado_incentivoCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many resultado_incentivos.
     */
    data: Prisma.resultado_incentivoCreateManyInput | Prisma.resultado_incentivoCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * resultado_incentivo createManyAndReturn
 */
export type resultado_incentivoCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the resultado_incentivo
     */
    select?: Prisma.resultado_incentivoSelectCreateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the resultado_incentivo
     */
    omit?: Prisma.resultado_incentivoOmit<ExtArgs> | null;
    /**
     * The data used to create many resultado_incentivos.
     */
    data: Prisma.resultado_incentivoCreateManyInput | Prisma.resultado_incentivoCreateManyInput[];
    skipDuplicates?: boolean;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.resultado_incentivoIncludeCreateManyAndReturn<ExtArgs> | null;
};
/**
 * resultado_incentivo update
 */
export type resultado_incentivoUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to update a resultado_incentivo.
     */
    data: Prisma.XOR<Prisma.resultado_incentivoUpdateInput, Prisma.resultado_incentivoUncheckedUpdateInput>;
    /**
     * Choose, which resultado_incentivo to update.
     */
    where: Prisma.resultado_incentivoWhereUniqueInput;
};
/**
 * resultado_incentivo updateMany
 */
export type resultado_incentivoUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update resultado_incentivos.
     */
    data: Prisma.XOR<Prisma.resultado_incentivoUpdateManyMutationInput, Prisma.resultado_incentivoUncheckedUpdateManyInput>;
    /**
     * Filter which resultado_incentivos to update
     */
    where?: Prisma.resultado_incentivoWhereInput;
    /**
     * Limit how many resultado_incentivos to update.
     */
    limit?: number;
};
/**
 * resultado_incentivo updateManyAndReturn
 */
export type resultado_incentivoUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the resultado_incentivo
     */
    select?: Prisma.resultado_incentivoSelectUpdateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the resultado_incentivo
     */
    omit?: Prisma.resultado_incentivoOmit<ExtArgs> | null;
    /**
     * The data used to update resultado_incentivos.
     */
    data: Prisma.XOR<Prisma.resultado_incentivoUpdateManyMutationInput, Prisma.resultado_incentivoUncheckedUpdateManyInput>;
    /**
     * Filter which resultado_incentivos to update
     */
    where?: Prisma.resultado_incentivoWhereInput;
    /**
     * Limit how many resultado_incentivos to update.
     */
    limit?: number;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.resultado_incentivoIncludeUpdateManyAndReturn<ExtArgs> | null;
};
/**
 * resultado_incentivo upsert
 */
export type resultado_incentivoUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The filter to search for the resultado_incentivo to update in case it exists.
     */
    where: Prisma.resultado_incentivoWhereUniqueInput;
    /**
     * In case the resultado_incentivo found by the `where` argument doesn't exist, create a new resultado_incentivo with this data.
     */
    create: Prisma.XOR<Prisma.resultado_incentivoCreateInput, Prisma.resultado_incentivoUncheckedCreateInput>;
    /**
     * In case the resultado_incentivo was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.resultado_incentivoUpdateInput, Prisma.resultado_incentivoUncheckedUpdateInput>;
};
/**
 * resultado_incentivo delete
 */
export type resultado_incentivoDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter which resultado_incentivo to delete.
     */
    where: Prisma.resultado_incentivoWhereUniqueInput;
};
/**
 * resultado_incentivo deleteMany
 */
export type resultado_incentivoDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which resultado_incentivos to delete
     */
    where?: Prisma.resultado_incentivoWhereInput;
    /**
     * Limit how many resultado_incentivos to delete.
     */
    limit?: number;
};
/**
 * resultado_incentivo.medicion
 */
export type resultado_incentivo$medicionArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    where?: Prisma.medicion_indicadorWhereInput;
};
/**
 * resultado_incentivo without action
 */
export type resultado_incentivoDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
};
export {};
//# sourceMappingURL=resultado_incentivo.d.ts.map