import type * as runtime from "@prisma/client/runtime/library";
import type * as Prisma from "../internal/prismaNamespace.js";
/**
 * Model actividad
 *
 */
export type actividadModel = runtime.Types.Result.DefaultSelection<Prisma.$actividadPayload>;
export type AggregateActividad = {
    _count: ActividadCountAggregateOutputType | null;
    _avg: ActividadAvgAggregateOutputType | null;
    _sum: ActividadSumAggregateOutputType | null;
    _min: ActividadMinAggregateOutputType | null;
    _max: ActividadMaxAggregateOutputType | null;
};
export type ActividadAvgAggregateOutputType = {
    id_actividad: number | null;
    id_proceso: number | null;
    plazo_maximo_horas: number | null;
};
export type ActividadSumAggregateOutputType = {
    id_actividad: number | null;
    id_proceso: number | null;
    plazo_maximo_horas: number | null;
};
export type ActividadMinAggregateOutputType = {
    id_actividad: number | null;
    id_proceso: number | null;
    codigo_actividad: string | null;
    nombre_actividad: string | null;
    requiere_georef: boolean | null;
    requiere_fotografia: boolean | null;
    plazo_maximo_horas: number | null;
    criterio_atendido: string | null;
    impacto_indicador: boolean | null;
    estado: string | null;
};
export type ActividadMaxAggregateOutputType = {
    id_actividad: number | null;
    id_proceso: number | null;
    codigo_actividad: string | null;
    nombre_actividad: string | null;
    requiere_georef: boolean | null;
    requiere_fotografia: boolean | null;
    plazo_maximo_horas: number | null;
    criterio_atendido: string | null;
    impacto_indicador: boolean | null;
    estado: string | null;
};
export type ActividadCountAggregateOutputType = {
    id_actividad: number;
    id_proceso: number;
    codigo_actividad: number;
    nombre_actividad: number;
    requiere_georef: number;
    requiere_fotografia: number;
    plazo_maximo_horas: number;
    criterio_atendido: number;
    impacto_indicador: number;
    estado: number;
    _all: number;
};
export type ActividadAvgAggregateInputType = {
    id_actividad?: true;
    id_proceso?: true;
    plazo_maximo_horas?: true;
};
export type ActividadSumAggregateInputType = {
    id_actividad?: true;
    id_proceso?: true;
    plazo_maximo_horas?: true;
};
export type ActividadMinAggregateInputType = {
    id_actividad?: true;
    id_proceso?: true;
    codigo_actividad?: true;
    nombre_actividad?: true;
    requiere_georef?: true;
    requiere_fotografia?: true;
    plazo_maximo_horas?: true;
    criterio_atendido?: true;
    impacto_indicador?: true;
    estado?: true;
};
export type ActividadMaxAggregateInputType = {
    id_actividad?: true;
    id_proceso?: true;
    codigo_actividad?: true;
    nombre_actividad?: true;
    requiere_georef?: true;
    requiere_fotografia?: true;
    plazo_maximo_horas?: true;
    criterio_atendido?: true;
    impacto_indicador?: true;
    estado?: true;
};
export type ActividadCountAggregateInputType = {
    id_actividad?: true;
    id_proceso?: true;
    codigo_actividad?: true;
    nombre_actividad?: true;
    requiere_georef?: true;
    requiere_fotografia?: true;
    plazo_maximo_horas?: true;
    criterio_atendido?: true;
    impacto_indicador?: true;
    estado?: true;
    _all?: true;
};
export type ActividadAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which actividad to aggregate.
     */
    where?: Prisma.actividadWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of actividads to fetch.
     */
    orderBy?: Prisma.actividadOrderByWithRelationInput | Prisma.actividadOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.actividadWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` actividads from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` actividads.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned actividads
    **/
    _count?: true | ActividadCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
    **/
    _avg?: ActividadAvgAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
    **/
    _sum?: ActividadSumAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: ActividadMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: ActividadMaxAggregateInputType;
};
export type GetActividadAggregateType<T extends ActividadAggregateArgs> = {
    [P in keyof T & keyof AggregateActividad]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateActividad[P]> : Prisma.GetScalarType<T[P], AggregateActividad[P]>;
};
export type actividadGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.actividadWhereInput;
    orderBy?: Prisma.actividadOrderByWithAggregationInput | Prisma.actividadOrderByWithAggregationInput[];
    by: Prisma.ActividadScalarFieldEnum[] | Prisma.ActividadScalarFieldEnum;
    having?: Prisma.actividadScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: ActividadCountAggregateInputType | true;
    _avg?: ActividadAvgAggregateInputType;
    _sum?: ActividadSumAggregateInputType;
    _min?: ActividadMinAggregateInputType;
    _max?: ActividadMaxAggregateInputType;
};
export type ActividadGroupByOutputType = {
    id_actividad: number;
    id_proceso: number | null;
    codigo_actividad: string | null;
    nombre_actividad: string | null;
    requiere_georef: boolean | null;
    requiere_fotografia: boolean | null;
    plazo_maximo_horas: number | null;
    criterio_atendido: string | null;
    impacto_indicador: boolean | null;
    estado: string | null;
    _count: ActividadCountAggregateOutputType | null;
    _avg: ActividadAvgAggregateOutputType | null;
    _sum: ActividadSumAggregateOutputType | null;
    _min: ActividadMinAggregateOutputType | null;
    _max: ActividadMaxAggregateOutputType | null;
};
type GetActividadGroupByPayload<T extends actividadGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<ActividadGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof ActividadGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], ActividadGroupByOutputType[P]> : Prisma.GetScalarType<T[P], ActividadGroupByOutputType[P]>;
}>>;
export type actividadWhereInput = {
    AND?: Prisma.actividadWhereInput | Prisma.actividadWhereInput[];
    OR?: Prisma.actividadWhereInput[];
    NOT?: Prisma.actividadWhereInput | Prisma.actividadWhereInput[];
    id_actividad?: Prisma.IntFilter<"actividad"> | number;
    id_proceso?: Prisma.IntNullableFilter<"actividad"> | number | null;
    codigo_actividad?: Prisma.StringNullableFilter<"actividad"> | string | null;
    nombre_actividad?: Prisma.StringNullableFilter<"actividad"> | string | null;
    requiere_georef?: Prisma.BoolNullableFilter<"actividad"> | boolean | null;
    requiere_fotografia?: Prisma.BoolNullableFilter<"actividad"> | boolean | null;
    plazo_maximo_horas?: Prisma.IntNullableFilter<"actividad"> | number | null;
    criterio_atendido?: Prisma.StringNullableFilter<"actividad"> | string | null;
    impacto_indicador?: Prisma.BoolNullableFilter<"actividad"> | boolean | null;
    estado?: Prisma.StringNullableFilter<"actividad"> | string | null;
    proceso?: Prisma.XOR<Prisma.ProcesoNullableScalarRelationFilter, Prisma.procesoWhereInput> | null;
    ordenes_trabajo?: Prisma.Orden_trabajoListRelationFilter;
};
export type actividadOrderByWithRelationInput = {
    id_actividad?: Prisma.SortOrder;
    id_proceso?: Prisma.SortOrderInput | Prisma.SortOrder;
    codigo_actividad?: Prisma.SortOrderInput | Prisma.SortOrder;
    nombre_actividad?: Prisma.SortOrderInput | Prisma.SortOrder;
    requiere_georef?: Prisma.SortOrderInput | Prisma.SortOrder;
    requiere_fotografia?: Prisma.SortOrderInput | Prisma.SortOrder;
    plazo_maximo_horas?: Prisma.SortOrderInput | Prisma.SortOrder;
    criterio_atendido?: Prisma.SortOrderInput | Prisma.SortOrder;
    impacto_indicador?: Prisma.SortOrderInput | Prisma.SortOrder;
    estado?: Prisma.SortOrderInput | Prisma.SortOrder;
    proceso?: Prisma.procesoOrderByWithRelationInput;
    ordenes_trabajo?: Prisma.orden_trabajoOrderByRelationAggregateInput;
};
export type actividadWhereUniqueInput = Prisma.AtLeast<{
    id_actividad?: number;
    AND?: Prisma.actividadWhereInput | Prisma.actividadWhereInput[];
    OR?: Prisma.actividadWhereInput[];
    NOT?: Prisma.actividadWhereInput | Prisma.actividadWhereInput[];
    id_proceso?: Prisma.IntNullableFilter<"actividad"> | number | null;
    codigo_actividad?: Prisma.StringNullableFilter<"actividad"> | string | null;
    nombre_actividad?: Prisma.StringNullableFilter<"actividad"> | string | null;
    requiere_georef?: Prisma.BoolNullableFilter<"actividad"> | boolean | null;
    requiere_fotografia?: Prisma.BoolNullableFilter<"actividad"> | boolean | null;
    plazo_maximo_horas?: Prisma.IntNullableFilter<"actividad"> | number | null;
    criterio_atendido?: Prisma.StringNullableFilter<"actividad"> | string | null;
    impacto_indicador?: Prisma.BoolNullableFilter<"actividad"> | boolean | null;
    estado?: Prisma.StringNullableFilter<"actividad"> | string | null;
    proceso?: Prisma.XOR<Prisma.ProcesoNullableScalarRelationFilter, Prisma.procesoWhereInput> | null;
    ordenes_trabajo?: Prisma.Orden_trabajoListRelationFilter;
}, "id_actividad">;
export type actividadOrderByWithAggregationInput = {
    id_actividad?: Prisma.SortOrder;
    id_proceso?: Prisma.SortOrderInput | Prisma.SortOrder;
    codigo_actividad?: Prisma.SortOrderInput | Prisma.SortOrder;
    nombre_actividad?: Prisma.SortOrderInput | Prisma.SortOrder;
    requiere_georef?: Prisma.SortOrderInput | Prisma.SortOrder;
    requiere_fotografia?: Prisma.SortOrderInput | Prisma.SortOrder;
    plazo_maximo_horas?: Prisma.SortOrderInput | Prisma.SortOrder;
    criterio_atendido?: Prisma.SortOrderInput | Prisma.SortOrder;
    impacto_indicador?: Prisma.SortOrderInput | Prisma.SortOrder;
    estado?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.actividadCountOrderByAggregateInput;
    _avg?: Prisma.actividadAvgOrderByAggregateInput;
    _max?: Prisma.actividadMaxOrderByAggregateInput;
    _min?: Prisma.actividadMinOrderByAggregateInput;
    _sum?: Prisma.actividadSumOrderByAggregateInput;
};
export type actividadScalarWhereWithAggregatesInput = {
    AND?: Prisma.actividadScalarWhereWithAggregatesInput | Prisma.actividadScalarWhereWithAggregatesInput[];
    OR?: Prisma.actividadScalarWhereWithAggregatesInput[];
    NOT?: Prisma.actividadScalarWhereWithAggregatesInput | Prisma.actividadScalarWhereWithAggregatesInput[];
    id_actividad?: Prisma.IntWithAggregatesFilter<"actividad"> | number;
    id_proceso?: Prisma.IntNullableWithAggregatesFilter<"actividad"> | number | null;
    codigo_actividad?: Prisma.StringNullableWithAggregatesFilter<"actividad"> | string | null;
    nombre_actividad?: Prisma.StringNullableWithAggregatesFilter<"actividad"> | string | null;
    requiere_georef?: Prisma.BoolNullableWithAggregatesFilter<"actividad"> | boolean | null;
    requiere_fotografia?: Prisma.BoolNullableWithAggregatesFilter<"actividad"> | boolean | null;
    plazo_maximo_horas?: Prisma.IntNullableWithAggregatesFilter<"actividad"> | number | null;
    criterio_atendido?: Prisma.StringNullableWithAggregatesFilter<"actividad"> | string | null;
    impacto_indicador?: Prisma.BoolNullableWithAggregatesFilter<"actividad"> | boolean | null;
    estado?: Prisma.StringNullableWithAggregatesFilter<"actividad"> | string | null;
};
export type actividadCreateInput = {
    codigo_actividad?: string | null;
    nombre_actividad?: string | null;
    requiere_georef?: boolean | null;
    requiere_fotografia?: boolean | null;
    plazo_maximo_horas?: number | null;
    criterio_atendido?: string | null;
    impacto_indicador?: boolean | null;
    estado?: string | null;
    proceso?: Prisma.procesoCreateNestedOneWithoutActividadesInput;
    ordenes_trabajo?: Prisma.orden_trabajoCreateNestedManyWithoutActividadInput;
};
export type actividadUncheckedCreateInput = {
    id_actividad?: number;
    id_proceso?: number | null;
    codigo_actividad?: string | null;
    nombre_actividad?: string | null;
    requiere_georef?: boolean | null;
    requiere_fotografia?: boolean | null;
    plazo_maximo_horas?: number | null;
    criterio_atendido?: string | null;
    impacto_indicador?: boolean | null;
    estado?: string | null;
    ordenes_trabajo?: Prisma.orden_trabajoUncheckedCreateNestedManyWithoutActividadInput;
};
export type actividadUpdateInput = {
    codigo_actividad?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nombre_actividad?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    requiere_georef?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    requiere_fotografia?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    plazo_maximo_horas?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    criterio_atendido?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    impacto_indicador?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    proceso?: Prisma.procesoUpdateOneWithoutActividadesNestedInput;
    ordenes_trabajo?: Prisma.orden_trabajoUpdateManyWithoutActividadNestedInput;
};
export type actividadUncheckedUpdateInput = {
    id_actividad?: Prisma.IntFieldUpdateOperationsInput | number;
    id_proceso?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    codigo_actividad?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nombre_actividad?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    requiere_georef?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    requiere_fotografia?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    plazo_maximo_horas?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    criterio_atendido?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    impacto_indicador?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ordenes_trabajo?: Prisma.orden_trabajoUncheckedUpdateManyWithoutActividadNestedInput;
};
export type actividadCreateManyInput = {
    id_actividad?: number;
    id_proceso?: number | null;
    codigo_actividad?: string | null;
    nombre_actividad?: string | null;
    requiere_georef?: boolean | null;
    requiere_fotografia?: boolean | null;
    plazo_maximo_horas?: number | null;
    criterio_atendido?: string | null;
    impacto_indicador?: boolean | null;
    estado?: string | null;
};
export type actividadUpdateManyMutationInput = {
    codigo_actividad?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nombre_actividad?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    requiere_georef?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    requiere_fotografia?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    plazo_maximo_horas?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    criterio_atendido?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    impacto_indicador?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type actividadUncheckedUpdateManyInput = {
    id_actividad?: Prisma.IntFieldUpdateOperationsInput | number;
    id_proceso?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    codigo_actividad?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nombre_actividad?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    requiere_georef?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    requiere_fotografia?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    plazo_maximo_horas?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    criterio_atendido?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    impacto_indicador?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type ActividadListRelationFilter = {
    every?: Prisma.actividadWhereInput;
    some?: Prisma.actividadWhereInput;
    none?: Prisma.actividadWhereInput;
};
export type actividadOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type actividadCountOrderByAggregateInput = {
    id_actividad?: Prisma.SortOrder;
    id_proceso?: Prisma.SortOrder;
    codigo_actividad?: Prisma.SortOrder;
    nombre_actividad?: Prisma.SortOrder;
    requiere_georef?: Prisma.SortOrder;
    requiere_fotografia?: Prisma.SortOrder;
    plazo_maximo_horas?: Prisma.SortOrder;
    criterio_atendido?: Prisma.SortOrder;
    impacto_indicador?: Prisma.SortOrder;
    estado?: Prisma.SortOrder;
};
export type actividadAvgOrderByAggregateInput = {
    id_actividad?: Prisma.SortOrder;
    id_proceso?: Prisma.SortOrder;
    plazo_maximo_horas?: Prisma.SortOrder;
};
export type actividadMaxOrderByAggregateInput = {
    id_actividad?: Prisma.SortOrder;
    id_proceso?: Prisma.SortOrder;
    codigo_actividad?: Prisma.SortOrder;
    nombre_actividad?: Prisma.SortOrder;
    requiere_georef?: Prisma.SortOrder;
    requiere_fotografia?: Prisma.SortOrder;
    plazo_maximo_horas?: Prisma.SortOrder;
    criterio_atendido?: Prisma.SortOrder;
    impacto_indicador?: Prisma.SortOrder;
    estado?: Prisma.SortOrder;
};
export type actividadMinOrderByAggregateInput = {
    id_actividad?: Prisma.SortOrder;
    id_proceso?: Prisma.SortOrder;
    codigo_actividad?: Prisma.SortOrder;
    nombre_actividad?: Prisma.SortOrder;
    requiere_georef?: Prisma.SortOrder;
    requiere_fotografia?: Prisma.SortOrder;
    plazo_maximo_horas?: Prisma.SortOrder;
    criterio_atendido?: Prisma.SortOrder;
    impacto_indicador?: Prisma.SortOrder;
    estado?: Prisma.SortOrder;
};
export type actividadSumOrderByAggregateInput = {
    id_actividad?: Prisma.SortOrder;
    id_proceso?: Prisma.SortOrder;
    plazo_maximo_horas?: Prisma.SortOrder;
};
export type ActividadNullableScalarRelationFilter = {
    is?: Prisma.actividadWhereInput | null;
    isNot?: Prisma.actividadWhereInput | null;
};
export type actividadCreateNestedManyWithoutProcesoInput = {
    create?: Prisma.XOR<Prisma.actividadCreateWithoutProcesoInput, Prisma.actividadUncheckedCreateWithoutProcesoInput> | Prisma.actividadCreateWithoutProcesoInput[] | Prisma.actividadUncheckedCreateWithoutProcesoInput[];
    connectOrCreate?: Prisma.actividadCreateOrConnectWithoutProcesoInput | Prisma.actividadCreateOrConnectWithoutProcesoInput[];
    createMany?: Prisma.actividadCreateManyProcesoInputEnvelope;
    connect?: Prisma.actividadWhereUniqueInput | Prisma.actividadWhereUniqueInput[];
};
export type actividadUncheckedCreateNestedManyWithoutProcesoInput = {
    create?: Prisma.XOR<Prisma.actividadCreateWithoutProcesoInput, Prisma.actividadUncheckedCreateWithoutProcesoInput> | Prisma.actividadCreateWithoutProcesoInput[] | Prisma.actividadUncheckedCreateWithoutProcesoInput[];
    connectOrCreate?: Prisma.actividadCreateOrConnectWithoutProcesoInput | Prisma.actividadCreateOrConnectWithoutProcesoInput[];
    createMany?: Prisma.actividadCreateManyProcesoInputEnvelope;
    connect?: Prisma.actividadWhereUniqueInput | Prisma.actividadWhereUniqueInput[];
};
export type actividadUpdateManyWithoutProcesoNestedInput = {
    create?: Prisma.XOR<Prisma.actividadCreateWithoutProcesoInput, Prisma.actividadUncheckedCreateWithoutProcesoInput> | Prisma.actividadCreateWithoutProcesoInput[] | Prisma.actividadUncheckedCreateWithoutProcesoInput[];
    connectOrCreate?: Prisma.actividadCreateOrConnectWithoutProcesoInput | Prisma.actividadCreateOrConnectWithoutProcesoInput[];
    upsert?: Prisma.actividadUpsertWithWhereUniqueWithoutProcesoInput | Prisma.actividadUpsertWithWhereUniqueWithoutProcesoInput[];
    createMany?: Prisma.actividadCreateManyProcesoInputEnvelope;
    set?: Prisma.actividadWhereUniqueInput | Prisma.actividadWhereUniqueInput[];
    disconnect?: Prisma.actividadWhereUniqueInput | Prisma.actividadWhereUniqueInput[];
    delete?: Prisma.actividadWhereUniqueInput | Prisma.actividadWhereUniqueInput[];
    connect?: Prisma.actividadWhereUniqueInput | Prisma.actividadWhereUniqueInput[];
    update?: Prisma.actividadUpdateWithWhereUniqueWithoutProcesoInput | Prisma.actividadUpdateWithWhereUniqueWithoutProcesoInput[];
    updateMany?: Prisma.actividadUpdateManyWithWhereWithoutProcesoInput | Prisma.actividadUpdateManyWithWhereWithoutProcesoInput[];
    deleteMany?: Prisma.actividadScalarWhereInput | Prisma.actividadScalarWhereInput[];
};
export type actividadUncheckedUpdateManyWithoutProcesoNestedInput = {
    create?: Prisma.XOR<Prisma.actividadCreateWithoutProcesoInput, Prisma.actividadUncheckedCreateWithoutProcesoInput> | Prisma.actividadCreateWithoutProcesoInput[] | Prisma.actividadUncheckedCreateWithoutProcesoInput[];
    connectOrCreate?: Prisma.actividadCreateOrConnectWithoutProcesoInput | Prisma.actividadCreateOrConnectWithoutProcesoInput[];
    upsert?: Prisma.actividadUpsertWithWhereUniqueWithoutProcesoInput | Prisma.actividadUpsertWithWhereUniqueWithoutProcesoInput[];
    createMany?: Prisma.actividadCreateManyProcesoInputEnvelope;
    set?: Prisma.actividadWhereUniqueInput | Prisma.actividadWhereUniqueInput[];
    disconnect?: Prisma.actividadWhereUniqueInput | Prisma.actividadWhereUniqueInput[];
    delete?: Prisma.actividadWhereUniqueInput | Prisma.actividadWhereUniqueInput[];
    connect?: Prisma.actividadWhereUniqueInput | Prisma.actividadWhereUniqueInput[];
    update?: Prisma.actividadUpdateWithWhereUniqueWithoutProcesoInput | Prisma.actividadUpdateWithWhereUniqueWithoutProcesoInput[];
    updateMany?: Prisma.actividadUpdateManyWithWhereWithoutProcesoInput | Prisma.actividadUpdateManyWithWhereWithoutProcesoInput[];
    deleteMany?: Prisma.actividadScalarWhereInput | Prisma.actividadScalarWhereInput[];
};
export type actividadCreateNestedOneWithoutOrdenes_trabajoInput = {
    create?: Prisma.XOR<Prisma.actividadCreateWithoutOrdenes_trabajoInput, Prisma.actividadUncheckedCreateWithoutOrdenes_trabajoInput>;
    connectOrCreate?: Prisma.actividadCreateOrConnectWithoutOrdenes_trabajoInput;
    connect?: Prisma.actividadWhereUniqueInput;
};
export type actividadUpdateOneWithoutOrdenes_trabajoNestedInput = {
    create?: Prisma.XOR<Prisma.actividadCreateWithoutOrdenes_trabajoInput, Prisma.actividadUncheckedCreateWithoutOrdenes_trabajoInput>;
    connectOrCreate?: Prisma.actividadCreateOrConnectWithoutOrdenes_trabajoInput;
    upsert?: Prisma.actividadUpsertWithoutOrdenes_trabajoInput;
    disconnect?: Prisma.actividadWhereInput | boolean;
    delete?: Prisma.actividadWhereInput | boolean;
    connect?: Prisma.actividadWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.actividadUpdateToOneWithWhereWithoutOrdenes_trabajoInput, Prisma.actividadUpdateWithoutOrdenes_trabajoInput>, Prisma.actividadUncheckedUpdateWithoutOrdenes_trabajoInput>;
};
export type actividadCreateWithoutProcesoInput = {
    codigo_actividad?: string | null;
    nombre_actividad?: string | null;
    requiere_georef?: boolean | null;
    requiere_fotografia?: boolean | null;
    plazo_maximo_horas?: number | null;
    criterio_atendido?: string | null;
    impacto_indicador?: boolean | null;
    estado?: string | null;
    ordenes_trabajo?: Prisma.orden_trabajoCreateNestedManyWithoutActividadInput;
};
export type actividadUncheckedCreateWithoutProcesoInput = {
    id_actividad?: number;
    codigo_actividad?: string | null;
    nombre_actividad?: string | null;
    requiere_georef?: boolean | null;
    requiere_fotografia?: boolean | null;
    plazo_maximo_horas?: number | null;
    criterio_atendido?: string | null;
    impacto_indicador?: boolean | null;
    estado?: string | null;
    ordenes_trabajo?: Prisma.orden_trabajoUncheckedCreateNestedManyWithoutActividadInput;
};
export type actividadCreateOrConnectWithoutProcesoInput = {
    where: Prisma.actividadWhereUniqueInput;
    create: Prisma.XOR<Prisma.actividadCreateWithoutProcesoInput, Prisma.actividadUncheckedCreateWithoutProcesoInput>;
};
export type actividadCreateManyProcesoInputEnvelope = {
    data: Prisma.actividadCreateManyProcesoInput | Prisma.actividadCreateManyProcesoInput[];
    skipDuplicates?: boolean;
};
export type actividadUpsertWithWhereUniqueWithoutProcesoInput = {
    where: Prisma.actividadWhereUniqueInput;
    update: Prisma.XOR<Prisma.actividadUpdateWithoutProcesoInput, Prisma.actividadUncheckedUpdateWithoutProcesoInput>;
    create: Prisma.XOR<Prisma.actividadCreateWithoutProcesoInput, Prisma.actividadUncheckedCreateWithoutProcesoInput>;
};
export type actividadUpdateWithWhereUniqueWithoutProcesoInput = {
    where: Prisma.actividadWhereUniqueInput;
    data: Prisma.XOR<Prisma.actividadUpdateWithoutProcesoInput, Prisma.actividadUncheckedUpdateWithoutProcesoInput>;
};
export type actividadUpdateManyWithWhereWithoutProcesoInput = {
    where: Prisma.actividadScalarWhereInput;
    data: Prisma.XOR<Prisma.actividadUpdateManyMutationInput, Prisma.actividadUncheckedUpdateManyWithoutProcesoInput>;
};
export type actividadScalarWhereInput = {
    AND?: Prisma.actividadScalarWhereInput | Prisma.actividadScalarWhereInput[];
    OR?: Prisma.actividadScalarWhereInput[];
    NOT?: Prisma.actividadScalarWhereInput | Prisma.actividadScalarWhereInput[];
    id_actividad?: Prisma.IntFilter<"actividad"> | number;
    id_proceso?: Prisma.IntNullableFilter<"actividad"> | number | null;
    codigo_actividad?: Prisma.StringNullableFilter<"actividad"> | string | null;
    nombre_actividad?: Prisma.StringNullableFilter<"actividad"> | string | null;
    requiere_georef?: Prisma.BoolNullableFilter<"actividad"> | boolean | null;
    requiere_fotografia?: Prisma.BoolNullableFilter<"actividad"> | boolean | null;
    plazo_maximo_horas?: Prisma.IntNullableFilter<"actividad"> | number | null;
    criterio_atendido?: Prisma.StringNullableFilter<"actividad"> | string | null;
    impacto_indicador?: Prisma.BoolNullableFilter<"actividad"> | boolean | null;
    estado?: Prisma.StringNullableFilter<"actividad"> | string | null;
};
export type actividadCreateWithoutOrdenes_trabajoInput = {
    codigo_actividad?: string | null;
    nombre_actividad?: string | null;
    requiere_georef?: boolean | null;
    requiere_fotografia?: boolean | null;
    plazo_maximo_horas?: number | null;
    criterio_atendido?: string | null;
    impacto_indicador?: boolean | null;
    estado?: string | null;
    proceso?: Prisma.procesoCreateNestedOneWithoutActividadesInput;
};
export type actividadUncheckedCreateWithoutOrdenes_trabajoInput = {
    id_actividad?: number;
    id_proceso?: number | null;
    codigo_actividad?: string | null;
    nombre_actividad?: string | null;
    requiere_georef?: boolean | null;
    requiere_fotografia?: boolean | null;
    plazo_maximo_horas?: number | null;
    criterio_atendido?: string | null;
    impacto_indicador?: boolean | null;
    estado?: string | null;
};
export type actividadCreateOrConnectWithoutOrdenes_trabajoInput = {
    where: Prisma.actividadWhereUniqueInput;
    create: Prisma.XOR<Prisma.actividadCreateWithoutOrdenes_trabajoInput, Prisma.actividadUncheckedCreateWithoutOrdenes_trabajoInput>;
};
export type actividadUpsertWithoutOrdenes_trabajoInput = {
    update: Prisma.XOR<Prisma.actividadUpdateWithoutOrdenes_trabajoInput, Prisma.actividadUncheckedUpdateWithoutOrdenes_trabajoInput>;
    create: Prisma.XOR<Prisma.actividadCreateWithoutOrdenes_trabajoInput, Prisma.actividadUncheckedCreateWithoutOrdenes_trabajoInput>;
    where?: Prisma.actividadWhereInput;
};
export type actividadUpdateToOneWithWhereWithoutOrdenes_trabajoInput = {
    where?: Prisma.actividadWhereInput;
    data: Prisma.XOR<Prisma.actividadUpdateWithoutOrdenes_trabajoInput, Prisma.actividadUncheckedUpdateWithoutOrdenes_trabajoInput>;
};
export type actividadUpdateWithoutOrdenes_trabajoInput = {
    codigo_actividad?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nombre_actividad?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    requiere_georef?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    requiere_fotografia?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    plazo_maximo_horas?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    criterio_atendido?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    impacto_indicador?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    proceso?: Prisma.procesoUpdateOneWithoutActividadesNestedInput;
};
export type actividadUncheckedUpdateWithoutOrdenes_trabajoInput = {
    id_actividad?: Prisma.IntFieldUpdateOperationsInput | number;
    id_proceso?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    codigo_actividad?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nombre_actividad?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    requiere_georef?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    requiere_fotografia?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    plazo_maximo_horas?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    criterio_atendido?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    impacto_indicador?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type actividadCreateManyProcesoInput = {
    id_actividad?: number;
    codigo_actividad?: string | null;
    nombre_actividad?: string | null;
    requiere_georef?: boolean | null;
    requiere_fotografia?: boolean | null;
    plazo_maximo_horas?: number | null;
    criterio_atendido?: string | null;
    impacto_indicador?: boolean | null;
    estado?: string | null;
};
export type actividadUpdateWithoutProcesoInput = {
    codigo_actividad?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nombre_actividad?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    requiere_georef?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    requiere_fotografia?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    plazo_maximo_horas?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    criterio_atendido?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    impacto_indicador?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ordenes_trabajo?: Prisma.orden_trabajoUpdateManyWithoutActividadNestedInput;
};
export type actividadUncheckedUpdateWithoutProcesoInput = {
    id_actividad?: Prisma.IntFieldUpdateOperationsInput | number;
    codigo_actividad?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nombre_actividad?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    requiere_georef?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    requiere_fotografia?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    plazo_maximo_horas?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    criterio_atendido?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    impacto_indicador?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ordenes_trabajo?: Prisma.orden_trabajoUncheckedUpdateManyWithoutActividadNestedInput;
};
export type actividadUncheckedUpdateManyWithoutProcesoInput = {
    id_actividad?: Prisma.IntFieldUpdateOperationsInput | number;
    codigo_actividad?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nombre_actividad?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    requiere_georef?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    requiere_fotografia?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    plazo_maximo_horas?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    criterio_atendido?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    impacto_indicador?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
/**
 * Count Type ActividadCountOutputType
 */
export type ActividadCountOutputType = {
    ordenes_trabajo: number;
};
export type ActividadCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    ordenes_trabajo?: boolean | ActividadCountOutputTypeCountOrdenes_trabajoArgs;
};
/**
 * ActividadCountOutputType without action
 */
export type ActividadCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ActividadCountOutputType
     */
    select?: Prisma.ActividadCountOutputTypeSelect<ExtArgs> | null;
};
/**
 * ActividadCountOutputType without action
 */
export type ActividadCountOutputTypeCountOrdenes_trabajoArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.orden_trabajoWhereInput;
};
export type actividadSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id_actividad?: boolean;
    id_proceso?: boolean;
    codigo_actividad?: boolean;
    nombre_actividad?: boolean;
    requiere_georef?: boolean;
    requiere_fotografia?: boolean;
    plazo_maximo_horas?: boolean;
    criterio_atendido?: boolean;
    impacto_indicador?: boolean;
    estado?: boolean;
    proceso?: boolean | Prisma.actividad$procesoArgs<ExtArgs>;
    ordenes_trabajo?: boolean | Prisma.actividad$ordenes_trabajoArgs<ExtArgs>;
    _count?: boolean | Prisma.ActividadCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["actividad"]>;
export type actividadSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id_actividad?: boolean;
    id_proceso?: boolean;
    codigo_actividad?: boolean;
    nombre_actividad?: boolean;
    requiere_georef?: boolean;
    requiere_fotografia?: boolean;
    plazo_maximo_horas?: boolean;
    criterio_atendido?: boolean;
    impacto_indicador?: boolean;
    estado?: boolean;
    proceso?: boolean | Prisma.actividad$procesoArgs<ExtArgs>;
}, ExtArgs["result"]["actividad"]>;
export type actividadSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id_actividad?: boolean;
    id_proceso?: boolean;
    codigo_actividad?: boolean;
    nombre_actividad?: boolean;
    requiere_georef?: boolean;
    requiere_fotografia?: boolean;
    plazo_maximo_horas?: boolean;
    criterio_atendido?: boolean;
    impacto_indicador?: boolean;
    estado?: boolean;
    proceso?: boolean | Prisma.actividad$procesoArgs<ExtArgs>;
}, ExtArgs["result"]["actividad"]>;
export type actividadSelectScalar = {
    id_actividad?: boolean;
    id_proceso?: boolean;
    codigo_actividad?: boolean;
    nombre_actividad?: boolean;
    requiere_georef?: boolean;
    requiere_fotografia?: boolean;
    plazo_maximo_horas?: boolean;
    criterio_atendido?: boolean;
    impacto_indicador?: boolean;
    estado?: boolean;
};
export type actividadOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id_actividad" | "id_proceso" | "codigo_actividad" | "nombre_actividad" | "requiere_georef" | "requiere_fotografia" | "plazo_maximo_horas" | "criterio_atendido" | "impacto_indicador" | "estado", ExtArgs["result"]["actividad"]>;
export type actividadInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    proceso?: boolean | Prisma.actividad$procesoArgs<ExtArgs>;
    ordenes_trabajo?: boolean | Prisma.actividad$ordenes_trabajoArgs<ExtArgs>;
    _count?: boolean | Prisma.ActividadCountOutputTypeDefaultArgs<ExtArgs>;
};
export type actividadIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    proceso?: boolean | Prisma.actividad$procesoArgs<ExtArgs>;
};
export type actividadIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    proceso?: boolean | Prisma.actividad$procesoArgs<ExtArgs>;
};
export type $actividadPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "actividad";
    objects: {
        proceso: Prisma.$procesoPayload<ExtArgs> | null;
        ordenes_trabajo: Prisma.$orden_trabajoPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id_actividad: number;
        id_proceso: number | null;
        codigo_actividad: string | null;
        nombre_actividad: string | null;
        requiere_georef: boolean | null;
        requiere_fotografia: boolean | null;
        plazo_maximo_horas: number | null;
        criterio_atendido: string | null;
        impacto_indicador: boolean | null;
        estado: string | null;
    }, ExtArgs["result"]["actividad"]>;
    composites: {};
};
export type actividadGetPayload<S extends boolean | null | undefined | actividadDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$actividadPayload, S>;
export type actividadCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<actividadFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: ActividadCountAggregateInputType | true;
};
export interface actividadDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['actividad'];
        meta: {
            name: 'actividad';
        };
    };
    /**
     * Find zero or one Actividad that matches the filter.
     * @param {actividadFindUniqueArgs} args - Arguments to find a Actividad
     * @example
     * // Get one Actividad
     * const actividad = await prisma.actividad.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends actividadFindUniqueArgs>(args: Prisma.SelectSubset<T, actividadFindUniqueArgs<ExtArgs>>): Prisma.Prisma__actividadClient<runtime.Types.Result.GetResult<Prisma.$actividadPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one Actividad that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {actividadFindUniqueOrThrowArgs} args - Arguments to find a Actividad
     * @example
     * // Get one Actividad
     * const actividad = await prisma.actividad.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends actividadFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, actividadFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__actividadClient<runtime.Types.Result.GetResult<Prisma.$actividadPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Actividad that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {actividadFindFirstArgs} args - Arguments to find a Actividad
     * @example
     * // Get one Actividad
     * const actividad = await prisma.actividad.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends actividadFindFirstArgs>(args?: Prisma.SelectSubset<T, actividadFindFirstArgs<ExtArgs>>): Prisma.Prisma__actividadClient<runtime.Types.Result.GetResult<Prisma.$actividadPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Actividad that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {actividadFindFirstOrThrowArgs} args - Arguments to find a Actividad
     * @example
     * // Get one Actividad
     * const actividad = await prisma.actividad.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends actividadFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, actividadFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__actividadClient<runtime.Types.Result.GetResult<Prisma.$actividadPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more Actividads that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {actividadFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Actividads
     * const actividads = await prisma.actividad.findMany()
     *
     * // Get first 10 Actividads
     * const actividads = await prisma.actividad.findMany({ take: 10 })
     *
     * // Only select the `id_actividad`
     * const actividadWithId_actividadOnly = await prisma.actividad.findMany({ select: { id_actividad: true } })
     *
     */
    findMany<T extends actividadFindManyArgs>(args?: Prisma.SelectSubset<T, actividadFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$actividadPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a Actividad.
     * @param {actividadCreateArgs} args - Arguments to create a Actividad.
     * @example
     * // Create one Actividad
     * const Actividad = await prisma.actividad.create({
     *   data: {
     *     // ... data to create a Actividad
     *   }
     * })
     *
     */
    create<T extends actividadCreateArgs>(args: Prisma.SelectSubset<T, actividadCreateArgs<ExtArgs>>): Prisma.Prisma__actividadClient<runtime.Types.Result.GetResult<Prisma.$actividadPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many Actividads.
     * @param {actividadCreateManyArgs} args - Arguments to create many Actividads.
     * @example
     * // Create many Actividads
     * const actividad = await prisma.actividad.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends actividadCreateManyArgs>(args?: Prisma.SelectSubset<T, actividadCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create many Actividads and returns the data saved in the database.
     * @param {actividadCreateManyAndReturnArgs} args - Arguments to create many Actividads.
     * @example
     * // Create many Actividads
     * const actividad = await prisma.actividad.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many Actividads and only return the `id_actividad`
     * const actividadWithId_actividadOnly = await prisma.actividad.createManyAndReturn({
     *   select: { id_actividad: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends actividadCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, actividadCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$actividadPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    /**
     * Delete a Actividad.
     * @param {actividadDeleteArgs} args - Arguments to delete one Actividad.
     * @example
     * // Delete one Actividad
     * const Actividad = await prisma.actividad.delete({
     *   where: {
     *     // ... filter to delete one Actividad
     *   }
     * })
     *
     */
    delete<T extends actividadDeleteArgs>(args: Prisma.SelectSubset<T, actividadDeleteArgs<ExtArgs>>): Prisma.Prisma__actividadClient<runtime.Types.Result.GetResult<Prisma.$actividadPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one Actividad.
     * @param {actividadUpdateArgs} args - Arguments to update one Actividad.
     * @example
     * // Update one Actividad
     * const actividad = await prisma.actividad.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends actividadUpdateArgs>(args: Prisma.SelectSubset<T, actividadUpdateArgs<ExtArgs>>): Prisma.Prisma__actividadClient<runtime.Types.Result.GetResult<Prisma.$actividadPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more Actividads.
     * @param {actividadDeleteManyArgs} args - Arguments to filter Actividads to delete.
     * @example
     * // Delete a few Actividads
     * const { count } = await prisma.actividad.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends actividadDeleteManyArgs>(args?: Prisma.SelectSubset<T, actividadDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Actividads.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {actividadUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Actividads
     * const actividad = await prisma.actividad.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends actividadUpdateManyArgs>(args: Prisma.SelectSubset<T, actividadUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Actividads and returns the data updated in the database.
     * @param {actividadUpdateManyAndReturnArgs} args - Arguments to update many Actividads.
     * @example
     * // Update many Actividads
     * const actividad = await prisma.actividad.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more Actividads and only return the `id_actividad`
     * const actividadWithId_actividadOnly = await prisma.actividad.updateManyAndReturn({
     *   select: { id_actividad: true },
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
    updateManyAndReturn<T extends actividadUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, actividadUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$actividadPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    /**
     * Create or update one Actividad.
     * @param {actividadUpsertArgs} args - Arguments to update or create a Actividad.
     * @example
     * // Update or create a Actividad
     * const actividad = await prisma.actividad.upsert({
     *   create: {
     *     // ... data to create a Actividad
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Actividad we want to update
     *   }
     * })
     */
    upsert<T extends actividadUpsertArgs>(args: Prisma.SelectSubset<T, actividadUpsertArgs<ExtArgs>>): Prisma.Prisma__actividadClient<runtime.Types.Result.GetResult<Prisma.$actividadPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of Actividads.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {actividadCountArgs} args - Arguments to filter Actividads to count.
     * @example
     * // Count the number of Actividads
     * const count = await prisma.actividad.count({
     *   where: {
     *     // ... the filter for the Actividads we want to count
     *   }
     * })
    **/
    count<T extends actividadCountArgs>(args?: Prisma.Subset<T, actividadCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], ActividadCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a Actividad.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ActividadAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends ActividadAggregateArgs>(args: Prisma.Subset<T, ActividadAggregateArgs>): Prisma.PrismaPromise<GetActividadAggregateType<T>>;
    /**
     * Group by Actividad.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {actividadGroupByArgs} args - Group by arguments.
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
    groupBy<T extends actividadGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: actividadGroupByArgs['orderBy'];
    } : {
        orderBy?: actividadGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, actividadGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetActividadGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the actividad model
     */
    readonly fields: actividadFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for actividad.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__actividadClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    proceso<T extends Prisma.actividad$procesoArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.actividad$procesoArgs<ExtArgs>>): Prisma.Prisma__procesoClient<runtime.Types.Result.GetResult<Prisma.$procesoPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    ordenes_trabajo<T extends Prisma.actividad$ordenes_trabajoArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.actividad$ordenes_trabajoArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$orden_trabajoPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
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
 * Fields of the actividad model
 */
export interface actividadFieldRefs {
    readonly id_actividad: Prisma.FieldRef<"actividad", 'Int'>;
    readonly id_proceso: Prisma.FieldRef<"actividad", 'Int'>;
    readonly codigo_actividad: Prisma.FieldRef<"actividad", 'String'>;
    readonly nombre_actividad: Prisma.FieldRef<"actividad", 'String'>;
    readonly requiere_georef: Prisma.FieldRef<"actividad", 'Boolean'>;
    readonly requiere_fotografia: Prisma.FieldRef<"actividad", 'Boolean'>;
    readonly plazo_maximo_horas: Prisma.FieldRef<"actividad", 'Int'>;
    readonly criterio_atendido: Prisma.FieldRef<"actividad", 'String'>;
    readonly impacto_indicador: Prisma.FieldRef<"actividad", 'Boolean'>;
    readonly estado: Prisma.FieldRef<"actividad", 'String'>;
}
/**
 * actividad findUnique
 */
export type actividadFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the actividad
     */
    select?: Prisma.actividadSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the actividad
     */
    omit?: Prisma.actividadOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.actividadInclude<ExtArgs> | null;
    /**
     * Filter, which actividad to fetch.
     */
    where: Prisma.actividadWhereUniqueInput;
};
/**
 * actividad findUniqueOrThrow
 */
export type actividadFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the actividad
     */
    select?: Prisma.actividadSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the actividad
     */
    omit?: Prisma.actividadOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.actividadInclude<ExtArgs> | null;
    /**
     * Filter, which actividad to fetch.
     */
    where: Prisma.actividadWhereUniqueInput;
};
/**
 * actividad findFirst
 */
export type actividadFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the actividad
     */
    select?: Prisma.actividadSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the actividad
     */
    omit?: Prisma.actividadOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.actividadInclude<ExtArgs> | null;
    /**
     * Filter, which actividad to fetch.
     */
    where?: Prisma.actividadWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of actividads to fetch.
     */
    orderBy?: Prisma.actividadOrderByWithRelationInput | Prisma.actividadOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for actividads.
     */
    cursor?: Prisma.actividadWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` actividads from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` actividads.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of actividads.
     */
    distinct?: Prisma.ActividadScalarFieldEnum | Prisma.ActividadScalarFieldEnum[];
};
/**
 * actividad findFirstOrThrow
 */
export type actividadFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the actividad
     */
    select?: Prisma.actividadSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the actividad
     */
    omit?: Prisma.actividadOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.actividadInclude<ExtArgs> | null;
    /**
     * Filter, which actividad to fetch.
     */
    where?: Prisma.actividadWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of actividads to fetch.
     */
    orderBy?: Prisma.actividadOrderByWithRelationInput | Prisma.actividadOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for actividads.
     */
    cursor?: Prisma.actividadWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` actividads from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` actividads.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of actividads.
     */
    distinct?: Prisma.ActividadScalarFieldEnum | Prisma.ActividadScalarFieldEnum[];
};
/**
 * actividad findMany
 */
export type actividadFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the actividad
     */
    select?: Prisma.actividadSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the actividad
     */
    omit?: Prisma.actividadOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.actividadInclude<ExtArgs> | null;
    /**
     * Filter, which actividads to fetch.
     */
    where?: Prisma.actividadWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of actividads to fetch.
     */
    orderBy?: Prisma.actividadOrderByWithRelationInput | Prisma.actividadOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing actividads.
     */
    cursor?: Prisma.actividadWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` actividads from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` actividads.
     */
    skip?: number;
    distinct?: Prisma.ActividadScalarFieldEnum | Prisma.ActividadScalarFieldEnum[];
};
/**
 * actividad create
 */
export type actividadCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the actividad
     */
    select?: Prisma.actividadSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the actividad
     */
    omit?: Prisma.actividadOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.actividadInclude<ExtArgs> | null;
    /**
     * The data needed to create a actividad.
     */
    data?: Prisma.XOR<Prisma.actividadCreateInput, Prisma.actividadUncheckedCreateInput>;
};
/**
 * actividad createMany
 */
export type actividadCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many actividads.
     */
    data: Prisma.actividadCreateManyInput | Prisma.actividadCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * actividad createManyAndReturn
 */
export type actividadCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the actividad
     */
    select?: Prisma.actividadSelectCreateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the actividad
     */
    omit?: Prisma.actividadOmit<ExtArgs> | null;
    /**
     * The data used to create many actividads.
     */
    data: Prisma.actividadCreateManyInput | Prisma.actividadCreateManyInput[];
    skipDuplicates?: boolean;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.actividadIncludeCreateManyAndReturn<ExtArgs> | null;
};
/**
 * actividad update
 */
export type actividadUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the actividad
     */
    select?: Prisma.actividadSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the actividad
     */
    omit?: Prisma.actividadOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.actividadInclude<ExtArgs> | null;
    /**
     * The data needed to update a actividad.
     */
    data: Prisma.XOR<Prisma.actividadUpdateInput, Prisma.actividadUncheckedUpdateInput>;
    /**
     * Choose, which actividad to update.
     */
    where: Prisma.actividadWhereUniqueInput;
};
/**
 * actividad updateMany
 */
export type actividadUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update actividads.
     */
    data: Prisma.XOR<Prisma.actividadUpdateManyMutationInput, Prisma.actividadUncheckedUpdateManyInput>;
    /**
     * Filter which actividads to update
     */
    where?: Prisma.actividadWhereInput;
    /**
     * Limit how many actividads to update.
     */
    limit?: number;
};
/**
 * actividad updateManyAndReturn
 */
export type actividadUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the actividad
     */
    select?: Prisma.actividadSelectUpdateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the actividad
     */
    omit?: Prisma.actividadOmit<ExtArgs> | null;
    /**
     * The data used to update actividads.
     */
    data: Prisma.XOR<Prisma.actividadUpdateManyMutationInput, Prisma.actividadUncheckedUpdateManyInput>;
    /**
     * Filter which actividads to update
     */
    where?: Prisma.actividadWhereInput;
    /**
     * Limit how many actividads to update.
     */
    limit?: number;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.actividadIncludeUpdateManyAndReturn<ExtArgs> | null;
};
/**
 * actividad upsert
 */
export type actividadUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the actividad
     */
    select?: Prisma.actividadSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the actividad
     */
    omit?: Prisma.actividadOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.actividadInclude<ExtArgs> | null;
    /**
     * The filter to search for the actividad to update in case it exists.
     */
    where: Prisma.actividadWhereUniqueInput;
    /**
     * In case the actividad found by the `where` argument doesn't exist, create a new actividad with this data.
     */
    create: Prisma.XOR<Prisma.actividadCreateInput, Prisma.actividadUncheckedCreateInput>;
    /**
     * In case the actividad was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.actividadUpdateInput, Prisma.actividadUncheckedUpdateInput>;
};
/**
 * actividad delete
 */
export type actividadDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the actividad
     */
    select?: Prisma.actividadSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the actividad
     */
    omit?: Prisma.actividadOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.actividadInclude<ExtArgs> | null;
    /**
     * Filter which actividad to delete.
     */
    where: Prisma.actividadWhereUniqueInput;
};
/**
 * actividad deleteMany
 */
export type actividadDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which actividads to delete
     */
    where?: Prisma.actividadWhereInput;
    /**
     * Limit how many actividads to delete.
     */
    limit?: number;
};
/**
 * actividad.proceso
 */
export type actividad$procesoArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the proceso
     */
    select?: Prisma.procesoSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the proceso
     */
    omit?: Prisma.procesoOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.procesoInclude<ExtArgs> | null;
    where?: Prisma.procesoWhereInput;
};
/**
 * actividad.ordenes_trabajo
 */
export type actividad$ordenes_trabajoArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the orden_trabajo
     */
    select?: Prisma.orden_trabajoSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the orden_trabajo
     */
    omit?: Prisma.orden_trabajoOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.orden_trabajoInclude<ExtArgs> | null;
    where?: Prisma.orden_trabajoWhereInput;
    orderBy?: Prisma.orden_trabajoOrderByWithRelationInput | Prisma.orden_trabajoOrderByWithRelationInput[];
    cursor?: Prisma.orden_trabajoWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.Orden_trabajoScalarFieldEnum | Prisma.Orden_trabajoScalarFieldEnum[];
};
/**
 * actividad without action
 */
export type actividadDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the actividad
     */
    select?: Prisma.actividadSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the actividad
     */
    omit?: Prisma.actividadOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.actividadInclude<ExtArgs> | null;
};
export {};
//# sourceMappingURL=actividad.d.ts.map