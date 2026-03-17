import type * as runtime from "@prisma/client/runtime/library";
import type * as Prisma from "../internal/prismaNamespace.js";
/**
 * Model verificacion
 *
 */
export type verificacionModel = runtime.Types.Result.DefaultSelection<Prisma.$verificacionPayload>;
export type AggregateVerificacion = {
    _count: VerificacionCountAggregateOutputType | null;
    _avg: VerificacionAvgAggregateOutputType | null;
    _sum: VerificacionSumAggregateOutputType | null;
    _min: VerificacionMinAggregateOutputType | null;
    _max: VerificacionMaxAggregateOutputType | null;
};
export type VerificacionAvgAggregateOutputType = {
    id_verificacion: number | null;
    id_ejecucion: number | null;
};
export type VerificacionSumAggregateOutputType = {
    id_verificacion: number | null;
    id_ejecucion: number | null;
};
export type VerificacionMinAggregateOutputType = {
    id_verificacion: number | null;
    id_ejecucion: number | null;
    tipo_verificacion: string | null;
    resultado_verificacion: string | null;
    inconsistencia_detectada: boolean | null;
    descripcion_inconsistencia: string | null;
    fecha_verificacion: Date | null;
    usuario_verificador: string | null;
};
export type VerificacionMaxAggregateOutputType = {
    id_verificacion: number | null;
    id_ejecucion: number | null;
    tipo_verificacion: string | null;
    resultado_verificacion: string | null;
    inconsistencia_detectada: boolean | null;
    descripcion_inconsistencia: string | null;
    fecha_verificacion: Date | null;
    usuario_verificador: string | null;
};
export type VerificacionCountAggregateOutputType = {
    id_verificacion: number;
    id_ejecucion: number;
    tipo_verificacion: number;
    resultado_verificacion: number;
    inconsistencia_detectada: number;
    descripcion_inconsistencia: number;
    fecha_verificacion: number;
    usuario_verificador: number;
    _all: number;
};
export type VerificacionAvgAggregateInputType = {
    id_verificacion?: true;
    id_ejecucion?: true;
};
export type VerificacionSumAggregateInputType = {
    id_verificacion?: true;
    id_ejecucion?: true;
};
export type VerificacionMinAggregateInputType = {
    id_verificacion?: true;
    id_ejecucion?: true;
    tipo_verificacion?: true;
    resultado_verificacion?: true;
    inconsistencia_detectada?: true;
    descripcion_inconsistencia?: true;
    fecha_verificacion?: true;
    usuario_verificador?: true;
};
export type VerificacionMaxAggregateInputType = {
    id_verificacion?: true;
    id_ejecucion?: true;
    tipo_verificacion?: true;
    resultado_verificacion?: true;
    inconsistencia_detectada?: true;
    descripcion_inconsistencia?: true;
    fecha_verificacion?: true;
    usuario_verificador?: true;
};
export type VerificacionCountAggregateInputType = {
    id_verificacion?: true;
    id_ejecucion?: true;
    tipo_verificacion?: true;
    resultado_verificacion?: true;
    inconsistencia_detectada?: true;
    descripcion_inconsistencia?: true;
    fecha_verificacion?: true;
    usuario_verificador?: true;
    _all?: true;
};
export type VerificacionAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which verificacion to aggregate.
     */
    where?: Prisma.verificacionWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of verificacions to fetch.
     */
    orderBy?: Prisma.verificacionOrderByWithRelationInput | Prisma.verificacionOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.verificacionWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` verificacions from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` verificacions.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned verificacions
    **/
    _count?: true | VerificacionCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
    **/
    _avg?: VerificacionAvgAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
    **/
    _sum?: VerificacionSumAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: VerificacionMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: VerificacionMaxAggregateInputType;
};
export type GetVerificacionAggregateType<T extends VerificacionAggregateArgs> = {
    [P in keyof T & keyof AggregateVerificacion]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateVerificacion[P]> : Prisma.GetScalarType<T[P], AggregateVerificacion[P]>;
};
export type verificacionGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.verificacionWhereInput;
    orderBy?: Prisma.verificacionOrderByWithAggregationInput | Prisma.verificacionOrderByWithAggregationInput[];
    by: Prisma.VerificacionScalarFieldEnum[] | Prisma.VerificacionScalarFieldEnum;
    having?: Prisma.verificacionScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: VerificacionCountAggregateInputType | true;
    _avg?: VerificacionAvgAggregateInputType;
    _sum?: VerificacionSumAggregateInputType;
    _min?: VerificacionMinAggregateInputType;
    _max?: VerificacionMaxAggregateInputType;
};
export type VerificacionGroupByOutputType = {
    id_verificacion: number;
    id_ejecucion: number | null;
    tipo_verificacion: string | null;
    resultado_verificacion: string | null;
    inconsistencia_detectada: boolean | null;
    descripcion_inconsistencia: string | null;
    fecha_verificacion: Date | null;
    usuario_verificador: string | null;
    _count: VerificacionCountAggregateOutputType | null;
    _avg: VerificacionAvgAggregateOutputType | null;
    _sum: VerificacionSumAggregateOutputType | null;
    _min: VerificacionMinAggregateOutputType | null;
    _max: VerificacionMaxAggregateOutputType | null;
};
type GetVerificacionGroupByPayload<T extends verificacionGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<VerificacionGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof VerificacionGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], VerificacionGroupByOutputType[P]> : Prisma.GetScalarType<T[P], VerificacionGroupByOutputType[P]>;
}>>;
export type verificacionWhereInput = {
    AND?: Prisma.verificacionWhereInput | Prisma.verificacionWhereInput[];
    OR?: Prisma.verificacionWhereInput[];
    NOT?: Prisma.verificacionWhereInput | Prisma.verificacionWhereInput[];
    id_verificacion?: Prisma.IntFilter<"verificacion"> | number;
    id_ejecucion?: Prisma.IntNullableFilter<"verificacion"> | number | null;
    tipo_verificacion?: Prisma.StringNullableFilter<"verificacion"> | string | null;
    resultado_verificacion?: Prisma.StringNullableFilter<"verificacion"> | string | null;
    inconsistencia_detectada?: Prisma.BoolNullableFilter<"verificacion"> | boolean | null;
    descripcion_inconsistencia?: Prisma.StringNullableFilter<"verificacion"> | string | null;
    fecha_verificacion?: Prisma.DateTimeNullableFilter<"verificacion"> | Date | string | null;
    usuario_verificador?: Prisma.StringNullableFilter<"verificacion"> | string | null;
    ejecucion?: Prisma.XOR<Prisma.EjecucionNullableScalarRelationFilter, Prisma.ejecucionWhereInput> | null;
};
export type verificacionOrderByWithRelationInput = {
    id_verificacion?: Prisma.SortOrder;
    id_ejecucion?: Prisma.SortOrderInput | Prisma.SortOrder;
    tipo_verificacion?: Prisma.SortOrderInput | Prisma.SortOrder;
    resultado_verificacion?: Prisma.SortOrderInput | Prisma.SortOrder;
    inconsistencia_detectada?: Prisma.SortOrderInput | Prisma.SortOrder;
    descripcion_inconsistencia?: Prisma.SortOrderInput | Prisma.SortOrder;
    fecha_verificacion?: Prisma.SortOrderInput | Prisma.SortOrder;
    usuario_verificador?: Prisma.SortOrderInput | Prisma.SortOrder;
    ejecucion?: Prisma.ejecucionOrderByWithRelationInput;
};
export type verificacionWhereUniqueInput = Prisma.AtLeast<{
    id_verificacion?: number;
    AND?: Prisma.verificacionWhereInput | Prisma.verificacionWhereInput[];
    OR?: Prisma.verificacionWhereInput[];
    NOT?: Prisma.verificacionWhereInput | Prisma.verificacionWhereInput[];
    id_ejecucion?: Prisma.IntNullableFilter<"verificacion"> | number | null;
    tipo_verificacion?: Prisma.StringNullableFilter<"verificacion"> | string | null;
    resultado_verificacion?: Prisma.StringNullableFilter<"verificacion"> | string | null;
    inconsistencia_detectada?: Prisma.BoolNullableFilter<"verificacion"> | boolean | null;
    descripcion_inconsistencia?: Prisma.StringNullableFilter<"verificacion"> | string | null;
    fecha_verificacion?: Prisma.DateTimeNullableFilter<"verificacion"> | Date | string | null;
    usuario_verificador?: Prisma.StringNullableFilter<"verificacion"> | string | null;
    ejecucion?: Prisma.XOR<Prisma.EjecucionNullableScalarRelationFilter, Prisma.ejecucionWhereInput> | null;
}, "id_verificacion">;
export type verificacionOrderByWithAggregationInput = {
    id_verificacion?: Prisma.SortOrder;
    id_ejecucion?: Prisma.SortOrderInput | Prisma.SortOrder;
    tipo_verificacion?: Prisma.SortOrderInput | Prisma.SortOrder;
    resultado_verificacion?: Prisma.SortOrderInput | Prisma.SortOrder;
    inconsistencia_detectada?: Prisma.SortOrderInput | Prisma.SortOrder;
    descripcion_inconsistencia?: Prisma.SortOrderInput | Prisma.SortOrder;
    fecha_verificacion?: Prisma.SortOrderInput | Prisma.SortOrder;
    usuario_verificador?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.verificacionCountOrderByAggregateInput;
    _avg?: Prisma.verificacionAvgOrderByAggregateInput;
    _max?: Prisma.verificacionMaxOrderByAggregateInput;
    _min?: Prisma.verificacionMinOrderByAggregateInput;
    _sum?: Prisma.verificacionSumOrderByAggregateInput;
};
export type verificacionScalarWhereWithAggregatesInput = {
    AND?: Prisma.verificacionScalarWhereWithAggregatesInput | Prisma.verificacionScalarWhereWithAggregatesInput[];
    OR?: Prisma.verificacionScalarWhereWithAggregatesInput[];
    NOT?: Prisma.verificacionScalarWhereWithAggregatesInput | Prisma.verificacionScalarWhereWithAggregatesInput[];
    id_verificacion?: Prisma.IntWithAggregatesFilter<"verificacion"> | number;
    id_ejecucion?: Prisma.IntNullableWithAggregatesFilter<"verificacion"> | number | null;
    tipo_verificacion?: Prisma.StringNullableWithAggregatesFilter<"verificacion"> | string | null;
    resultado_verificacion?: Prisma.StringNullableWithAggregatesFilter<"verificacion"> | string | null;
    inconsistencia_detectada?: Prisma.BoolNullableWithAggregatesFilter<"verificacion"> | boolean | null;
    descripcion_inconsistencia?: Prisma.StringNullableWithAggregatesFilter<"verificacion"> | string | null;
    fecha_verificacion?: Prisma.DateTimeNullableWithAggregatesFilter<"verificacion"> | Date | string | null;
    usuario_verificador?: Prisma.StringNullableWithAggregatesFilter<"verificacion"> | string | null;
};
export type verificacionCreateInput = {
    tipo_verificacion?: string | null;
    resultado_verificacion?: string | null;
    inconsistencia_detectada?: boolean | null;
    descripcion_inconsistencia?: string | null;
    fecha_verificacion?: Date | string | null;
    usuario_verificador?: string | null;
    ejecucion?: Prisma.ejecucionCreateNestedOneWithoutVerificacionsInput;
};
export type verificacionUncheckedCreateInput = {
    id_verificacion?: number;
    id_ejecucion?: number | null;
    tipo_verificacion?: string | null;
    resultado_verificacion?: string | null;
    inconsistencia_detectada?: boolean | null;
    descripcion_inconsistencia?: string | null;
    fecha_verificacion?: Date | string | null;
    usuario_verificador?: string | null;
};
export type verificacionUpdateInput = {
    tipo_verificacion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    resultado_verificacion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    inconsistencia_detectada?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    descripcion_inconsistencia?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    fecha_verificacion?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    usuario_verificador?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ejecucion?: Prisma.ejecucionUpdateOneWithoutVerificacionsNestedInput;
};
export type verificacionUncheckedUpdateInput = {
    id_verificacion?: Prisma.IntFieldUpdateOperationsInput | number;
    id_ejecucion?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    tipo_verificacion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    resultado_verificacion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    inconsistencia_detectada?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    descripcion_inconsistencia?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    fecha_verificacion?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    usuario_verificador?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type verificacionCreateManyInput = {
    id_verificacion?: number;
    id_ejecucion?: number | null;
    tipo_verificacion?: string | null;
    resultado_verificacion?: string | null;
    inconsistencia_detectada?: boolean | null;
    descripcion_inconsistencia?: string | null;
    fecha_verificacion?: Date | string | null;
    usuario_verificador?: string | null;
};
export type verificacionUpdateManyMutationInput = {
    tipo_verificacion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    resultado_verificacion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    inconsistencia_detectada?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    descripcion_inconsistencia?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    fecha_verificacion?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    usuario_verificador?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type verificacionUncheckedUpdateManyInput = {
    id_verificacion?: Prisma.IntFieldUpdateOperationsInput | number;
    id_ejecucion?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    tipo_verificacion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    resultado_verificacion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    inconsistencia_detectada?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    descripcion_inconsistencia?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    fecha_verificacion?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    usuario_verificador?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type VerificacionListRelationFilter = {
    every?: Prisma.verificacionWhereInput;
    some?: Prisma.verificacionWhereInput;
    none?: Prisma.verificacionWhereInput;
};
export type verificacionOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type verificacionCountOrderByAggregateInput = {
    id_verificacion?: Prisma.SortOrder;
    id_ejecucion?: Prisma.SortOrder;
    tipo_verificacion?: Prisma.SortOrder;
    resultado_verificacion?: Prisma.SortOrder;
    inconsistencia_detectada?: Prisma.SortOrder;
    descripcion_inconsistencia?: Prisma.SortOrder;
    fecha_verificacion?: Prisma.SortOrder;
    usuario_verificador?: Prisma.SortOrder;
};
export type verificacionAvgOrderByAggregateInput = {
    id_verificacion?: Prisma.SortOrder;
    id_ejecucion?: Prisma.SortOrder;
};
export type verificacionMaxOrderByAggregateInput = {
    id_verificacion?: Prisma.SortOrder;
    id_ejecucion?: Prisma.SortOrder;
    tipo_verificacion?: Prisma.SortOrder;
    resultado_verificacion?: Prisma.SortOrder;
    inconsistencia_detectada?: Prisma.SortOrder;
    descripcion_inconsistencia?: Prisma.SortOrder;
    fecha_verificacion?: Prisma.SortOrder;
    usuario_verificador?: Prisma.SortOrder;
};
export type verificacionMinOrderByAggregateInput = {
    id_verificacion?: Prisma.SortOrder;
    id_ejecucion?: Prisma.SortOrder;
    tipo_verificacion?: Prisma.SortOrder;
    resultado_verificacion?: Prisma.SortOrder;
    inconsistencia_detectada?: Prisma.SortOrder;
    descripcion_inconsistencia?: Prisma.SortOrder;
    fecha_verificacion?: Prisma.SortOrder;
    usuario_verificador?: Prisma.SortOrder;
};
export type verificacionSumOrderByAggregateInput = {
    id_verificacion?: Prisma.SortOrder;
    id_ejecucion?: Prisma.SortOrder;
};
export type verificacionCreateNestedManyWithoutEjecucionInput = {
    create?: Prisma.XOR<Prisma.verificacionCreateWithoutEjecucionInput, Prisma.verificacionUncheckedCreateWithoutEjecucionInput> | Prisma.verificacionCreateWithoutEjecucionInput[] | Prisma.verificacionUncheckedCreateWithoutEjecucionInput[];
    connectOrCreate?: Prisma.verificacionCreateOrConnectWithoutEjecucionInput | Prisma.verificacionCreateOrConnectWithoutEjecucionInput[];
    createMany?: Prisma.verificacionCreateManyEjecucionInputEnvelope;
    connect?: Prisma.verificacionWhereUniqueInput | Prisma.verificacionWhereUniqueInput[];
};
export type verificacionUncheckedCreateNestedManyWithoutEjecucionInput = {
    create?: Prisma.XOR<Prisma.verificacionCreateWithoutEjecucionInput, Prisma.verificacionUncheckedCreateWithoutEjecucionInput> | Prisma.verificacionCreateWithoutEjecucionInput[] | Prisma.verificacionUncheckedCreateWithoutEjecucionInput[];
    connectOrCreate?: Prisma.verificacionCreateOrConnectWithoutEjecucionInput | Prisma.verificacionCreateOrConnectWithoutEjecucionInput[];
    createMany?: Prisma.verificacionCreateManyEjecucionInputEnvelope;
    connect?: Prisma.verificacionWhereUniqueInput | Prisma.verificacionWhereUniqueInput[];
};
export type verificacionUpdateManyWithoutEjecucionNestedInput = {
    create?: Prisma.XOR<Prisma.verificacionCreateWithoutEjecucionInput, Prisma.verificacionUncheckedCreateWithoutEjecucionInput> | Prisma.verificacionCreateWithoutEjecucionInput[] | Prisma.verificacionUncheckedCreateWithoutEjecucionInput[];
    connectOrCreate?: Prisma.verificacionCreateOrConnectWithoutEjecucionInput | Prisma.verificacionCreateOrConnectWithoutEjecucionInput[];
    upsert?: Prisma.verificacionUpsertWithWhereUniqueWithoutEjecucionInput | Prisma.verificacionUpsertWithWhereUniqueWithoutEjecucionInput[];
    createMany?: Prisma.verificacionCreateManyEjecucionInputEnvelope;
    set?: Prisma.verificacionWhereUniqueInput | Prisma.verificacionWhereUniqueInput[];
    disconnect?: Prisma.verificacionWhereUniqueInput | Prisma.verificacionWhereUniqueInput[];
    delete?: Prisma.verificacionWhereUniqueInput | Prisma.verificacionWhereUniqueInput[];
    connect?: Prisma.verificacionWhereUniqueInput | Prisma.verificacionWhereUniqueInput[];
    update?: Prisma.verificacionUpdateWithWhereUniqueWithoutEjecucionInput | Prisma.verificacionUpdateWithWhereUniqueWithoutEjecucionInput[];
    updateMany?: Prisma.verificacionUpdateManyWithWhereWithoutEjecucionInput | Prisma.verificacionUpdateManyWithWhereWithoutEjecucionInput[];
    deleteMany?: Prisma.verificacionScalarWhereInput | Prisma.verificacionScalarWhereInput[];
};
export type verificacionUncheckedUpdateManyWithoutEjecucionNestedInput = {
    create?: Prisma.XOR<Prisma.verificacionCreateWithoutEjecucionInput, Prisma.verificacionUncheckedCreateWithoutEjecucionInput> | Prisma.verificacionCreateWithoutEjecucionInput[] | Prisma.verificacionUncheckedCreateWithoutEjecucionInput[];
    connectOrCreate?: Prisma.verificacionCreateOrConnectWithoutEjecucionInput | Prisma.verificacionCreateOrConnectWithoutEjecucionInput[];
    upsert?: Prisma.verificacionUpsertWithWhereUniqueWithoutEjecucionInput | Prisma.verificacionUpsertWithWhereUniqueWithoutEjecucionInput[];
    createMany?: Prisma.verificacionCreateManyEjecucionInputEnvelope;
    set?: Prisma.verificacionWhereUniqueInput | Prisma.verificacionWhereUniqueInput[];
    disconnect?: Prisma.verificacionWhereUniqueInput | Prisma.verificacionWhereUniqueInput[];
    delete?: Prisma.verificacionWhereUniqueInput | Prisma.verificacionWhereUniqueInput[];
    connect?: Prisma.verificacionWhereUniqueInput | Prisma.verificacionWhereUniqueInput[];
    update?: Prisma.verificacionUpdateWithWhereUniqueWithoutEjecucionInput | Prisma.verificacionUpdateWithWhereUniqueWithoutEjecucionInput[];
    updateMany?: Prisma.verificacionUpdateManyWithWhereWithoutEjecucionInput | Prisma.verificacionUpdateManyWithWhereWithoutEjecucionInput[];
    deleteMany?: Prisma.verificacionScalarWhereInput | Prisma.verificacionScalarWhereInput[];
};
export type verificacionCreateWithoutEjecucionInput = {
    tipo_verificacion?: string | null;
    resultado_verificacion?: string | null;
    inconsistencia_detectada?: boolean | null;
    descripcion_inconsistencia?: string | null;
    fecha_verificacion?: Date | string | null;
    usuario_verificador?: string | null;
};
export type verificacionUncheckedCreateWithoutEjecucionInput = {
    id_verificacion?: number;
    tipo_verificacion?: string | null;
    resultado_verificacion?: string | null;
    inconsistencia_detectada?: boolean | null;
    descripcion_inconsistencia?: string | null;
    fecha_verificacion?: Date | string | null;
    usuario_verificador?: string | null;
};
export type verificacionCreateOrConnectWithoutEjecucionInput = {
    where: Prisma.verificacionWhereUniqueInput;
    create: Prisma.XOR<Prisma.verificacionCreateWithoutEjecucionInput, Prisma.verificacionUncheckedCreateWithoutEjecucionInput>;
};
export type verificacionCreateManyEjecucionInputEnvelope = {
    data: Prisma.verificacionCreateManyEjecucionInput | Prisma.verificacionCreateManyEjecucionInput[];
    skipDuplicates?: boolean;
};
export type verificacionUpsertWithWhereUniqueWithoutEjecucionInput = {
    where: Prisma.verificacionWhereUniqueInput;
    update: Prisma.XOR<Prisma.verificacionUpdateWithoutEjecucionInput, Prisma.verificacionUncheckedUpdateWithoutEjecucionInput>;
    create: Prisma.XOR<Prisma.verificacionCreateWithoutEjecucionInput, Prisma.verificacionUncheckedCreateWithoutEjecucionInput>;
};
export type verificacionUpdateWithWhereUniqueWithoutEjecucionInput = {
    where: Prisma.verificacionWhereUniqueInput;
    data: Prisma.XOR<Prisma.verificacionUpdateWithoutEjecucionInput, Prisma.verificacionUncheckedUpdateWithoutEjecucionInput>;
};
export type verificacionUpdateManyWithWhereWithoutEjecucionInput = {
    where: Prisma.verificacionScalarWhereInput;
    data: Prisma.XOR<Prisma.verificacionUpdateManyMutationInput, Prisma.verificacionUncheckedUpdateManyWithoutEjecucionInput>;
};
export type verificacionScalarWhereInput = {
    AND?: Prisma.verificacionScalarWhereInput | Prisma.verificacionScalarWhereInput[];
    OR?: Prisma.verificacionScalarWhereInput[];
    NOT?: Prisma.verificacionScalarWhereInput | Prisma.verificacionScalarWhereInput[];
    id_verificacion?: Prisma.IntFilter<"verificacion"> | number;
    id_ejecucion?: Prisma.IntNullableFilter<"verificacion"> | number | null;
    tipo_verificacion?: Prisma.StringNullableFilter<"verificacion"> | string | null;
    resultado_verificacion?: Prisma.StringNullableFilter<"verificacion"> | string | null;
    inconsistencia_detectada?: Prisma.BoolNullableFilter<"verificacion"> | boolean | null;
    descripcion_inconsistencia?: Prisma.StringNullableFilter<"verificacion"> | string | null;
    fecha_verificacion?: Prisma.DateTimeNullableFilter<"verificacion"> | Date | string | null;
    usuario_verificador?: Prisma.StringNullableFilter<"verificacion"> | string | null;
};
export type verificacionCreateManyEjecucionInput = {
    id_verificacion?: number;
    tipo_verificacion?: string | null;
    resultado_verificacion?: string | null;
    inconsistencia_detectada?: boolean | null;
    descripcion_inconsistencia?: string | null;
    fecha_verificacion?: Date | string | null;
    usuario_verificador?: string | null;
};
export type verificacionUpdateWithoutEjecucionInput = {
    tipo_verificacion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    resultado_verificacion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    inconsistencia_detectada?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    descripcion_inconsistencia?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    fecha_verificacion?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    usuario_verificador?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type verificacionUncheckedUpdateWithoutEjecucionInput = {
    id_verificacion?: Prisma.IntFieldUpdateOperationsInput | number;
    tipo_verificacion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    resultado_verificacion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    inconsistencia_detectada?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    descripcion_inconsistencia?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    fecha_verificacion?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    usuario_verificador?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type verificacionUncheckedUpdateManyWithoutEjecucionInput = {
    id_verificacion?: Prisma.IntFieldUpdateOperationsInput | number;
    tipo_verificacion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    resultado_verificacion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    inconsistencia_detectada?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    descripcion_inconsistencia?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    fecha_verificacion?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    usuario_verificador?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type verificacionSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id_verificacion?: boolean;
    id_ejecucion?: boolean;
    tipo_verificacion?: boolean;
    resultado_verificacion?: boolean;
    inconsistencia_detectada?: boolean;
    descripcion_inconsistencia?: boolean;
    fecha_verificacion?: boolean;
    usuario_verificador?: boolean;
    ejecucion?: boolean | Prisma.verificacion$ejecucionArgs<ExtArgs>;
}, ExtArgs["result"]["verificacion"]>;
export type verificacionSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id_verificacion?: boolean;
    id_ejecucion?: boolean;
    tipo_verificacion?: boolean;
    resultado_verificacion?: boolean;
    inconsistencia_detectada?: boolean;
    descripcion_inconsistencia?: boolean;
    fecha_verificacion?: boolean;
    usuario_verificador?: boolean;
    ejecucion?: boolean | Prisma.verificacion$ejecucionArgs<ExtArgs>;
}, ExtArgs["result"]["verificacion"]>;
export type verificacionSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id_verificacion?: boolean;
    id_ejecucion?: boolean;
    tipo_verificacion?: boolean;
    resultado_verificacion?: boolean;
    inconsistencia_detectada?: boolean;
    descripcion_inconsistencia?: boolean;
    fecha_verificacion?: boolean;
    usuario_verificador?: boolean;
    ejecucion?: boolean | Prisma.verificacion$ejecucionArgs<ExtArgs>;
}, ExtArgs["result"]["verificacion"]>;
export type verificacionSelectScalar = {
    id_verificacion?: boolean;
    id_ejecucion?: boolean;
    tipo_verificacion?: boolean;
    resultado_verificacion?: boolean;
    inconsistencia_detectada?: boolean;
    descripcion_inconsistencia?: boolean;
    fecha_verificacion?: boolean;
    usuario_verificador?: boolean;
};
export type verificacionOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id_verificacion" | "id_ejecucion" | "tipo_verificacion" | "resultado_verificacion" | "inconsistencia_detectada" | "descripcion_inconsistencia" | "fecha_verificacion" | "usuario_verificador", ExtArgs["result"]["verificacion"]>;
export type verificacionInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    ejecucion?: boolean | Prisma.verificacion$ejecucionArgs<ExtArgs>;
};
export type verificacionIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    ejecucion?: boolean | Prisma.verificacion$ejecucionArgs<ExtArgs>;
};
export type verificacionIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    ejecucion?: boolean | Prisma.verificacion$ejecucionArgs<ExtArgs>;
};
export type $verificacionPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "verificacion";
    objects: {
        ejecucion: Prisma.$ejecucionPayload<ExtArgs> | null;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id_verificacion: number;
        id_ejecucion: number | null;
        tipo_verificacion: string | null;
        resultado_verificacion: string | null;
        inconsistencia_detectada: boolean | null;
        descripcion_inconsistencia: string | null;
        fecha_verificacion: Date | null;
        usuario_verificador: string | null;
    }, ExtArgs["result"]["verificacion"]>;
    composites: {};
};
export type verificacionGetPayload<S extends boolean | null | undefined | verificacionDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$verificacionPayload, S>;
export type verificacionCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<verificacionFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: VerificacionCountAggregateInputType | true;
};
export interface verificacionDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['verificacion'];
        meta: {
            name: 'verificacion';
        };
    };
    /**
     * Find zero or one Verificacion that matches the filter.
     * @param {verificacionFindUniqueArgs} args - Arguments to find a Verificacion
     * @example
     * // Get one Verificacion
     * const verificacion = await prisma.verificacion.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends verificacionFindUniqueArgs>(args: Prisma.SelectSubset<T, verificacionFindUniqueArgs<ExtArgs>>): Prisma.Prisma__verificacionClient<runtime.Types.Result.GetResult<Prisma.$verificacionPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one Verificacion that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {verificacionFindUniqueOrThrowArgs} args - Arguments to find a Verificacion
     * @example
     * // Get one Verificacion
     * const verificacion = await prisma.verificacion.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends verificacionFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, verificacionFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__verificacionClient<runtime.Types.Result.GetResult<Prisma.$verificacionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Verificacion that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {verificacionFindFirstArgs} args - Arguments to find a Verificacion
     * @example
     * // Get one Verificacion
     * const verificacion = await prisma.verificacion.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends verificacionFindFirstArgs>(args?: Prisma.SelectSubset<T, verificacionFindFirstArgs<ExtArgs>>): Prisma.Prisma__verificacionClient<runtime.Types.Result.GetResult<Prisma.$verificacionPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Verificacion that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {verificacionFindFirstOrThrowArgs} args - Arguments to find a Verificacion
     * @example
     * // Get one Verificacion
     * const verificacion = await prisma.verificacion.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends verificacionFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, verificacionFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__verificacionClient<runtime.Types.Result.GetResult<Prisma.$verificacionPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more Verificacions that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {verificacionFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Verificacions
     * const verificacions = await prisma.verificacion.findMany()
     *
     * // Get first 10 Verificacions
     * const verificacions = await prisma.verificacion.findMany({ take: 10 })
     *
     * // Only select the `id_verificacion`
     * const verificacionWithId_verificacionOnly = await prisma.verificacion.findMany({ select: { id_verificacion: true } })
     *
     */
    findMany<T extends verificacionFindManyArgs>(args?: Prisma.SelectSubset<T, verificacionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$verificacionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a Verificacion.
     * @param {verificacionCreateArgs} args - Arguments to create a Verificacion.
     * @example
     * // Create one Verificacion
     * const Verificacion = await prisma.verificacion.create({
     *   data: {
     *     // ... data to create a Verificacion
     *   }
     * })
     *
     */
    create<T extends verificacionCreateArgs>(args: Prisma.SelectSubset<T, verificacionCreateArgs<ExtArgs>>): Prisma.Prisma__verificacionClient<runtime.Types.Result.GetResult<Prisma.$verificacionPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many Verificacions.
     * @param {verificacionCreateManyArgs} args - Arguments to create many Verificacions.
     * @example
     * // Create many Verificacions
     * const verificacion = await prisma.verificacion.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends verificacionCreateManyArgs>(args?: Prisma.SelectSubset<T, verificacionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create many Verificacions and returns the data saved in the database.
     * @param {verificacionCreateManyAndReturnArgs} args - Arguments to create many Verificacions.
     * @example
     * // Create many Verificacions
     * const verificacion = await prisma.verificacion.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many Verificacions and only return the `id_verificacion`
     * const verificacionWithId_verificacionOnly = await prisma.verificacion.createManyAndReturn({
     *   select: { id_verificacion: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends verificacionCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, verificacionCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$verificacionPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    /**
     * Delete a Verificacion.
     * @param {verificacionDeleteArgs} args - Arguments to delete one Verificacion.
     * @example
     * // Delete one Verificacion
     * const Verificacion = await prisma.verificacion.delete({
     *   where: {
     *     // ... filter to delete one Verificacion
     *   }
     * })
     *
     */
    delete<T extends verificacionDeleteArgs>(args: Prisma.SelectSubset<T, verificacionDeleteArgs<ExtArgs>>): Prisma.Prisma__verificacionClient<runtime.Types.Result.GetResult<Prisma.$verificacionPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one Verificacion.
     * @param {verificacionUpdateArgs} args - Arguments to update one Verificacion.
     * @example
     * // Update one Verificacion
     * const verificacion = await prisma.verificacion.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends verificacionUpdateArgs>(args: Prisma.SelectSubset<T, verificacionUpdateArgs<ExtArgs>>): Prisma.Prisma__verificacionClient<runtime.Types.Result.GetResult<Prisma.$verificacionPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more Verificacions.
     * @param {verificacionDeleteManyArgs} args - Arguments to filter Verificacions to delete.
     * @example
     * // Delete a few Verificacions
     * const { count } = await prisma.verificacion.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends verificacionDeleteManyArgs>(args?: Prisma.SelectSubset<T, verificacionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Verificacions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {verificacionUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Verificacions
     * const verificacion = await prisma.verificacion.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends verificacionUpdateManyArgs>(args: Prisma.SelectSubset<T, verificacionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Verificacions and returns the data updated in the database.
     * @param {verificacionUpdateManyAndReturnArgs} args - Arguments to update many Verificacions.
     * @example
     * // Update many Verificacions
     * const verificacion = await prisma.verificacion.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more Verificacions and only return the `id_verificacion`
     * const verificacionWithId_verificacionOnly = await prisma.verificacion.updateManyAndReturn({
     *   select: { id_verificacion: true },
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
    updateManyAndReturn<T extends verificacionUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, verificacionUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$verificacionPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    /**
     * Create or update one Verificacion.
     * @param {verificacionUpsertArgs} args - Arguments to update or create a Verificacion.
     * @example
     * // Update or create a Verificacion
     * const verificacion = await prisma.verificacion.upsert({
     *   create: {
     *     // ... data to create a Verificacion
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Verificacion we want to update
     *   }
     * })
     */
    upsert<T extends verificacionUpsertArgs>(args: Prisma.SelectSubset<T, verificacionUpsertArgs<ExtArgs>>): Prisma.Prisma__verificacionClient<runtime.Types.Result.GetResult<Prisma.$verificacionPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of Verificacions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {verificacionCountArgs} args - Arguments to filter Verificacions to count.
     * @example
     * // Count the number of Verificacions
     * const count = await prisma.verificacion.count({
     *   where: {
     *     // ... the filter for the Verificacions we want to count
     *   }
     * })
    **/
    count<T extends verificacionCountArgs>(args?: Prisma.Subset<T, verificacionCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], VerificacionCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a Verificacion.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VerificacionAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends VerificacionAggregateArgs>(args: Prisma.Subset<T, VerificacionAggregateArgs>): Prisma.PrismaPromise<GetVerificacionAggregateType<T>>;
    /**
     * Group by Verificacion.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {verificacionGroupByArgs} args - Group by arguments.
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
    groupBy<T extends verificacionGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: verificacionGroupByArgs['orderBy'];
    } : {
        orderBy?: verificacionGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, verificacionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetVerificacionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the verificacion model
     */
    readonly fields: verificacionFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for verificacion.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__verificacionClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    ejecucion<T extends Prisma.verificacion$ejecucionArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.verificacion$ejecucionArgs<ExtArgs>>): Prisma.Prisma__ejecucionClient<runtime.Types.Result.GetResult<Prisma.$ejecucionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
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
 * Fields of the verificacion model
 */
export interface verificacionFieldRefs {
    readonly id_verificacion: Prisma.FieldRef<"verificacion", 'Int'>;
    readonly id_ejecucion: Prisma.FieldRef<"verificacion", 'Int'>;
    readonly tipo_verificacion: Prisma.FieldRef<"verificacion", 'String'>;
    readonly resultado_verificacion: Prisma.FieldRef<"verificacion", 'String'>;
    readonly inconsistencia_detectada: Prisma.FieldRef<"verificacion", 'Boolean'>;
    readonly descripcion_inconsistencia: Prisma.FieldRef<"verificacion", 'String'>;
    readonly fecha_verificacion: Prisma.FieldRef<"verificacion", 'DateTime'>;
    readonly usuario_verificador: Prisma.FieldRef<"verificacion", 'String'>;
}
/**
 * verificacion findUnique
 */
export type verificacionFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the verificacion
     */
    select?: Prisma.verificacionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the verificacion
     */
    omit?: Prisma.verificacionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.verificacionInclude<ExtArgs> | null;
    /**
     * Filter, which verificacion to fetch.
     */
    where: Prisma.verificacionWhereUniqueInput;
};
/**
 * verificacion findUniqueOrThrow
 */
export type verificacionFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the verificacion
     */
    select?: Prisma.verificacionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the verificacion
     */
    omit?: Prisma.verificacionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.verificacionInclude<ExtArgs> | null;
    /**
     * Filter, which verificacion to fetch.
     */
    where: Prisma.verificacionWhereUniqueInput;
};
/**
 * verificacion findFirst
 */
export type verificacionFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the verificacion
     */
    select?: Prisma.verificacionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the verificacion
     */
    omit?: Prisma.verificacionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.verificacionInclude<ExtArgs> | null;
    /**
     * Filter, which verificacion to fetch.
     */
    where?: Prisma.verificacionWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of verificacions to fetch.
     */
    orderBy?: Prisma.verificacionOrderByWithRelationInput | Prisma.verificacionOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for verificacions.
     */
    cursor?: Prisma.verificacionWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` verificacions from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` verificacions.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of verificacions.
     */
    distinct?: Prisma.VerificacionScalarFieldEnum | Prisma.VerificacionScalarFieldEnum[];
};
/**
 * verificacion findFirstOrThrow
 */
export type verificacionFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the verificacion
     */
    select?: Prisma.verificacionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the verificacion
     */
    omit?: Prisma.verificacionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.verificacionInclude<ExtArgs> | null;
    /**
     * Filter, which verificacion to fetch.
     */
    where?: Prisma.verificacionWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of verificacions to fetch.
     */
    orderBy?: Prisma.verificacionOrderByWithRelationInput | Prisma.verificacionOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for verificacions.
     */
    cursor?: Prisma.verificacionWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` verificacions from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` verificacions.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of verificacions.
     */
    distinct?: Prisma.VerificacionScalarFieldEnum | Prisma.VerificacionScalarFieldEnum[];
};
/**
 * verificacion findMany
 */
export type verificacionFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the verificacion
     */
    select?: Prisma.verificacionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the verificacion
     */
    omit?: Prisma.verificacionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.verificacionInclude<ExtArgs> | null;
    /**
     * Filter, which verificacions to fetch.
     */
    where?: Prisma.verificacionWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of verificacions to fetch.
     */
    orderBy?: Prisma.verificacionOrderByWithRelationInput | Prisma.verificacionOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing verificacions.
     */
    cursor?: Prisma.verificacionWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` verificacions from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` verificacions.
     */
    skip?: number;
    distinct?: Prisma.VerificacionScalarFieldEnum | Prisma.VerificacionScalarFieldEnum[];
};
/**
 * verificacion create
 */
export type verificacionCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the verificacion
     */
    select?: Prisma.verificacionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the verificacion
     */
    omit?: Prisma.verificacionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.verificacionInclude<ExtArgs> | null;
    /**
     * The data needed to create a verificacion.
     */
    data?: Prisma.XOR<Prisma.verificacionCreateInput, Prisma.verificacionUncheckedCreateInput>;
};
/**
 * verificacion createMany
 */
export type verificacionCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many verificacions.
     */
    data: Prisma.verificacionCreateManyInput | Prisma.verificacionCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * verificacion createManyAndReturn
 */
export type verificacionCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the verificacion
     */
    select?: Prisma.verificacionSelectCreateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the verificacion
     */
    omit?: Prisma.verificacionOmit<ExtArgs> | null;
    /**
     * The data used to create many verificacions.
     */
    data: Prisma.verificacionCreateManyInput | Prisma.verificacionCreateManyInput[];
    skipDuplicates?: boolean;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.verificacionIncludeCreateManyAndReturn<ExtArgs> | null;
};
/**
 * verificacion update
 */
export type verificacionUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the verificacion
     */
    select?: Prisma.verificacionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the verificacion
     */
    omit?: Prisma.verificacionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.verificacionInclude<ExtArgs> | null;
    /**
     * The data needed to update a verificacion.
     */
    data: Prisma.XOR<Prisma.verificacionUpdateInput, Prisma.verificacionUncheckedUpdateInput>;
    /**
     * Choose, which verificacion to update.
     */
    where: Prisma.verificacionWhereUniqueInput;
};
/**
 * verificacion updateMany
 */
export type verificacionUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update verificacions.
     */
    data: Prisma.XOR<Prisma.verificacionUpdateManyMutationInput, Prisma.verificacionUncheckedUpdateManyInput>;
    /**
     * Filter which verificacions to update
     */
    where?: Prisma.verificacionWhereInput;
    /**
     * Limit how many verificacions to update.
     */
    limit?: number;
};
/**
 * verificacion updateManyAndReturn
 */
export type verificacionUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the verificacion
     */
    select?: Prisma.verificacionSelectUpdateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the verificacion
     */
    omit?: Prisma.verificacionOmit<ExtArgs> | null;
    /**
     * The data used to update verificacions.
     */
    data: Prisma.XOR<Prisma.verificacionUpdateManyMutationInput, Prisma.verificacionUncheckedUpdateManyInput>;
    /**
     * Filter which verificacions to update
     */
    where?: Prisma.verificacionWhereInput;
    /**
     * Limit how many verificacions to update.
     */
    limit?: number;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.verificacionIncludeUpdateManyAndReturn<ExtArgs> | null;
};
/**
 * verificacion upsert
 */
export type verificacionUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the verificacion
     */
    select?: Prisma.verificacionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the verificacion
     */
    omit?: Prisma.verificacionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.verificacionInclude<ExtArgs> | null;
    /**
     * The filter to search for the verificacion to update in case it exists.
     */
    where: Prisma.verificacionWhereUniqueInput;
    /**
     * In case the verificacion found by the `where` argument doesn't exist, create a new verificacion with this data.
     */
    create: Prisma.XOR<Prisma.verificacionCreateInput, Prisma.verificacionUncheckedCreateInput>;
    /**
     * In case the verificacion was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.verificacionUpdateInput, Prisma.verificacionUncheckedUpdateInput>;
};
/**
 * verificacion delete
 */
export type verificacionDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the verificacion
     */
    select?: Prisma.verificacionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the verificacion
     */
    omit?: Prisma.verificacionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.verificacionInclude<ExtArgs> | null;
    /**
     * Filter which verificacion to delete.
     */
    where: Prisma.verificacionWhereUniqueInput;
};
/**
 * verificacion deleteMany
 */
export type verificacionDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which verificacions to delete
     */
    where?: Prisma.verificacionWhereInput;
    /**
     * Limit how many verificacions to delete.
     */
    limit?: number;
};
/**
 * verificacion.ejecucion
 */
export type verificacion$ejecucionArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * verificacion without action
 */
export type verificacionDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the verificacion
     */
    select?: Prisma.verificacionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the verificacion
     */
    omit?: Prisma.verificacionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.verificacionInclude<ExtArgs> | null;
};
export {};
//# sourceMappingURL=verificacion.d.ts.map