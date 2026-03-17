import type * as runtime from "@prisma/client/runtime/library";
import type * as Prisma from "../internal/prismaNamespace.js";
/**
 * Model indicador
 *
 */
export type indicadorModel = runtime.Types.Result.DefaultSelection<Prisma.$indicadorPayload>;
export type AggregateIndicador = {
    _count: IndicadorCountAggregateOutputType | null;
    _avg: IndicadorAvgAggregateOutputType | null;
    _sum: IndicadorSumAggregateOutputType | null;
    _min: IndicadorMinAggregateOutputType | null;
    _max: IndicadorMaxAggregateOutputType | null;
};
export type IndicadorAvgAggregateOutputType = {
    id_indicador: number | null;
    id_perspectiva: number | null;
    id_pais: number | null;
    id_eps: number | null;
};
export type IndicadorSumAggregateOutputType = {
    id_indicador: number | null;
    id_perspectiva: number | null;
    id_pais: number | null;
    id_eps: number | null;
};
export type IndicadorMinAggregateOutputType = {
    id_indicador: number | null;
    id_perspectiva: number | null;
    id_pais: number | null;
    id_eps: number | null;
    codigo_indicador: string | null;
    nombre_indicador: string | null;
    formula_calculo: string | null;
    tipo_indicador: string | null;
    frecuencia_medicion: string | null;
    unidad_medida: string | null;
    estado: string | null;
};
export type IndicadorMaxAggregateOutputType = {
    id_indicador: number | null;
    id_perspectiva: number | null;
    id_pais: number | null;
    id_eps: number | null;
    codigo_indicador: string | null;
    nombre_indicador: string | null;
    formula_calculo: string | null;
    tipo_indicador: string | null;
    frecuencia_medicion: string | null;
    unidad_medida: string | null;
    estado: string | null;
};
export type IndicadorCountAggregateOutputType = {
    id_indicador: number;
    id_perspectiva: number;
    id_pais: number;
    id_eps: number;
    codigo_indicador: number;
    nombre_indicador: number;
    formula_calculo: number;
    tipo_indicador: number;
    frecuencia_medicion: number;
    unidad_medida: number;
    estado: number;
    _all: number;
};
export type IndicadorAvgAggregateInputType = {
    id_indicador?: true;
    id_perspectiva?: true;
    id_pais?: true;
    id_eps?: true;
};
export type IndicadorSumAggregateInputType = {
    id_indicador?: true;
    id_perspectiva?: true;
    id_pais?: true;
    id_eps?: true;
};
export type IndicadorMinAggregateInputType = {
    id_indicador?: true;
    id_perspectiva?: true;
    id_pais?: true;
    id_eps?: true;
    codigo_indicador?: true;
    nombre_indicador?: true;
    formula_calculo?: true;
    tipo_indicador?: true;
    frecuencia_medicion?: true;
    unidad_medida?: true;
    estado?: true;
};
export type IndicadorMaxAggregateInputType = {
    id_indicador?: true;
    id_perspectiva?: true;
    id_pais?: true;
    id_eps?: true;
    codigo_indicador?: true;
    nombre_indicador?: true;
    formula_calculo?: true;
    tipo_indicador?: true;
    frecuencia_medicion?: true;
    unidad_medida?: true;
    estado?: true;
};
export type IndicadorCountAggregateInputType = {
    id_indicador?: true;
    id_perspectiva?: true;
    id_pais?: true;
    id_eps?: true;
    codigo_indicador?: true;
    nombre_indicador?: true;
    formula_calculo?: true;
    tipo_indicador?: true;
    frecuencia_medicion?: true;
    unidad_medida?: true;
    estado?: true;
    _all?: true;
};
export type IndicadorAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which indicador to aggregate.
     */
    where?: Prisma.indicadorWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of indicadors to fetch.
     */
    orderBy?: Prisma.indicadorOrderByWithRelationInput | Prisma.indicadorOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.indicadorWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` indicadors from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` indicadors.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned indicadors
    **/
    _count?: true | IndicadorCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
    **/
    _avg?: IndicadorAvgAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
    **/
    _sum?: IndicadorSumAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: IndicadorMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: IndicadorMaxAggregateInputType;
};
export type GetIndicadorAggregateType<T extends IndicadorAggregateArgs> = {
    [P in keyof T & keyof AggregateIndicador]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateIndicador[P]> : Prisma.GetScalarType<T[P], AggregateIndicador[P]>;
};
export type indicadorGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.indicadorWhereInput;
    orderBy?: Prisma.indicadorOrderByWithAggregationInput | Prisma.indicadorOrderByWithAggregationInput[];
    by: Prisma.IndicadorScalarFieldEnum[] | Prisma.IndicadorScalarFieldEnum;
    having?: Prisma.indicadorScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: IndicadorCountAggregateInputType | true;
    _avg?: IndicadorAvgAggregateInputType;
    _sum?: IndicadorSumAggregateInputType;
    _min?: IndicadorMinAggregateInputType;
    _max?: IndicadorMaxAggregateInputType;
};
export type IndicadorGroupByOutputType = {
    id_indicador: number;
    id_perspectiva: number | null;
    id_pais: number | null;
    id_eps: number | null;
    codigo_indicador: string | null;
    nombre_indicador: string | null;
    formula_calculo: string | null;
    tipo_indicador: string | null;
    frecuencia_medicion: string | null;
    unidad_medida: string | null;
    estado: string | null;
    _count: IndicadorCountAggregateOutputType | null;
    _avg: IndicadorAvgAggregateOutputType | null;
    _sum: IndicadorSumAggregateOutputType | null;
    _min: IndicadorMinAggregateOutputType | null;
    _max: IndicadorMaxAggregateOutputType | null;
};
type GetIndicadorGroupByPayload<T extends indicadorGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<IndicadorGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof IndicadorGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], IndicadorGroupByOutputType[P]> : Prisma.GetScalarType<T[P], IndicadorGroupByOutputType[P]>;
}>>;
export type indicadorWhereInput = {
    AND?: Prisma.indicadorWhereInput | Prisma.indicadorWhereInput[];
    OR?: Prisma.indicadorWhereInput[];
    NOT?: Prisma.indicadorWhereInput | Prisma.indicadorWhereInput[];
    id_indicador?: Prisma.IntFilter<"indicador"> | number;
    id_perspectiva?: Prisma.IntNullableFilter<"indicador"> | number | null;
    id_pais?: Prisma.IntNullableFilter<"indicador"> | number | null;
    id_eps?: Prisma.IntNullableFilter<"indicador"> | number | null;
    codigo_indicador?: Prisma.StringNullableFilter<"indicador"> | string | null;
    nombre_indicador?: Prisma.StringNullableFilter<"indicador"> | string | null;
    formula_calculo?: Prisma.StringNullableFilter<"indicador"> | string | null;
    tipo_indicador?: Prisma.StringNullableFilter<"indicador"> | string | null;
    frecuencia_medicion?: Prisma.StringNullableFilter<"indicador"> | string | null;
    unidad_medida?: Prisma.StringNullableFilter<"indicador"> | string | null;
    estado?: Prisma.StringNullableFilter<"indicador"> | string | null;
    perspectiva?: Prisma.XOR<Prisma.Perspectiva_bscNullableScalarRelationFilter, Prisma.perspectiva_bscWhereInput> | null;
    pais?: Prisma.XOR<Prisma.PaisNullableScalarRelationFilter, Prisma.paisWhereInput> | null;
    eps?: Prisma.XOR<Prisma.EpsNullableScalarRelationFilter, Prisma.epsWhereInput> | null;
    metas?: Prisma.Meta_mensualListRelationFilter;
    mediciones?: Prisma.Medicion_indicadorListRelationFilter;
};
export type indicadorOrderByWithRelationInput = {
    id_indicador?: Prisma.SortOrder;
    id_perspectiva?: Prisma.SortOrderInput | Prisma.SortOrder;
    id_pais?: Prisma.SortOrderInput | Prisma.SortOrder;
    id_eps?: Prisma.SortOrderInput | Prisma.SortOrder;
    codigo_indicador?: Prisma.SortOrderInput | Prisma.SortOrder;
    nombre_indicador?: Prisma.SortOrderInput | Prisma.SortOrder;
    formula_calculo?: Prisma.SortOrderInput | Prisma.SortOrder;
    tipo_indicador?: Prisma.SortOrderInput | Prisma.SortOrder;
    frecuencia_medicion?: Prisma.SortOrderInput | Prisma.SortOrder;
    unidad_medida?: Prisma.SortOrderInput | Prisma.SortOrder;
    estado?: Prisma.SortOrderInput | Prisma.SortOrder;
    perspectiva?: Prisma.perspectiva_bscOrderByWithRelationInput;
    pais?: Prisma.paisOrderByWithRelationInput;
    eps?: Prisma.epsOrderByWithRelationInput;
    metas?: Prisma.meta_mensualOrderByRelationAggregateInput;
    mediciones?: Prisma.medicion_indicadorOrderByRelationAggregateInput;
};
export type indicadorWhereUniqueInput = Prisma.AtLeast<{
    id_indicador?: number;
    AND?: Prisma.indicadorWhereInput | Prisma.indicadorWhereInput[];
    OR?: Prisma.indicadorWhereInput[];
    NOT?: Prisma.indicadorWhereInput | Prisma.indicadorWhereInput[];
    id_perspectiva?: Prisma.IntNullableFilter<"indicador"> | number | null;
    id_pais?: Prisma.IntNullableFilter<"indicador"> | number | null;
    id_eps?: Prisma.IntNullableFilter<"indicador"> | number | null;
    codigo_indicador?: Prisma.StringNullableFilter<"indicador"> | string | null;
    nombre_indicador?: Prisma.StringNullableFilter<"indicador"> | string | null;
    formula_calculo?: Prisma.StringNullableFilter<"indicador"> | string | null;
    tipo_indicador?: Prisma.StringNullableFilter<"indicador"> | string | null;
    frecuencia_medicion?: Prisma.StringNullableFilter<"indicador"> | string | null;
    unidad_medida?: Prisma.StringNullableFilter<"indicador"> | string | null;
    estado?: Prisma.StringNullableFilter<"indicador"> | string | null;
    perspectiva?: Prisma.XOR<Prisma.Perspectiva_bscNullableScalarRelationFilter, Prisma.perspectiva_bscWhereInput> | null;
    pais?: Prisma.XOR<Prisma.PaisNullableScalarRelationFilter, Prisma.paisWhereInput> | null;
    eps?: Prisma.XOR<Prisma.EpsNullableScalarRelationFilter, Prisma.epsWhereInput> | null;
    metas?: Prisma.Meta_mensualListRelationFilter;
    mediciones?: Prisma.Medicion_indicadorListRelationFilter;
}, "id_indicador">;
export type indicadorOrderByWithAggregationInput = {
    id_indicador?: Prisma.SortOrder;
    id_perspectiva?: Prisma.SortOrderInput | Prisma.SortOrder;
    id_pais?: Prisma.SortOrderInput | Prisma.SortOrder;
    id_eps?: Prisma.SortOrderInput | Prisma.SortOrder;
    codigo_indicador?: Prisma.SortOrderInput | Prisma.SortOrder;
    nombre_indicador?: Prisma.SortOrderInput | Prisma.SortOrder;
    formula_calculo?: Prisma.SortOrderInput | Prisma.SortOrder;
    tipo_indicador?: Prisma.SortOrderInput | Prisma.SortOrder;
    frecuencia_medicion?: Prisma.SortOrderInput | Prisma.SortOrder;
    unidad_medida?: Prisma.SortOrderInput | Prisma.SortOrder;
    estado?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.indicadorCountOrderByAggregateInput;
    _avg?: Prisma.indicadorAvgOrderByAggregateInput;
    _max?: Prisma.indicadorMaxOrderByAggregateInput;
    _min?: Prisma.indicadorMinOrderByAggregateInput;
    _sum?: Prisma.indicadorSumOrderByAggregateInput;
};
export type indicadorScalarWhereWithAggregatesInput = {
    AND?: Prisma.indicadorScalarWhereWithAggregatesInput | Prisma.indicadorScalarWhereWithAggregatesInput[];
    OR?: Prisma.indicadorScalarWhereWithAggregatesInput[];
    NOT?: Prisma.indicadorScalarWhereWithAggregatesInput | Prisma.indicadorScalarWhereWithAggregatesInput[];
    id_indicador?: Prisma.IntWithAggregatesFilter<"indicador"> | number;
    id_perspectiva?: Prisma.IntNullableWithAggregatesFilter<"indicador"> | number | null;
    id_pais?: Prisma.IntNullableWithAggregatesFilter<"indicador"> | number | null;
    id_eps?: Prisma.IntNullableWithAggregatesFilter<"indicador"> | number | null;
    codigo_indicador?: Prisma.StringNullableWithAggregatesFilter<"indicador"> | string | null;
    nombre_indicador?: Prisma.StringNullableWithAggregatesFilter<"indicador"> | string | null;
    formula_calculo?: Prisma.StringNullableWithAggregatesFilter<"indicador"> | string | null;
    tipo_indicador?: Prisma.StringNullableWithAggregatesFilter<"indicador"> | string | null;
    frecuencia_medicion?: Prisma.StringNullableWithAggregatesFilter<"indicador"> | string | null;
    unidad_medida?: Prisma.StringNullableWithAggregatesFilter<"indicador"> | string | null;
    estado?: Prisma.StringNullableWithAggregatesFilter<"indicador"> | string | null;
};
export type indicadorCreateInput = {
    codigo_indicador?: string | null;
    nombre_indicador?: string | null;
    formula_calculo?: string | null;
    tipo_indicador?: string | null;
    frecuencia_medicion?: string | null;
    unidad_medida?: string | null;
    estado?: string | null;
    perspectiva?: Prisma.perspectiva_bscCreateNestedOneWithoutIndicadoresInput;
    pais?: Prisma.paisCreateNestedOneWithoutIndicadorsInput;
    eps?: Prisma.epsCreateNestedOneWithoutIndicadorsInput;
    metas?: Prisma.meta_mensualCreateNestedManyWithoutIndicadorInput;
    mediciones?: Prisma.medicion_indicadorCreateNestedManyWithoutIndicadorInput;
};
export type indicadorUncheckedCreateInput = {
    id_indicador?: number;
    id_perspectiva?: number | null;
    id_pais?: number | null;
    id_eps?: number | null;
    codigo_indicador?: string | null;
    nombre_indicador?: string | null;
    formula_calculo?: string | null;
    tipo_indicador?: string | null;
    frecuencia_medicion?: string | null;
    unidad_medida?: string | null;
    estado?: string | null;
    metas?: Prisma.meta_mensualUncheckedCreateNestedManyWithoutIndicadorInput;
    mediciones?: Prisma.medicion_indicadorUncheckedCreateNestedManyWithoutIndicadorInput;
};
export type indicadorUpdateInput = {
    codigo_indicador?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nombre_indicador?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    formula_calculo?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    tipo_indicador?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    frecuencia_medicion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    unidad_medida?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    perspectiva?: Prisma.perspectiva_bscUpdateOneWithoutIndicadoresNestedInput;
    pais?: Prisma.paisUpdateOneWithoutIndicadorsNestedInput;
    eps?: Prisma.epsUpdateOneWithoutIndicadorsNestedInput;
    metas?: Prisma.meta_mensualUpdateManyWithoutIndicadorNestedInput;
    mediciones?: Prisma.medicion_indicadorUpdateManyWithoutIndicadorNestedInput;
};
export type indicadorUncheckedUpdateInput = {
    id_indicador?: Prisma.IntFieldUpdateOperationsInput | number;
    id_perspectiva?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_pais?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    codigo_indicador?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nombre_indicador?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    formula_calculo?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    tipo_indicador?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    frecuencia_medicion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    unidad_medida?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    metas?: Prisma.meta_mensualUncheckedUpdateManyWithoutIndicadorNestedInput;
    mediciones?: Prisma.medicion_indicadorUncheckedUpdateManyWithoutIndicadorNestedInput;
};
export type indicadorCreateManyInput = {
    id_indicador?: number;
    id_perspectiva?: number | null;
    id_pais?: number | null;
    id_eps?: number | null;
    codigo_indicador?: string | null;
    nombre_indicador?: string | null;
    formula_calculo?: string | null;
    tipo_indicador?: string | null;
    frecuencia_medicion?: string | null;
    unidad_medida?: string | null;
    estado?: string | null;
};
export type indicadorUpdateManyMutationInput = {
    codigo_indicador?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nombre_indicador?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    formula_calculo?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    tipo_indicador?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    frecuencia_medicion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    unidad_medida?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type indicadorUncheckedUpdateManyInput = {
    id_indicador?: Prisma.IntFieldUpdateOperationsInput | number;
    id_perspectiva?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_pais?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    codigo_indicador?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nombre_indicador?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    formula_calculo?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    tipo_indicador?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    frecuencia_medicion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    unidad_medida?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type IndicadorListRelationFilter = {
    every?: Prisma.indicadorWhereInput;
    some?: Prisma.indicadorWhereInput;
    none?: Prisma.indicadorWhereInput;
};
export type indicadorOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type indicadorCountOrderByAggregateInput = {
    id_indicador?: Prisma.SortOrder;
    id_perspectiva?: Prisma.SortOrder;
    id_pais?: Prisma.SortOrder;
    id_eps?: Prisma.SortOrder;
    codigo_indicador?: Prisma.SortOrder;
    nombre_indicador?: Prisma.SortOrder;
    formula_calculo?: Prisma.SortOrder;
    tipo_indicador?: Prisma.SortOrder;
    frecuencia_medicion?: Prisma.SortOrder;
    unidad_medida?: Prisma.SortOrder;
    estado?: Prisma.SortOrder;
};
export type indicadorAvgOrderByAggregateInput = {
    id_indicador?: Prisma.SortOrder;
    id_perspectiva?: Prisma.SortOrder;
    id_pais?: Prisma.SortOrder;
    id_eps?: Prisma.SortOrder;
};
export type indicadorMaxOrderByAggregateInput = {
    id_indicador?: Prisma.SortOrder;
    id_perspectiva?: Prisma.SortOrder;
    id_pais?: Prisma.SortOrder;
    id_eps?: Prisma.SortOrder;
    codigo_indicador?: Prisma.SortOrder;
    nombre_indicador?: Prisma.SortOrder;
    formula_calculo?: Prisma.SortOrder;
    tipo_indicador?: Prisma.SortOrder;
    frecuencia_medicion?: Prisma.SortOrder;
    unidad_medida?: Prisma.SortOrder;
    estado?: Prisma.SortOrder;
};
export type indicadorMinOrderByAggregateInput = {
    id_indicador?: Prisma.SortOrder;
    id_perspectiva?: Prisma.SortOrder;
    id_pais?: Prisma.SortOrder;
    id_eps?: Prisma.SortOrder;
    codigo_indicador?: Prisma.SortOrder;
    nombre_indicador?: Prisma.SortOrder;
    formula_calculo?: Prisma.SortOrder;
    tipo_indicador?: Prisma.SortOrder;
    frecuencia_medicion?: Prisma.SortOrder;
    unidad_medida?: Prisma.SortOrder;
    estado?: Prisma.SortOrder;
};
export type indicadorSumOrderByAggregateInput = {
    id_indicador?: Prisma.SortOrder;
    id_perspectiva?: Prisma.SortOrder;
    id_pais?: Prisma.SortOrder;
    id_eps?: Prisma.SortOrder;
};
export type IndicadorNullableScalarRelationFilter = {
    is?: Prisma.indicadorWhereInput | null;
    isNot?: Prisma.indicadorWhereInput | null;
};
export type indicadorCreateNestedManyWithoutPaisInput = {
    create?: Prisma.XOR<Prisma.indicadorCreateWithoutPaisInput, Prisma.indicadorUncheckedCreateWithoutPaisInput> | Prisma.indicadorCreateWithoutPaisInput[] | Prisma.indicadorUncheckedCreateWithoutPaisInput[];
    connectOrCreate?: Prisma.indicadorCreateOrConnectWithoutPaisInput | Prisma.indicadorCreateOrConnectWithoutPaisInput[];
    createMany?: Prisma.indicadorCreateManyPaisInputEnvelope;
    connect?: Prisma.indicadorWhereUniqueInput | Prisma.indicadorWhereUniqueInput[];
};
export type indicadorUncheckedCreateNestedManyWithoutPaisInput = {
    create?: Prisma.XOR<Prisma.indicadorCreateWithoutPaisInput, Prisma.indicadorUncheckedCreateWithoutPaisInput> | Prisma.indicadorCreateWithoutPaisInput[] | Prisma.indicadorUncheckedCreateWithoutPaisInput[];
    connectOrCreate?: Prisma.indicadorCreateOrConnectWithoutPaisInput | Prisma.indicadorCreateOrConnectWithoutPaisInput[];
    createMany?: Prisma.indicadorCreateManyPaisInputEnvelope;
    connect?: Prisma.indicadorWhereUniqueInput | Prisma.indicadorWhereUniqueInput[];
};
export type indicadorUpdateManyWithoutPaisNestedInput = {
    create?: Prisma.XOR<Prisma.indicadorCreateWithoutPaisInput, Prisma.indicadorUncheckedCreateWithoutPaisInput> | Prisma.indicadorCreateWithoutPaisInput[] | Prisma.indicadorUncheckedCreateWithoutPaisInput[];
    connectOrCreate?: Prisma.indicadorCreateOrConnectWithoutPaisInput | Prisma.indicadorCreateOrConnectWithoutPaisInput[];
    upsert?: Prisma.indicadorUpsertWithWhereUniqueWithoutPaisInput | Prisma.indicadorUpsertWithWhereUniqueWithoutPaisInput[];
    createMany?: Prisma.indicadorCreateManyPaisInputEnvelope;
    set?: Prisma.indicadorWhereUniqueInput | Prisma.indicadorWhereUniqueInput[];
    disconnect?: Prisma.indicadorWhereUniqueInput | Prisma.indicadorWhereUniqueInput[];
    delete?: Prisma.indicadorWhereUniqueInput | Prisma.indicadorWhereUniqueInput[];
    connect?: Prisma.indicadorWhereUniqueInput | Prisma.indicadorWhereUniqueInput[];
    update?: Prisma.indicadorUpdateWithWhereUniqueWithoutPaisInput | Prisma.indicadorUpdateWithWhereUniqueWithoutPaisInput[];
    updateMany?: Prisma.indicadorUpdateManyWithWhereWithoutPaisInput | Prisma.indicadorUpdateManyWithWhereWithoutPaisInput[];
    deleteMany?: Prisma.indicadorScalarWhereInput | Prisma.indicadorScalarWhereInput[];
};
export type indicadorUncheckedUpdateManyWithoutPaisNestedInput = {
    create?: Prisma.XOR<Prisma.indicadorCreateWithoutPaisInput, Prisma.indicadorUncheckedCreateWithoutPaisInput> | Prisma.indicadorCreateWithoutPaisInput[] | Prisma.indicadorUncheckedCreateWithoutPaisInput[];
    connectOrCreate?: Prisma.indicadorCreateOrConnectWithoutPaisInput | Prisma.indicadorCreateOrConnectWithoutPaisInput[];
    upsert?: Prisma.indicadorUpsertWithWhereUniqueWithoutPaisInput | Prisma.indicadorUpsertWithWhereUniqueWithoutPaisInput[];
    createMany?: Prisma.indicadorCreateManyPaisInputEnvelope;
    set?: Prisma.indicadorWhereUniqueInput | Prisma.indicadorWhereUniqueInput[];
    disconnect?: Prisma.indicadorWhereUniqueInput | Prisma.indicadorWhereUniqueInput[];
    delete?: Prisma.indicadorWhereUniqueInput | Prisma.indicadorWhereUniqueInput[];
    connect?: Prisma.indicadorWhereUniqueInput | Prisma.indicadorWhereUniqueInput[];
    update?: Prisma.indicadorUpdateWithWhereUniqueWithoutPaisInput | Prisma.indicadorUpdateWithWhereUniqueWithoutPaisInput[];
    updateMany?: Prisma.indicadorUpdateManyWithWhereWithoutPaisInput | Prisma.indicadorUpdateManyWithWhereWithoutPaisInput[];
    deleteMany?: Prisma.indicadorScalarWhereInput | Prisma.indicadorScalarWhereInput[];
};
export type indicadorCreateNestedManyWithoutEpsInput = {
    create?: Prisma.XOR<Prisma.indicadorCreateWithoutEpsInput, Prisma.indicadorUncheckedCreateWithoutEpsInput> | Prisma.indicadorCreateWithoutEpsInput[] | Prisma.indicadorUncheckedCreateWithoutEpsInput[];
    connectOrCreate?: Prisma.indicadorCreateOrConnectWithoutEpsInput | Prisma.indicadorCreateOrConnectWithoutEpsInput[];
    createMany?: Prisma.indicadorCreateManyEpsInputEnvelope;
    connect?: Prisma.indicadorWhereUniqueInput | Prisma.indicadorWhereUniqueInput[];
};
export type indicadorUncheckedCreateNestedManyWithoutEpsInput = {
    create?: Prisma.XOR<Prisma.indicadorCreateWithoutEpsInput, Prisma.indicadorUncheckedCreateWithoutEpsInput> | Prisma.indicadorCreateWithoutEpsInput[] | Prisma.indicadorUncheckedCreateWithoutEpsInput[];
    connectOrCreate?: Prisma.indicadorCreateOrConnectWithoutEpsInput | Prisma.indicadorCreateOrConnectWithoutEpsInput[];
    createMany?: Prisma.indicadorCreateManyEpsInputEnvelope;
    connect?: Prisma.indicadorWhereUniqueInput | Prisma.indicadorWhereUniqueInput[];
};
export type indicadorUpdateManyWithoutEpsNestedInput = {
    create?: Prisma.XOR<Prisma.indicadorCreateWithoutEpsInput, Prisma.indicadorUncheckedCreateWithoutEpsInput> | Prisma.indicadorCreateWithoutEpsInput[] | Prisma.indicadorUncheckedCreateWithoutEpsInput[];
    connectOrCreate?: Prisma.indicadorCreateOrConnectWithoutEpsInput | Prisma.indicadorCreateOrConnectWithoutEpsInput[];
    upsert?: Prisma.indicadorUpsertWithWhereUniqueWithoutEpsInput | Prisma.indicadorUpsertWithWhereUniqueWithoutEpsInput[];
    createMany?: Prisma.indicadorCreateManyEpsInputEnvelope;
    set?: Prisma.indicadorWhereUniqueInput | Prisma.indicadorWhereUniqueInput[];
    disconnect?: Prisma.indicadorWhereUniqueInput | Prisma.indicadorWhereUniqueInput[];
    delete?: Prisma.indicadorWhereUniqueInput | Prisma.indicadorWhereUniqueInput[];
    connect?: Prisma.indicadorWhereUniqueInput | Prisma.indicadorWhereUniqueInput[];
    update?: Prisma.indicadorUpdateWithWhereUniqueWithoutEpsInput | Prisma.indicadorUpdateWithWhereUniqueWithoutEpsInput[];
    updateMany?: Prisma.indicadorUpdateManyWithWhereWithoutEpsInput | Prisma.indicadorUpdateManyWithWhereWithoutEpsInput[];
    deleteMany?: Prisma.indicadorScalarWhereInput | Prisma.indicadorScalarWhereInput[];
};
export type indicadorUncheckedUpdateManyWithoutEpsNestedInput = {
    create?: Prisma.XOR<Prisma.indicadorCreateWithoutEpsInput, Prisma.indicadorUncheckedCreateWithoutEpsInput> | Prisma.indicadorCreateWithoutEpsInput[] | Prisma.indicadorUncheckedCreateWithoutEpsInput[];
    connectOrCreate?: Prisma.indicadorCreateOrConnectWithoutEpsInput | Prisma.indicadorCreateOrConnectWithoutEpsInput[];
    upsert?: Prisma.indicadorUpsertWithWhereUniqueWithoutEpsInput | Prisma.indicadorUpsertWithWhereUniqueWithoutEpsInput[];
    createMany?: Prisma.indicadorCreateManyEpsInputEnvelope;
    set?: Prisma.indicadorWhereUniqueInput | Prisma.indicadorWhereUniqueInput[];
    disconnect?: Prisma.indicadorWhereUniqueInput | Prisma.indicadorWhereUniqueInput[];
    delete?: Prisma.indicadorWhereUniqueInput | Prisma.indicadorWhereUniqueInput[];
    connect?: Prisma.indicadorWhereUniqueInput | Prisma.indicadorWhereUniqueInput[];
    update?: Prisma.indicadorUpdateWithWhereUniqueWithoutEpsInput | Prisma.indicadorUpdateWithWhereUniqueWithoutEpsInput[];
    updateMany?: Prisma.indicadorUpdateManyWithWhereWithoutEpsInput | Prisma.indicadorUpdateManyWithWhereWithoutEpsInput[];
    deleteMany?: Prisma.indicadorScalarWhereInput | Prisma.indicadorScalarWhereInput[];
};
export type indicadorCreateNestedManyWithoutPerspectivaInput = {
    create?: Prisma.XOR<Prisma.indicadorCreateWithoutPerspectivaInput, Prisma.indicadorUncheckedCreateWithoutPerspectivaInput> | Prisma.indicadorCreateWithoutPerspectivaInput[] | Prisma.indicadorUncheckedCreateWithoutPerspectivaInput[];
    connectOrCreate?: Prisma.indicadorCreateOrConnectWithoutPerspectivaInput | Prisma.indicadorCreateOrConnectWithoutPerspectivaInput[];
    createMany?: Prisma.indicadorCreateManyPerspectivaInputEnvelope;
    connect?: Prisma.indicadorWhereUniqueInput | Prisma.indicadorWhereUniqueInput[];
};
export type indicadorUncheckedCreateNestedManyWithoutPerspectivaInput = {
    create?: Prisma.XOR<Prisma.indicadorCreateWithoutPerspectivaInput, Prisma.indicadorUncheckedCreateWithoutPerspectivaInput> | Prisma.indicadorCreateWithoutPerspectivaInput[] | Prisma.indicadorUncheckedCreateWithoutPerspectivaInput[];
    connectOrCreate?: Prisma.indicadorCreateOrConnectWithoutPerspectivaInput | Prisma.indicadorCreateOrConnectWithoutPerspectivaInput[];
    createMany?: Prisma.indicadorCreateManyPerspectivaInputEnvelope;
    connect?: Prisma.indicadorWhereUniqueInput | Prisma.indicadorWhereUniqueInput[];
};
export type indicadorUpdateManyWithoutPerspectivaNestedInput = {
    create?: Prisma.XOR<Prisma.indicadorCreateWithoutPerspectivaInput, Prisma.indicadorUncheckedCreateWithoutPerspectivaInput> | Prisma.indicadorCreateWithoutPerspectivaInput[] | Prisma.indicadorUncheckedCreateWithoutPerspectivaInput[];
    connectOrCreate?: Prisma.indicadorCreateOrConnectWithoutPerspectivaInput | Prisma.indicadorCreateOrConnectWithoutPerspectivaInput[];
    upsert?: Prisma.indicadorUpsertWithWhereUniqueWithoutPerspectivaInput | Prisma.indicadorUpsertWithWhereUniqueWithoutPerspectivaInput[];
    createMany?: Prisma.indicadorCreateManyPerspectivaInputEnvelope;
    set?: Prisma.indicadorWhereUniqueInput | Prisma.indicadorWhereUniqueInput[];
    disconnect?: Prisma.indicadorWhereUniqueInput | Prisma.indicadorWhereUniqueInput[];
    delete?: Prisma.indicadorWhereUniqueInput | Prisma.indicadorWhereUniqueInput[];
    connect?: Prisma.indicadorWhereUniqueInput | Prisma.indicadorWhereUniqueInput[];
    update?: Prisma.indicadorUpdateWithWhereUniqueWithoutPerspectivaInput | Prisma.indicadorUpdateWithWhereUniqueWithoutPerspectivaInput[];
    updateMany?: Prisma.indicadorUpdateManyWithWhereWithoutPerspectivaInput | Prisma.indicadorUpdateManyWithWhereWithoutPerspectivaInput[];
    deleteMany?: Prisma.indicadorScalarWhereInput | Prisma.indicadorScalarWhereInput[];
};
export type indicadorUncheckedUpdateManyWithoutPerspectivaNestedInput = {
    create?: Prisma.XOR<Prisma.indicadorCreateWithoutPerspectivaInput, Prisma.indicadorUncheckedCreateWithoutPerspectivaInput> | Prisma.indicadorCreateWithoutPerspectivaInput[] | Prisma.indicadorUncheckedCreateWithoutPerspectivaInput[];
    connectOrCreate?: Prisma.indicadorCreateOrConnectWithoutPerspectivaInput | Prisma.indicadorCreateOrConnectWithoutPerspectivaInput[];
    upsert?: Prisma.indicadorUpsertWithWhereUniqueWithoutPerspectivaInput | Prisma.indicadorUpsertWithWhereUniqueWithoutPerspectivaInput[];
    createMany?: Prisma.indicadorCreateManyPerspectivaInputEnvelope;
    set?: Prisma.indicadorWhereUniqueInput | Prisma.indicadorWhereUniqueInput[];
    disconnect?: Prisma.indicadorWhereUniqueInput | Prisma.indicadorWhereUniqueInput[];
    delete?: Prisma.indicadorWhereUniqueInput | Prisma.indicadorWhereUniqueInput[];
    connect?: Prisma.indicadorWhereUniqueInput | Prisma.indicadorWhereUniqueInput[];
    update?: Prisma.indicadorUpdateWithWhereUniqueWithoutPerspectivaInput | Prisma.indicadorUpdateWithWhereUniqueWithoutPerspectivaInput[];
    updateMany?: Prisma.indicadorUpdateManyWithWhereWithoutPerspectivaInput | Prisma.indicadorUpdateManyWithWhereWithoutPerspectivaInput[];
    deleteMany?: Prisma.indicadorScalarWhereInput | Prisma.indicadorScalarWhereInput[];
};
export type indicadorCreateNestedOneWithoutMetasInput = {
    create?: Prisma.XOR<Prisma.indicadorCreateWithoutMetasInput, Prisma.indicadorUncheckedCreateWithoutMetasInput>;
    connectOrCreate?: Prisma.indicadorCreateOrConnectWithoutMetasInput;
    connect?: Prisma.indicadorWhereUniqueInput;
};
export type indicadorUpdateOneWithoutMetasNestedInput = {
    create?: Prisma.XOR<Prisma.indicadorCreateWithoutMetasInput, Prisma.indicadorUncheckedCreateWithoutMetasInput>;
    connectOrCreate?: Prisma.indicadorCreateOrConnectWithoutMetasInput;
    upsert?: Prisma.indicadorUpsertWithoutMetasInput;
    disconnect?: Prisma.indicadorWhereInput | boolean;
    delete?: Prisma.indicadorWhereInput | boolean;
    connect?: Prisma.indicadorWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.indicadorUpdateToOneWithWhereWithoutMetasInput, Prisma.indicadorUpdateWithoutMetasInput>, Prisma.indicadorUncheckedUpdateWithoutMetasInput>;
};
export type indicadorCreateNestedOneWithoutMedicionesInput = {
    create?: Prisma.XOR<Prisma.indicadorCreateWithoutMedicionesInput, Prisma.indicadorUncheckedCreateWithoutMedicionesInput>;
    connectOrCreate?: Prisma.indicadorCreateOrConnectWithoutMedicionesInput;
    connect?: Prisma.indicadorWhereUniqueInput;
};
export type indicadorUpdateOneWithoutMedicionesNestedInput = {
    create?: Prisma.XOR<Prisma.indicadorCreateWithoutMedicionesInput, Prisma.indicadorUncheckedCreateWithoutMedicionesInput>;
    connectOrCreate?: Prisma.indicadorCreateOrConnectWithoutMedicionesInput;
    upsert?: Prisma.indicadorUpsertWithoutMedicionesInput;
    disconnect?: Prisma.indicadorWhereInput | boolean;
    delete?: Prisma.indicadorWhereInput | boolean;
    connect?: Prisma.indicadorWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.indicadorUpdateToOneWithWhereWithoutMedicionesInput, Prisma.indicadorUpdateWithoutMedicionesInput>, Prisma.indicadorUncheckedUpdateWithoutMedicionesInput>;
};
export type indicadorCreateWithoutPaisInput = {
    codigo_indicador?: string | null;
    nombre_indicador?: string | null;
    formula_calculo?: string | null;
    tipo_indicador?: string | null;
    frecuencia_medicion?: string | null;
    unidad_medida?: string | null;
    estado?: string | null;
    perspectiva?: Prisma.perspectiva_bscCreateNestedOneWithoutIndicadoresInput;
    eps?: Prisma.epsCreateNestedOneWithoutIndicadorsInput;
    metas?: Prisma.meta_mensualCreateNestedManyWithoutIndicadorInput;
    mediciones?: Prisma.medicion_indicadorCreateNestedManyWithoutIndicadorInput;
};
export type indicadorUncheckedCreateWithoutPaisInput = {
    id_indicador?: number;
    id_perspectiva?: number | null;
    id_eps?: number | null;
    codigo_indicador?: string | null;
    nombre_indicador?: string | null;
    formula_calculo?: string | null;
    tipo_indicador?: string | null;
    frecuencia_medicion?: string | null;
    unidad_medida?: string | null;
    estado?: string | null;
    metas?: Prisma.meta_mensualUncheckedCreateNestedManyWithoutIndicadorInput;
    mediciones?: Prisma.medicion_indicadorUncheckedCreateNestedManyWithoutIndicadorInput;
};
export type indicadorCreateOrConnectWithoutPaisInput = {
    where: Prisma.indicadorWhereUniqueInput;
    create: Prisma.XOR<Prisma.indicadorCreateWithoutPaisInput, Prisma.indicadorUncheckedCreateWithoutPaisInput>;
};
export type indicadorCreateManyPaisInputEnvelope = {
    data: Prisma.indicadorCreateManyPaisInput | Prisma.indicadorCreateManyPaisInput[];
    skipDuplicates?: boolean;
};
export type indicadorUpsertWithWhereUniqueWithoutPaisInput = {
    where: Prisma.indicadorWhereUniqueInput;
    update: Prisma.XOR<Prisma.indicadorUpdateWithoutPaisInput, Prisma.indicadorUncheckedUpdateWithoutPaisInput>;
    create: Prisma.XOR<Prisma.indicadorCreateWithoutPaisInput, Prisma.indicadorUncheckedCreateWithoutPaisInput>;
};
export type indicadorUpdateWithWhereUniqueWithoutPaisInput = {
    where: Prisma.indicadorWhereUniqueInput;
    data: Prisma.XOR<Prisma.indicadorUpdateWithoutPaisInput, Prisma.indicadorUncheckedUpdateWithoutPaisInput>;
};
export type indicadorUpdateManyWithWhereWithoutPaisInput = {
    where: Prisma.indicadorScalarWhereInput;
    data: Prisma.XOR<Prisma.indicadorUpdateManyMutationInput, Prisma.indicadorUncheckedUpdateManyWithoutPaisInput>;
};
export type indicadorScalarWhereInput = {
    AND?: Prisma.indicadorScalarWhereInput | Prisma.indicadorScalarWhereInput[];
    OR?: Prisma.indicadorScalarWhereInput[];
    NOT?: Prisma.indicadorScalarWhereInput | Prisma.indicadorScalarWhereInput[];
    id_indicador?: Prisma.IntFilter<"indicador"> | number;
    id_perspectiva?: Prisma.IntNullableFilter<"indicador"> | number | null;
    id_pais?: Prisma.IntNullableFilter<"indicador"> | number | null;
    id_eps?: Prisma.IntNullableFilter<"indicador"> | number | null;
    codigo_indicador?: Prisma.StringNullableFilter<"indicador"> | string | null;
    nombre_indicador?: Prisma.StringNullableFilter<"indicador"> | string | null;
    formula_calculo?: Prisma.StringNullableFilter<"indicador"> | string | null;
    tipo_indicador?: Prisma.StringNullableFilter<"indicador"> | string | null;
    frecuencia_medicion?: Prisma.StringNullableFilter<"indicador"> | string | null;
    unidad_medida?: Prisma.StringNullableFilter<"indicador"> | string | null;
    estado?: Prisma.StringNullableFilter<"indicador"> | string | null;
};
export type indicadorCreateWithoutEpsInput = {
    codigo_indicador?: string | null;
    nombre_indicador?: string | null;
    formula_calculo?: string | null;
    tipo_indicador?: string | null;
    frecuencia_medicion?: string | null;
    unidad_medida?: string | null;
    estado?: string | null;
    perspectiva?: Prisma.perspectiva_bscCreateNestedOneWithoutIndicadoresInput;
    pais?: Prisma.paisCreateNestedOneWithoutIndicadorsInput;
    metas?: Prisma.meta_mensualCreateNestedManyWithoutIndicadorInput;
    mediciones?: Prisma.medicion_indicadorCreateNestedManyWithoutIndicadorInput;
};
export type indicadorUncheckedCreateWithoutEpsInput = {
    id_indicador?: number;
    id_perspectiva?: number | null;
    id_pais?: number | null;
    codigo_indicador?: string | null;
    nombre_indicador?: string | null;
    formula_calculo?: string | null;
    tipo_indicador?: string | null;
    frecuencia_medicion?: string | null;
    unidad_medida?: string | null;
    estado?: string | null;
    metas?: Prisma.meta_mensualUncheckedCreateNestedManyWithoutIndicadorInput;
    mediciones?: Prisma.medicion_indicadorUncheckedCreateNestedManyWithoutIndicadorInput;
};
export type indicadorCreateOrConnectWithoutEpsInput = {
    where: Prisma.indicadorWhereUniqueInput;
    create: Prisma.XOR<Prisma.indicadorCreateWithoutEpsInput, Prisma.indicadorUncheckedCreateWithoutEpsInput>;
};
export type indicadorCreateManyEpsInputEnvelope = {
    data: Prisma.indicadorCreateManyEpsInput | Prisma.indicadorCreateManyEpsInput[];
    skipDuplicates?: boolean;
};
export type indicadorUpsertWithWhereUniqueWithoutEpsInput = {
    where: Prisma.indicadorWhereUniqueInput;
    update: Prisma.XOR<Prisma.indicadorUpdateWithoutEpsInput, Prisma.indicadorUncheckedUpdateWithoutEpsInput>;
    create: Prisma.XOR<Prisma.indicadorCreateWithoutEpsInput, Prisma.indicadorUncheckedCreateWithoutEpsInput>;
};
export type indicadorUpdateWithWhereUniqueWithoutEpsInput = {
    where: Prisma.indicadorWhereUniqueInput;
    data: Prisma.XOR<Prisma.indicadorUpdateWithoutEpsInput, Prisma.indicadorUncheckedUpdateWithoutEpsInput>;
};
export type indicadorUpdateManyWithWhereWithoutEpsInput = {
    where: Prisma.indicadorScalarWhereInput;
    data: Prisma.XOR<Prisma.indicadorUpdateManyMutationInput, Prisma.indicadorUncheckedUpdateManyWithoutEpsInput>;
};
export type indicadorCreateWithoutPerspectivaInput = {
    codigo_indicador?: string | null;
    nombre_indicador?: string | null;
    formula_calculo?: string | null;
    tipo_indicador?: string | null;
    frecuencia_medicion?: string | null;
    unidad_medida?: string | null;
    estado?: string | null;
    pais?: Prisma.paisCreateNestedOneWithoutIndicadorsInput;
    eps?: Prisma.epsCreateNestedOneWithoutIndicadorsInput;
    metas?: Prisma.meta_mensualCreateNestedManyWithoutIndicadorInput;
    mediciones?: Prisma.medicion_indicadorCreateNestedManyWithoutIndicadorInput;
};
export type indicadorUncheckedCreateWithoutPerspectivaInput = {
    id_indicador?: number;
    id_pais?: number | null;
    id_eps?: number | null;
    codigo_indicador?: string | null;
    nombre_indicador?: string | null;
    formula_calculo?: string | null;
    tipo_indicador?: string | null;
    frecuencia_medicion?: string | null;
    unidad_medida?: string | null;
    estado?: string | null;
    metas?: Prisma.meta_mensualUncheckedCreateNestedManyWithoutIndicadorInput;
    mediciones?: Prisma.medicion_indicadorUncheckedCreateNestedManyWithoutIndicadorInput;
};
export type indicadorCreateOrConnectWithoutPerspectivaInput = {
    where: Prisma.indicadorWhereUniqueInput;
    create: Prisma.XOR<Prisma.indicadorCreateWithoutPerspectivaInput, Prisma.indicadorUncheckedCreateWithoutPerspectivaInput>;
};
export type indicadorCreateManyPerspectivaInputEnvelope = {
    data: Prisma.indicadorCreateManyPerspectivaInput | Prisma.indicadorCreateManyPerspectivaInput[];
    skipDuplicates?: boolean;
};
export type indicadorUpsertWithWhereUniqueWithoutPerspectivaInput = {
    where: Prisma.indicadorWhereUniqueInput;
    update: Prisma.XOR<Prisma.indicadorUpdateWithoutPerspectivaInput, Prisma.indicadorUncheckedUpdateWithoutPerspectivaInput>;
    create: Prisma.XOR<Prisma.indicadorCreateWithoutPerspectivaInput, Prisma.indicadorUncheckedCreateWithoutPerspectivaInput>;
};
export type indicadorUpdateWithWhereUniqueWithoutPerspectivaInput = {
    where: Prisma.indicadorWhereUniqueInput;
    data: Prisma.XOR<Prisma.indicadorUpdateWithoutPerspectivaInput, Prisma.indicadorUncheckedUpdateWithoutPerspectivaInput>;
};
export type indicadorUpdateManyWithWhereWithoutPerspectivaInput = {
    where: Prisma.indicadorScalarWhereInput;
    data: Prisma.XOR<Prisma.indicadorUpdateManyMutationInput, Prisma.indicadorUncheckedUpdateManyWithoutPerspectivaInput>;
};
export type indicadorCreateWithoutMetasInput = {
    codigo_indicador?: string | null;
    nombre_indicador?: string | null;
    formula_calculo?: string | null;
    tipo_indicador?: string | null;
    frecuencia_medicion?: string | null;
    unidad_medida?: string | null;
    estado?: string | null;
    perspectiva?: Prisma.perspectiva_bscCreateNestedOneWithoutIndicadoresInput;
    pais?: Prisma.paisCreateNestedOneWithoutIndicadorsInput;
    eps?: Prisma.epsCreateNestedOneWithoutIndicadorsInput;
    mediciones?: Prisma.medicion_indicadorCreateNestedManyWithoutIndicadorInput;
};
export type indicadorUncheckedCreateWithoutMetasInput = {
    id_indicador?: number;
    id_perspectiva?: number | null;
    id_pais?: number | null;
    id_eps?: number | null;
    codigo_indicador?: string | null;
    nombre_indicador?: string | null;
    formula_calculo?: string | null;
    tipo_indicador?: string | null;
    frecuencia_medicion?: string | null;
    unidad_medida?: string | null;
    estado?: string | null;
    mediciones?: Prisma.medicion_indicadorUncheckedCreateNestedManyWithoutIndicadorInput;
};
export type indicadorCreateOrConnectWithoutMetasInput = {
    where: Prisma.indicadorWhereUniqueInput;
    create: Prisma.XOR<Prisma.indicadorCreateWithoutMetasInput, Prisma.indicadorUncheckedCreateWithoutMetasInput>;
};
export type indicadorUpsertWithoutMetasInput = {
    update: Prisma.XOR<Prisma.indicadorUpdateWithoutMetasInput, Prisma.indicadorUncheckedUpdateWithoutMetasInput>;
    create: Prisma.XOR<Prisma.indicadorCreateWithoutMetasInput, Prisma.indicadorUncheckedCreateWithoutMetasInput>;
    where?: Prisma.indicadorWhereInput;
};
export type indicadorUpdateToOneWithWhereWithoutMetasInput = {
    where?: Prisma.indicadorWhereInput;
    data: Prisma.XOR<Prisma.indicadorUpdateWithoutMetasInput, Prisma.indicadorUncheckedUpdateWithoutMetasInput>;
};
export type indicadorUpdateWithoutMetasInput = {
    codigo_indicador?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nombre_indicador?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    formula_calculo?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    tipo_indicador?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    frecuencia_medicion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    unidad_medida?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    perspectiva?: Prisma.perspectiva_bscUpdateOneWithoutIndicadoresNestedInput;
    pais?: Prisma.paisUpdateOneWithoutIndicadorsNestedInput;
    eps?: Prisma.epsUpdateOneWithoutIndicadorsNestedInput;
    mediciones?: Prisma.medicion_indicadorUpdateManyWithoutIndicadorNestedInput;
};
export type indicadorUncheckedUpdateWithoutMetasInput = {
    id_indicador?: Prisma.IntFieldUpdateOperationsInput | number;
    id_perspectiva?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_pais?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    codigo_indicador?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nombre_indicador?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    formula_calculo?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    tipo_indicador?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    frecuencia_medicion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    unidad_medida?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    mediciones?: Prisma.medicion_indicadorUncheckedUpdateManyWithoutIndicadorNestedInput;
};
export type indicadorCreateWithoutMedicionesInput = {
    codigo_indicador?: string | null;
    nombre_indicador?: string | null;
    formula_calculo?: string | null;
    tipo_indicador?: string | null;
    frecuencia_medicion?: string | null;
    unidad_medida?: string | null;
    estado?: string | null;
    perspectiva?: Prisma.perspectiva_bscCreateNestedOneWithoutIndicadoresInput;
    pais?: Prisma.paisCreateNestedOneWithoutIndicadorsInput;
    eps?: Prisma.epsCreateNestedOneWithoutIndicadorsInput;
    metas?: Prisma.meta_mensualCreateNestedManyWithoutIndicadorInput;
};
export type indicadorUncheckedCreateWithoutMedicionesInput = {
    id_indicador?: number;
    id_perspectiva?: number | null;
    id_pais?: number | null;
    id_eps?: number | null;
    codigo_indicador?: string | null;
    nombre_indicador?: string | null;
    formula_calculo?: string | null;
    tipo_indicador?: string | null;
    frecuencia_medicion?: string | null;
    unidad_medida?: string | null;
    estado?: string | null;
    metas?: Prisma.meta_mensualUncheckedCreateNestedManyWithoutIndicadorInput;
};
export type indicadorCreateOrConnectWithoutMedicionesInput = {
    where: Prisma.indicadorWhereUniqueInput;
    create: Prisma.XOR<Prisma.indicadorCreateWithoutMedicionesInput, Prisma.indicadorUncheckedCreateWithoutMedicionesInput>;
};
export type indicadorUpsertWithoutMedicionesInput = {
    update: Prisma.XOR<Prisma.indicadorUpdateWithoutMedicionesInput, Prisma.indicadorUncheckedUpdateWithoutMedicionesInput>;
    create: Prisma.XOR<Prisma.indicadorCreateWithoutMedicionesInput, Prisma.indicadorUncheckedCreateWithoutMedicionesInput>;
    where?: Prisma.indicadorWhereInput;
};
export type indicadorUpdateToOneWithWhereWithoutMedicionesInput = {
    where?: Prisma.indicadorWhereInput;
    data: Prisma.XOR<Prisma.indicadorUpdateWithoutMedicionesInput, Prisma.indicadorUncheckedUpdateWithoutMedicionesInput>;
};
export type indicadorUpdateWithoutMedicionesInput = {
    codigo_indicador?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nombre_indicador?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    formula_calculo?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    tipo_indicador?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    frecuencia_medicion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    unidad_medida?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    perspectiva?: Prisma.perspectiva_bscUpdateOneWithoutIndicadoresNestedInput;
    pais?: Prisma.paisUpdateOneWithoutIndicadorsNestedInput;
    eps?: Prisma.epsUpdateOneWithoutIndicadorsNestedInput;
    metas?: Prisma.meta_mensualUpdateManyWithoutIndicadorNestedInput;
};
export type indicadorUncheckedUpdateWithoutMedicionesInput = {
    id_indicador?: Prisma.IntFieldUpdateOperationsInput | number;
    id_perspectiva?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_pais?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    codigo_indicador?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nombre_indicador?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    formula_calculo?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    tipo_indicador?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    frecuencia_medicion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    unidad_medida?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    metas?: Prisma.meta_mensualUncheckedUpdateManyWithoutIndicadorNestedInput;
};
export type indicadorCreateManyPaisInput = {
    id_indicador?: number;
    id_perspectiva?: number | null;
    id_eps?: number | null;
    codigo_indicador?: string | null;
    nombre_indicador?: string | null;
    formula_calculo?: string | null;
    tipo_indicador?: string | null;
    frecuencia_medicion?: string | null;
    unidad_medida?: string | null;
    estado?: string | null;
};
export type indicadorUpdateWithoutPaisInput = {
    codigo_indicador?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nombre_indicador?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    formula_calculo?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    tipo_indicador?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    frecuencia_medicion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    unidad_medida?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    perspectiva?: Prisma.perspectiva_bscUpdateOneWithoutIndicadoresNestedInput;
    eps?: Prisma.epsUpdateOneWithoutIndicadorsNestedInput;
    metas?: Prisma.meta_mensualUpdateManyWithoutIndicadorNestedInput;
    mediciones?: Prisma.medicion_indicadorUpdateManyWithoutIndicadorNestedInput;
};
export type indicadorUncheckedUpdateWithoutPaisInput = {
    id_indicador?: Prisma.IntFieldUpdateOperationsInput | number;
    id_perspectiva?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    codigo_indicador?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nombre_indicador?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    formula_calculo?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    tipo_indicador?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    frecuencia_medicion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    unidad_medida?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    metas?: Prisma.meta_mensualUncheckedUpdateManyWithoutIndicadorNestedInput;
    mediciones?: Prisma.medicion_indicadorUncheckedUpdateManyWithoutIndicadorNestedInput;
};
export type indicadorUncheckedUpdateManyWithoutPaisInput = {
    id_indicador?: Prisma.IntFieldUpdateOperationsInput | number;
    id_perspectiva?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    codigo_indicador?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nombre_indicador?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    formula_calculo?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    tipo_indicador?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    frecuencia_medicion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    unidad_medida?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type indicadorCreateManyEpsInput = {
    id_indicador?: number;
    id_perspectiva?: number | null;
    id_pais?: number | null;
    codigo_indicador?: string | null;
    nombre_indicador?: string | null;
    formula_calculo?: string | null;
    tipo_indicador?: string | null;
    frecuencia_medicion?: string | null;
    unidad_medida?: string | null;
    estado?: string | null;
};
export type indicadorUpdateWithoutEpsInput = {
    codigo_indicador?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nombre_indicador?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    formula_calculo?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    tipo_indicador?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    frecuencia_medicion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    unidad_medida?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    perspectiva?: Prisma.perspectiva_bscUpdateOneWithoutIndicadoresNestedInput;
    pais?: Prisma.paisUpdateOneWithoutIndicadorsNestedInput;
    metas?: Prisma.meta_mensualUpdateManyWithoutIndicadorNestedInput;
    mediciones?: Prisma.medicion_indicadorUpdateManyWithoutIndicadorNestedInput;
};
export type indicadorUncheckedUpdateWithoutEpsInput = {
    id_indicador?: Prisma.IntFieldUpdateOperationsInput | number;
    id_perspectiva?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_pais?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    codigo_indicador?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nombre_indicador?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    formula_calculo?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    tipo_indicador?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    frecuencia_medicion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    unidad_medida?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    metas?: Prisma.meta_mensualUncheckedUpdateManyWithoutIndicadorNestedInput;
    mediciones?: Prisma.medicion_indicadorUncheckedUpdateManyWithoutIndicadorNestedInput;
};
export type indicadorUncheckedUpdateManyWithoutEpsInput = {
    id_indicador?: Prisma.IntFieldUpdateOperationsInput | number;
    id_perspectiva?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_pais?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    codigo_indicador?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nombre_indicador?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    formula_calculo?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    tipo_indicador?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    frecuencia_medicion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    unidad_medida?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type indicadorCreateManyPerspectivaInput = {
    id_indicador?: number;
    id_pais?: number | null;
    id_eps?: number | null;
    codigo_indicador?: string | null;
    nombre_indicador?: string | null;
    formula_calculo?: string | null;
    tipo_indicador?: string | null;
    frecuencia_medicion?: string | null;
    unidad_medida?: string | null;
    estado?: string | null;
};
export type indicadorUpdateWithoutPerspectivaInput = {
    codigo_indicador?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nombre_indicador?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    formula_calculo?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    tipo_indicador?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    frecuencia_medicion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    unidad_medida?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pais?: Prisma.paisUpdateOneWithoutIndicadorsNestedInput;
    eps?: Prisma.epsUpdateOneWithoutIndicadorsNestedInput;
    metas?: Prisma.meta_mensualUpdateManyWithoutIndicadorNestedInput;
    mediciones?: Prisma.medicion_indicadorUpdateManyWithoutIndicadorNestedInput;
};
export type indicadorUncheckedUpdateWithoutPerspectivaInput = {
    id_indicador?: Prisma.IntFieldUpdateOperationsInput | number;
    id_pais?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    codigo_indicador?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nombre_indicador?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    formula_calculo?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    tipo_indicador?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    frecuencia_medicion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    unidad_medida?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    metas?: Prisma.meta_mensualUncheckedUpdateManyWithoutIndicadorNestedInput;
    mediciones?: Prisma.medicion_indicadorUncheckedUpdateManyWithoutIndicadorNestedInput;
};
export type indicadorUncheckedUpdateManyWithoutPerspectivaInput = {
    id_indicador?: Prisma.IntFieldUpdateOperationsInput | number;
    id_pais?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    codigo_indicador?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nombre_indicador?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    formula_calculo?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    tipo_indicador?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    frecuencia_medicion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    unidad_medida?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
/**
 * Count Type IndicadorCountOutputType
 */
export type IndicadorCountOutputType = {
    metas: number;
    mediciones: number;
};
export type IndicadorCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    metas?: boolean | IndicadorCountOutputTypeCountMetasArgs;
    mediciones?: boolean | IndicadorCountOutputTypeCountMedicionesArgs;
};
/**
 * IndicadorCountOutputType without action
 */
export type IndicadorCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IndicadorCountOutputType
     */
    select?: Prisma.IndicadorCountOutputTypeSelect<ExtArgs> | null;
};
/**
 * IndicadorCountOutputType without action
 */
export type IndicadorCountOutputTypeCountMetasArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.meta_mensualWhereInput;
};
/**
 * IndicadorCountOutputType without action
 */
export type IndicadorCountOutputTypeCountMedicionesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.medicion_indicadorWhereInput;
};
export type indicadorSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id_indicador?: boolean;
    id_perspectiva?: boolean;
    id_pais?: boolean;
    id_eps?: boolean;
    codigo_indicador?: boolean;
    nombre_indicador?: boolean;
    formula_calculo?: boolean;
    tipo_indicador?: boolean;
    frecuencia_medicion?: boolean;
    unidad_medida?: boolean;
    estado?: boolean;
    perspectiva?: boolean | Prisma.indicador$perspectivaArgs<ExtArgs>;
    pais?: boolean | Prisma.indicador$paisArgs<ExtArgs>;
    eps?: boolean | Prisma.indicador$epsArgs<ExtArgs>;
    metas?: boolean | Prisma.indicador$metasArgs<ExtArgs>;
    mediciones?: boolean | Prisma.indicador$medicionesArgs<ExtArgs>;
    _count?: boolean | Prisma.IndicadorCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["indicador"]>;
export type indicadorSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id_indicador?: boolean;
    id_perspectiva?: boolean;
    id_pais?: boolean;
    id_eps?: boolean;
    codigo_indicador?: boolean;
    nombre_indicador?: boolean;
    formula_calculo?: boolean;
    tipo_indicador?: boolean;
    frecuencia_medicion?: boolean;
    unidad_medida?: boolean;
    estado?: boolean;
    perspectiva?: boolean | Prisma.indicador$perspectivaArgs<ExtArgs>;
    pais?: boolean | Prisma.indicador$paisArgs<ExtArgs>;
    eps?: boolean | Prisma.indicador$epsArgs<ExtArgs>;
}, ExtArgs["result"]["indicador"]>;
export type indicadorSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id_indicador?: boolean;
    id_perspectiva?: boolean;
    id_pais?: boolean;
    id_eps?: boolean;
    codigo_indicador?: boolean;
    nombre_indicador?: boolean;
    formula_calculo?: boolean;
    tipo_indicador?: boolean;
    frecuencia_medicion?: boolean;
    unidad_medida?: boolean;
    estado?: boolean;
    perspectiva?: boolean | Prisma.indicador$perspectivaArgs<ExtArgs>;
    pais?: boolean | Prisma.indicador$paisArgs<ExtArgs>;
    eps?: boolean | Prisma.indicador$epsArgs<ExtArgs>;
}, ExtArgs["result"]["indicador"]>;
export type indicadorSelectScalar = {
    id_indicador?: boolean;
    id_perspectiva?: boolean;
    id_pais?: boolean;
    id_eps?: boolean;
    codigo_indicador?: boolean;
    nombre_indicador?: boolean;
    formula_calculo?: boolean;
    tipo_indicador?: boolean;
    frecuencia_medicion?: boolean;
    unidad_medida?: boolean;
    estado?: boolean;
};
export type indicadorOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id_indicador" | "id_perspectiva" | "id_pais" | "id_eps" | "codigo_indicador" | "nombre_indicador" | "formula_calculo" | "tipo_indicador" | "frecuencia_medicion" | "unidad_medida" | "estado", ExtArgs["result"]["indicador"]>;
export type indicadorInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    perspectiva?: boolean | Prisma.indicador$perspectivaArgs<ExtArgs>;
    pais?: boolean | Prisma.indicador$paisArgs<ExtArgs>;
    eps?: boolean | Prisma.indicador$epsArgs<ExtArgs>;
    metas?: boolean | Prisma.indicador$metasArgs<ExtArgs>;
    mediciones?: boolean | Prisma.indicador$medicionesArgs<ExtArgs>;
    _count?: boolean | Prisma.IndicadorCountOutputTypeDefaultArgs<ExtArgs>;
};
export type indicadorIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    perspectiva?: boolean | Prisma.indicador$perspectivaArgs<ExtArgs>;
    pais?: boolean | Prisma.indicador$paisArgs<ExtArgs>;
    eps?: boolean | Prisma.indicador$epsArgs<ExtArgs>;
};
export type indicadorIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    perspectiva?: boolean | Prisma.indicador$perspectivaArgs<ExtArgs>;
    pais?: boolean | Prisma.indicador$paisArgs<ExtArgs>;
    eps?: boolean | Prisma.indicador$epsArgs<ExtArgs>;
};
export type $indicadorPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "indicador";
    objects: {
        perspectiva: Prisma.$perspectiva_bscPayload<ExtArgs> | null;
        pais: Prisma.$paisPayload<ExtArgs> | null;
        eps: Prisma.$epsPayload<ExtArgs> | null;
        metas: Prisma.$meta_mensualPayload<ExtArgs>[];
        mediciones: Prisma.$medicion_indicadorPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id_indicador: number;
        id_perspectiva: number | null;
        id_pais: number | null;
        id_eps: number | null;
        codigo_indicador: string | null;
        nombre_indicador: string | null;
        formula_calculo: string | null;
        tipo_indicador: string | null;
        frecuencia_medicion: string | null;
        unidad_medida: string | null;
        estado: string | null;
    }, ExtArgs["result"]["indicador"]>;
    composites: {};
};
export type indicadorGetPayload<S extends boolean | null | undefined | indicadorDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$indicadorPayload, S>;
export type indicadorCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<indicadorFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: IndicadorCountAggregateInputType | true;
};
export interface indicadorDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['indicador'];
        meta: {
            name: 'indicador';
        };
    };
    /**
     * Find zero or one Indicador that matches the filter.
     * @param {indicadorFindUniqueArgs} args - Arguments to find a Indicador
     * @example
     * // Get one Indicador
     * const indicador = await prisma.indicador.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends indicadorFindUniqueArgs>(args: Prisma.SelectSubset<T, indicadorFindUniqueArgs<ExtArgs>>): Prisma.Prisma__indicadorClient<runtime.Types.Result.GetResult<Prisma.$indicadorPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one Indicador that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {indicadorFindUniqueOrThrowArgs} args - Arguments to find a Indicador
     * @example
     * // Get one Indicador
     * const indicador = await prisma.indicador.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends indicadorFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, indicadorFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__indicadorClient<runtime.Types.Result.GetResult<Prisma.$indicadorPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Indicador that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {indicadorFindFirstArgs} args - Arguments to find a Indicador
     * @example
     * // Get one Indicador
     * const indicador = await prisma.indicador.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends indicadorFindFirstArgs>(args?: Prisma.SelectSubset<T, indicadorFindFirstArgs<ExtArgs>>): Prisma.Prisma__indicadorClient<runtime.Types.Result.GetResult<Prisma.$indicadorPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Indicador that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {indicadorFindFirstOrThrowArgs} args - Arguments to find a Indicador
     * @example
     * // Get one Indicador
     * const indicador = await prisma.indicador.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends indicadorFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, indicadorFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__indicadorClient<runtime.Types.Result.GetResult<Prisma.$indicadorPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more Indicadors that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {indicadorFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Indicadors
     * const indicadors = await prisma.indicador.findMany()
     *
     * // Get first 10 Indicadors
     * const indicadors = await prisma.indicador.findMany({ take: 10 })
     *
     * // Only select the `id_indicador`
     * const indicadorWithId_indicadorOnly = await prisma.indicador.findMany({ select: { id_indicador: true } })
     *
     */
    findMany<T extends indicadorFindManyArgs>(args?: Prisma.SelectSubset<T, indicadorFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$indicadorPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a Indicador.
     * @param {indicadorCreateArgs} args - Arguments to create a Indicador.
     * @example
     * // Create one Indicador
     * const Indicador = await prisma.indicador.create({
     *   data: {
     *     // ... data to create a Indicador
     *   }
     * })
     *
     */
    create<T extends indicadorCreateArgs>(args: Prisma.SelectSubset<T, indicadorCreateArgs<ExtArgs>>): Prisma.Prisma__indicadorClient<runtime.Types.Result.GetResult<Prisma.$indicadorPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many Indicadors.
     * @param {indicadorCreateManyArgs} args - Arguments to create many Indicadors.
     * @example
     * // Create many Indicadors
     * const indicador = await prisma.indicador.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends indicadorCreateManyArgs>(args?: Prisma.SelectSubset<T, indicadorCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create many Indicadors and returns the data saved in the database.
     * @param {indicadorCreateManyAndReturnArgs} args - Arguments to create many Indicadors.
     * @example
     * // Create many Indicadors
     * const indicador = await prisma.indicador.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many Indicadors and only return the `id_indicador`
     * const indicadorWithId_indicadorOnly = await prisma.indicador.createManyAndReturn({
     *   select: { id_indicador: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends indicadorCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, indicadorCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$indicadorPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    /**
     * Delete a Indicador.
     * @param {indicadorDeleteArgs} args - Arguments to delete one Indicador.
     * @example
     * // Delete one Indicador
     * const Indicador = await prisma.indicador.delete({
     *   where: {
     *     // ... filter to delete one Indicador
     *   }
     * })
     *
     */
    delete<T extends indicadorDeleteArgs>(args: Prisma.SelectSubset<T, indicadorDeleteArgs<ExtArgs>>): Prisma.Prisma__indicadorClient<runtime.Types.Result.GetResult<Prisma.$indicadorPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one Indicador.
     * @param {indicadorUpdateArgs} args - Arguments to update one Indicador.
     * @example
     * // Update one Indicador
     * const indicador = await prisma.indicador.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends indicadorUpdateArgs>(args: Prisma.SelectSubset<T, indicadorUpdateArgs<ExtArgs>>): Prisma.Prisma__indicadorClient<runtime.Types.Result.GetResult<Prisma.$indicadorPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more Indicadors.
     * @param {indicadorDeleteManyArgs} args - Arguments to filter Indicadors to delete.
     * @example
     * // Delete a few Indicadors
     * const { count } = await prisma.indicador.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends indicadorDeleteManyArgs>(args?: Prisma.SelectSubset<T, indicadorDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Indicadors.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {indicadorUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Indicadors
     * const indicador = await prisma.indicador.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends indicadorUpdateManyArgs>(args: Prisma.SelectSubset<T, indicadorUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Indicadors and returns the data updated in the database.
     * @param {indicadorUpdateManyAndReturnArgs} args - Arguments to update many Indicadors.
     * @example
     * // Update many Indicadors
     * const indicador = await prisma.indicador.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more Indicadors and only return the `id_indicador`
     * const indicadorWithId_indicadorOnly = await prisma.indicador.updateManyAndReturn({
     *   select: { id_indicador: true },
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
    updateManyAndReturn<T extends indicadorUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, indicadorUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$indicadorPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    /**
     * Create or update one Indicador.
     * @param {indicadorUpsertArgs} args - Arguments to update or create a Indicador.
     * @example
     * // Update or create a Indicador
     * const indicador = await prisma.indicador.upsert({
     *   create: {
     *     // ... data to create a Indicador
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Indicador we want to update
     *   }
     * })
     */
    upsert<T extends indicadorUpsertArgs>(args: Prisma.SelectSubset<T, indicadorUpsertArgs<ExtArgs>>): Prisma.Prisma__indicadorClient<runtime.Types.Result.GetResult<Prisma.$indicadorPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of Indicadors.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {indicadorCountArgs} args - Arguments to filter Indicadors to count.
     * @example
     * // Count the number of Indicadors
     * const count = await prisma.indicador.count({
     *   where: {
     *     // ... the filter for the Indicadors we want to count
     *   }
     * })
    **/
    count<T extends indicadorCountArgs>(args?: Prisma.Subset<T, indicadorCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], IndicadorCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a Indicador.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {IndicadorAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends IndicadorAggregateArgs>(args: Prisma.Subset<T, IndicadorAggregateArgs>): Prisma.PrismaPromise<GetIndicadorAggregateType<T>>;
    /**
     * Group by Indicador.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {indicadorGroupByArgs} args - Group by arguments.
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
    groupBy<T extends indicadorGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: indicadorGroupByArgs['orderBy'];
    } : {
        orderBy?: indicadorGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, indicadorGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetIndicadorGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the indicador model
     */
    readonly fields: indicadorFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for indicador.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__indicadorClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    perspectiva<T extends Prisma.indicador$perspectivaArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.indicador$perspectivaArgs<ExtArgs>>): Prisma.Prisma__perspectiva_bscClient<runtime.Types.Result.GetResult<Prisma.$perspectiva_bscPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    pais<T extends Prisma.indicador$paisArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.indicador$paisArgs<ExtArgs>>): Prisma.Prisma__paisClient<runtime.Types.Result.GetResult<Prisma.$paisPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    eps<T extends Prisma.indicador$epsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.indicador$epsArgs<ExtArgs>>): Prisma.Prisma__epsClient<runtime.Types.Result.GetResult<Prisma.$epsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    metas<T extends Prisma.indicador$metasArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.indicador$metasArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$meta_mensualPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    mediciones<T extends Prisma.indicador$medicionesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.indicador$medicionesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$medicion_indicadorPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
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
 * Fields of the indicador model
 */
export interface indicadorFieldRefs {
    readonly id_indicador: Prisma.FieldRef<"indicador", 'Int'>;
    readonly id_perspectiva: Prisma.FieldRef<"indicador", 'Int'>;
    readonly id_pais: Prisma.FieldRef<"indicador", 'Int'>;
    readonly id_eps: Prisma.FieldRef<"indicador", 'Int'>;
    readonly codigo_indicador: Prisma.FieldRef<"indicador", 'String'>;
    readonly nombre_indicador: Prisma.FieldRef<"indicador", 'String'>;
    readonly formula_calculo: Prisma.FieldRef<"indicador", 'String'>;
    readonly tipo_indicador: Prisma.FieldRef<"indicador", 'String'>;
    readonly frecuencia_medicion: Prisma.FieldRef<"indicador", 'String'>;
    readonly unidad_medida: Prisma.FieldRef<"indicador", 'String'>;
    readonly estado: Prisma.FieldRef<"indicador", 'String'>;
}
/**
 * indicador findUnique
 */
export type indicadorFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which indicador to fetch.
     */
    where: Prisma.indicadorWhereUniqueInput;
};
/**
 * indicador findUniqueOrThrow
 */
export type indicadorFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which indicador to fetch.
     */
    where: Prisma.indicadorWhereUniqueInput;
};
/**
 * indicador findFirst
 */
export type indicadorFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which indicador to fetch.
     */
    where?: Prisma.indicadorWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of indicadors to fetch.
     */
    orderBy?: Prisma.indicadorOrderByWithRelationInput | Prisma.indicadorOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for indicadors.
     */
    cursor?: Prisma.indicadorWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` indicadors from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` indicadors.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of indicadors.
     */
    distinct?: Prisma.IndicadorScalarFieldEnum | Prisma.IndicadorScalarFieldEnum[];
};
/**
 * indicador findFirstOrThrow
 */
export type indicadorFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which indicador to fetch.
     */
    where?: Prisma.indicadorWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of indicadors to fetch.
     */
    orderBy?: Prisma.indicadorOrderByWithRelationInput | Prisma.indicadorOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for indicadors.
     */
    cursor?: Prisma.indicadorWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` indicadors from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` indicadors.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of indicadors.
     */
    distinct?: Prisma.IndicadorScalarFieldEnum | Prisma.IndicadorScalarFieldEnum[];
};
/**
 * indicador findMany
 */
export type indicadorFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which indicadors to fetch.
     */
    where?: Prisma.indicadorWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of indicadors to fetch.
     */
    orderBy?: Prisma.indicadorOrderByWithRelationInput | Prisma.indicadorOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing indicadors.
     */
    cursor?: Prisma.indicadorWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` indicadors from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` indicadors.
     */
    skip?: number;
    distinct?: Prisma.IndicadorScalarFieldEnum | Prisma.IndicadorScalarFieldEnum[];
};
/**
 * indicador create
 */
export type indicadorCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to create a indicador.
     */
    data?: Prisma.XOR<Prisma.indicadorCreateInput, Prisma.indicadorUncheckedCreateInput>;
};
/**
 * indicador createMany
 */
export type indicadorCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many indicadors.
     */
    data: Prisma.indicadorCreateManyInput | Prisma.indicadorCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * indicador createManyAndReturn
 */
export type indicadorCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the indicador
     */
    select?: Prisma.indicadorSelectCreateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the indicador
     */
    omit?: Prisma.indicadorOmit<ExtArgs> | null;
    /**
     * The data used to create many indicadors.
     */
    data: Prisma.indicadorCreateManyInput | Prisma.indicadorCreateManyInput[];
    skipDuplicates?: boolean;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.indicadorIncludeCreateManyAndReturn<ExtArgs> | null;
};
/**
 * indicador update
 */
export type indicadorUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to update a indicador.
     */
    data: Prisma.XOR<Prisma.indicadorUpdateInput, Prisma.indicadorUncheckedUpdateInput>;
    /**
     * Choose, which indicador to update.
     */
    where: Prisma.indicadorWhereUniqueInput;
};
/**
 * indicador updateMany
 */
export type indicadorUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update indicadors.
     */
    data: Prisma.XOR<Prisma.indicadorUpdateManyMutationInput, Prisma.indicadorUncheckedUpdateManyInput>;
    /**
     * Filter which indicadors to update
     */
    where?: Prisma.indicadorWhereInput;
    /**
     * Limit how many indicadors to update.
     */
    limit?: number;
};
/**
 * indicador updateManyAndReturn
 */
export type indicadorUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the indicador
     */
    select?: Prisma.indicadorSelectUpdateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the indicador
     */
    omit?: Prisma.indicadorOmit<ExtArgs> | null;
    /**
     * The data used to update indicadors.
     */
    data: Prisma.XOR<Prisma.indicadorUpdateManyMutationInput, Prisma.indicadorUncheckedUpdateManyInput>;
    /**
     * Filter which indicadors to update
     */
    where?: Prisma.indicadorWhereInput;
    /**
     * Limit how many indicadors to update.
     */
    limit?: number;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.indicadorIncludeUpdateManyAndReturn<ExtArgs> | null;
};
/**
 * indicador upsert
 */
export type indicadorUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The filter to search for the indicador to update in case it exists.
     */
    where: Prisma.indicadorWhereUniqueInput;
    /**
     * In case the indicador found by the `where` argument doesn't exist, create a new indicador with this data.
     */
    create: Prisma.XOR<Prisma.indicadorCreateInput, Prisma.indicadorUncheckedCreateInput>;
    /**
     * In case the indicador was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.indicadorUpdateInput, Prisma.indicadorUncheckedUpdateInput>;
};
/**
 * indicador delete
 */
export type indicadorDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter which indicador to delete.
     */
    where: Prisma.indicadorWhereUniqueInput;
};
/**
 * indicador deleteMany
 */
export type indicadorDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which indicadors to delete
     */
    where?: Prisma.indicadorWhereInput;
    /**
     * Limit how many indicadors to delete.
     */
    limit?: number;
};
/**
 * indicador.perspectiva
 */
export type indicador$perspectivaArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the perspectiva_bsc
     */
    select?: Prisma.perspectiva_bscSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the perspectiva_bsc
     */
    omit?: Prisma.perspectiva_bscOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.perspectiva_bscInclude<ExtArgs> | null;
    where?: Prisma.perspectiva_bscWhereInput;
};
/**
 * indicador.pais
 */
export type indicador$paisArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the pais
     */
    select?: Prisma.paisSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the pais
     */
    omit?: Prisma.paisOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.paisInclude<ExtArgs> | null;
    where?: Prisma.paisWhereInput;
};
/**
 * indicador.eps
 */
export type indicador$epsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * indicador.metas
 */
export type indicador$metasArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    where?: Prisma.meta_mensualWhereInput;
    orderBy?: Prisma.meta_mensualOrderByWithRelationInput | Prisma.meta_mensualOrderByWithRelationInput[];
    cursor?: Prisma.meta_mensualWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.Meta_mensualScalarFieldEnum | Prisma.Meta_mensualScalarFieldEnum[];
};
/**
 * indicador.mediciones
 */
export type indicador$medicionesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    orderBy?: Prisma.medicion_indicadorOrderByWithRelationInput | Prisma.medicion_indicadorOrderByWithRelationInput[];
    cursor?: Prisma.medicion_indicadorWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.Medicion_indicadorScalarFieldEnum | Prisma.Medicion_indicadorScalarFieldEnum[];
};
/**
 * indicador without action
 */
export type indicadorDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
};
export {};
//# sourceMappingURL=indicador.d.ts.map