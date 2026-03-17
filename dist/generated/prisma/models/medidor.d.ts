import type * as runtime from "@prisma/client/runtime/library";
import type * as Prisma from "../internal/prismaNamespace.js";
/**
 * Model medidor
 *
 */
export type medidorModel = runtime.Types.Result.DefaultSelection<Prisma.$medidorPayload>;
export type AggregateMedidor = {
    _count: MedidorCountAggregateOutputType | null;
    _avg: MedidorAvgAggregateOutputType | null;
    _sum: MedidorSumAggregateOutputType | null;
    _min: MedidorMinAggregateOutputType | null;
    _max: MedidorMaxAggregateOutputType | null;
};
export type MedidorAvgAggregateOutputType = {
    id_medidor: number | null;
    id_suministro: number | null;
    diametro: number | null;
    lectura_actual: runtime.Decimal | null;
};
export type MedidorSumAggregateOutputType = {
    id_medidor: number | null;
    id_suministro: number | null;
    diametro: number | null;
    lectura_actual: runtime.Decimal | null;
};
export type MedidorMinAggregateOutputType = {
    id_medidor: number | null;
    id_suministro: number | null;
    numero_serie: string | null;
    marca: string | null;
    modelo: string | null;
    diametro: number | null;
    lectura_actual: runtime.Decimal | null;
    fecha_ultima_lectura: Date | null;
    estado_medidor: string | null;
    fecha_instalacion: Date | null;
};
export type MedidorMaxAggregateOutputType = {
    id_medidor: number | null;
    id_suministro: number | null;
    numero_serie: string | null;
    marca: string | null;
    modelo: string | null;
    diametro: number | null;
    lectura_actual: runtime.Decimal | null;
    fecha_ultima_lectura: Date | null;
    estado_medidor: string | null;
    fecha_instalacion: Date | null;
};
export type MedidorCountAggregateOutputType = {
    id_medidor: number;
    id_suministro: number;
    numero_serie: number;
    marca: number;
    modelo: number;
    diametro: number;
    lectura_actual: number;
    fecha_ultima_lectura: number;
    estado_medidor: number;
    fecha_instalacion: number;
    _all: number;
};
export type MedidorAvgAggregateInputType = {
    id_medidor?: true;
    id_suministro?: true;
    diametro?: true;
    lectura_actual?: true;
};
export type MedidorSumAggregateInputType = {
    id_medidor?: true;
    id_suministro?: true;
    diametro?: true;
    lectura_actual?: true;
};
export type MedidorMinAggregateInputType = {
    id_medidor?: true;
    id_suministro?: true;
    numero_serie?: true;
    marca?: true;
    modelo?: true;
    diametro?: true;
    lectura_actual?: true;
    fecha_ultima_lectura?: true;
    estado_medidor?: true;
    fecha_instalacion?: true;
};
export type MedidorMaxAggregateInputType = {
    id_medidor?: true;
    id_suministro?: true;
    numero_serie?: true;
    marca?: true;
    modelo?: true;
    diametro?: true;
    lectura_actual?: true;
    fecha_ultima_lectura?: true;
    estado_medidor?: true;
    fecha_instalacion?: true;
};
export type MedidorCountAggregateInputType = {
    id_medidor?: true;
    id_suministro?: true;
    numero_serie?: true;
    marca?: true;
    modelo?: true;
    diametro?: true;
    lectura_actual?: true;
    fecha_ultima_lectura?: true;
    estado_medidor?: true;
    fecha_instalacion?: true;
    _all?: true;
};
export type MedidorAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which medidor to aggregate.
     */
    where?: Prisma.medidorWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of medidors to fetch.
     */
    orderBy?: Prisma.medidorOrderByWithRelationInput | Prisma.medidorOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.medidorWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` medidors from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` medidors.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned medidors
    **/
    _count?: true | MedidorCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
    **/
    _avg?: MedidorAvgAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
    **/
    _sum?: MedidorSumAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: MedidorMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: MedidorMaxAggregateInputType;
};
export type GetMedidorAggregateType<T extends MedidorAggregateArgs> = {
    [P in keyof T & keyof AggregateMedidor]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateMedidor[P]> : Prisma.GetScalarType<T[P], AggregateMedidor[P]>;
};
export type medidorGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.medidorWhereInput;
    orderBy?: Prisma.medidorOrderByWithAggregationInput | Prisma.medidorOrderByWithAggregationInput[];
    by: Prisma.MedidorScalarFieldEnum[] | Prisma.MedidorScalarFieldEnum;
    having?: Prisma.medidorScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: MedidorCountAggregateInputType | true;
    _avg?: MedidorAvgAggregateInputType;
    _sum?: MedidorSumAggregateInputType;
    _min?: MedidorMinAggregateInputType;
    _max?: MedidorMaxAggregateInputType;
};
export type MedidorGroupByOutputType = {
    id_medidor: number;
    id_suministro: number | null;
    numero_serie: string | null;
    marca: string | null;
    modelo: string | null;
    diametro: number | null;
    lectura_actual: runtime.Decimal | null;
    fecha_ultima_lectura: Date | null;
    estado_medidor: string | null;
    fecha_instalacion: Date | null;
    _count: MedidorCountAggregateOutputType | null;
    _avg: MedidorAvgAggregateOutputType | null;
    _sum: MedidorSumAggregateOutputType | null;
    _min: MedidorMinAggregateOutputType | null;
    _max: MedidorMaxAggregateOutputType | null;
};
type GetMedidorGroupByPayload<T extends medidorGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<MedidorGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof MedidorGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], MedidorGroupByOutputType[P]> : Prisma.GetScalarType<T[P], MedidorGroupByOutputType[P]>;
}>>;
export type medidorWhereInput = {
    AND?: Prisma.medidorWhereInput | Prisma.medidorWhereInput[];
    OR?: Prisma.medidorWhereInput[];
    NOT?: Prisma.medidorWhereInput | Prisma.medidorWhereInput[];
    id_medidor?: Prisma.IntFilter<"medidor"> | number;
    id_suministro?: Prisma.IntNullableFilter<"medidor"> | number | null;
    numero_serie?: Prisma.StringNullableFilter<"medidor"> | string | null;
    marca?: Prisma.StringNullableFilter<"medidor"> | string | null;
    modelo?: Prisma.StringNullableFilter<"medidor"> | string | null;
    diametro?: Prisma.IntNullableFilter<"medidor"> | number | null;
    lectura_actual?: Prisma.DecimalNullableFilter<"medidor"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    fecha_ultima_lectura?: Prisma.DateTimeNullableFilter<"medidor"> | Date | string | null;
    estado_medidor?: Prisma.StringNullableFilter<"medidor"> | string | null;
    fecha_instalacion?: Prisma.DateTimeNullableFilter<"medidor"> | Date | string | null;
    suministro?: Prisma.XOR<Prisma.SuministroNullableScalarRelationFilter, Prisma.suministroWhereInput> | null;
};
export type medidorOrderByWithRelationInput = {
    id_medidor?: Prisma.SortOrder;
    id_suministro?: Prisma.SortOrderInput | Prisma.SortOrder;
    numero_serie?: Prisma.SortOrderInput | Prisma.SortOrder;
    marca?: Prisma.SortOrderInput | Prisma.SortOrder;
    modelo?: Prisma.SortOrderInput | Prisma.SortOrder;
    diametro?: Prisma.SortOrderInput | Prisma.SortOrder;
    lectura_actual?: Prisma.SortOrderInput | Prisma.SortOrder;
    fecha_ultima_lectura?: Prisma.SortOrderInput | Prisma.SortOrder;
    estado_medidor?: Prisma.SortOrderInput | Prisma.SortOrder;
    fecha_instalacion?: Prisma.SortOrderInput | Prisma.SortOrder;
    suministro?: Prisma.suministroOrderByWithRelationInput;
};
export type medidorWhereUniqueInput = Prisma.AtLeast<{
    id_medidor?: number;
    AND?: Prisma.medidorWhereInput | Prisma.medidorWhereInput[];
    OR?: Prisma.medidorWhereInput[];
    NOT?: Prisma.medidorWhereInput | Prisma.medidorWhereInput[];
    id_suministro?: Prisma.IntNullableFilter<"medidor"> | number | null;
    numero_serie?: Prisma.StringNullableFilter<"medidor"> | string | null;
    marca?: Prisma.StringNullableFilter<"medidor"> | string | null;
    modelo?: Prisma.StringNullableFilter<"medidor"> | string | null;
    diametro?: Prisma.IntNullableFilter<"medidor"> | number | null;
    lectura_actual?: Prisma.DecimalNullableFilter<"medidor"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    fecha_ultima_lectura?: Prisma.DateTimeNullableFilter<"medidor"> | Date | string | null;
    estado_medidor?: Prisma.StringNullableFilter<"medidor"> | string | null;
    fecha_instalacion?: Prisma.DateTimeNullableFilter<"medidor"> | Date | string | null;
    suministro?: Prisma.XOR<Prisma.SuministroNullableScalarRelationFilter, Prisma.suministroWhereInput> | null;
}, "id_medidor">;
export type medidorOrderByWithAggregationInput = {
    id_medidor?: Prisma.SortOrder;
    id_suministro?: Prisma.SortOrderInput | Prisma.SortOrder;
    numero_serie?: Prisma.SortOrderInput | Prisma.SortOrder;
    marca?: Prisma.SortOrderInput | Prisma.SortOrder;
    modelo?: Prisma.SortOrderInput | Prisma.SortOrder;
    diametro?: Prisma.SortOrderInput | Prisma.SortOrder;
    lectura_actual?: Prisma.SortOrderInput | Prisma.SortOrder;
    fecha_ultima_lectura?: Prisma.SortOrderInput | Prisma.SortOrder;
    estado_medidor?: Prisma.SortOrderInput | Prisma.SortOrder;
    fecha_instalacion?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.medidorCountOrderByAggregateInput;
    _avg?: Prisma.medidorAvgOrderByAggregateInput;
    _max?: Prisma.medidorMaxOrderByAggregateInput;
    _min?: Prisma.medidorMinOrderByAggregateInput;
    _sum?: Prisma.medidorSumOrderByAggregateInput;
};
export type medidorScalarWhereWithAggregatesInput = {
    AND?: Prisma.medidorScalarWhereWithAggregatesInput | Prisma.medidorScalarWhereWithAggregatesInput[];
    OR?: Prisma.medidorScalarWhereWithAggregatesInput[];
    NOT?: Prisma.medidorScalarWhereWithAggregatesInput | Prisma.medidorScalarWhereWithAggregatesInput[];
    id_medidor?: Prisma.IntWithAggregatesFilter<"medidor"> | number;
    id_suministro?: Prisma.IntNullableWithAggregatesFilter<"medidor"> | number | null;
    numero_serie?: Prisma.StringNullableWithAggregatesFilter<"medidor"> | string | null;
    marca?: Prisma.StringNullableWithAggregatesFilter<"medidor"> | string | null;
    modelo?: Prisma.StringNullableWithAggregatesFilter<"medidor"> | string | null;
    diametro?: Prisma.IntNullableWithAggregatesFilter<"medidor"> | number | null;
    lectura_actual?: Prisma.DecimalNullableWithAggregatesFilter<"medidor"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    fecha_ultima_lectura?: Prisma.DateTimeNullableWithAggregatesFilter<"medidor"> | Date | string | null;
    estado_medidor?: Prisma.StringNullableWithAggregatesFilter<"medidor"> | string | null;
    fecha_instalacion?: Prisma.DateTimeNullableWithAggregatesFilter<"medidor"> | Date | string | null;
};
export type medidorCreateInput = {
    numero_serie?: string | null;
    marca?: string | null;
    modelo?: string | null;
    diametro?: number | null;
    lectura_actual?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    fecha_ultima_lectura?: Date | string | null;
    estado_medidor?: string | null;
    fecha_instalacion?: Date | string | null;
    suministro?: Prisma.suministroCreateNestedOneWithoutMedidoresInput;
};
export type medidorUncheckedCreateInput = {
    id_medidor?: number;
    id_suministro?: number | null;
    numero_serie?: string | null;
    marca?: string | null;
    modelo?: string | null;
    diametro?: number | null;
    lectura_actual?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    fecha_ultima_lectura?: Date | string | null;
    estado_medidor?: string | null;
    fecha_instalacion?: Date | string | null;
};
export type medidorUpdateInput = {
    numero_serie?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    marca?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    modelo?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    diametro?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    lectura_actual?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    fecha_ultima_lectura?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    estado_medidor?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    fecha_instalacion?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    suministro?: Prisma.suministroUpdateOneWithoutMedidoresNestedInput;
};
export type medidorUncheckedUpdateInput = {
    id_medidor?: Prisma.IntFieldUpdateOperationsInput | number;
    id_suministro?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    numero_serie?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    marca?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    modelo?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    diametro?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    lectura_actual?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    fecha_ultima_lectura?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    estado_medidor?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    fecha_instalacion?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type medidorCreateManyInput = {
    id_medidor?: number;
    id_suministro?: number | null;
    numero_serie?: string | null;
    marca?: string | null;
    modelo?: string | null;
    diametro?: number | null;
    lectura_actual?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    fecha_ultima_lectura?: Date | string | null;
    estado_medidor?: string | null;
    fecha_instalacion?: Date | string | null;
};
export type medidorUpdateManyMutationInput = {
    numero_serie?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    marca?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    modelo?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    diametro?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    lectura_actual?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    fecha_ultima_lectura?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    estado_medidor?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    fecha_instalacion?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type medidorUncheckedUpdateManyInput = {
    id_medidor?: Prisma.IntFieldUpdateOperationsInput | number;
    id_suministro?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    numero_serie?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    marca?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    modelo?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    diametro?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    lectura_actual?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    fecha_ultima_lectura?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    estado_medidor?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    fecha_instalacion?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type MedidorListRelationFilter = {
    every?: Prisma.medidorWhereInput;
    some?: Prisma.medidorWhereInput;
    none?: Prisma.medidorWhereInput;
};
export type medidorOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type medidorCountOrderByAggregateInput = {
    id_medidor?: Prisma.SortOrder;
    id_suministro?: Prisma.SortOrder;
    numero_serie?: Prisma.SortOrder;
    marca?: Prisma.SortOrder;
    modelo?: Prisma.SortOrder;
    diametro?: Prisma.SortOrder;
    lectura_actual?: Prisma.SortOrder;
    fecha_ultima_lectura?: Prisma.SortOrder;
    estado_medidor?: Prisma.SortOrder;
    fecha_instalacion?: Prisma.SortOrder;
};
export type medidorAvgOrderByAggregateInput = {
    id_medidor?: Prisma.SortOrder;
    id_suministro?: Prisma.SortOrder;
    diametro?: Prisma.SortOrder;
    lectura_actual?: Prisma.SortOrder;
};
export type medidorMaxOrderByAggregateInput = {
    id_medidor?: Prisma.SortOrder;
    id_suministro?: Prisma.SortOrder;
    numero_serie?: Prisma.SortOrder;
    marca?: Prisma.SortOrder;
    modelo?: Prisma.SortOrder;
    diametro?: Prisma.SortOrder;
    lectura_actual?: Prisma.SortOrder;
    fecha_ultima_lectura?: Prisma.SortOrder;
    estado_medidor?: Prisma.SortOrder;
    fecha_instalacion?: Prisma.SortOrder;
};
export type medidorMinOrderByAggregateInput = {
    id_medidor?: Prisma.SortOrder;
    id_suministro?: Prisma.SortOrder;
    numero_serie?: Prisma.SortOrder;
    marca?: Prisma.SortOrder;
    modelo?: Prisma.SortOrder;
    diametro?: Prisma.SortOrder;
    lectura_actual?: Prisma.SortOrder;
    fecha_ultima_lectura?: Prisma.SortOrder;
    estado_medidor?: Prisma.SortOrder;
    fecha_instalacion?: Prisma.SortOrder;
};
export type medidorSumOrderByAggregateInput = {
    id_medidor?: Prisma.SortOrder;
    id_suministro?: Prisma.SortOrder;
    diametro?: Prisma.SortOrder;
    lectura_actual?: Prisma.SortOrder;
};
export type medidorCreateNestedManyWithoutSuministroInput = {
    create?: Prisma.XOR<Prisma.medidorCreateWithoutSuministroInput, Prisma.medidorUncheckedCreateWithoutSuministroInput> | Prisma.medidorCreateWithoutSuministroInput[] | Prisma.medidorUncheckedCreateWithoutSuministroInput[];
    connectOrCreate?: Prisma.medidorCreateOrConnectWithoutSuministroInput | Prisma.medidorCreateOrConnectWithoutSuministroInput[];
    createMany?: Prisma.medidorCreateManySuministroInputEnvelope;
    connect?: Prisma.medidorWhereUniqueInput | Prisma.medidorWhereUniqueInput[];
};
export type medidorUncheckedCreateNestedManyWithoutSuministroInput = {
    create?: Prisma.XOR<Prisma.medidorCreateWithoutSuministroInput, Prisma.medidorUncheckedCreateWithoutSuministroInput> | Prisma.medidorCreateWithoutSuministroInput[] | Prisma.medidorUncheckedCreateWithoutSuministroInput[];
    connectOrCreate?: Prisma.medidorCreateOrConnectWithoutSuministroInput | Prisma.medidorCreateOrConnectWithoutSuministroInput[];
    createMany?: Prisma.medidorCreateManySuministroInputEnvelope;
    connect?: Prisma.medidorWhereUniqueInput | Prisma.medidorWhereUniqueInput[];
};
export type medidorUpdateManyWithoutSuministroNestedInput = {
    create?: Prisma.XOR<Prisma.medidorCreateWithoutSuministroInput, Prisma.medidorUncheckedCreateWithoutSuministroInput> | Prisma.medidorCreateWithoutSuministroInput[] | Prisma.medidorUncheckedCreateWithoutSuministroInput[];
    connectOrCreate?: Prisma.medidorCreateOrConnectWithoutSuministroInput | Prisma.medidorCreateOrConnectWithoutSuministroInput[];
    upsert?: Prisma.medidorUpsertWithWhereUniqueWithoutSuministroInput | Prisma.medidorUpsertWithWhereUniqueWithoutSuministroInput[];
    createMany?: Prisma.medidorCreateManySuministroInputEnvelope;
    set?: Prisma.medidorWhereUniqueInput | Prisma.medidorWhereUniqueInput[];
    disconnect?: Prisma.medidorWhereUniqueInput | Prisma.medidorWhereUniqueInput[];
    delete?: Prisma.medidorWhereUniqueInput | Prisma.medidorWhereUniqueInput[];
    connect?: Prisma.medidorWhereUniqueInput | Prisma.medidorWhereUniqueInput[];
    update?: Prisma.medidorUpdateWithWhereUniqueWithoutSuministroInput | Prisma.medidorUpdateWithWhereUniqueWithoutSuministroInput[];
    updateMany?: Prisma.medidorUpdateManyWithWhereWithoutSuministroInput | Prisma.medidorUpdateManyWithWhereWithoutSuministroInput[];
    deleteMany?: Prisma.medidorScalarWhereInput | Prisma.medidorScalarWhereInput[];
};
export type medidorUncheckedUpdateManyWithoutSuministroNestedInput = {
    create?: Prisma.XOR<Prisma.medidorCreateWithoutSuministroInput, Prisma.medidorUncheckedCreateWithoutSuministroInput> | Prisma.medidorCreateWithoutSuministroInput[] | Prisma.medidorUncheckedCreateWithoutSuministroInput[];
    connectOrCreate?: Prisma.medidorCreateOrConnectWithoutSuministroInput | Prisma.medidorCreateOrConnectWithoutSuministroInput[];
    upsert?: Prisma.medidorUpsertWithWhereUniqueWithoutSuministroInput | Prisma.medidorUpsertWithWhereUniqueWithoutSuministroInput[];
    createMany?: Prisma.medidorCreateManySuministroInputEnvelope;
    set?: Prisma.medidorWhereUniqueInput | Prisma.medidorWhereUniqueInput[];
    disconnect?: Prisma.medidorWhereUniqueInput | Prisma.medidorWhereUniqueInput[];
    delete?: Prisma.medidorWhereUniqueInput | Prisma.medidorWhereUniqueInput[];
    connect?: Prisma.medidorWhereUniqueInput | Prisma.medidorWhereUniqueInput[];
    update?: Prisma.medidorUpdateWithWhereUniqueWithoutSuministroInput | Prisma.medidorUpdateWithWhereUniqueWithoutSuministroInput[];
    updateMany?: Prisma.medidorUpdateManyWithWhereWithoutSuministroInput | Prisma.medidorUpdateManyWithWhereWithoutSuministroInput[];
    deleteMany?: Prisma.medidorScalarWhereInput | Prisma.medidorScalarWhereInput[];
};
export type medidorCreateWithoutSuministroInput = {
    numero_serie?: string | null;
    marca?: string | null;
    modelo?: string | null;
    diametro?: number | null;
    lectura_actual?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    fecha_ultima_lectura?: Date | string | null;
    estado_medidor?: string | null;
    fecha_instalacion?: Date | string | null;
};
export type medidorUncheckedCreateWithoutSuministroInput = {
    id_medidor?: number;
    numero_serie?: string | null;
    marca?: string | null;
    modelo?: string | null;
    diametro?: number | null;
    lectura_actual?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    fecha_ultima_lectura?: Date | string | null;
    estado_medidor?: string | null;
    fecha_instalacion?: Date | string | null;
};
export type medidorCreateOrConnectWithoutSuministroInput = {
    where: Prisma.medidorWhereUniqueInput;
    create: Prisma.XOR<Prisma.medidorCreateWithoutSuministroInput, Prisma.medidorUncheckedCreateWithoutSuministroInput>;
};
export type medidorCreateManySuministroInputEnvelope = {
    data: Prisma.medidorCreateManySuministroInput | Prisma.medidorCreateManySuministroInput[];
    skipDuplicates?: boolean;
};
export type medidorUpsertWithWhereUniqueWithoutSuministroInput = {
    where: Prisma.medidorWhereUniqueInput;
    update: Prisma.XOR<Prisma.medidorUpdateWithoutSuministroInput, Prisma.medidorUncheckedUpdateWithoutSuministroInput>;
    create: Prisma.XOR<Prisma.medidorCreateWithoutSuministroInput, Prisma.medidorUncheckedCreateWithoutSuministroInput>;
};
export type medidorUpdateWithWhereUniqueWithoutSuministroInput = {
    where: Prisma.medidorWhereUniqueInput;
    data: Prisma.XOR<Prisma.medidorUpdateWithoutSuministroInput, Prisma.medidorUncheckedUpdateWithoutSuministroInput>;
};
export type medidorUpdateManyWithWhereWithoutSuministroInput = {
    where: Prisma.medidorScalarWhereInput;
    data: Prisma.XOR<Prisma.medidorUpdateManyMutationInput, Prisma.medidorUncheckedUpdateManyWithoutSuministroInput>;
};
export type medidorScalarWhereInput = {
    AND?: Prisma.medidorScalarWhereInput | Prisma.medidorScalarWhereInput[];
    OR?: Prisma.medidorScalarWhereInput[];
    NOT?: Prisma.medidorScalarWhereInput | Prisma.medidorScalarWhereInput[];
    id_medidor?: Prisma.IntFilter<"medidor"> | number;
    id_suministro?: Prisma.IntNullableFilter<"medidor"> | number | null;
    numero_serie?: Prisma.StringNullableFilter<"medidor"> | string | null;
    marca?: Prisma.StringNullableFilter<"medidor"> | string | null;
    modelo?: Prisma.StringNullableFilter<"medidor"> | string | null;
    diametro?: Prisma.IntNullableFilter<"medidor"> | number | null;
    lectura_actual?: Prisma.DecimalNullableFilter<"medidor"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    fecha_ultima_lectura?: Prisma.DateTimeNullableFilter<"medidor"> | Date | string | null;
    estado_medidor?: Prisma.StringNullableFilter<"medidor"> | string | null;
    fecha_instalacion?: Prisma.DateTimeNullableFilter<"medidor"> | Date | string | null;
};
export type medidorCreateManySuministroInput = {
    id_medidor?: number;
    numero_serie?: string | null;
    marca?: string | null;
    modelo?: string | null;
    diametro?: number | null;
    lectura_actual?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    fecha_ultima_lectura?: Date | string | null;
    estado_medidor?: string | null;
    fecha_instalacion?: Date | string | null;
};
export type medidorUpdateWithoutSuministroInput = {
    numero_serie?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    marca?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    modelo?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    diametro?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    lectura_actual?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    fecha_ultima_lectura?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    estado_medidor?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    fecha_instalacion?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type medidorUncheckedUpdateWithoutSuministroInput = {
    id_medidor?: Prisma.IntFieldUpdateOperationsInput | number;
    numero_serie?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    marca?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    modelo?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    diametro?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    lectura_actual?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    fecha_ultima_lectura?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    estado_medidor?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    fecha_instalacion?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type medidorUncheckedUpdateManyWithoutSuministroInput = {
    id_medidor?: Prisma.IntFieldUpdateOperationsInput | number;
    numero_serie?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    marca?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    modelo?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    diametro?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    lectura_actual?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    fecha_ultima_lectura?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    estado_medidor?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    fecha_instalacion?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type medidorSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id_medidor?: boolean;
    id_suministro?: boolean;
    numero_serie?: boolean;
    marca?: boolean;
    modelo?: boolean;
    diametro?: boolean;
    lectura_actual?: boolean;
    fecha_ultima_lectura?: boolean;
    estado_medidor?: boolean;
    fecha_instalacion?: boolean;
    suministro?: boolean | Prisma.medidor$suministroArgs<ExtArgs>;
}, ExtArgs["result"]["medidor"]>;
export type medidorSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id_medidor?: boolean;
    id_suministro?: boolean;
    numero_serie?: boolean;
    marca?: boolean;
    modelo?: boolean;
    diametro?: boolean;
    lectura_actual?: boolean;
    fecha_ultima_lectura?: boolean;
    estado_medidor?: boolean;
    fecha_instalacion?: boolean;
    suministro?: boolean | Prisma.medidor$suministroArgs<ExtArgs>;
}, ExtArgs["result"]["medidor"]>;
export type medidorSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id_medidor?: boolean;
    id_suministro?: boolean;
    numero_serie?: boolean;
    marca?: boolean;
    modelo?: boolean;
    diametro?: boolean;
    lectura_actual?: boolean;
    fecha_ultima_lectura?: boolean;
    estado_medidor?: boolean;
    fecha_instalacion?: boolean;
    suministro?: boolean | Prisma.medidor$suministroArgs<ExtArgs>;
}, ExtArgs["result"]["medidor"]>;
export type medidorSelectScalar = {
    id_medidor?: boolean;
    id_suministro?: boolean;
    numero_serie?: boolean;
    marca?: boolean;
    modelo?: boolean;
    diametro?: boolean;
    lectura_actual?: boolean;
    fecha_ultima_lectura?: boolean;
    estado_medidor?: boolean;
    fecha_instalacion?: boolean;
};
export type medidorOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id_medidor" | "id_suministro" | "numero_serie" | "marca" | "modelo" | "diametro" | "lectura_actual" | "fecha_ultima_lectura" | "estado_medidor" | "fecha_instalacion", ExtArgs["result"]["medidor"]>;
export type medidorInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    suministro?: boolean | Prisma.medidor$suministroArgs<ExtArgs>;
};
export type medidorIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    suministro?: boolean | Prisma.medidor$suministroArgs<ExtArgs>;
};
export type medidorIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    suministro?: boolean | Prisma.medidor$suministroArgs<ExtArgs>;
};
export type $medidorPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "medidor";
    objects: {
        suministro: Prisma.$suministroPayload<ExtArgs> | null;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id_medidor: number;
        id_suministro: number | null;
        numero_serie: string | null;
        marca: string | null;
        modelo: string | null;
        diametro: number | null;
        lectura_actual: runtime.Decimal | null;
        fecha_ultima_lectura: Date | null;
        estado_medidor: string | null;
        fecha_instalacion: Date | null;
    }, ExtArgs["result"]["medidor"]>;
    composites: {};
};
export type medidorGetPayload<S extends boolean | null | undefined | medidorDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$medidorPayload, S>;
export type medidorCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<medidorFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: MedidorCountAggregateInputType | true;
};
export interface medidorDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['medidor'];
        meta: {
            name: 'medidor';
        };
    };
    /**
     * Find zero or one Medidor that matches the filter.
     * @param {medidorFindUniqueArgs} args - Arguments to find a Medidor
     * @example
     * // Get one Medidor
     * const medidor = await prisma.medidor.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends medidorFindUniqueArgs>(args: Prisma.SelectSubset<T, medidorFindUniqueArgs<ExtArgs>>): Prisma.Prisma__medidorClient<runtime.Types.Result.GetResult<Prisma.$medidorPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one Medidor that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {medidorFindUniqueOrThrowArgs} args - Arguments to find a Medidor
     * @example
     * // Get one Medidor
     * const medidor = await prisma.medidor.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends medidorFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, medidorFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__medidorClient<runtime.Types.Result.GetResult<Prisma.$medidorPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Medidor that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {medidorFindFirstArgs} args - Arguments to find a Medidor
     * @example
     * // Get one Medidor
     * const medidor = await prisma.medidor.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends medidorFindFirstArgs>(args?: Prisma.SelectSubset<T, medidorFindFirstArgs<ExtArgs>>): Prisma.Prisma__medidorClient<runtime.Types.Result.GetResult<Prisma.$medidorPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Medidor that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {medidorFindFirstOrThrowArgs} args - Arguments to find a Medidor
     * @example
     * // Get one Medidor
     * const medidor = await prisma.medidor.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends medidorFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, medidorFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__medidorClient<runtime.Types.Result.GetResult<Prisma.$medidorPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more Medidors that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {medidorFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Medidors
     * const medidors = await prisma.medidor.findMany()
     *
     * // Get first 10 Medidors
     * const medidors = await prisma.medidor.findMany({ take: 10 })
     *
     * // Only select the `id_medidor`
     * const medidorWithId_medidorOnly = await prisma.medidor.findMany({ select: { id_medidor: true } })
     *
     */
    findMany<T extends medidorFindManyArgs>(args?: Prisma.SelectSubset<T, medidorFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$medidorPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a Medidor.
     * @param {medidorCreateArgs} args - Arguments to create a Medidor.
     * @example
     * // Create one Medidor
     * const Medidor = await prisma.medidor.create({
     *   data: {
     *     // ... data to create a Medidor
     *   }
     * })
     *
     */
    create<T extends medidorCreateArgs>(args: Prisma.SelectSubset<T, medidorCreateArgs<ExtArgs>>): Prisma.Prisma__medidorClient<runtime.Types.Result.GetResult<Prisma.$medidorPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many Medidors.
     * @param {medidorCreateManyArgs} args - Arguments to create many Medidors.
     * @example
     * // Create many Medidors
     * const medidor = await prisma.medidor.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends medidorCreateManyArgs>(args?: Prisma.SelectSubset<T, medidorCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create many Medidors and returns the data saved in the database.
     * @param {medidorCreateManyAndReturnArgs} args - Arguments to create many Medidors.
     * @example
     * // Create many Medidors
     * const medidor = await prisma.medidor.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many Medidors and only return the `id_medidor`
     * const medidorWithId_medidorOnly = await prisma.medidor.createManyAndReturn({
     *   select: { id_medidor: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends medidorCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, medidorCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$medidorPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    /**
     * Delete a Medidor.
     * @param {medidorDeleteArgs} args - Arguments to delete one Medidor.
     * @example
     * // Delete one Medidor
     * const Medidor = await prisma.medidor.delete({
     *   where: {
     *     // ... filter to delete one Medidor
     *   }
     * })
     *
     */
    delete<T extends medidorDeleteArgs>(args: Prisma.SelectSubset<T, medidorDeleteArgs<ExtArgs>>): Prisma.Prisma__medidorClient<runtime.Types.Result.GetResult<Prisma.$medidorPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one Medidor.
     * @param {medidorUpdateArgs} args - Arguments to update one Medidor.
     * @example
     * // Update one Medidor
     * const medidor = await prisma.medidor.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends medidorUpdateArgs>(args: Prisma.SelectSubset<T, medidorUpdateArgs<ExtArgs>>): Prisma.Prisma__medidorClient<runtime.Types.Result.GetResult<Prisma.$medidorPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more Medidors.
     * @param {medidorDeleteManyArgs} args - Arguments to filter Medidors to delete.
     * @example
     * // Delete a few Medidors
     * const { count } = await prisma.medidor.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends medidorDeleteManyArgs>(args?: Prisma.SelectSubset<T, medidorDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Medidors.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {medidorUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Medidors
     * const medidor = await prisma.medidor.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends medidorUpdateManyArgs>(args: Prisma.SelectSubset<T, medidorUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Medidors and returns the data updated in the database.
     * @param {medidorUpdateManyAndReturnArgs} args - Arguments to update many Medidors.
     * @example
     * // Update many Medidors
     * const medidor = await prisma.medidor.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more Medidors and only return the `id_medidor`
     * const medidorWithId_medidorOnly = await prisma.medidor.updateManyAndReturn({
     *   select: { id_medidor: true },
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
    updateManyAndReturn<T extends medidorUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, medidorUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$medidorPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    /**
     * Create or update one Medidor.
     * @param {medidorUpsertArgs} args - Arguments to update or create a Medidor.
     * @example
     * // Update or create a Medidor
     * const medidor = await prisma.medidor.upsert({
     *   create: {
     *     // ... data to create a Medidor
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Medidor we want to update
     *   }
     * })
     */
    upsert<T extends medidorUpsertArgs>(args: Prisma.SelectSubset<T, medidorUpsertArgs<ExtArgs>>): Prisma.Prisma__medidorClient<runtime.Types.Result.GetResult<Prisma.$medidorPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of Medidors.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {medidorCountArgs} args - Arguments to filter Medidors to count.
     * @example
     * // Count the number of Medidors
     * const count = await prisma.medidor.count({
     *   where: {
     *     // ... the filter for the Medidors we want to count
     *   }
     * })
    **/
    count<T extends medidorCountArgs>(args?: Prisma.Subset<T, medidorCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], MedidorCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a Medidor.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MedidorAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends MedidorAggregateArgs>(args: Prisma.Subset<T, MedidorAggregateArgs>): Prisma.PrismaPromise<GetMedidorAggregateType<T>>;
    /**
     * Group by Medidor.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {medidorGroupByArgs} args - Group by arguments.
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
    groupBy<T extends medidorGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: medidorGroupByArgs['orderBy'];
    } : {
        orderBy?: medidorGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, medidorGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetMedidorGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the medidor model
     */
    readonly fields: medidorFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for medidor.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__medidorClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    suministro<T extends Prisma.medidor$suministroArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.medidor$suministroArgs<ExtArgs>>): Prisma.Prisma__suministroClient<runtime.Types.Result.GetResult<Prisma.$suministroPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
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
 * Fields of the medidor model
 */
export interface medidorFieldRefs {
    readonly id_medidor: Prisma.FieldRef<"medidor", 'Int'>;
    readonly id_suministro: Prisma.FieldRef<"medidor", 'Int'>;
    readonly numero_serie: Prisma.FieldRef<"medidor", 'String'>;
    readonly marca: Prisma.FieldRef<"medidor", 'String'>;
    readonly modelo: Prisma.FieldRef<"medidor", 'String'>;
    readonly diametro: Prisma.FieldRef<"medidor", 'Int'>;
    readonly lectura_actual: Prisma.FieldRef<"medidor", 'Decimal'>;
    readonly fecha_ultima_lectura: Prisma.FieldRef<"medidor", 'DateTime'>;
    readonly estado_medidor: Prisma.FieldRef<"medidor", 'String'>;
    readonly fecha_instalacion: Prisma.FieldRef<"medidor", 'DateTime'>;
}
/**
 * medidor findUnique
 */
export type medidorFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the medidor
     */
    select?: Prisma.medidorSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the medidor
     */
    omit?: Prisma.medidorOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.medidorInclude<ExtArgs> | null;
    /**
     * Filter, which medidor to fetch.
     */
    where: Prisma.medidorWhereUniqueInput;
};
/**
 * medidor findUniqueOrThrow
 */
export type medidorFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the medidor
     */
    select?: Prisma.medidorSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the medidor
     */
    omit?: Prisma.medidorOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.medidorInclude<ExtArgs> | null;
    /**
     * Filter, which medidor to fetch.
     */
    where: Prisma.medidorWhereUniqueInput;
};
/**
 * medidor findFirst
 */
export type medidorFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the medidor
     */
    select?: Prisma.medidorSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the medidor
     */
    omit?: Prisma.medidorOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.medidorInclude<ExtArgs> | null;
    /**
     * Filter, which medidor to fetch.
     */
    where?: Prisma.medidorWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of medidors to fetch.
     */
    orderBy?: Prisma.medidorOrderByWithRelationInput | Prisma.medidorOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for medidors.
     */
    cursor?: Prisma.medidorWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` medidors from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` medidors.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of medidors.
     */
    distinct?: Prisma.MedidorScalarFieldEnum | Prisma.MedidorScalarFieldEnum[];
};
/**
 * medidor findFirstOrThrow
 */
export type medidorFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the medidor
     */
    select?: Prisma.medidorSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the medidor
     */
    omit?: Prisma.medidorOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.medidorInclude<ExtArgs> | null;
    /**
     * Filter, which medidor to fetch.
     */
    where?: Prisma.medidorWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of medidors to fetch.
     */
    orderBy?: Prisma.medidorOrderByWithRelationInput | Prisma.medidorOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for medidors.
     */
    cursor?: Prisma.medidorWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` medidors from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` medidors.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of medidors.
     */
    distinct?: Prisma.MedidorScalarFieldEnum | Prisma.MedidorScalarFieldEnum[];
};
/**
 * medidor findMany
 */
export type medidorFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the medidor
     */
    select?: Prisma.medidorSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the medidor
     */
    omit?: Prisma.medidorOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.medidorInclude<ExtArgs> | null;
    /**
     * Filter, which medidors to fetch.
     */
    where?: Prisma.medidorWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of medidors to fetch.
     */
    orderBy?: Prisma.medidorOrderByWithRelationInput | Prisma.medidorOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing medidors.
     */
    cursor?: Prisma.medidorWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` medidors from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` medidors.
     */
    skip?: number;
    distinct?: Prisma.MedidorScalarFieldEnum | Prisma.MedidorScalarFieldEnum[];
};
/**
 * medidor create
 */
export type medidorCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the medidor
     */
    select?: Prisma.medidorSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the medidor
     */
    omit?: Prisma.medidorOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.medidorInclude<ExtArgs> | null;
    /**
     * The data needed to create a medidor.
     */
    data?: Prisma.XOR<Prisma.medidorCreateInput, Prisma.medidorUncheckedCreateInput>;
};
/**
 * medidor createMany
 */
export type medidorCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many medidors.
     */
    data: Prisma.medidorCreateManyInput | Prisma.medidorCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * medidor createManyAndReturn
 */
export type medidorCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the medidor
     */
    select?: Prisma.medidorSelectCreateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the medidor
     */
    omit?: Prisma.medidorOmit<ExtArgs> | null;
    /**
     * The data used to create many medidors.
     */
    data: Prisma.medidorCreateManyInput | Prisma.medidorCreateManyInput[];
    skipDuplicates?: boolean;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.medidorIncludeCreateManyAndReturn<ExtArgs> | null;
};
/**
 * medidor update
 */
export type medidorUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the medidor
     */
    select?: Prisma.medidorSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the medidor
     */
    omit?: Prisma.medidorOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.medidorInclude<ExtArgs> | null;
    /**
     * The data needed to update a medidor.
     */
    data: Prisma.XOR<Prisma.medidorUpdateInput, Prisma.medidorUncheckedUpdateInput>;
    /**
     * Choose, which medidor to update.
     */
    where: Prisma.medidorWhereUniqueInput;
};
/**
 * medidor updateMany
 */
export type medidorUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update medidors.
     */
    data: Prisma.XOR<Prisma.medidorUpdateManyMutationInput, Prisma.medidorUncheckedUpdateManyInput>;
    /**
     * Filter which medidors to update
     */
    where?: Prisma.medidorWhereInput;
    /**
     * Limit how many medidors to update.
     */
    limit?: number;
};
/**
 * medidor updateManyAndReturn
 */
export type medidorUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the medidor
     */
    select?: Prisma.medidorSelectUpdateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the medidor
     */
    omit?: Prisma.medidorOmit<ExtArgs> | null;
    /**
     * The data used to update medidors.
     */
    data: Prisma.XOR<Prisma.medidorUpdateManyMutationInput, Prisma.medidorUncheckedUpdateManyInput>;
    /**
     * Filter which medidors to update
     */
    where?: Prisma.medidorWhereInput;
    /**
     * Limit how many medidors to update.
     */
    limit?: number;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.medidorIncludeUpdateManyAndReturn<ExtArgs> | null;
};
/**
 * medidor upsert
 */
export type medidorUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the medidor
     */
    select?: Prisma.medidorSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the medidor
     */
    omit?: Prisma.medidorOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.medidorInclude<ExtArgs> | null;
    /**
     * The filter to search for the medidor to update in case it exists.
     */
    where: Prisma.medidorWhereUniqueInput;
    /**
     * In case the medidor found by the `where` argument doesn't exist, create a new medidor with this data.
     */
    create: Prisma.XOR<Prisma.medidorCreateInput, Prisma.medidorUncheckedCreateInput>;
    /**
     * In case the medidor was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.medidorUpdateInput, Prisma.medidorUncheckedUpdateInput>;
};
/**
 * medidor delete
 */
export type medidorDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the medidor
     */
    select?: Prisma.medidorSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the medidor
     */
    omit?: Prisma.medidorOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.medidorInclude<ExtArgs> | null;
    /**
     * Filter which medidor to delete.
     */
    where: Prisma.medidorWhereUniqueInput;
};
/**
 * medidor deleteMany
 */
export type medidorDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which medidors to delete
     */
    where?: Prisma.medidorWhereInput;
    /**
     * Limit how many medidors to delete.
     */
    limit?: number;
};
/**
 * medidor.suministro
 */
export type medidor$suministroArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the suministro
     */
    select?: Prisma.suministroSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the suministro
     */
    omit?: Prisma.suministroOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.suministroInclude<ExtArgs> | null;
    where?: Prisma.suministroWhereInput;
};
/**
 * medidor without action
 */
export type medidorDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the medidor
     */
    select?: Prisma.medidorSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the medidor
     */
    omit?: Prisma.medidorOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.medidorInclude<ExtArgs> | null;
};
export {};
//# sourceMappingURL=medidor.d.ts.map