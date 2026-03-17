import type * as runtime from "@prisma/client/runtime/library";
import type * as Prisma from "../internal/prismaNamespace.js";
/**
 * Model evidencia
 *
 */
export type evidenciaModel = runtime.Types.Result.DefaultSelection<Prisma.$evidenciaPayload>;
export type AggregateEvidencia = {
    _count: EvidenciaCountAggregateOutputType | null;
    _avg: EvidenciaAvgAggregateOutputType | null;
    _sum: EvidenciaSumAggregateOutputType | null;
    _min: EvidenciaMinAggregateOutputType | null;
    _max: EvidenciaMaxAggregateOutputType | null;
};
export type EvidenciaAvgAggregateOutputType = {
    id_evidencia: number | null;
    id_ejecucion: number | null;
    peso_archivo_kb: number | null;
};
export type EvidenciaSumAggregateOutputType = {
    id_evidencia: number | null;
    id_ejecucion: number | null;
    peso_archivo_kb: number | null;
};
export type EvidenciaMinAggregateOutputType = {
    id_evidencia: number | null;
    id_ejecucion: number | null;
    tipo_evidencia: string | null;
    url_archivo: string | null;
    peso_archivo_kb: number | null;
    hash_integridad: string | null;
    fecha_registro: Date | null;
};
export type EvidenciaMaxAggregateOutputType = {
    id_evidencia: number | null;
    id_ejecucion: number | null;
    tipo_evidencia: string | null;
    url_archivo: string | null;
    peso_archivo_kb: number | null;
    hash_integridad: string | null;
    fecha_registro: Date | null;
};
export type EvidenciaCountAggregateOutputType = {
    id_evidencia: number;
    id_ejecucion: number;
    tipo_evidencia: number;
    url_archivo: number;
    peso_archivo_kb: number;
    hash_integridad: number;
    fecha_registro: number;
    _all: number;
};
export type EvidenciaAvgAggregateInputType = {
    id_evidencia?: true;
    id_ejecucion?: true;
    peso_archivo_kb?: true;
};
export type EvidenciaSumAggregateInputType = {
    id_evidencia?: true;
    id_ejecucion?: true;
    peso_archivo_kb?: true;
};
export type EvidenciaMinAggregateInputType = {
    id_evidencia?: true;
    id_ejecucion?: true;
    tipo_evidencia?: true;
    url_archivo?: true;
    peso_archivo_kb?: true;
    hash_integridad?: true;
    fecha_registro?: true;
};
export type EvidenciaMaxAggregateInputType = {
    id_evidencia?: true;
    id_ejecucion?: true;
    tipo_evidencia?: true;
    url_archivo?: true;
    peso_archivo_kb?: true;
    hash_integridad?: true;
    fecha_registro?: true;
};
export type EvidenciaCountAggregateInputType = {
    id_evidencia?: true;
    id_ejecucion?: true;
    tipo_evidencia?: true;
    url_archivo?: true;
    peso_archivo_kb?: true;
    hash_integridad?: true;
    fecha_registro?: true;
    _all?: true;
};
export type EvidenciaAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which evidencia to aggregate.
     */
    where?: Prisma.evidenciaWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of evidencias to fetch.
     */
    orderBy?: Prisma.evidenciaOrderByWithRelationInput | Prisma.evidenciaOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.evidenciaWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` evidencias from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` evidencias.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned evidencias
    **/
    _count?: true | EvidenciaCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
    **/
    _avg?: EvidenciaAvgAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
    **/
    _sum?: EvidenciaSumAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: EvidenciaMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: EvidenciaMaxAggregateInputType;
};
export type GetEvidenciaAggregateType<T extends EvidenciaAggregateArgs> = {
    [P in keyof T & keyof AggregateEvidencia]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateEvidencia[P]> : Prisma.GetScalarType<T[P], AggregateEvidencia[P]>;
};
export type evidenciaGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.evidenciaWhereInput;
    orderBy?: Prisma.evidenciaOrderByWithAggregationInput | Prisma.evidenciaOrderByWithAggregationInput[];
    by: Prisma.EvidenciaScalarFieldEnum[] | Prisma.EvidenciaScalarFieldEnum;
    having?: Prisma.evidenciaScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: EvidenciaCountAggregateInputType | true;
    _avg?: EvidenciaAvgAggregateInputType;
    _sum?: EvidenciaSumAggregateInputType;
    _min?: EvidenciaMinAggregateInputType;
    _max?: EvidenciaMaxAggregateInputType;
};
export type EvidenciaGroupByOutputType = {
    id_evidencia: number;
    id_ejecucion: number | null;
    tipo_evidencia: string | null;
    url_archivo: string | null;
    peso_archivo_kb: number | null;
    hash_integridad: string | null;
    fecha_registro: Date | null;
    _count: EvidenciaCountAggregateOutputType | null;
    _avg: EvidenciaAvgAggregateOutputType | null;
    _sum: EvidenciaSumAggregateOutputType | null;
    _min: EvidenciaMinAggregateOutputType | null;
    _max: EvidenciaMaxAggregateOutputType | null;
};
type GetEvidenciaGroupByPayload<T extends evidenciaGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<EvidenciaGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof EvidenciaGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], EvidenciaGroupByOutputType[P]> : Prisma.GetScalarType<T[P], EvidenciaGroupByOutputType[P]>;
}>>;
export type evidenciaWhereInput = {
    AND?: Prisma.evidenciaWhereInput | Prisma.evidenciaWhereInput[];
    OR?: Prisma.evidenciaWhereInput[];
    NOT?: Prisma.evidenciaWhereInput | Prisma.evidenciaWhereInput[];
    id_evidencia?: Prisma.IntFilter<"evidencia"> | number;
    id_ejecucion?: Prisma.IntNullableFilter<"evidencia"> | number | null;
    tipo_evidencia?: Prisma.StringNullableFilter<"evidencia"> | string | null;
    url_archivo?: Prisma.StringNullableFilter<"evidencia"> | string | null;
    peso_archivo_kb?: Prisma.IntNullableFilter<"evidencia"> | number | null;
    hash_integridad?: Prisma.StringNullableFilter<"evidencia"> | string | null;
    fecha_registro?: Prisma.DateTimeNullableFilter<"evidencia"> | Date | string | null;
    ejecucion?: Prisma.XOR<Prisma.EjecucionNullableScalarRelationFilter, Prisma.ejecucionWhereInput> | null;
};
export type evidenciaOrderByWithRelationInput = {
    id_evidencia?: Prisma.SortOrder;
    id_ejecucion?: Prisma.SortOrderInput | Prisma.SortOrder;
    tipo_evidencia?: Prisma.SortOrderInput | Prisma.SortOrder;
    url_archivo?: Prisma.SortOrderInput | Prisma.SortOrder;
    peso_archivo_kb?: Prisma.SortOrderInput | Prisma.SortOrder;
    hash_integridad?: Prisma.SortOrderInput | Prisma.SortOrder;
    fecha_registro?: Prisma.SortOrderInput | Prisma.SortOrder;
    ejecucion?: Prisma.ejecucionOrderByWithRelationInput;
};
export type evidenciaWhereUniqueInput = Prisma.AtLeast<{
    id_evidencia?: number;
    AND?: Prisma.evidenciaWhereInput | Prisma.evidenciaWhereInput[];
    OR?: Prisma.evidenciaWhereInput[];
    NOT?: Prisma.evidenciaWhereInput | Prisma.evidenciaWhereInput[];
    id_ejecucion?: Prisma.IntNullableFilter<"evidencia"> | number | null;
    tipo_evidencia?: Prisma.StringNullableFilter<"evidencia"> | string | null;
    url_archivo?: Prisma.StringNullableFilter<"evidencia"> | string | null;
    peso_archivo_kb?: Prisma.IntNullableFilter<"evidencia"> | number | null;
    hash_integridad?: Prisma.StringNullableFilter<"evidencia"> | string | null;
    fecha_registro?: Prisma.DateTimeNullableFilter<"evidencia"> | Date | string | null;
    ejecucion?: Prisma.XOR<Prisma.EjecucionNullableScalarRelationFilter, Prisma.ejecucionWhereInput> | null;
}, "id_evidencia">;
export type evidenciaOrderByWithAggregationInput = {
    id_evidencia?: Prisma.SortOrder;
    id_ejecucion?: Prisma.SortOrderInput | Prisma.SortOrder;
    tipo_evidencia?: Prisma.SortOrderInput | Prisma.SortOrder;
    url_archivo?: Prisma.SortOrderInput | Prisma.SortOrder;
    peso_archivo_kb?: Prisma.SortOrderInput | Prisma.SortOrder;
    hash_integridad?: Prisma.SortOrderInput | Prisma.SortOrder;
    fecha_registro?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.evidenciaCountOrderByAggregateInput;
    _avg?: Prisma.evidenciaAvgOrderByAggregateInput;
    _max?: Prisma.evidenciaMaxOrderByAggregateInput;
    _min?: Prisma.evidenciaMinOrderByAggregateInput;
    _sum?: Prisma.evidenciaSumOrderByAggregateInput;
};
export type evidenciaScalarWhereWithAggregatesInput = {
    AND?: Prisma.evidenciaScalarWhereWithAggregatesInput | Prisma.evidenciaScalarWhereWithAggregatesInput[];
    OR?: Prisma.evidenciaScalarWhereWithAggregatesInput[];
    NOT?: Prisma.evidenciaScalarWhereWithAggregatesInput | Prisma.evidenciaScalarWhereWithAggregatesInput[];
    id_evidencia?: Prisma.IntWithAggregatesFilter<"evidencia"> | number;
    id_ejecucion?: Prisma.IntNullableWithAggregatesFilter<"evidencia"> | number | null;
    tipo_evidencia?: Prisma.StringNullableWithAggregatesFilter<"evidencia"> | string | null;
    url_archivo?: Prisma.StringNullableWithAggregatesFilter<"evidencia"> | string | null;
    peso_archivo_kb?: Prisma.IntNullableWithAggregatesFilter<"evidencia"> | number | null;
    hash_integridad?: Prisma.StringNullableWithAggregatesFilter<"evidencia"> | string | null;
    fecha_registro?: Prisma.DateTimeNullableWithAggregatesFilter<"evidencia"> | Date | string | null;
};
export type evidenciaCreateInput = {
    tipo_evidencia?: string | null;
    url_archivo?: string | null;
    peso_archivo_kb?: number | null;
    hash_integridad?: string | null;
    fecha_registro?: Date | string | null;
    ejecucion?: Prisma.ejecucionCreateNestedOneWithoutEvidenciasInput;
};
export type evidenciaUncheckedCreateInput = {
    id_evidencia?: number;
    id_ejecucion?: number | null;
    tipo_evidencia?: string | null;
    url_archivo?: string | null;
    peso_archivo_kb?: number | null;
    hash_integridad?: string | null;
    fecha_registro?: Date | string | null;
};
export type evidenciaUpdateInput = {
    tipo_evidencia?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    url_archivo?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    peso_archivo_kb?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    hash_integridad?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    fecha_registro?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    ejecucion?: Prisma.ejecucionUpdateOneWithoutEvidenciasNestedInput;
};
export type evidenciaUncheckedUpdateInput = {
    id_evidencia?: Prisma.IntFieldUpdateOperationsInput | number;
    id_ejecucion?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    tipo_evidencia?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    url_archivo?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    peso_archivo_kb?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    hash_integridad?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    fecha_registro?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type evidenciaCreateManyInput = {
    id_evidencia?: number;
    id_ejecucion?: number | null;
    tipo_evidencia?: string | null;
    url_archivo?: string | null;
    peso_archivo_kb?: number | null;
    hash_integridad?: string | null;
    fecha_registro?: Date | string | null;
};
export type evidenciaUpdateManyMutationInput = {
    tipo_evidencia?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    url_archivo?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    peso_archivo_kb?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    hash_integridad?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    fecha_registro?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type evidenciaUncheckedUpdateManyInput = {
    id_evidencia?: Prisma.IntFieldUpdateOperationsInput | number;
    id_ejecucion?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    tipo_evidencia?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    url_archivo?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    peso_archivo_kb?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    hash_integridad?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    fecha_registro?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type EvidenciaListRelationFilter = {
    every?: Prisma.evidenciaWhereInput;
    some?: Prisma.evidenciaWhereInput;
    none?: Prisma.evidenciaWhereInput;
};
export type evidenciaOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type evidenciaCountOrderByAggregateInput = {
    id_evidencia?: Prisma.SortOrder;
    id_ejecucion?: Prisma.SortOrder;
    tipo_evidencia?: Prisma.SortOrder;
    url_archivo?: Prisma.SortOrder;
    peso_archivo_kb?: Prisma.SortOrder;
    hash_integridad?: Prisma.SortOrder;
    fecha_registro?: Prisma.SortOrder;
};
export type evidenciaAvgOrderByAggregateInput = {
    id_evidencia?: Prisma.SortOrder;
    id_ejecucion?: Prisma.SortOrder;
    peso_archivo_kb?: Prisma.SortOrder;
};
export type evidenciaMaxOrderByAggregateInput = {
    id_evidencia?: Prisma.SortOrder;
    id_ejecucion?: Prisma.SortOrder;
    tipo_evidencia?: Prisma.SortOrder;
    url_archivo?: Prisma.SortOrder;
    peso_archivo_kb?: Prisma.SortOrder;
    hash_integridad?: Prisma.SortOrder;
    fecha_registro?: Prisma.SortOrder;
};
export type evidenciaMinOrderByAggregateInput = {
    id_evidencia?: Prisma.SortOrder;
    id_ejecucion?: Prisma.SortOrder;
    tipo_evidencia?: Prisma.SortOrder;
    url_archivo?: Prisma.SortOrder;
    peso_archivo_kb?: Prisma.SortOrder;
    hash_integridad?: Prisma.SortOrder;
    fecha_registro?: Prisma.SortOrder;
};
export type evidenciaSumOrderByAggregateInput = {
    id_evidencia?: Prisma.SortOrder;
    id_ejecucion?: Prisma.SortOrder;
    peso_archivo_kb?: Prisma.SortOrder;
};
export type evidenciaCreateNestedManyWithoutEjecucionInput = {
    create?: Prisma.XOR<Prisma.evidenciaCreateWithoutEjecucionInput, Prisma.evidenciaUncheckedCreateWithoutEjecucionInput> | Prisma.evidenciaCreateWithoutEjecucionInput[] | Prisma.evidenciaUncheckedCreateWithoutEjecucionInput[];
    connectOrCreate?: Prisma.evidenciaCreateOrConnectWithoutEjecucionInput | Prisma.evidenciaCreateOrConnectWithoutEjecucionInput[];
    createMany?: Prisma.evidenciaCreateManyEjecucionInputEnvelope;
    connect?: Prisma.evidenciaWhereUniqueInput | Prisma.evidenciaWhereUniqueInput[];
};
export type evidenciaUncheckedCreateNestedManyWithoutEjecucionInput = {
    create?: Prisma.XOR<Prisma.evidenciaCreateWithoutEjecucionInput, Prisma.evidenciaUncheckedCreateWithoutEjecucionInput> | Prisma.evidenciaCreateWithoutEjecucionInput[] | Prisma.evidenciaUncheckedCreateWithoutEjecucionInput[];
    connectOrCreate?: Prisma.evidenciaCreateOrConnectWithoutEjecucionInput | Prisma.evidenciaCreateOrConnectWithoutEjecucionInput[];
    createMany?: Prisma.evidenciaCreateManyEjecucionInputEnvelope;
    connect?: Prisma.evidenciaWhereUniqueInput | Prisma.evidenciaWhereUniqueInput[];
};
export type evidenciaUpdateManyWithoutEjecucionNestedInput = {
    create?: Prisma.XOR<Prisma.evidenciaCreateWithoutEjecucionInput, Prisma.evidenciaUncheckedCreateWithoutEjecucionInput> | Prisma.evidenciaCreateWithoutEjecucionInput[] | Prisma.evidenciaUncheckedCreateWithoutEjecucionInput[];
    connectOrCreate?: Prisma.evidenciaCreateOrConnectWithoutEjecucionInput | Prisma.evidenciaCreateOrConnectWithoutEjecucionInput[];
    upsert?: Prisma.evidenciaUpsertWithWhereUniqueWithoutEjecucionInput | Prisma.evidenciaUpsertWithWhereUniqueWithoutEjecucionInput[];
    createMany?: Prisma.evidenciaCreateManyEjecucionInputEnvelope;
    set?: Prisma.evidenciaWhereUniqueInput | Prisma.evidenciaWhereUniqueInput[];
    disconnect?: Prisma.evidenciaWhereUniqueInput | Prisma.evidenciaWhereUniqueInput[];
    delete?: Prisma.evidenciaWhereUniqueInput | Prisma.evidenciaWhereUniqueInput[];
    connect?: Prisma.evidenciaWhereUniqueInput | Prisma.evidenciaWhereUniqueInput[];
    update?: Prisma.evidenciaUpdateWithWhereUniqueWithoutEjecucionInput | Prisma.evidenciaUpdateWithWhereUniqueWithoutEjecucionInput[];
    updateMany?: Prisma.evidenciaUpdateManyWithWhereWithoutEjecucionInput | Prisma.evidenciaUpdateManyWithWhereWithoutEjecucionInput[];
    deleteMany?: Prisma.evidenciaScalarWhereInput | Prisma.evidenciaScalarWhereInput[];
};
export type evidenciaUncheckedUpdateManyWithoutEjecucionNestedInput = {
    create?: Prisma.XOR<Prisma.evidenciaCreateWithoutEjecucionInput, Prisma.evidenciaUncheckedCreateWithoutEjecucionInput> | Prisma.evidenciaCreateWithoutEjecucionInput[] | Prisma.evidenciaUncheckedCreateWithoutEjecucionInput[];
    connectOrCreate?: Prisma.evidenciaCreateOrConnectWithoutEjecucionInput | Prisma.evidenciaCreateOrConnectWithoutEjecucionInput[];
    upsert?: Prisma.evidenciaUpsertWithWhereUniqueWithoutEjecucionInput | Prisma.evidenciaUpsertWithWhereUniqueWithoutEjecucionInput[];
    createMany?: Prisma.evidenciaCreateManyEjecucionInputEnvelope;
    set?: Prisma.evidenciaWhereUniqueInput | Prisma.evidenciaWhereUniqueInput[];
    disconnect?: Prisma.evidenciaWhereUniqueInput | Prisma.evidenciaWhereUniqueInput[];
    delete?: Prisma.evidenciaWhereUniqueInput | Prisma.evidenciaWhereUniqueInput[];
    connect?: Prisma.evidenciaWhereUniqueInput | Prisma.evidenciaWhereUniqueInput[];
    update?: Prisma.evidenciaUpdateWithWhereUniqueWithoutEjecucionInput | Prisma.evidenciaUpdateWithWhereUniqueWithoutEjecucionInput[];
    updateMany?: Prisma.evidenciaUpdateManyWithWhereWithoutEjecucionInput | Prisma.evidenciaUpdateManyWithWhereWithoutEjecucionInput[];
    deleteMany?: Prisma.evidenciaScalarWhereInput | Prisma.evidenciaScalarWhereInput[];
};
export type evidenciaCreateWithoutEjecucionInput = {
    tipo_evidencia?: string | null;
    url_archivo?: string | null;
    peso_archivo_kb?: number | null;
    hash_integridad?: string | null;
    fecha_registro?: Date | string | null;
};
export type evidenciaUncheckedCreateWithoutEjecucionInput = {
    id_evidencia?: number;
    tipo_evidencia?: string | null;
    url_archivo?: string | null;
    peso_archivo_kb?: number | null;
    hash_integridad?: string | null;
    fecha_registro?: Date | string | null;
};
export type evidenciaCreateOrConnectWithoutEjecucionInput = {
    where: Prisma.evidenciaWhereUniqueInput;
    create: Prisma.XOR<Prisma.evidenciaCreateWithoutEjecucionInput, Prisma.evidenciaUncheckedCreateWithoutEjecucionInput>;
};
export type evidenciaCreateManyEjecucionInputEnvelope = {
    data: Prisma.evidenciaCreateManyEjecucionInput | Prisma.evidenciaCreateManyEjecucionInput[];
    skipDuplicates?: boolean;
};
export type evidenciaUpsertWithWhereUniqueWithoutEjecucionInput = {
    where: Prisma.evidenciaWhereUniqueInput;
    update: Prisma.XOR<Prisma.evidenciaUpdateWithoutEjecucionInput, Prisma.evidenciaUncheckedUpdateWithoutEjecucionInput>;
    create: Prisma.XOR<Prisma.evidenciaCreateWithoutEjecucionInput, Prisma.evidenciaUncheckedCreateWithoutEjecucionInput>;
};
export type evidenciaUpdateWithWhereUniqueWithoutEjecucionInput = {
    where: Prisma.evidenciaWhereUniqueInput;
    data: Prisma.XOR<Prisma.evidenciaUpdateWithoutEjecucionInput, Prisma.evidenciaUncheckedUpdateWithoutEjecucionInput>;
};
export type evidenciaUpdateManyWithWhereWithoutEjecucionInput = {
    where: Prisma.evidenciaScalarWhereInput;
    data: Prisma.XOR<Prisma.evidenciaUpdateManyMutationInput, Prisma.evidenciaUncheckedUpdateManyWithoutEjecucionInput>;
};
export type evidenciaScalarWhereInput = {
    AND?: Prisma.evidenciaScalarWhereInput | Prisma.evidenciaScalarWhereInput[];
    OR?: Prisma.evidenciaScalarWhereInput[];
    NOT?: Prisma.evidenciaScalarWhereInput | Prisma.evidenciaScalarWhereInput[];
    id_evidencia?: Prisma.IntFilter<"evidencia"> | number;
    id_ejecucion?: Prisma.IntNullableFilter<"evidencia"> | number | null;
    tipo_evidencia?: Prisma.StringNullableFilter<"evidencia"> | string | null;
    url_archivo?: Prisma.StringNullableFilter<"evidencia"> | string | null;
    peso_archivo_kb?: Prisma.IntNullableFilter<"evidencia"> | number | null;
    hash_integridad?: Prisma.StringNullableFilter<"evidencia"> | string | null;
    fecha_registro?: Prisma.DateTimeNullableFilter<"evidencia"> | Date | string | null;
};
export type evidenciaCreateManyEjecucionInput = {
    id_evidencia?: number;
    tipo_evidencia?: string | null;
    url_archivo?: string | null;
    peso_archivo_kb?: number | null;
    hash_integridad?: string | null;
    fecha_registro?: Date | string | null;
};
export type evidenciaUpdateWithoutEjecucionInput = {
    tipo_evidencia?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    url_archivo?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    peso_archivo_kb?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    hash_integridad?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    fecha_registro?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type evidenciaUncheckedUpdateWithoutEjecucionInput = {
    id_evidencia?: Prisma.IntFieldUpdateOperationsInput | number;
    tipo_evidencia?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    url_archivo?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    peso_archivo_kb?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    hash_integridad?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    fecha_registro?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type evidenciaUncheckedUpdateManyWithoutEjecucionInput = {
    id_evidencia?: Prisma.IntFieldUpdateOperationsInput | number;
    tipo_evidencia?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    url_archivo?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    peso_archivo_kb?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    hash_integridad?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    fecha_registro?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type evidenciaSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id_evidencia?: boolean;
    id_ejecucion?: boolean;
    tipo_evidencia?: boolean;
    url_archivo?: boolean;
    peso_archivo_kb?: boolean;
    hash_integridad?: boolean;
    fecha_registro?: boolean;
    ejecucion?: boolean | Prisma.evidencia$ejecucionArgs<ExtArgs>;
}, ExtArgs["result"]["evidencia"]>;
export type evidenciaSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id_evidencia?: boolean;
    id_ejecucion?: boolean;
    tipo_evidencia?: boolean;
    url_archivo?: boolean;
    peso_archivo_kb?: boolean;
    hash_integridad?: boolean;
    fecha_registro?: boolean;
    ejecucion?: boolean | Prisma.evidencia$ejecucionArgs<ExtArgs>;
}, ExtArgs["result"]["evidencia"]>;
export type evidenciaSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id_evidencia?: boolean;
    id_ejecucion?: boolean;
    tipo_evidencia?: boolean;
    url_archivo?: boolean;
    peso_archivo_kb?: boolean;
    hash_integridad?: boolean;
    fecha_registro?: boolean;
    ejecucion?: boolean | Prisma.evidencia$ejecucionArgs<ExtArgs>;
}, ExtArgs["result"]["evidencia"]>;
export type evidenciaSelectScalar = {
    id_evidencia?: boolean;
    id_ejecucion?: boolean;
    tipo_evidencia?: boolean;
    url_archivo?: boolean;
    peso_archivo_kb?: boolean;
    hash_integridad?: boolean;
    fecha_registro?: boolean;
};
export type evidenciaOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id_evidencia" | "id_ejecucion" | "tipo_evidencia" | "url_archivo" | "peso_archivo_kb" | "hash_integridad" | "fecha_registro", ExtArgs["result"]["evidencia"]>;
export type evidenciaInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    ejecucion?: boolean | Prisma.evidencia$ejecucionArgs<ExtArgs>;
};
export type evidenciaIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    ejecucion?: boolean | Prisma.evidencia$ejecucionArgs<ExtArgs>;
};
export type evidenciaIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    ejecucion?: boolean | Prisma.evidencia$ejecucionArgs<ExtArgs>;
};
export type $evidenciaPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "evidencia";
    objects: {
        ejecucion: Prisma.$ejecucionPayload<ExtArgs> | null;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id_evidencia: number;
        id_ejecucion: number | null;
        tipo_evidencia: string | null;
        url_archivo: string | null;
        peso_archivo_kb: number | null;
        hash_integridad: string | null;
        fecha_registro: Date | null;
    }, ExtArgs["result"]["evidencia"]>;
    composites: {};
};
export type evidenciaGetPayload<S extends boolean | null | undefined | evidenciaDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$evidenciaPayload, S>;
export type evidenciaCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<evidenciaFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: EvidenciaCountAggregateInputType | true;
};
export interface evidenciaDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['evidencia'];
        meta: {
            name: 'evidencia';
        };
    };
    /**
     * Find zero or one Evidencia that matches the filter.
     * @param {evidenciaFindUniqueArgs} args - Arguments to find a Evidencia
     * @example
     * // Get one Evidencia
     * const evidencia = await prisma.evidencia.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends evidenciaFindUniqueArgs>(args: Prisma.SelectSubset<T, evidenciaFindUniqueArgs<ExtArgs>>): Prisma.Prisma__evidenciaClient<runtime.Types.Result.GetResult<Prisma.$evidenciaPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one Evidencia that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {evidenciaFindUniqueOrThrowArgs} args - Arguments to find a Evidencia
     * @example
     * // Get one Evidencia
     * const evidencia = await prisma.evidencia.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends evidenciaFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, evidenciaFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__evidenciaClient<runtime.Types.Result.GetResult<Prisma.$evidenciaPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Evidencia that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {evidenciaFindFirstArgs} args - Arguments to find a Evidencia
     * @example
     * // Get one Evidencia
     * const evidencia = await prisma.evidencia.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends evidenciaFindFirstArgs>(args?: Prisma.SelectSubset<T, evidenciaFindFirstArgs<ExtArgs>>): Prisma.Prisma__evidenciaClient<runtime.Types.Result.GetResult<Prisma.$evidenciaPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Evidencia that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {evidenciaFindFirstOrThrowArgs} args - Arguments to find a Evidencia
     * @example
     * // Get one Evidencia
     * const evidencia = await prisma.evidencia.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends evidenciaFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, evidenciaFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__evidenciaClient<runtime.Types.Result.GetResult<Prisma.$evidenciaPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more Evidencias that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {evidenciaFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Evidencias
     * const evidencias = await prisma.evidencia.findMany()
     *
     * // Get first 10 Evidencias
     * const evidencias = await prisma.evidencia.findMany({ take: 10 })
     *
     * // Only select the `id_evidencia`
     * const evidenciaWithId_evidenciaOnly = await prisma.evidencia.findMany({ select: { id_evidencia: true } })
     *
     */
    findMany<T extends evidenciaFindManyArgs>(args?: Prisma.SelectSubset<T, evidenciaFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$evidenciaPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a Evidencia.
     * @param {evidenciaCreateArgs} args - Arguments to create a Evidencia.
     * @example
     * // Create one Evidencia
     * const Evidencia = await prisma.evidencia.create({
     *   data: {
     *     // ... data to create a Evidencia
     *   }
     * })
     *
     */
    create<T extends evidenciaCreateArgs>(args: Prisma.SelectSubset<T, evidenciaCreateArgs<ExtArgs>>): Prisma.Prisma__evidenciaClient<runtime.Types.Result.GetResult<Prisma.$evidenciaPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many Evidencias.
     * @param {evidenciaCreateManyArgs} args - Arguments to create many Evidencias.
     * @example
     * // Create many Evidencias
     * const evidencia = await prisma.evidencia.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends evidenciaCreateManyArgs>(args?: Prisma.SelectSubset<T, evidenciaCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create many Evidencias and returns the data saved in the database.
     * @param {evidenciaCreateManyAndReturnArgs} args - Arguments to create many Evidencias.
     * @example
     * // Create many Evidencias
     * const evidencia = await prisma.evidencia.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many Evidencias and only return the `id_evidencia`
     * const evidenciaWithId_evidenciaOnly = await prisma.evidencia.createManyAndReturn({
     *   select: { id_evidencia: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends evidenciaCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, evidenciaCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$evidenciaPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    /**
     * Delete a Evidencia.
     * @param {evidenciaDeleteArgs} args - Arguments to delete one Evidencia.
     * @example
     * // Delete one Evidencia
     * const Evidencia = await prisma.evidencia.delete({
     *   where: {
     *     // ... filter to delete one Evidencia
     *   }
     * })
     *
     */
    delete<T extends evidenciaDeleteArgs>(args: Prisma.SelectSubset<T, evidenciaDeleteArgs<ExtArgs>>): Prisma.Prisma__evidenciaClient<runtime.Types.Result.GetResult<Prisma.$evidenciaPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one Evidencia.
     * @param {evidenciaUpdateArgs} args - Arguments to update one Evidencia.
     * @example
     * // Update one Evidencia
     * const evidencia = await prisma.evidencia.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends evidenciaUpdateArgs>(args: Prisma.SelectSubset<T, evidenciaUpdateArgs<ExtArgs>>): Prisma.Prisma__evidenciaClient<runtime.Types.Result.GetResult<Prisma.$evidenciaPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more Evidencias.
     * @param {evidenciaDeleteManyArgs} args - Arguments to filter Evidencias to delete.
     * @example
     * // Delete a few Evidencias
     * const { count } = await prisma.evidencia.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends evidenciaDeleteManyArgs>(args?: Prisma.SelectSubset<T, evidenciaDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Evidencias.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {evidenciaUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Evidencias
     * const evidencia = await prisma.evidencia.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends evidenciaUpdateManyArgs>(args: Prisma.SelectSubset<T, evidenciaUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Evidencias and returns the data updated in the database.
     * @param {evidenciaUpdateManyAndReturnArgs} args - Arguments to update many Evidencias.
     * @example
     * // Update many Evidencias
     * const evidencia = await prisma.evidencia.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more Evidencias and only return the `id_evidencia`
     * const evidenciaWithId_evidenciaOnly = await prisma.evidencia.updateManyAndReturn({
     *   select: { id_evidencia: true },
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
    updateManyAndReturn<T extends evidenciaUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, evidenciaUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$evidenciaPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    /**
     * Create or update one Evidencia.
     * @param {evidenciaUpsertArgs} args - Arguments to update or create a Evidencia.
     * @example
     * // Update or create a Evidencia
     * const evidencia = await prisma.evidencia.upsert({
     *   create: {
     *     // ... data to create a Evidencia
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Evidencia we want to update
     *   }
     * })
     */
    upsert<T extends evidenciaUpsertArgs>(args: Prisma.SelectSubset<T, evidenciaUpsertArgs<ExtArgs>>): Prisma.Prisma__evidenciaClient<runtime.Types.Result.GetResult<Prisma.$evidenciaPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of Evidencias.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {evidenciaCountArgs} args - Arguments to filter Evidencias to count.
     * @example
     * // Count the number of Evidencias
     * const count = await prisma.evidencia.count({
     *   where: {
     *     // ... the filter for the Evidencias we want to count
     *   }
     * })
    **/
    count<T extends evidenciaCountArgs>(args?: Prisma.Subset<T, evidenciaCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], EvidenciaCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a Evidencia.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EvidenciaAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends EvidenciaAggregateArgs>(args: Prisma.Subset<T, EvidenciaAggregateArgs>): Prisma.PrismaPromise<GetEvidenciaAggregateType<T>>;
    /**
     * Group by Evidencia.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {evidenciaGroupByArgs} args - Group by arguments.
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
    groupBy<T extends evidenciaGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: evidenciaGroupByArgs['orderBy'];
    } : {
        orderBy?: evidenciaGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, evidenciaGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetEvidenciaGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the evidencia model
     */
    readonly fields: evidenciaFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for evidencia.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__evidenciaClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    ejecucion<T extends Prisma.evidencia$ejecucionArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.evidencia$ejecucionArgs<ExtArgs>>): Prisma.Prisma__ejecucionClient<runtime.Types.Result.GetResult<Prisma.$ejecucionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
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
 * Fields of the evidencia model
 */
export interface evidenciaFieldRefs {
    readonly id_evidencia: Prisma.FieldRef<"evidencia", 'Int'>;
    readonly id_ejecucion: Prisma.FieldRef<"evidencia", 'Int'>;
    readonly tipo_evidencia: Prisma.FieldRef<"evidencia", 'String'>;
    readonly url_archivo: Prisma.FieldRef<"evidencia", 'String'>;
    readonly peso_archivo_kb: Prisma.FieldRef<"evidencia", 'Int'>;
    readonly hash_integridad: Prisma.FieldRef<"evidencia", 'String'>;
    readonly fecha_registro: Prisma.FieldRef<"evidencia", 'DateTime'>;
}
/**
 * evidencia findUnique
 */
export type evidenciaFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the evidencia
     */
    select?: Prisma.evidenciaSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the evidencia
     */
    omit?: Prisma.evidenciaOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.evidenciaInclude<ExtArgs> | null;
    /**
     * Filter, which evidencia to fetch.
     */
    where: Prisma.evidenciaWhereUniqueInput;
};
/**
 * evidencia findUniqueOrThrow
 */
export type evidenciaFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the evidencia
     */
    select?: Prisma.evidenciaSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the evidencia
     */
    omit?: Prisma.evidenciaOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.evidenciaInclude<ExtArgs> | null;
    /**
     * Filter, which evidencia to fetch.
     */
    where: Prisma.evidenciaWhereUniqueInput;
};
/**
 * evidencia findFirst
 */
export type evidenciaFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the evidencia
     */
    select?: Prisma.evidenciaSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the evidencia
     */
    omit?: Prisma.evidenciaOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.evidenciaInclude<ExtArgs> | null;
    /**
     * Filter, which evidencia to fetch.
     */
    where?: Prisma.evidenciaWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of evidencias to fetch.
     */
    orderBy?: Prisma.evidenciaOrderByWithRelationInput | Prisma.evidenciaOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for evidencias.
     */
    cursor?: Prisma.evidenciaWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` evidencias from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` evidencias.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of evidencias.
     */
    distinct?: Prisma.EvidenciaScalarFieldEnum | Prisma.EvidenciaScalarFieldEnum[];
};
/**
 * evidencia findFirstOrThrow
 */
export type evidenciaFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the evidencia
     */
    select?: Prisma.evidenciaSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the evidencia
     */
    omit?: Prisma.evidenciaOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.evidenciaInclude<ExtArgs> | null;
    /**
     * Filter, which evidencia to fetch.
     */
    where?: Prisma.evidenciaWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of evidencias to fetch.
     */
    orderBy?: Prisma.evidenciaOrderByWithRelationInput | Prisma.evidenciaOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for evidencias.
     */
    cursor?: Prisma.evidenciaWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` evidencias from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` evidencias.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of evidencias.
     */
    distinct?: Prisma.EvidenciaScalarFieldEnum | Prisma.EvidenciaScalarFieldEnum[];
};
/**
 * evidencia findMany
 */
export type evidenciaFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the evidencia
     */
    select?: Prisma.evidenciaSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the evidencia
     */
    omit?: Prisma.evidenciaOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.evidenciaInclude<ExtArgs> | null;
    /**
     * Filter, which evidencias to fetch.
     */
    where?: Prisma.evidenciaWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of evidencias to fetch.
     */
    orderBy?: Prisma.evidenciaOrderByWithRelationInput | Prisma.evidenciaOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing evidencias.
     */
    cursor?: Prisma.evidenciaWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` evidencias from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` evidencias.
     */
    skip?: number;
    distinct?: Prisma.EvidenciaScalarFieldEnum | Prisma.EvidenciaScalarFieldEnum[];
};
/**
 * evidencia create
 */
export type evidenciaCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the evidencia
     */
    select?: Prisma.evidenciaSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the evidencia
     */
    omit?: Prisma.evidenciaOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.evidenciaInclude<ExtArgs> | null;
    /**
     * The data needed to create a evidencia.
     */
    data?: Prisma.XOR<Prisma.evidenciaCreateInput, Prisma.evidenciaUncheckedCreateInput>;
};
/**
 * evidencia createMany
 */
export type evidenciaCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many evidencias.
     */
    data: Prisma.evidenciaCreateManyInput | Prisma.evidenciaCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * evidencia createManyAndReturn
 */
export type evidenciaCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the evidencia
     */
    select?: Prisma.evidenciaSelectCreateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the evidencia
     */
    omit?: Prisma.evidenciaOmit<ExtArgs> | null;
    /**
     * The data used to create many evidencias.
     */
    data: Prisma.evidenciaCreateManyInput | Prisma.evidenciaCreateManyInput[];
    skipDuplicates?: boolean;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.evidenciaIncludeCreateManyAndReturn<ExtArgs> | null;
};
/**
 * evidencia update
 */
export type evidenciaUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the evidencia
     */
    select?: Prisma.evidenciaSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the evidencia
     */
    omit?: Prisma.evidenciaOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.evidenciaInclude<ExtArgs> | null;
    /**
     * The data needed to update a evidencia.
     */
    data: Prisma.XOR<Prisma.evidenciaUpdateInput, Prisma.evidenciaUncheckedUpdateInput>;
    /**
     * Choose, which evidencia to update.
     */
    where: Prisma.evidenciaWhereUniqueInput;
};
/**
 * evidencia updateMany
 */
export type evidenciaUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update evidencias.
     */
    data: Prisma.XOR<Prisma.evidenciaUpdateManyMutationInput, Prisma.evidenciaUncheckedUpdateManyInput>;
    /**
     * Filter which evidencias to update
     */
    where?: Prisma.evidenciaWhereInput;
    /**
     * Limit how many evidencias to update.
     */
    limit?: number;
};
/**
 * evidencia updateManyAndReturn
 */
export type evidenciaUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the evidencia
     */
    select?: Prisma.evidenciaSelectUpdateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the evidencia
     */
    omit?: Prisma.evidenciaOmit<ExtArgs> | null;
    /**
     * The data used to update evidencias.
     */
    data: Prisma.XOR<Prisma.evidenciaUpdateManyMutationInput, Prisma.evidenciaUncheckedUpdateManyInput>;
    /**
     * Filter which evidencias to update
     */
    where?: Prisma.evidenciaWhereInput;
    /**
     * Limit how many evidencias to update.
     */
    limit?: number;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.evidenciaIncludeUpdateManyAndReturn<ExtArgs> | null;
};
/**
 * evidencia upsert
 */
export type evidenciaUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the evidencia
     */
    select?: Prisma.evidenciaSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the evidencia
     */
    omit?: Prisma.evidenciaOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.evidenciaInclude<ExtArgs> | null;
    /**
     * The filter to search for the evidencia to update in case it exists.
     */
    where: Prisma.evidenciaWhereUniqueInput;
    /**
     * In case the evidencia found by the `where` argument doesn't exist, create a new evidencia with this data.
     */
    create: Prisma.XOR<Prisma.evidenciaCreateInput, Prisma.evidenciaUncheckedCreateInput>;
    /**
     * In case the evidencia was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.evidenciaUpdateInput, Prisma.evidenciaUncheckedUpdateInput>;
};
/**
 * evidencia delete
 */
export type evidenciaDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the evidencia
     */
    select?: Prisma.evidenciaSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the evidencia
     */
    omit?: Prisma.evidenciaOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.evidenciaInclude<ExtArgs> | null;
    /**
     * Filter which evidencia to delete.
     */
    where: Prisma.evidenciaWhereUniqueInput;
};
/**
 * evidencia deleteMany
 */
export type evidenciaDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which evidencias to delete
     */
    where?: Prisma.evidenciaWhereInput;
    /**
     * Limit how many evidencias to delete.
     */
    limit?: number;
};
/**
 * evidencia.ejecucion
 */
export type evidencia$ejecucionArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * evidencia without action
 */
export type evidenciaDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the evidencia
     */
    select?: Prisma.evidenciaSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the evidencia
     */
    omit?: Prisma.evidenciaOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.evidenciaInclude<ExtArgs> | null;
};
export {};
//# sourceMappingURL=evidencia.d.ts.map