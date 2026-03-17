import type * as runtime from "@prisma/client/runtime/library";
import type * as Prisma from "../internal/prismaNamespace.js";
/**
 * Model ejecucion_impedimento
 *
 */
export type ejecucion_impedimentoModel = runtime.Types.Result.DefaultSelection<Prisma.$ejecucion_impedimentoPayload>;
export type AggregateEjecucion_impedimento = {
    _count: Ejecucion_impedimentoCountAggregateOutputType | null;
    _avg: Ejecucion_impedimentoAvgAggregateOutputType | null;
    _sum: Ejecucion_impedimentoSumAggregateOutputType | null;
    _min: Ejecucion_impedimentoMinAggregateOutputType | null;
    _max: Ejecucion_impedimentoMaxAggregateOutputType | null;
};
export type Ejecucion_impedimentoAvgAggregateOutputType = {
    id_ejec_imp: number | null;
    id_ejecucion: number | null;
    id_impedimento: number | null;
};
export type Ejecucion_impedimentoSumAggregateOutputType = {
    id_ejec_imp: number | null;
    id_ejecucion: number | null;
    id_impedimento: number | null;
};
export type Ejecucion_impedimentoMinAggregateOutputType = {
    id_ejec_imp: number | null;
    id_ejecucion: number | null;
    id_impedimento: number | null;
    fecha_registro: Date | null;
    fecha_derivacion: Date | null;
    fecha_subsanacion: Date | null;
    estado_impedimento: string | null;
};
export type Ejecucion_impedimentoMaxAggregateOutputType = {
    id_ejec_imp: number | null;
    id_ejecucion: number | null;
    id_impedimento: number | null;
    fecha_registro: Date | null;
    fecha_derivacion: Date | null;
    fecha_subsanacion: Date | null;
    estado_impedimento: string | null;
};
export type Ejecucion_impedimentoCountAggregateOutputType = {
    id_ejec_imp: number;
    id_ejecucion: number;
    id_impedimento: number;
    fecha_registro: number;
    fecha_derivacion: number;
    fecha_subsanacion: number;
    estado_impedimento: number;
    _all: number;
};
export type Ejecucion_impedimentoAvgAggregateInputType = {
    id_ejec_imp?: true;
    id_ejecucion?: true;
    id_impedimento?: true;
};
export type Ejecucion_impedimentoSumAggregateInputType = {
    id_ejec_imp?: true;
    id_ejecucion?: true;
    id_impedimento?: true;
};
export type Ejecucion_impedimentoMinAggregateInputType = {
    id_ejec_imp?: true;
    id_ejecucion?: true;
    id_impedimento?: true;
    fecha_registro?: true;
    fecha_derivacion?: true;
    fecha_subsanacion?: true;
    estado_impedimento?: true;
};
export type Ejecucion_impedimentoMaxAggregateInputType = {
    id_ejec_imp?: true;
    id_ejecucion?: true;
    id_impedimento?: true;
    fecha_registro?: true;
    fecha_derivacion?: true;
    fecha_subsanacion?: true;
    estado_impedimento?: true;
};
export type Ejecucion_impedimentoCountAggregateInputType = {
    id_ejec_imp?: true;
    id_ejecucion?: true;
    id_impedimento?: true;
    fecha_registro?: true;
    fecha_derivacion?: true;
    fecha_subsanacion?: true;
    estado_impedimento?: true;
    _all?: true;
};
export type Ejecucion_impedimentoAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which ejecucion_impedimento to aggregate.
     */
    where?: Prisma.ejecucion_impedimentoWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of ejecucion_impedimentos to fetch.
     */
    orderBy?: Prisma.ejecucion_impedimentoOrderByWithRelationInput | Prisma.ejecucion_impedimentoOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.ejecucion_impedimentoWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` ejecucion_impedimentos from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` ejecucion_impedimentos.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned ejecucion_impedimentos
    **/
    _count?: true | Ejecucion_impedimentoCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
    **/
    _avg?: Ejecucion_impedimentoAvgAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
    **/
    _sum?: Ejecucion_impedimentoSumAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: Ejecucion_impedimentoMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: Ejecucion_impedimentoMaxAggregateInputType;
};
export type GetEjecucion_impedimentoAggregateType<T extends Ejecucion_impedimentoAggregateArgs> = {
    [P in keyof T & keyof AggregateEjecucion_impedimento]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateEjecucion_impedimento[P]> : Prisma.GetScalarType<T[P], AggregateEjecucion_impedimento[P]>;
};
export type ejecucion_impedimentoGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ejecucion_impedimentoWhereInput;
    orderBy?: Prisma.ejecucion_impedimentoOrderByWithAggregationInput | Prisma.ejecucion_impedimentoOrderByWithAggregationInput[];
    by: Prisma.Ejecucion_impedimentoScalarFieldEnum[] | Prisma.Ejecucion_impedimentoScalarFieldEnum;
    having?: Prisma.ejecucion_impedimentoScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: Ejecucion_impedimentoCountAggregateInputType | true;
    _avg?: Ejecucion_impedimentoAvgAggregateInputType;
    _sum?: Ejecucion_impedimentoSumAggregateInputType;
    _min?: Ejecucion_impedimentoMinAggregateInputType;
    _max?: Ejecucion_impedimentoMaxAggregateInputType;
};
export type Ejecucion_impedimentoGroupByOutputType = {
    id_ejec_imp: number;
    id_ejecucion: number | null;
    id_impedimento: number | null;
    fecha_registro: Date | null;
    fecha_derivacion: Date | null;
    fecha_subsanacion: Date | null;
    estado_impedimento: string | null;
    _count: Ejecucion_impedimentoCountAggregateOutputType | null;
    _avg: Ejecucion_impedimentoAvgAggregateOutputType | null;
    _sum: Ejecucion_impedimentoSumAggregateOutputType | null;
    _min: Ejecucion_impedimentoMinAggregateOutputType | null;
    _max: Ejecucion_impedimentoMaxAggregateOutputType | null;
};
type GetEjecucion_impedimentoGroupByPayload<T extends ejecucion_impedimentoGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<Ejecucion_impedimentoGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof Ejecucion_impedimentoGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], Ejecucion_impedimentoGroupByOutputType[P]> : Prisma.GetScalarType<T[P], Ejecucion_impedimentoGroupByOutputType[P]>;
}>>;
export type ejecucion_impedimentoWhereInput = {
    AND?: Prisma.ejecucion_impedimentoWhereInput | Prisma.ejecucion_impedimentoWhereInput[];
    OR?: Prisma.ejecucion_impedimentoWhereInput[];
    NOT?: Prisma.ejecucion_impedimentoWhereInput | Prisma.ejecucion_impedimentoWhereInput[];
    id_ejec_imp?: Prisma.IntFilter<"ejecucion_impedimento"> | number;
    id_ejecucion?: Prisma.IntNullableFilter<"ejecucion_impedimento"> | number | null;
    id_impedimento?: Prisma.IntNullableFilter<"ejecucion_impedimento"> | number | null;
    fecha_registro?: Prisma.DateTimeNullableFilter<"ejecucion_impedimento"> | Date | string | null;
    fecha_derivacion?: Prisma.DateTimeNullableFilter<"ejecucion_impedimento"> | Date | string | null;
    fecha_subsanacion?: Prisma.DateTimeNullableFilter<"ejecucion_impedimento"> | Date | string | null;
    estado_impedimento?: Prisma.StringNullableFilter<"ejecucion_impedimento"> | string | null;
    ejecucion?: Prisma.XOR<Prisma.EjecucionNullableScalarRelationFilter, Prisma.ejecucionWhereInput> | null;
    impedimento?: Prisma.XOR<Prisma.ImpedimentoNullableScalarRelationFilter, Prisma.impedimentoWhereInput> | null;
};
export type ejecucion_impedimentoOrderByWithRelationInput = {
    id_ejec_imp?: Prisma.SortOrder;
    id_ejecucion?: Prisma.SortOrderInput | Prisma.SortOrder;
    id_impedimento?: Prisma.SortOrderInput | Prisma.SortOrder;
    fecha_registro?: Prisma.SortOrderInput | Prisma.SortOrder;
    fecha_derivacion?: Prisma.SortOrderInput | Prisma.SortOrder;
    fecha_subsanacion?: Prisma.SortOrderInput | Prisma.SortOrder;
    estado_impedimento?: Prisma.SortOrderInput | Prisma.SortOrder;
    ejecucion?: Prisma.ejecucionOrderByWithRelationInput;
    impedimento?: Prisma.impedimentoOrderByWithRelationInput;
};
export type ejecucion_impedimentoWhereUniqueInput = Prisma.AtLeast<{
    id_ejec_imp?: number;
    AND?: Prisma.ejecucion_impedimentoWhereInput | Prisma.ejecucion_impedimentoWhereInput[];
    OR?: Prisma.ejecucion_impedimentoWhereInput[];
    NOT?: Prisma.ejecucion_impedimentoWhereInput | Prisma.ejecucion_impedimentoWhereInput[];
    id_ejecucion?: Prisma.IntNullableFilter<"ejecucion_impedimento"> | number | null;
    id_impedimento?: Prisma.IntNullableFilter<"ejecucion_impedimento"> | number | null;
    fecha_registro?: Prisma.DateTimeNullableFilter<"ejecucion_impedimento"> | Date | string | null;
    fecha_derivacion?: Prisma.DateTimeNullableFilter<"ejecucion_impedimento"> | Date | string | null;
    fecha_subsanacion?: Prisma.DateTimeNullableFilter<"ejecucion_impedimento"> | Date | string | null;
    estado_impedimento?: Prisma.StringNullableFilter<"ejecucion_impedimento"> | string | null;
    ejecucion?: Prisma.XOR<Prisma.EjecucionNullableScalarRelationFilter, Prisma.ejecucionWhereInput> | null;
    impedimento?: Prisma.XOR<Prisma.ImpedimentoNullableScalarRelationFilter, Prisma.impedimentoWhereInput> | null;
}, "id_ejec_imp">;
export type ejecucion_impedimentoOrderByWithAggregationInput = {
    id_ejec_imp?: Prisma.SortOrder;
    id_ejecucion?: Prisma.SortOrderInput | Prisma.SortOrder;
    id_impedimento?: Prisma.SortOrderInput | Prisma.SortOrder;
    fecha_registro?: Prisma.SortOrderInput | Prisma.SortOrder;
    fecha_derivacion?: Prisma.SortOrderInput | Prisma.SortOrder;
    fecha_subsanacion?: Prisma.SortOrderInput | Prisma.SortOrder;
    estado_impedimento?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.ejecucion_impedimentoCountOrderByAggregateInput;
    _avg?: Prisma.ejecucion_impedimentoAvgOrderByAggregateInput;
    _max?: Prisma.ejecucion_impedimentoMaxOrderByAggregateInput;
    _min?: Prisma.ejecucion_impedimentoMinOrderByAggregateInput;
    _sum?: Prisma.ejecucion_impedimentoSumOrderByAggregateInput;
};
export type ejecucion_impedimentoScalarWhereWithAggregatesInput = {
    AND?: Prisma.ejecucion_impedimentoScalarWhereWithAggregatesInput | Prisma.ejecucion_impedimentoScalarWhereWithAggregatesInput[];
    OR?: Prisma.ejecucion_impedimentoScalarWhereWithAggregatesInput[];
    NOT?: Prisma.ejecucion_impedimentoScalarWhereWithAggregatesInput | Prisma.ejecucion_impedimentoScalarWhereWithAggregatesInput[];
    id_ejec_imp?: Prisma.IntWithAggregatesFilter<"ejecucion_impedimento"> | number;
    id_ejecucion?: Prisma.IntNullableWithAggregatesFilter<"ejecucion_impedimento"> | number | null;
    id_impedimento?: Prisma.IntNullableWithAggregatesFilter<"ejecucion_impedimento"> | number | null;
    fecha_registro?: Prisma.DateTimeNullableWithAggregatesFilter<"ejecucion_impedimento"> | Date | string | null;
    fecha_derivacion?: Prisma.DateTimeNullableWithAggregatesFilter<"ejecucion_impedimento"> | Date | string | null;
    fecha_subsanacion?: Prisma.DateTimeNullableWithAggregatesFilter<"ejecucion_impedimento"> | Date | string | null;
    estado_impedimento?: Prisma.StringNullableWithAggregatesFilter<"ejecucion_impedimento"> | string | null;
};
export type ejecucion_impedimentoCreateInput = {
    fecha_registro?: Date | string | null;
    fecha_derivacion?: Date | string | null;
    fecha_subsanacion?: Date | string | null;
    estado_impedimento?: string | null;
    ejecucion?: Prisma.ejecucionCreateNestedOneWithoutEjecucionImpedimentosInput;
    impedimento?: Prisma.impedimentoCreateNestedOneWithoutEjecuciones_impedimentoInput;
};
export type ejecucion_impedimentoUncheckedCreateInput = {
    id_ejec_imp?: number;
    id_ejecucion?: number | null;
    id_impedimento?: number | null;
    fecha_registro?: Date | string | null;
    fecha_derivacion?: Date | string | null;
    fecha_subsanacion?: Date | string | null;
    estado_impedimento?: string | null;
};
export type ejecucion_impedimentoUpdateInput = {
    fecha_registro?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fecha_derivacion?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fecha_subsanacion?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    estado_impedimento?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ejecucion?: Prisma.ejecucionUpdateOneWithoutEjecucionImpedimentosNestedInput;
    impedimento?: Prisma.impedimentoUpdateOneWithoutEjecuciones_impedimentoNestedInput;
};
export type ejecucion_impedimentoUncheckedUpdateInput = {
    id_ejec_imp?: Prisma.IntFieldUpdateOperationsInput | number;
    id_ejecucion?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_impedimento?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    fecha_registro?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fecha_derivacion?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fecha_subsanacion?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    estado_impedimento?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type ejecucion_impedimentoCreateManyInput = {
    id_ejec_imp?: number;
    id_ejecucion?: number | null;
    id_impedimento?: number | null;
    fecha_registro?: Date | string | null;
    fecha_derivacion?: Date | string | null;
    fecha_subsanacion?: Date | string | null;
    estado_impedimento?: string | null;
};
export type ejecucion_impedimentoUpdateManyMutationInput = {
    fecha_registro?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fecha_derivacion?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fecha_subsanacion?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    estado_impedimento?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type ejecucion_impedimentoUncheckedUpdateManyInput = {
    id_ejec_imp?: Prisma.IntFieldUpdateOperationsInput | number;
    id_ejecucion?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_impedimento?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    fecha_registro?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fecha_derivacion?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fecha_subsanacion?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    estado_impedimento?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type Ejecucion_impedimentoListRelationFilter = {
    every?: Prisma.ejecucion_impedimentoWhereInput;
    some?: Prisma.ejecucion_impedimentoWhereInput;
    none?: Prisma.ejecucion_impedimentoWhereInput;
};
export type ejecucion_impedimentoOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type ejecucion_impedimentoCountOrderByAggregateInput = {
    id_ejec_imp?: Prisma.SortOrder;
    id_ejecucion?: Prisma.SortOrder;
    id_impedimento?: Prisma.SortOrder;
    fecha_registro?: Prisma.SortOrder;
    fecha_derivacion?: Prisma.SortOrder;
    fecha_subsanacion?: Prisma.SortOrder;
    estado_impedimento?: Prisma.SortOrder;
};
export type ejecucion_impedimentoAvgOrderByAggregateInput = {
    id_ejec_imp?: Prisma.SortOrder;
    id_ejecucion?: Prisma.SortOrder;
    id_impedimento?: Prisma.SortOrder;
};
export type ejecucion_impedimentoMaxOrderByAggregateInput = {
    id_ejec_imp?: Prisma.SortOrder;
    id_ejecucion?: Prisma.SortOrder;
    id_impedimento?: Prisma.SortOrder;
    fecha_registro?: Prisma.SortOrder;
    fecha_derivacion?: Prisma.SortOrder;
    fecha_subsanacion?: Prisma.SortOrder;
    estado_impedimento?: Prisma.SortOrder;
};
export type ejecucion_impedimentoMinOrderByAggregateInput = {
    id_ejec_imp?: Prisma.SortOrder;
    id_ejecucion?: Prisma.SortOrder;
    id_impedimento?: Prisma.SortOrder;
    fecha_registro?: Prisma.SortOrder;
    fecha_derivacion?: Prisma.SortOrder;
    fecha_subsanacion?: Prisma.SortOrder;
    estado_impedimento?: Prisma.SortOrder;
};
export type ejecucion_impedimentoSumOrderByAggregateInput = {
    id_ejec_imp?: Prisma.SortOrder;
    id_ejecucion?: Prisma.SortOrder;
    id_impedimento?: Prisma.SortOrder;
};
export type ejecucion_impedimentoCreateNestedManyWithoutEjecucionInput = {
    create?: Prisma.XOR<Prisma.ejecucion_impedimentoCreateWithoutEjecucionInput, Prisma.ejecucion_impedimentoUncheckedCreateWithoutEjecucionInput> | Prisma.ejecucion_impedimentoCreateWithoutEjecucionInput[] | Prisma.ejecucion_impedimentoUncheckedCreateWithoutEjecucionInput[];
    connectOrCreate?: Prisma.ejecucion_impedimentoCreateOrConnectWithoutEjecucionInput | Prisma.ejecucion_impedimentoCreateOrConnectWithoutEjecucionInput[];
    createMany?: Prisma.ejecucion_impedimentoCreateManyEjecucionInputEnvelope;
    connect?: Prisma.ejecucion_impedimentoWhereUniqueInput | Prisma.ejecucion_impedimentoWhereUniqueInput[];
};
export type ejecucion_impedimentoUncheckedCreateNestedManyWithoutEjecucionInput = {
    create?: Prisma.XOR<Prisma.ejecucion_impedimentoCreateWithoutEjecucionInput, Prisma.ejecucion_impedimentoUncheckedCreateWithoutEjecucionInput> | Prisma.ejecucion_impedimentoCreateWithoutEjecucionInput[] | Prisma.ejecucion_impedimentoUncheckedCreateWithoutEjecucionInput[];
    connectOrCreate?: Prisma.ejecucion_impedimentoCreateOrConnectWithoutEjecucionInput | Prisma.ejecucion_impedimentoCreateOrConnectWithoutEjecucionInput[];
    createMany?: Prisma.ejecucion_impedimentoCreateManyEjecucionInputEnvelope;
    connect?: Prisma.ejecucion_impedimentoWhereUniqueInput | Prisma.ejecucion_impedimentoWhereUniqueInput[];
};
export type ejecucion_impedimentoUpdateManyWithoutEjecucionNestedInput = {
    create?: Prisma.XOR<Prisma.ejecucion_impedimentoCreateWithoutEjecucionInput, Prisma.ejecucion_impedimentoUncheckedCreateWithoutEjecucionInput> | Prisma.ejecucion_impedimentoCreateWithoutEjecucionInput[] | Prisma.ejecucion_impedimentoUncheckedCreateWithoutEjecucionInput[];
    connectOrCreate?: Prisma.ejecucion_impedimentoCreateOrConnectWithoutEjecucionInput | Prisma.ejecucion_impedimentoCreateOrConnectWithoutEjecucionInput[];
    upsert?: Prisma.ejecucion_impedimentoUpsertWithWhereUniqueWithoutEjecucionInput | Prisma.ejecucion_impedimentoUpsertWithWhereUniqueWithoutEjecucionInput[];
    createMany?: Prisma.ejecucion_impedimentoCreateManyEjecucionInputEnvelope;
    set?: Prisma.ejecucion_impedimentoWhereUniqueInput | Prisma.ejecucion_impedimentoWhereUniqueInput[];
    disconnect?: Prisma.ejecucion_impedimentoWhereUniqueInput | Prisma.ejecucion_impedimentoWhereUniqueInput[];
    delete?: Prisma.ejecucion_impedimentoWhereUniqueInput | Prisma.ejecucion_impedimentoWhereUniqueInput[];
    connect?: Prisma.ejecucion_impedimentoWhereUniqueInput | Prisma.ejecucion_impedimentoWhereUniqueInput[];
    update?: Prisma.ejecucion_impedimentoUpdateWithWhereUniqueWithoutEjecucionInput | Prisma.ejecucion_impedimentoUpdateWithWhereUniqueWithoutEjecucionInput[];
    updateMany?: Prisma.ejecucion_impedimentoUpdateManyWithWhereWithoutEjecucionInput | Prisma.ejecucion_impedimentoUpdateManyWithWhereWithoutEjecucionInput[];
    deleteMany?: Prisma.ejecucion_impedimentoScalarWhereInput | Prisma.ejecucion_impedimentoScalarWhereInput[];
};
export type ejecucion_impedimentoUncheckedUpdateManyWithoutEjecucionNestedInput = {
    create?: Prisma.XOR<Prisma.ejecucion_impedimentoCreateWithoutEjecucionInput, Prisma.ejecucion_impedimentoUncheckedCreateWithoutEjecucionInput> | Prisma.ejecucion_impedimentoCreateWithoutEjecucionInput[] | Prisma.ejecucion_impedimentoUncheckedCreateWithoutEjecucionInput[];
    connectOrCreate?: Prisma.ejecucion_impedimentoCreateOrConnectWithoutEjecucionInput | Prisma.ejecucion_impedimentoCreateOrConnectWithoutEjecucionInput[];
    upsert?: Prisma.ejecucion_impedimentoUpsertWithWhereUniqueWithoutEjecucionInput | Prisma.ejecucion_impedimentoUpsertWithWhereUniqueWithoutEjecucionInput[];
    createMany?: Prisma.ejecucion_impedimentoCreateManyEjecucionInputEnvelope;
    set?: Prisma.ejecucion_impedimentoWhereUniqueInput | Prisma.ejecucion_impedimentoWhereUniqueInput[];
    disconnect?: Prisma.ejecucion_impedimentoWhereUniqueInput | Prisma.ejecucion_impedimentoWhereUniqueInput[];
    delete?: Prisma.ejecucion_impedimentoWhereUniqueInput | Prisma.ejecucion_impedimentoWhereUniqueInput[];
    connect?: Prisma.ejecucion_impedimentoWhereUniqueInput | Prisma.ejecucion_impedimentoWhereUniqueInput[];
    update?: Prisma.ejecucion_impedimentoUpdateWithWhereUniqueWithoutEjecucionInput | Prisma.ejecucion_impedimentoUpdateWithWhereUniqueWithoutEjecucionInput[];
    updateMany?: Prisma.ejecucion_impedimentoUpdateManyWithWhereWithoutEjecucionInput | Prisma.ejecucion_impedimentoUpdateManyWithWhereWithoutEjecucionInput[];
    deleteMany?: Prisma.ejecucion_impedimentoScalarWhereInput | Prisma.ejecucion_impedimentoScalarWhereInput[];
};
export type ejecucion_impedimentoCreateNestedManyWithoutImpedimentoInput = {
    create?: Prisma.XOR<Prisma.ejecucion_impedimentoCreateWithoutImpedimentoInput, Prisma.ejecucion_impedimentoUncheckedCreateWithoutImpedimentoInput> | Prisma.ejecucion_impedimentoCreateWithoutImpedimentoInput[] | Prisma.ejecucion_impedimentoUncheckedCreateWithoutImpedimentoInput[];
    connectOrCreate?: Prisma.ejecucion_impedimentoCreateOrConnectWithoutImpedimentoInput | Prisma.ejecucion_impedimentoCreateOrConnectWithoutImpedimentoInput[];
    createMany?: Prisma.ejecucion_impedimentoCreateManyImpedimentoInputEnvelope;
    connect?: Prisma.ejecucion_impedimentoWhereUniqueInput | Prisma.ejecucion_impedimentoWhereUniqueInput[];
};
export type ejecucion_impedimentoUncheckedCreateNestedManyWithoutImpedimentoInput = {
    create?: Prisma.XOR<Prisma.ejecucion_impedimentoCreateWithoutImpedimentoInput, Prisma.ejecucion_impedimentoUncheckedCreateWithoutImpedimentoInput> | Prisma.ejecucion_impedimentoCreateWithoutImpedimentoInput[] | Prisma.ejecucion_impedimentoUncheckedCreateWithoutImpedimentoInput[];
    connectOrCreate?: Prisma.ejecucion_impedimentoCreateOrConnectWithoutImpedimentoInput | Prisma.ejecucion_impedimentoCreateOrConnectWithoutImpedimentoInput[];
    createMany?: Prisma.ejecucion_impedimentoCreateManyImpedimentoInputEnvelope;
    connect?: Prisma.ejecucion_impedimentoWhereUniqueInput | Prisma.ejecucion_impedimentoWhereUniqueInput[];
};
export type ejecucion_impedimentoUpdateManyWithoutImpedimentoNestedInput = {
    create?: Prisma.XOR<Prisma.ejecucion_impedimentoCreateWithoutImpedimentoInput, Prisma.ejecucion_impedimentoUncheckedCreateWithoutImpedimentoInput> | Prisma.ejecucion_impedimentoCreateWithoutImpedimentoInput[] | Prisma.ejecucion_impedimentoUncheckedCreateWithoutImpedimentoInput[];
    connectOrCreate?: Prisma.ejecucion_impedimentoCreateOrConnectWithoutImpedimentoInput | Prisma.ejecucion_impedimentoCreateOrConnectWithoutImpedimentoInput[];
    upsert?: Prisma.ejecucion_impedimentoUpsertWithWhereUniqueWithoutImpedimentoInput | Prisma.ejecucion_impedimentoUpsertWithWhereUniqueWithoutImpedimentoInput[];
    createMany?: Prisma.ejecucion_impedimentoCreateManyImpedimentoInputEnvelope;
    set?: Prisma.ejecucion_impedimentoWhereUniqueInput | Prisma.ejecucion_impedimentoWhereUniqueInput[];
    disconnect?: Prisma.ejecucion_impedimentoWhereUniqueInput | Prisma.ejecucion_impedimentoWhereUniqueInput[];
    delete?: Prisma.ejecucion_impedimentoWhereUniqueInput | Prisma.ejecucion_impedimentoWhereUniqueInput[];
    connect?: Prisma.ejecucion_impedimentoWhereUniqueInput | Prisma.ejecucion_impedimentoWhereUniqueInput[];
    update?: Prisma.ejecucion_impedimentoUpdateWithWhereUniqueWithoutImpedimentoInput | Prisma.ejecucion_impedimentoUpdateWithWhereUniqueWithoutImpedimentoInput[];
    updateMany?: Prisma.ejecucion_impedimentoUpdateManyWithWhereWithoutImpedimentoInput | Prisma.ejecucion_impedimentoUpdateManyWithWhereWithoutImpedimentoInput[];
    deleteMany?: Prisma.ejecucion_impedimentoScalarWhereInput | Prisma.ejecucion_impedimentoScalarWhereInput[];
};
export type ejecucion_impedimentoUncheckedUpdateManyWithoutImpedimentoNestedInput = {
    create?: Prisma.XOR<Prisma.ejecucion_impedimentoCreateWithoutImpedimentoInput, Prisma.ejecucion_impedimentoUncheckedCreateWithoutImpedimentoInput> | Prisma.ejecucion_impedimentoCreateWithoutImpedimentoInput[] | Prisma.ejecucion_impedimentoUncheckedCreateWithoutImpedimentoInput[];
    connectOrCreate?: Prisma.ejecucion_impedimentoCreateOrConnectWithoutImpedimentoInput | Prisma.ejecucion_impedimentoCreateOrConnectWithoutImpedimentoInput[];
    upsert?: Prisma.ejecucion_impedimentoUpsertWithWhereUniqueWithoutImpedimentoInput | Prisma.ejecucion_impedimentoUpsertWithWhereUniqueWithoutImpedimentoInput[];
    createMany?: Prisma.ejecucion_impedimentoCreateManyImpedimentoInputEnvelope;
    set?: Prisma.ejecucion_impedimentoWhereUniqueInput | Prisma.ejecucion_impedimentoWhereUniqueInput[];
    disconnect?: Prisma.ejecucion_impedimentoWhereUniqueInput | Prisma.ejecucion_impedimentoWhereUniqueInput[];
    delete?: Prisma.ejecucion_impedimentoWhereUniqueInput | Prisma.ejecucion_impedimentoWhereUniqueInput[];
    connect?: Prisma.ejecucion_impedimentoWhereUniqueInput | Prisma.ejecucion_impedimentoWhereUniqueInput[];
    update?: Prisma.ejecucion_impedimentoUpdateWithWhereUniqueWithoutImpedimentoInput | Prisma.ejecucion_impedimentoUpdateWithWhereUniqueWithoutImpedimentoInput[];
    updateMany?: Prisma.ejecucion_impedimentoUpdateManyWithWhereWithoutImpedimentoInput | Prisma.ejecucion_impedimentoUpdateManyWithWhereWithoutImpedimentoInput[];
    deleteMany?: Prisma.ejecucion_impedimentoScalarWhereInput | Prisma.ejecucion_impedimentoScalarWhereInput[];
};
export type ejecucion_impedimentoCreateWithoutEjecucionInput = {
    fecha_registro?: Date | string | null;
    fecha_derivacion?: Date | string | null;
    fecha_subsanacion?: Date | string | null;
    estado_impedimento?: string | null;
    impedimento?: Prisma.impedimentoCreateNestedOneWithoutEjecuciones_impedimentoInput;
};
export type ejecucion_impedimentoUncheckedCreateWithoutEjecucionInput = {
    id_ejec_imp?: number;
    id_impedimento?: number | null;
    fecha_registro?: Date | string | null;
    fecha_derivacion?: Date | string | null;
    fecha_subsanacion?: Date | string | null;
    estado_impedimento?: string | null;
};
export type ejecucion_impedimentoCreateOrConnectWithoutEjecucionInput = {
    where: Prisma.ejecucion_impedimentoWhereUniqueInput;
    create: Prisma.XOR<Prisma.ejecucion_impedimentoCreateWithoutEjecucionInput, Prisma.ejecucion_impedimentoUncheckedCreateWithoutEjecucionInput>;
};
export type ejecucion_impedimentoCreateManyEjecucionInputEnvelope = {
    data: Prisma.ejecucion_impedimentoCreateManyEjecucionInput | Prisma.ejecucion_impedimentoCreateManyEjecucionInput[];
    skipDuplicates?: boolean;
};
export type ejecucion_impedimentoUpsertWithWhereUniqueWithoutEjecucionInput = {
    where: Prisma.ejecucion_impedimentoWhereUniqueInput;
    update: Prisma.XOR<Prisma.ejecucion_impedimentoUpdateWithoutEjecucionInput, Prisma.ejecucion_impedimentoUncheckedUpdateWithoutEjecucionInput>;
    create: Prisma.XOR<Prisma.ejecucion_impedimentoCreateWithoutEjecucionInput, Prisma.ejecucion_impedimentoUncheckedCreateWithoutEjecucionInput>;
};
export type ejecucion_impedimentoUpdateWithWhereUniqueWithoutEjecucionInput = {
    where: Prisma.ejecucion_impedimentoWhereUniqueInput;
    data: Prisma.XOR<Prisma.ejecucion_impedimentoUpdateWithoutEjecucionInput, Prisma.ejecucion_impedimentoUncheckedUpdateWithoutEjecucionInput>;
};
export type ejecucion_impedimentoUpdateManyWithWhereWithoutEjecucionInput = {
    where: Prisma.ejecucion_impedimentoScalarWhereInput;
    data: Prisma.XOR<Prisma.ejecucion_impedimentoUpdateManyMutationInput, Prisma.ejecucion_impedimentoUncheckedUpdateManyWithoutEjecucionInput>;
};
export type ejecucion_impedimentoScalarWhereInput = {
    AND?: Prisma.ejecucion_impedimentoScalarWhereInput | Prisma.ejecucion_impedimentoScalarWhereInput[];
    OR?: Prisma.ejecucion_impedimentoScalarWhereInput[];
    NOT?: Prisma.ejecucion_impedimentoScalarWhereInput | Prisma.ejecucion_impedimentoScalarWhereInput[];
    id_ejec_imp?: Prisma.IntFilter<"ejecucion_impedimento"> | number;
    id_ejecucion?: Prisma.IntNullableFilter<"ejecucion_impedimento"> | number | null;
    id_impedimento?: Prisma.IntNullableFilter<"ejecucion_impedimento"> | number | null;
    fecha_registro?: Prisma.DateTimeNullableFilter<"ejecucion_impedimento"> | Date | string | null;
    fecha_derivacion?: Prisma.DateTimeNullableFilter<"ejecucion_impedimento"> | Date | string | null;
    fecha_subsanacion?: Prisma.DateTimeNullableFilter<"ejecucion_impedimento"> | Date | string | null;
    estado_impedimento?: Prisma.StringNullableFilter<"ejecucion_impedimento"> | string | null;
};
export type ejecucion_impedimentoCreateWithoutImpedimentoInput = {
    fecha_registro?: Date | string | null;
    fecha_derivacion?: Date | string | null;
    fecha_subsanacion?: Date | string | null;
    estado_impedimento?: string | null;
    ejecucion?: Prisma.ejecucionCreateNestedOneWithoutEjecucionImpedimentosInput;
};
export type ejecucion_impedimentoUncheckedCreateWithoutImpedimentoInput = {
    id_ejec_imp?: number;
    id_ejecucion?: number | null;
    fecha_registro?: Date | string | null;
    fecha_derivacion?: Date | string | null;
    fecha_subsanacion?: Date | string | null;
    estado_impedimento?: string | null;
};
export type ejecucion_impedimentoCreateOrConnectWithoutImpedimentoInput = {
    where: Prisma.ejecucion_impedimentoWhereUniqueInput;
    create: Prisma.XOR<Prisma.ejecucion_impedimentoCreateWithoutImpedimentoInput, Prisma.ejecucion_impedimentoUncheckedCreateWithoutImpedimentoInput>;
};
export type ejecucion_impedimentoCreateManyImpedimentoInputEnvelope = {
    data: Prisma.ejecucion_impedimentoCreateManyImpedimentoInput | Prisma.ejecucion_impedimentoCreateManyImpedimentoInput[];
    skipDuplicates?: boolean;
};
export type ejecucion_impedimentoUpsertWithWhereUniqueWithoutImpedimentoInput = {
    where: Prisma.ejecucion_impedimentoWhereUniqueInput;
    update: Prisma.XOR<Prisma.ejecucion_impedimentoUpdateWithoutImpedimentoInput, Prisma.ejecucion_impedimentoUncheckedUpdateWithoutImpedimentoInput>;
    create: Prisma.XOR<Prisma.ejecucion_impedimentoCreateWithoutImpedimentoInput, Prisma.ejecucion_impedimentoUncheckedCreateWithoutImpedimentoInput>;
};
export type ejecucion_impedimentoUpdateWithWhereUniqueWithoutImpedimentoInput = {
    where: Prisma.ejecucion_impedimentoWhereUniqueInput;
    data: Prisma.XOR<Prisma.ejecucion_impedimentoUpdateWithoutImpedimentoInput, Prisma.ejecucion_impedimentoUncheckedUpdateWithoutImpedimentoInput>;
};
export type ejecucion_impedimentoUpdateManyWithWhereWithoutImpedimentoInput = {
    where: Prisma.ejecucion_impedimentoScalarWhereInput;
    data: Prisma.XOR<Prisma.ejecucion_impedimentoUpdateManyMutationInput, Prisma.ejecucion_impedimentoUncheckedUpdateManyWithoutImpedimentoInput>;
};
export type ejecucion_impedimentoCreateManyEjecucionInput = {
    id_ejec_imp?: number;
    id_impedimento?: number | null;
    fecha_registro?: Date | string | null;
    fecha_derivacion?: Date | string | null;
    fecha_subsanacion?: Date | string | null;
    estado_impedimento?: string | null;
};
export type ejecucion_impedimentoUpdateWithoutEjecucionInput = {
    fecha_registro?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fecha_derivacion?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fecha_subsanacion?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    estado_impedimento?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    impedimento?: Prisma.impedimentoUpdateOneWithoutEjecuciones_impedimentoNestedInput;
};
export type ejecucion_impedimentoUncheckedUpdateWithoutEjecucionInput = {
    id_ejec_imp?: Prisma.IntFieldUpdateOperationsInput | number;
    id_impedimento?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    fecha_registro?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fecha_derivacion?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fecha_subsanacion?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    estado_impedimento?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type ejecucion_impedimentoUncheckedUpdateManyWithoutEjecucionInput = {
    id_ejec_imp?: Prisma.IntFieldUpdateOperationsInput | number;
    id_impedimento?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    fecha_registro?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fecha_derivacion?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fecha_subsanacion?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    estado_impedimento?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type ejecucion_impedimentoCreateManyImpedimentoInput = {
    id_ejec_imp?: number;
    id_ejecucion?: number | null;
    fecha_registro?: Date | string | null;
    fecha_derivacion?: Date | string | null;
    fecha_subsanacion?: Date | string | null;
    estado_impedimento?: string | null;
};
export type ejecucion_impedimentoUpdateWithoutImpedimentoInput = {
    fecha_registro?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fecha_derivacion?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fecha_subsanacion?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    estado_impedimento?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ejecucion?: Prisma.ejecucionUpdateOneWithoutEjecucionImpedimentosNestedInput;
};
export type ejecucion_impedimentoUncheckedUpdateWithoutImpedimentoInput = {
    id_ejec_imp?: Prisma.IntFieldUpdateOperationsInput | number;
    id_ejecucion?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    fecha_registro?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fecha_derivacion?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fecha_subsanacion?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    estado_impedimento?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type ejecucion_impedimentoUncheckedUpdateManyWithoutImpedimentoInput = {
    id_ejec_imp?: Prisma.IntFieldUpdateOperationsInput | number;
    id_ejecucion?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    fecha_registro?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fecha_derivacion?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fecha_subsanacion?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    estado_impedimento?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type ejecucion_impedimentoSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id_ejec_imp?: boolean;
    id_ejecucion?: boolean;
    id_impedimento?: boolean;
    fecha_registro?: boolean;
    fecha_derivacion?: boolean;
    fecha_subsanacion?: boolean;
    estado_impedimento?: boolean;
    ejecucion?: boolean | Prisma.ejecucion_impedimento$ejecucionArgs<ExtArgs>;
    impedimento?: boolean | Prisma.ejecucion_impedimento$impedimentoArgs<ExtArgs>;
}, ExtArgs["result"]["ejecucion_impedimento"]>;
export type ejecucion_impedimentoSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id_ejec_imp?: boolean;
    id_ejecucion?: boolean;
    id_impedimento?: boolean;
    fecha_registro?: boolean;
    fecha_derivacion?: boolean;
    fecha_subsanacion?: boolean;
    estado_impedimento?: boolean;
    ejecucion?: boolean | Prisma.ejecucion_impedimento$ejecucionArgs<ExtArgs>;
    impedimento?: boolean | Prisma.ejecucion_impedimento$impedimentoArgs<ExtArgs>;
}, ExtArgs["result"]["ejecucion_impedimento"]>;
export type ejecucion_impedimentoSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id_ejec_imp?: boolean;
    id_ejecucion?: boolean;
    id_impedimento?: boolean;
    fecha_registro?: boolean;
    fecha_derivacion?: boolean;
    fecha_subsanacion?: boolean;
    estado_impedimento?: boolean;
    ejecucion?: boolean | Prisma.ejecucion_impedimento$ejecucionArgs<ExtArgs>;
    impedimento?: boolean | Prisma.ejecucion_impedimento$impedimentoArgs<ExtArgs>;
}, ExtArgs["result"]["ejecucion_impedimento"]>;
export type ejecucion_impedimentoSelectScalar = {
    id_ejec_imp?: boolean;
    id_ejecucion?: boolean;
    id_impedimento?: boolean;
    fecha_registro?: boolean;
    fecha_derivacion?: boolean;
    fecha_subsanacion?: boolean;
    estado_impedimento?: boolean;
};
export type ejecucion_impedimentoOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id_ejec_imp" | "id_ejecucion" | "id_impedimento" | "fecha_registro" | "fecha_derivacion" | "fecha_subsanacion" | "estado_impedimento", ExtArgs["result"]["ejecucion_impedimento"]>;
export type ejecucion_impedimentoInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    ejecucion?: boolean | Prisma.ejecucion_impedimento$ejecucionArgs<ExtArgs>;
    impedimento?: boolean | Prisma.ejecucion_impedimento$impedimentoArgs<ExtArgs>;
};
export type ejecucion_impedimentoIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    ejecucion?: boolean | Prisma.ejecucion_impedimento$ejecucionArgs<ExtArgs>;
    impedimento?: boolean | Prisma.ejecucion_impedimento$impedimentoArgs<ExtArgs>;
};
export type ejecucion_impedimentoIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    ejecucion?: boolean | Prisma.ejecucion_impedimento$ejecucionArgs<ExtArgs>;
    impedimento?: boolean | Prisma.ejecucion_impedimento$impedimentoArgs<ExtArgs>;
};
export type $ejecucion_impedimentoPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "ejecucion_impedimento";
    objects: {
        ejecucion: Prisma.$ejecucionPayload<ExtArgs> | null;
        impedimento: Prisma.$impedimentoPayload<ExtArgs> | null;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id_ejec_imp: number;
        id_ejecucion: number | null;
        id_impedimento: number | null;
        fecha_registro: Date | null;
        fecha_derivacion: Date | null;
        fecha_subsanacion: Date | null;
        estado_impedimento: string | null;
    }, ExtArgs["result"]["ejecucion_impedimento"]>;
    composites: {};
};
export type ejecucion_impedimentoGetPayload<S extends boolean | null | undefined | ejecucion_impedimentoDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$ejecucion_impedimentoPayload, S>;
export type ejecucion_impedimentoCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<ejecucion_impedimentoFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: Ejecucion_impedimentoCountAggregateInputType | true;
};
export interface ejecucion_impedimentoDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['ejecucion_impedimento'];
        meta: {
            name: 'ejecucion_impedimento';
        };
    };
    /**
     * Find zero or one Ejecucion_impedimento that matches the filter.
     * @param {ejecucion_impedimentoFindUniqueArgs} args - Arguments to find a Ejecucion_impedimento
     * @example
     * // Get one Ejecucion_impedimento
     * const ejecucion_impedimento = await prisma.ejecucion_impedimento.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ejecucion_impedimentoFindUniqueArgs>(args: Prisma.SelectSubset<T, ejecucion_impedimentoFindUniqueArgs<ExtArgs>>): Prisma.Prisma__ejecucion_impedimentoClient<runtime.Types.Result.GetResult<Prisma.$ejecucion_impedimentoPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one Ejecucion_impedimento that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ejecucion_impedimentoFindUniqueOrThrowArgs} args - Arguments to find a Ejecucion_impedimento
     * @example
     * // Get one Ejecucion_impedimento
     * const ejecucion_impedimento = await prisma.ejecucion_impedimento.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ejecucion_impedimentoFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, ejecucion_impedimentoFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__ejecucion_impedimentoClient<runtime.Types.Result.GetResult<Prisma.$ejecucion_impedimentoPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Ejecucion_impedimento that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ejecucion_impedimentoFindFirstArgs} args - Arguments to find a Ejecucion_impedimento
     * @example
     * // Get one Ejecucion_impedimento
     * const ejecucion_impedimento = await prisma.ejecucion_impedimento.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ejecucion_impedimentoFindFirstArgs>(args?: Prisma.SelectSubset<T, ejecucion_impedimentoFindFirstArgs<ExtArgs>>): Prisma.Prisma__ejecucion_impedimentoClient<runtime.Types.Result.GetResult<Prisma.$ejecucion_impedimentoPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Ejecucion_impedimento that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ejecucion_impedimentoFindFirstOrThrowArgs} args - Arguments to find a Ejecucion_impedimento
     * @example
     * // Get one Ejecucion_impedimento
     * const ejecucion_impedimento = await prisma.ejecucion_impedimento.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ejecucion_impedimentoFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, ejecucion_impedimentoFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__ejecucion_impedimentoClient<runtime.Types.Result.GetResult<Prisma.$ejecucion_impedimentoPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more Ejecucion_impedimentos that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ejecucion_impedimentoFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Ejecucion_impedimentos
     * const ejecucion_impedimentos = await prisma.ejecucion_impedimento.findMany()
     *
     * // Get first 10 Ejecucion_impedimentos
     * const ejecucion_impedimentos = await prisma.ejecucion_impedimento.findMany({ take: 10 })
     *
     * // Only select the `id_ejec_imp`
     * const ejecucion_impedimentoWithId_ejec_impOnly = await prisma.ejecucion_impedimento.findMany({ select: { id_ejec_imp: true } })
     *
     */
    findMany<T extends ejecucion_impedimentoFindManyArgs>(args?: Prisma.SelectSubset<T, ejecucion_impedimentoFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ejecucion_impedimentoPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a Ejecucion_impedimento.
     * @param {ejecucion_impedimentoCreateArgs} args - Arguments to create a Ejecucion_impedimento.
     * @example
     * // Create one Ejecucion_impedimento
     * const Ejecucion_impedimento = await prisma.ejecucion_impedimento.create({
     *   data: {
     *     // ... data to create a Ejecucion_impedimento
     *   }
     * })
     *
     */
    create<T extends ejecucion_impedimentoCreateArgs>(args: Prisma.SelectSubset<T, ejecucion_impedimentoCreateArgs<ExtArgs>>): Prisma.Prisma__ejecucion_impedimentoClient<runtime.Types.Result.GetResult<Prisma.$ejecucion_impedimentoPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many Ejecucion_impedimentos.
     * @param {ejecucion_impedimentoCreateManyArgs} args - Arguments to create many Ejecucion_impedimentos.
     * @example
     * // Create many Ejecucion_impedimentos
     * const ejecucion_impedimento = await prisma.ejecucion_impedimento.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends ejecucion_impedimentoCreateManyArgs>(args?: Prisma.SelectSubset<T, ejecucion_impedimentoCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create many Ejecucion_impedimentos and returns the data saved in the database.
     * @param {ejecucion_impedimentoCreateManyAndReturnArgs} args - Arguments to create many Ejecucion_impedimentos.
     * @example
     * // Create many Ejecucion_impedimentos
     * const ejecucion_impedimento = await prisma.ejecucion_impedimento.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many Ejecucion_impedimentos and only return the `id_ejec_imp`
     * const ejecucion_impedimentoWithId_ejec_impOnly = await prisma.ejecucion_impedimento.createManyAndReturn({
     *   select: { id_ejec_imp: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends ejecucion_impedimentoCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, ejecucion_impedimentoCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ejecucion_impedimentoPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    /**
     * Delete a Ejecucion_impedimento.
     * @param {ejecucion_impedimentoDeleteArgs} args - Arguments to delete one Ejecucion_impedimento.
     * @example
     * // Delete one Ejecucion_impedimento
     * const Ejecucion_impedimento = await prisma.ejecucion_impedimento.delete({
     *   where: {
     *     // ... filter to delete one Ejecucion_impedimento
     *   }
     * })
     *
     */
    delete<T extends ejecucion_impedimentoDeleteArgs>(args: Prisma.SelectSubset<T, ejecucion_impedimentoDeleteArgs<ExtArgs>>): Prisma.Prisma__ejecucion_impedimentoClient<runtime.Types.Result.GetResult<Prisma.$ejecucion_impedimentoPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one Ejecucion_impedimento.
     * @param {ejecucion_impedimentoUpdateArgs} args - Arguments to update one Ejecucion_impedimento.
     * @example
     * // Update one Ejecucion_impedimento
     * const ejecucion_impedimento = await prisma.ejecucion_impedimento.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends ejecucion_impedimentoUpdateArgs>(args: Prisma.SelectSubset<T, ejecucion_impedimentoUpdateArgs<ExtArgs>>): Prisma.Prisma__ejecucion_impedimentoClient<runtime.Types.Result.GetResult<Prisma.$ejecucion_impedimentoPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more Ejecucion_impedimentos.
     * @param {ejecucion_impedimentoDeleteManyArgs} args - Arguments to filter Ejecucion_impedimentos to delete.
     * @example
     * // Delete a few Ejecucion_impedimentos
     * const { count } = await prisma.ejecucion_impedimento.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends ejecucion_impedimentoDeleteManyArgs>(args?: Prisma.SelectSubset<T, ejecucion_impedimentoDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Ejecucion_impedimentos.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ejecucion_impedimentoUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Ejecucion_impedimentos
     * const ejecucion_impedimento = await prisma.ejecucion_impedimento.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends ejecucion_impedimentoUpdateManyArgs>(args: Prisma.SelectSubset<T, ejecucion_impedimentoUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Ejecucion_impedimentos and returns the data updated in the database.
     * @param {ejecucion_impedimentoUpdateManyAndReturnArgs} args - Arguments to update many Ejecucion_impedimentos.
     * @example
     * // Update many Ejecucion_impedimentos
     * const ejecucion_impedimento = await prisma.ejecucion_impedimento.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more Ejecucion_impedimentos and only return the `id_ejec_imp`
     * const ejecucion_impedimentoWithId_ejec_impOnly = await prisma.ejecucion_impedimento.updateManyAndReturn({
     *   select: { id_ejec_imp: true },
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
    updateManyAndReturn<T extends ejecucion_impedimentoUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, ejecucion_impedimentoUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ejecucion_impedimentoPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    /**
     * Create or update one Ejecucion_impedimento.
     * @param {ejecucion_impedimentoUpsertArgs} args - Arguments to update or create a Ejecucion_impedimento.
     * @example
     * // Update or create a Ejecucion_impedimento
     * const ejecucion_impedimento = await prisma.ejecucion_impedimento.upsert({
     *   create: {
     *     // ... data to create a Ejecucion_impedimento
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Ejecucion_impedimento we want to update
     *   }
     * })
     */
    upsert<T extends ejecucion_impedimentoUpsertArgs>(args: Prisma.SelectSubset<T, ejecucion_impedimentoUpsertArgs<ExtArgs>>): Prisma.Prisma__ejecucion_impedimentoClient<runtime.Types.Result.GetResult<Prisma.$ejecucion_impedimentoPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of Ejecucion_impedimentos.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ejecucion_impedimentoCountArgs} args - Arguments to filter Ejecucion_impedimentos to count.
     * @example
     * // Count the number of Ejecucion_impedimentos
     * const count = await prisma.ejecucion_impedimento.count({
     *   where: {
     *     // ... the filter for the Ejecucion_impedimentos we want to count
     *   }
     * })
    **/
    count<T extends ejecucion_impedimentoCountArgs>(args?: Prisma.Subset<T, ejecucion_impedimentoCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], Ejecucion_impedimentoCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a Ejecucion_impedimento.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Ejecucion_impedimentoAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends Ejecucion_impedimentoAggregateArgs>(args: Prisma.Subset<T, Ejecucion_impedimentoAggregateArgs>): Prisma.PrismaPromise<GetEjecucion_impedimentoAggregateType<T>>;
    /**
     * Group by Ejecucion_impedimento.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ejecucion_impedimentoGroupByArgs} args - Group by arguments.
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
    groupBy<T extends ejecucion_impedimentoGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: ejecucion_impedimentoGroupByArgs['orderBy'];
    } : {
        orderBy?: ejecucion_impedimentoGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, ejecucion_impedimentoGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetEjecucion_impedimentoGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the ejecucion_impedimento model
     */
    readonly fields: ejecucion_impedimentoFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for ejecucion_impedimento.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__ejecucion_impedimentoClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    ejecucion<T extends Prisma.ejecucion_impedimento$ejecucionArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.ejecucion_impedimento$ejecucionArgs<ExtArgs>>): Prisma.Prisma__ejecucionClient<runtime.Types.Result.GetResult<Prisma.$ejecucionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    impedimento<T extends Prisma.ejecucion_impedimento$impedimentoArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.ejecucion_impedimento$impedimentoArgs<ExtArgs>>): Prisma.Prisma__impedimentoClient<runtime.Types.Result.GetResult<Prisma.$impedimentoPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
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
 * Fields of the ejecucion_impedimento model
 */
export interface ejecucion_impedimentoFieldRefs {
    readonly id_ejec_imp: Prisma.FieldRef<"ejecucion_impedimento", 'Int'>;
    readonly id_ejecucion: Prisma.FieldRef<"ejecucion_impedimento", 'Int'>;
    readonly id_impedimento: Prisma.FieldRef<"ejecucion_impedimento", 'Int'>;
    readonly fecha_registro: Prisma.FieldRef<"ejecucion_impedimento", 'DateTime'>;
    readonly fecha_derivacion: Prisma.FieldRef<"ejecucion_impedimento", 'DateTime'>;
    readonly fecha_subsanacion: Prisma.FieldRef<"ejecucion_impedimento", 'DateTime'>;
    readonly estado_impedimento: Prisma.FieldRef<"ejecucion_impedimento", 'String'>;
}
/**
 * ejecucion_impedimento findUnique
 */
export type ejecucion_impedimentoFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ejecucion_impedimento
     */
    select?: Prisma.ejecucion_impedimentoSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ejecucion_impedimento
     */
    omit?: Prisma.ejecucion_impedimentoOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ejecucion_impedimentoInclude<ExtArgs> | null;
    /**
     * Filter, which ejecucion_impedimento to fetch.
     */
    where: Prisma.ejecucion_impedimentoWhereUniqueInput;
};
/**
 * ejecucion_impedimento findUniqueOrThrow
 */
export type ejecucion_impedimentoFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ejecucion_impedimento
     */
    select?: Prisma.ejecucion_impedimentoSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ejecucion_impedimento
     */
    omit?: Prisma.ejecucion_impedimentoOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ejecucion_impedimentoInclude<ExtArgs> | null;
    /**
     * Filter, which ejecucion_impedimento to fetch.
     */
    where: Prisma.ejecucion_impedimentoWhereUniqueInput;
};
/**
 * ejecucion_impedimento findFirst
 */
export type ejecucion_impedimentoFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ejecucion_impedimento
     */
    select?: Prisma.ejecucion_impedimentoSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ejecucion_impedimento
     */
    omit?: Prisma.ejecucion_impedimentoOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ejecucion_impedimentoInclude<ExtArgs> | null;
    /**
     * Filter, which ejecucion_impedimento to fetch.
     */
    where?: Prisma.ejecucion_impedimentoWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of ejecucion_impedimentos to fetch.
     */
    orderBy?: Prisma.ejecucion_impedimentoOrderByWithRelationInput | Prisma.ejecucion_impedimentoOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for ejecucion_impedimentos.
     */
    cursor?: Prisma.ejecucion_impedimentoWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` ejecucion_impedimentos from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` ejecucion_impedimentos.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of ejecucion_impedimentos.
     */
    distinct?: Prisma.Ejecucion_impedimentoScalarFieldEnum | Prisma.Ejecucion_impedimentoScalarFieldEnum[];
};
/**
 * ejecucion_impedimento findFirstOrThrow
 */
export type ejecucion_impedimentoFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ejecucion_impedimento
     */
    select?: Prisma.ejecucion_impedimentoSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ejecucion_impedimento
     */
    omit?: Prisma.ejecucion_impedimentoOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ejecucion_impedimentoInclude<ExtArgs> | null;
    /**
     * Filter, which ejecucion_impedimento to fetch.
     */
    where?: Prisma.ejecucion_impedimentoWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of ejecucion_impedimentos to fetch.
     */
    orderBy?: Prisma.ejecucion_impedimentoOrderByWithRelationInput | Prisma.ejecucion_impedimentoOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for ejecucion_impedimentos.
     */
    cursor?: Prisma.ejecucion_impedimentoWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` ejecucion_impedimentos from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` ejecucion_impedimentos.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of ejecucion_impedimentos.
     */
    distinct?: Prisma.Ejecucion_impedimentoScalarFieldEnum | Prisma.Ejecucion_impedimentoScalarFieldEnum[];
};
/**
 * ejecucion_impedimento findMany
 */
export type ejecucion_impedimentoFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ejecucion_impedimento
     */
    select?: Prisma.ejecucion_impedimentoSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ejecucion_impedimento
     */
    omit?: Prisma.ejecucion_impedimentoOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ejecucion_impedimentoInclude<ExtArgs> | null;
    /**
     * Filter, which ejecucion_impedimentos to fetch.
     */
    where?: Prisma.ejecucion_impedimentoWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of ejecucion_impedimentos to fetch.
     */
    orderBy?: Prisma.ejecucion_impedimentoOrderByWithRelationInput | Prisma.ejecucion_impedimentoOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing ejecucion_impedimentos.
     */
    cursor?: Prisma.ejecucion_impedimentoWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` ejecucion_impedimentos from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` ejecucion_impedimentos.
     */
    skip?: number;
    distinct?: Prisma.Ejecucion_impedimentoScalarFieldEnum | Prisma.Ejecucion_impedimentoScalarFieldEnum[];
};
/**
 * ejecucion_impedimento create
 */
export type ejecucion_impedimentoCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ejecucion_impedimento
     */
    select?: Prisma.ejecucion_impedimentoSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ejecucion_impedimento
     */
    omit?: Prisma.ejecucion_impedimentoOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ejecucion_impedimentoInclude<ExtArgs> | null;
    /**
     * The data needed to create a ejecucion_impedimento.
     */
    data?: Prisma.XOR<Prisma.ejecucion_impedimentoCreateInput, Prisma.ejecucion_impedimentoUncheckedCreateInput>;
};
/**
 * ejecucion_impedimento createMany
 */
export type ejecucion_impedimentoCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many ejecucion_impedimentos.
     */
    data: Prisma.ejecucion_impedimentoCreateManyInput | Prisma.ejecucion_impedimentoCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * ejecucion_impedimento createManyAndReturn
 */
export type ejecucion_impedimentoCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ejecucion_impedimento
     */
    select?: Prisma.ejecucion_impedimentoSelectCreateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the ejecucion_impedimento
     */
    omit?: Prisma.ejecucion_impedimentoOmit<ExtArgs> | null;
    /**
     * The data used to create many ejecucion_impedimentos.
     */
    data: Prisma.ejecucion_impedimentoCreateManyInput | Prisma.ejecucion_impedimentoCreateManyInput[];
    skipDuplicates?: boolean;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ejecucion_impedimentoIncludeCreateManyAndReturn<ExtArgs> | null;
};
/**
 * ejecucion_impedimento update
 */
export type ejecucion_impedimentoUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ejecucion_impedimento
     */
    select?: Prisma.ejecucion_impedimentoSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ejecucion_impedimento
     */
    omit?: Prisma.ejecucion_impedimentoOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ejecucion_impedimentoInclude<ExtArgs> | null;
    /**
     * The data needed to update a ejecucion_impedimento.
     */
    data: Prisma.XOR<Prisma.ejecucion_impedimentoUpdateInput, Prisma.ejecucion_impedimentoUncheckedUpdateInput>;
    /**
     * Choose, which ejecucion_impedimento to update.
     */
    where: Prisma.ejecucion_impedimentoWhereUniqueInput;
};
/**
 * ejecucion_impedimento updateMany
 */
export type ejecucion_impedimentoUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update ejecucion_impedimentos.
     */
    data: Prisma.XOR<Prisma.ejecucion_impedimentoUpdateManyMutationInput, Prisma.ejecucion_impedimentoUncheckedUpdateManyInput>;
    /**
     * Filter which ejecucion_impedimentos to update
     */
    where?: Prisma.ejecucion_impedimentoWhereInput;
    /**
     * Limit how many ejecucion_impedimentos to update.
     */
    limit?: number;
};
/**
 * ejecucion_impedimento updateManyAndReturn
 */
export type ejecucion_impedimentoUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ejecucion_impedimento
     */
    select?: Prisma.ejecucion_impedimentoSelectUpdateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the ejecucion_impedimento
     */
    omit?: Prisma.ejecucion_impedimentoOmit<ExtArgs> | null;
    /**
     * The data used to update ejecucion_impedimentos.
     */
    data: Prisma.XOR<Prisma.ejecucion_impedimentoUpdateManyMutationInput, Prisma.ejecucion_impedimentoUncheckedUpdateManyInput>;
    /**
     * Filter which ejecucion_impedimentos to update
     */
    where?: Prisma.ejecucion_impedimentoWhereInput;
    /**
     * Limit how many ejecucion_impedimentos to update.
     */
    limit?: number;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ejecucion_impedimentoIncludeUpdateManyAndReturn<ExtArgs> | null;
};
/**
 * ejecucion_impedimento upsert
 */
export type ejecucion_impedimentoUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ejecucion_impedimento
     */
    select?: Prisma.ejecucion_impedimentoSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ejecucion_impedimento
     */
    omit?: Prisma.ejecucion_impedimentoOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ejecucion_impedimentoInclude<ExtArgs> | null;
    /**
     * The filter to search for the ejecucion_impedimento to update in case it exists.
     */
    where: Prisma.ejecucion_impedimentoWhereUniqueInput;
    /**
     * In case the ejecucion_impedimento found by the `where` argument doesn't exist, create a new ejecucion_impedimento with this data.
     */
    create: Prisma.XOR<Prisma.ejecucion_impedimentoCreateInput, Prisma.ejecucion_impedimentoUncheckedCreateInput>;
    /**
     * In case the ejecucion_impedimento was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.ejecucion_impedimentoUpdateInput, Prisma.ejecucion_impedimentoUncheckedUpdateInput>;
};
/**
 * ejecucion_impedimento delete
 */
export type ejecucion_impedimentoDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ejecucion_impedimento
     */
    select?: Prisma.ejecucion_impedimentoSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ejecucion_impedimento
     */
    omit?: Prisma.ejecucion_impedimentoOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ejecucion_impedimentoInclude<ExtArgs> | null;
    /**
     * Filter which ejecucion_impedimento to delete.
     */
    where: Prisma.ejecucion_impedimentoWhereUniqueInput;
};
/**
 * ejecucion_impedimento deleteMany
 */
export type ejecucion_impedimentoDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which ejecucion_impedimentos to delete
     */
    where?: Prisma.ejecucion_impedimentoWhereInput;
    /**
     * Limit how many ejecucion_impedimentos to delete.
     */
    limit?: number;
};
/**
 * ejecucion_impedimento.ejecucion
 */
export type ejecucion_impedimento$ejecucionArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ejecucion
     */
    select?: Prisma.ejecucionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ejecucion
     */
    omit?: Prisma.ejecucionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ejecucionInclude<ExtArgs> | null;
    where?: Prisma.ejecucionWhereInput;
};
/**
 * ejecucion_impedimento.impedimento
 */
export type ejecucion_impedimento$impedimentoArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the impedimento
     */
    select?: Prisma.impedimentoSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the impedimento
     */
    omit?: Prisma.impedimentoOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.impedimentoInclude<ExtArgs> | null;
    where?: Prisma.impedimentoWhereInput;
};
/**
 * ejecucion_impedimento without action
 */
export type ejecucion_impedimentoDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ejecucion_impedimento
     */
    select?: Prisma.ejecucion_impedimentoSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ejecucion_impedimento
     */
    omit?: Prisma.ejecucion_impedimentoOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ejecucion_impedimentoInclude<ExtArgs> | null;
};
export {};
//# sourceMappingURL=ejecucion_impedimento.d.ts.map