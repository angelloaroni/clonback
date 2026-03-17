import type * as runtime from "@prisma/client/runtime/library";
import type * as Prisma from "../internal/prismaNamespace.js";
/**
 * Model orden_trabajo
 *
 */
export type orden_trabajoModel = runtime.Types.Result.DefaultSelection<Prisma.$orden_trabajoPayload>;
export type AggregateOrden_trabajo = {
    _count: Orden_trabajoCountAggregateOutputType | null;
    _avg: Orden_trabajoAvgAggregateOutputType | null;
    _sum: Orden_trabajoSumAggregateOutputType | null;
    _min: Orden_trabajoMinAggregateOutputType | null;
    _max: Orden_trabajoMaxAggregateOutputType | null;
};
export type Orden_trabajoAvgAggregateOutputType = {
    id_orden: number | null;
    id_pais: number | null;
    id_eps: number | null;
    id_actividad: number | null;
    id_suministro: number | null;
};
export type Orden_trabajoSumAggregateOutputType = {
    id_orden: number | null;
    id_pais: number | null;
    id_eps: number | null;
    id_actividad: number | null;
    id_suministro: number | null;
};
export type Orden_trabajoMinAggregateOutputType = {
    id_orden: number | null;
    id_pais: number | null;
    id_eps: number | null;
    id_actividad: number | null;
    id_suministro: number | null;
    prioridad: string | null;
    fecha_asignacion: Date | null;
    fecha_programada: Date | null;
    fecha_limite: Date | null;
    estado_orden: string | null;
    canal_origen: string | null;
};
export type Orden_trabajoMaxAggregateOutputType = {
    id_orden: number | null;
    id_pais: number | null;
    id_eps: number | null;
    id_actividad: number | null;
    id_suministro: number | null;
    prioridad: string | null;
    fecha_asignacion: Date | null;
    fecha_programada: Date | null;
    fecha_limite: Date | null;
    estado_orden: string | null;
    canal_origen: string | null;
};
export type Orden_trabajoCountAggregateOutputType = {
    id_orden: number;
    id_pais: number;
    id_eps: number;
    id_actividad: number;
    id_suministro: number;
    prioridad: number;
    fecha_asignacion: number;
    fecha_programada: number;
    fecha_limite: number;
    estado_orden: number;
    canal_origen: number;
    _all: number;
};
export type Orden_trabajoAvgAggregateInputType = {
    id_orden?: true;
    id_pais?: true;
    id_eps?: true;
    id_actividad?: true;
    id_suministro?: true;
};
export type Orden_trabajoSumAggregateInputType = {
    id_orden?: true;
    id_pais?: true;
    id_eps?: true;
    id_actividad?: true;
    id_suministro?: true;
};
export type Orden_trabajoMinAggregateInputType = {
    id_orden?: true;
    id_pais?: true;
    id_eps?: true;
    id_actividad?: true;
    id_suministro?: true;
    prioridad?: true;
    fecha_asignacion?: true;
    fecha_programada?: true;
    fecha_limite?: true;
    estado_orden?: true;
    canal_origen?: true;
};
export type Orden_trabajoMaxAggregateInputType = {
    id_orden?: true;
    id_pais?: true;
    id_eps?: true;
    id_actividad?: true;
    id_suministro?: true;
    prioridad?: true;
    fecha_asignacion?: true;
    fecha_programada?: true;
    fecha_limite?: true;
    estado_orden?: true;
    canal_origen?: true;
};
export type Orden_trabajoCountAggregateInputType = {
    id_orden?: true;
    id_pais?: true;
    id_eps?: true;
    id_actividad?: true;
    id_suministro?: true;
    prioridad?: true;
    fecha_asignacion?: true;
    fecha_programada?: true;
    fecha_limite?: true;
    estado_orden?: true;
    canal_origen?: true;
    _all?: true;
};
export type Orden_trabajoAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which orden_trabajo to aggregate.
     */
    where?: Prisma.orden_trabajoWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of orden_trabajos to fetch.
     */
    orderBy?: Prisma.orden_trabajoOrderByWithRelationInput | Prisma.orden_trabajoOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.orden_trabajoWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` orden_trabajos from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` orden_trabajos.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned orden_trabajos
    **/
    _count?: true | Orden_trabajoCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
    **/
    _avg?: Orden_trabajoAvgAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
    **/
    _sum?: Orden_trabajoSumAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: Orden_trabajoMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: Orden_trabajoMaxAggregateInputType;
};
export type GetOrden_trabajoAggregateType<T extends Orden_trabajoAggregateArgs> = {
    [P in keyof T & keyof AggregateOrden_trabajo]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateOrden_trabajo[P]> : Prisma.GetScalarType<T[P], AggregateOrden_trabajo[P]>;
};
export type orden_trabajoGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.orden_trabajoWhereInput;
    orderBy?: Prisma.orden_trabajoOrderByWithAggregationInput | Prisma.orden_trabajoOrderByWithAggregationInput[];
    by: Prisma.Orden_trabajoScalarFieldEnum[] | Prisma.Orden_trabajoScalarFieldEnum;
    having?: Prisma.orden_trabajoScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: Orden_trabajoCountAggregateInputType | true;
    _avg?: Orden_trabajoAvgAggregateInputType;
    _sum?: Orden_trabajoSumAggregateInputType;
    _min?: Orden_trabajoMinAggregateInputType;
    _max?: Orden_trabajoMaxAggregateInputType;
};
export type Orden_trabajoGroupByOutputType = {
    id_orden: number;
    id_pais: number | null;
    id_eps: number | null;
    id_actividad: number | null;
    id_suministro: number | null;
    prioridad: string | null;
    fecha_asignacion: Date | null;
    fecha_programada: Date | null;
    fecha_limite: Date | null;
    estado_orden: string | null;
    canal_origen: string | null;
    _count: Orden_trabajoCountAggregateOutputType | null;
    _avg: Orden_trabajoAvgAggregateOutputType | null;
    _sum: Orden_trabajoSumAggregateOutputType | null;
    _min: Orden_trabajoMinAggregateOutputType | null;
    _max: Orden_trabajoMaxAggregateOutputType | null;
};
type GetOrden_trabajoGroupByPayload<T extends orden_trabajoGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<Orden_trabajoGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof Orden_trabajoGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], Orden_trabajoGroupByOutputType[P]> : Prisma.GetScalarType<T[P], Orden_trabajoGroupByOutputType[P]>;
}>>;
export type orden_trabajoWhereInput = {
    AND?: Prisma.orden_trabajoWhereInput | Prisma.orden_trabajoWhereInput[];
    OR?: Prisma.orden_trabajoWhereInput[];
    NOT?: Prisma.orden_trabajoWhereInput | Prisma.orden_trabajoWhereInput[];
    id_orden?: Prisma.IntFilter<"orden_trabajo"> | number;
    id_pais?: Prisma.IntNullableFilter<"orden_trabajo"> | number | null;
    id_eps?: Prisma.IntNullableFilter<"orden_trabajo"> | number | null;
    id_actividad?: Prisma.IntNullableFilter<"orden_trabajo"> | number | null;
    id_suministro?: Prisma.IntNullableFilter<"orden_trabajo"> | number | null;
    prioridad?: Prisma.StringNullableFilter<"orden_trabajo"> | string | null;
    fecha_asignacion?: Prisma.DateTimeNullableFilter<"orden_trabajo"> | Date | string | null;
    fecha_programada?: Prisma.DateTimeNullableFilter<"orden_trabajo"> | Date | string | null;
    fecha_limite?: Prisma.DateTimeNullableFilter<"orden_trabajo"> | Date | string | null;
    estado_orden?: Prisma.StringNullableFilter<"orden_trabajo"> | string | null;
    canal_origen?: Prisma.StringNullableFilter<"orden_trabajo"> | string | null;
    pais?: Prisma.XOR<Prisma.PaisNullableScalarRelationFilter, Prisma.paisWhereInput> | null;
    eps?: Prisma.XOR<Prisma.EpsNullableScalarRelationFilter, Prisma.epsWhereInput> | null;
    actividad?: Prisma.XOR<Prisma.ActividadNullableScalarRelationFilter, Prisma.actividadWhereInput> | null;
    suministro?: Prisma.XOR<Prisma.SuministroNullableScalarRelationFilter, Prisma.suministroWhereInput> | null;
    ejecuciones?: Prisma.EjecucionListRelationFilter;
};
export type orden_trabajoOrderByWithRelationInput = {
    id_orden?: Prisma.SortOrder;
    id_pais?: Prisma.SortOrderInput | Prisma.SortOrder;
    id_eps?: Prisma.SortOrderInput | Prisma.SortOrder;
    id_actividad?: Prisma.SortOrderInput | Prisma.SortOrder;
    id_suministro?: Prisma.SortOrderInput | Prisma.SortOrder;
    prioridad?: Prisma.SortOrderInput | Prisma.SortOrder;
    fecha_asignacion?: Prisma.SortOrderInput | Prisma.SortOrder;
    fecha_programada?: Prisma.SortOrderInput | Prisma.SortOrder;
    fecha_limite?: Prisma.SortOrderInput | Prisma.SortOrder;
    estado_orden?: Prisma.SortOrderInput | Prisma.SortOrder;
    canal_origen?: Prisma.SortOrderInput | Prisma.SortOrder;
    pais?: Prisma.paisOrderByWithRelationInput;
    eps?: Prisma.epsOrderByWithRelationInput;
    actividad?: Prisma.actividadOrderByWithRelationInput;
    suministro?: Prisma.suministroOrderByWithRelationInput;
    ejecuciones?: Prisma.ejecucionOrderByRelationAggregateInput;
};
export type orden_trabajoWhereUniqueInput = Prisma.AtLeast<{
    id_orden?: number;
    AND?: Prisma.orden_trabajoWhereInput | Prisma.orden_trabajoWhereInput[];
    OR?: Prisma.orden_trabajoWhereInput[];
    NOT?: Prisma.orden_trabajoWhereInput | Prisma.orden_trabajoWhereInput[];
    id_pais?: Prisma.IntNullableFilter<"orden_trabajo"> | number | null;
    id_eps?: Prisma.IntNullableFilter<"orden_trabajo"> | number | null;
    id_actividad?: Prisma.IntNullableFilter<"orden_trabajo"> | number | null;
    id_suministro?: Prisma.IntNullableFilter<"orden_trabajo"> | number | null;
    prioridad?: Prisma.StringNullableFilter<"orden_trabajo"> | string | null;
    fecha_asignacion?: Prisma.DateTimeNullableFilter<"orden_trabajo"> | Date | string | null;
    fecha_programada?: Prisma.DateTimeNullableFilter<"orden_trabajo"> | Date | string | null;
    fecha_limite?: Prisma.DateTimeNullableFilter<"orden_trabajo"> | Date | string | null;
    estado_orden?: Prisma.StringNullableFilter<"orden_trabajo"> | string | null;
    canal_origen?: Prisma.StringNullableFilter<"orden_trabajo"> | string | null;
    pais?: Prisma.XOR<Prisma.PaisNullableScalarRelationFilter, Prisma.paisWhereInput> | null;
    eps?: Prisma.XOR<Prisma.EpsNullableScalarRelationFilter, Prisma.epsWhereInput> | null;
    actividad?: Prisma.XOR<Prisma.ActividadNullableScalarRelationFilter, Prisma.actividadWhereInput> | null;
    suministro?: Prisma.XOR<Prisma.SuministroNullableScalarRelationFilter, Prisma.suministroWhereInput> | null;
    ejecuciones?: Prisma.EjecucionListRelationFilter;
}, "id_orden">;
export type orden_trabajoOrderByWithAggregationInput = {
    id_orden?: Prisma.SortOrder;
    id_pais?: Prisma.SortOrderInput | Prisma.SortOrder;
    id_eps?: Prisma.SortOrderInput | Prisma.SortOrder;
    id_actividad?: Prisma.SortOrderInput | Prisma.SortOrder;
    id_suministro?: Prisma.SortOrderInput | Prisma.SortOrder;
    prioridad?: Prisma.SortOrderInput | Prisma.SortOrder;
    fecha_asignacion?: Prisma.SortOrderInput | Prisma.SortOrder;
    fecha_programada?: Prisma.SortOrderInput | Prisma.SortOrder;
    fecha_limite?: Prisma.SortOrderInput | Prisma.SortOrder;
    estado_orden?: Prisma.SortOrderInput | Prisma.SortOrder;
    canal_origen?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.orden_trabajoCountOrderByAggregateInput;
    _avg?: Prisma.orden_trabajoAvgOrderByAggregateInput;
    _max?: Prisma.orden_trabajoMaxOrderByAggregateInput;
    _min?: Prisma.orden_trabajoMinOrderByAggregateInput;
    _sum?: Prisma.orden_trabajoSumOrderByAggregateInput;
};
export type orden_trabajoScalarWhereWithAggregatesInput = {
    AND?: Prisma.orden_trabajoScalarWhereWithAggregatesInput | Prisma.orden_trabajoScalarWhereWithAggregatesInput[];
    OR?: Prisma.orden_trabajoScalarWhereWithAggregatesInput[];
    NOT?: Prisma.orden_trabajoScalarWhereWithAggregatesInput | Prisma.orden_trabajoScalarWhereWithAggregatesInput[];
    id_orden?: Prisma.IntWithAggregatesFilter<"orden_trabajo"> | number;
    id_pais?: Prisma.IntNullableWithAggregatesFilter<"orden_trabajo"> | number | null;
    id_eps?: Prisma.IntNullableWithAggregatesFilter<"orden_trabajo"> | number | null;
    id_actividad?: Prisma.IntNullableWithAggregatesFilter<"orden_trabajo"> | number | null;
    id_suministro?: Prisma.IntNullableWithAggregatesFilter<"orden_trabajo"> | number | null;
    prioridad?: Prisma.StringNullableWithAggregatesFilter<"orden_trabajo"> | string | null;
    fecha_asignacion?: Prisma.DateTimeNullableWithAggregatesFilter<"orden_trabajo"> | Date | string | null;
    fecha_programada?: Prisma.DateTimeNullableWithAggregatesFilter<"orden_trabajo"> | Date | string | null;
    fecha_limite?: Prisma.DateTimeNullableWithAggregatesFilter<"orden_trabajo"> | Date | string | null;
    estado_orden?: Prisma.StringNullableWithAggregatesFilter<"orden_trabajo"> | string | null;
    canal_origen?: Prisma.StringNullableWithAggregatesFilter<"orden_trabajo"> | string | null;
};
export type orden_trabajoCreateInput = {
    prioridad?: string | null;
    fecha_asignacion?: Date | string | null;
    fecha_programada?: Date | string | null;
    fecha_limite?: Date | string | null;
    estado_orden?: string | null;
    canal_origen?: string | null;
    pais?: Prisma.paisCreateNestedOneWithoutOrdenTrabajosInput;
    eps?: Prisma.epsCreateNestedOneWithoutOrdenTrabajosInput;
    actividad?: Prisma.actividadCreateNestedOneWithoutOrdenes_trabajoInput;
    suministro?: Prisma.suministroCreateNestedOneWithoutOrdenTrabajosInput;
    ejecuciones?: Prisma.ejecucionCreateNestedManyWithoutOrdenInput;
};
export type orden_trabajoUncheckedCreateInput = {
    id_orden?: number;
    id_pais?: number | null;
    id_eps?: number | null;
    id_actividad?: number | null;
    id_suministro?: number | null;
    prioridad?: string | null;
    fecha_asignacion?: Date | string | null;
    fecha_programada?: Date | string | null;
    fecha_limite?: Date | string | null;
    estado_orden?: string | null;
    canal_origen?: string | null;
    ejecuciones?: Prisma.ejecucionUncheckedCreateNestedManyWithoutOrdenInput;
};
export type orden_trabajoUpdateInput = {
    prioridad?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    fecha_asignacion?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fecha_programada?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fecha_limite?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    estado_orden?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    canal_origen?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pais?: Prisma.paisUpdateOneWithoutOrdenTrabajosNestedInput;
    eps?: Prisma.epsUpdateOneWithoutOrdenTrabajosNestedInput;
    actividad?: Prisma.actividadUpdateOneWithoutOrdenes_trabajoNestedInput;
    suministro?: Prisma.suministroUpdateOneWithoutOrdenTrabajosNestedInput;
    ejecuciones?: Prisma.ejecucionUpdateManyWithoutOrdenNestedInput;
};
export type orden_trabajoUncheckedUpdateInput = {
    id_orden?: Prisma.IntFieldUpdateOperationsInput | number;
    id_pais?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_actividad?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_suministro?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    prioridad?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    fecha_asignacion?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fecha_programada?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fecha_limite?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    estado_orden?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    canal_origen?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ejecuciones?: Prisma.ejecucionUncheckedUpdateManyWithoutOrdenNestedInput;
};
export type orden_trabajoCreateManyInput = {
    id_orden?: number;
    id_pais?: number | null;
    id_eps?: number | null;
    id_actividad?: number | null;
    id_suministro?: number | null;
    prioridad?: string | null;
    fecha_asignacion?: Date | string | null;
    fecha_programada?: Date | string | null;
    fecha_limite?: Date | string | null;
    estado_orden?: string | null;
    canal_origen?: string | null;
};
export type orden_trabajoUpdateManyMutationInput = {
    prioridad?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    fecha_asignacion?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fecha_programada?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fecha_limite?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    estado_orden?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    canal_origen?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type orden_trabajoUncheckedUpdateManyInput = {
    id_orden?: Prisma.IntFieldUpdateOperationsInput | number;
    id_pais?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_actividad?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_suministro?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    prioridad?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    fecha_asignacion?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fecha_programada?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fecha_limite?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    estado_orden?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    canal_origen?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type Orden_trabajoListRelationFilter = {
    every?: Prisma.orden_trabajoWhereInput;
    some?: Prisma.orden_trabajoWhereInput;
    none?: Prisma.orden_trabajoWhereInput;
};
export type orden_trabajoOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type orden_trabajoCountOrderByAggregateInput = {
    id_orden?: Prisma.SortOrder;
    id_pais?: Prisma.SortOrder;
    id_eps?: Prisma.SortOrder;
    id_actividad?: Prisma.SortOrder;
    id_suministro?: Prisma.SortOrder;
    prioridad?: Prisma.SortOrder;
    fecha_asignacion?: Prisma.SortOrder;
    fecha_programada?: Prisma.SortOrder;
    fecha_limite?: Prisma.SortOrder;
    estado_orden?: Prisma.SortOrder;
    canal_origen?: Prisma.SortOrder;
};
export type orden_trabajoAvgOrderByAggregateInput = {
    id_orden?: Prisma.SortOrder;
    id_pais?: Prisma.SortOrder;
    id_eps?: Prisma.SortOrder;
    id_actividad?: Prisma.SortOrder;
    id_suministro?: Prisma.SortOrder;
};
export type orden_trabajoMaxOrderByAggregateInput = {
    id_orden?: Prisma.SortOrder;
    id_pais?: Prisma.SortOrder;
    id_eps?: Prisma.SortOrder;
    id_actividad?: Prisma.SortOrder;
    id_suministro?: Prisma.SortOrder;
    prioridad?: Prisma.SortOrder;
    fecha_asignacion?: Prisma.SortOrder;
    fecha_programada?: Prisma.SortOrder;
    fecha_limite?: Prisma.SortOrder;
    estado_orden?: Prisma.SortOrder;
    canal_origen?: Prisma.SortOrder;
};
export type orden_trabajoMinOrderByAggregateInput = {
    id_orden?: Prisma.SortOrder;
    id_pais?: Prisma.SortOrder;
    id_eps?: Prisma.SortOrder;
    id_actividad?: Prisma.SortOrder;
    id_suministro?: Prisma.SortOrder;
    prioridad?: Prisma.SortOrder;
    fecha_asignacion?: Prisma.SortOrder;
    fecha_programada?: Prisma.SortOrder;
    fecha_limite?: Prisma.SortOrder;
    estado_orden?: Prisma.SortOrder;
    canal_origen?: Prisma.SortOrder;
};
export type orden_trabajoSumOrderByAggregateInput = {
    id_orden?: Prisma.SortOrder;
    id_pais?: Prisma.SortOrder;
    id_eps?: Prisma.SortOrder;
    id_actividad?: Prisma.SortOrder;
    id_suministro?: Prisma.SortOrder;
};
export type Orden_trabajoNullableScalarRelationFilter = {
    is?: Prisma.orden_trabajoWhereInput | null;
    isNot?: Prisma.orden_trabajoWhereInput | null;
};
export type orden_trabajoCreateNestedManyWithoutPaisInput = {
    create?: Prisma.XOR<Prisma.orden_trabajoCreateWithoutPaisInput, Prisma.orden_trabajoUncheckedCreateWithoutPaisInput> | Prisma.orden_trabajoCreateWithoutPaisInput[] | Prisma.orden_trabajoUncheckedCreateWithoutPaisInput[];
    connectOrCreate?: Prisma.orden_trabajoCreateOrConnectWithoutPaisInput | Prisma.orden_trabajoCreateOrConnectWithoutPaisInput[];
    createMany?: Prisma.orden_trabajoCreateManyPaisInputEnvelope;
    connect?: Prisma.orden_trabajoWhereUniqueInput | Prisma.orden_trabajoWhereUniqueInput[];
};
export type orden_trabajoUncheckedCreateNestedManyWithoutPaisInput = {
    create?: Prisma.XOR<Prisma.orden_trabajoCreateWithoutPaisInput, Prisma.orden_trabajoUncheckedCreateWithoutPaisInput> | Prisma.orden_trabajoCreateWithoutPaisInput[] | Prisma.orden_trabajoUncheckedCreateWithoutPaisInput[];
    connectOrCreate?: Prisma.orden_trabajoCreateOrConnectWithoutPaisInput | Prisma.orden_trabajoCreateOrConnectWithoutPaisInput[];
    createMany?: Prisma.orden_trabajoCreateManyPaisInputEnvelope;
    connect?: Prisma.orden_trabajoWhereUniqueInput | Prisma.orden_trabajoWhereUniqueInput[];
};
export type orden_trabajoUpdateManyWithoutPaisNestedInput = {
    create?: Prisma.XOR<Prisma.orden_trabajoCreateWithoutPaisInput, Prisma.orden_trabajoUncheckedCreateWithoutPaisInput> | Prisma.orden_trabajoCreateWithoutPaisInput[] | Prisma.orden_trabajoUncheckedCreateWithoutPaisInput[];
    connectOrCreate?: Prisma.orden_trabajoCreateOrConnectWithoutPaisInput | Prisma.orden_trabajoCreateOrConnectWithoutPaisInput[];
    upsert?: Prisma.orden_trabajoUpsertWithWhereUniqueWithoutPaisInput | Prisma.orden_trabajoUpsertWithWhereUniqueWithoutPaisInput[];
    createMany?: Prisma.orden_trabajoCreateManyPaisInputEnvelope;
    set?: Prisma.orden_trabajoWhereUniqueInput | Prisma.orden_trabajoWhereUniqueInput[];
    disconnect?: Prisma.orden_trabajoWhereUniqueInput | Prisma.orden_trabajoWhereUniqueInput[];
    delete?: Prisma.orden_trabajoWhereUniqueInput | Prisma.orden_trabajoWhereUniqueInput[];
    connect?: Prisma.orden_trabajoWhereUniqueInput | Prisma.orden_trabajoWhereUniqueInput[];
    update?: Prisma.orden_trabajoUpdateWithWhereUniqueWithoutPaisInput | Prisma.orden_trabajoUpdateWithWhereUniqueWithoutPaisInput[];
    updateMany?: Prisma.orden_trabajoUpdateManyWithWhereWithoutPaisInput | Prisma.orden_trabajoUpdateManyWithWhereWithoutPaisInput[];
    deleteMany?: Prisma.orden_trabajoScalarWhereInput | Prisma.orden_trabajoScalarWhereInput[];
};
export type orden_trabajoUncheckedUpdateManyWithoutPaisNestedInput = {
    create?: Prisma.XOR<Prisma.orden_trabajoCreateWithoutPaisInput, Prisma.orden_trabajoUncheckedCreateWithoutPaisInput> | Prisma.orden_trabajoCreateWithoutPaisInput[] | Prisma.orden_trabajoUncheckedCreateWithoutPaisInput[];
    connectOrCreate?: Prisma.orden_trabajoCreateOrConnectWithoutPaisInput | Prisma.orden_trabajoCreateOrConnectWithoutPaisInput[];
    upsert?: Prisma.orden_trabajoUpsertWithWhereUniqueWithoutPaisInput | Prisma.orden_trabajoUpsertWithWhereUniqueWithoutPaisInput[];
    createMany?: Prisma.orden_trabajoCreateManyPaisInputEnvelope;
    set?: Prisma.orden_trabajoWhereUniqueInput | Prisma.orden_trabajoWhereUniqueInput[];
    disconnect?: Prisma.orden_trabajoWhereUniqueInput | Prisma.orden_trabajoWhereUniqueInput[];
    delete?: Prisma.orden_trabajoWhereUniqueInput | Prisma.orden_trabajoWhereUniqueInput[];
    connect?: Prisma.orden_trabajoWhereUniqueInput | Prisma.orden_trabajoWhereUniqueInput[];
    update?: Prisma.orden_trabajoUpdateWithWhereUniqueWithoutPaisInput | Prisma.orden_trabajoUpdateWithWhereUniqueWithoutPaisInput[];
    updateMany?: Prisma.orden_trabajoUpdateManyWithWhereWithoutPaisInput | Prisma.orden_trabajoUpdateManyWithWhereWithoutPaisInput[];
    deleteMany?: Prisma.orden_trabajoScalarWhereInput | Prisma.orden_trabajoScalarWhereInput[];
};
export type orden_trabajoCreateNestedManyWithoutEpsInput = {
    create?: Prisma.XOR<Prisma.orden_trabajoCreateWithoutEpsInput, Prisma.orden_trabajoUncheckedCreateWithoutEpsInput> | Prisma.orden_trabajoCreateWithoutEpsInput[] | Prisma.orden_trabajoUncheckedCreateWithoutEpsInput[];
    connectOrCreate?: Prisma.orden_trabajoCreateOrConnectWithoutEpsInput | Prisma.orden_trabajoCreateOrConnectWithoutEpsInput[];
    createMany?: Prisma.orden_trabajoCreateManyEpsInputEnvelope;
    connect?: Prisma.orden_trabajoWhereUniqueInput | Prisma.orden_trabajoWhereUniqueInput[];
};
export type orden_trabajoUncheckedCreateNestedManyWithoutEpsInput = {
    create?: Prisma.XOR<Prisma.orden_trabajoCreateWithoutEpsInput, Prisma.orden_trabajoUncheckedCreateWithoutEpsInput> | Prisma.orden_trabajoCreateWithoutEpsInput[] | Prisma.orden_trabajoUncheckedCreateWithoutEpsInput[];
    connectOrCreate?: Prisma.orden_trabajoCreateOrConnectWithoutEpsInput | Prisma.orden_trabajoCreateOrConnectWithoutEpsInput[];
    createMany?: Prisma.orden_trabajoCreateManyEpsInputEnvelope;
    connect?: Prisma.orden_trabajoWhereUniqueInput | Prisma.orden_trabajoWhereUniqueInput[];
};
export type orden_trabajoUpdateManyWithoutEpsNestedInput = {
    create?: Prisma.XOR<Prisma.orden_trabajoCreateWithoutEpsInput, Prisma.orden_trabajoUncheckedCreateWithoutEpsInput> | Prisma.orden_trabajoCreateWithoutEpsInput[] | Prisma.orden_trabajoUncheckedCreateWithoutEpsInput[];
    connectOrCreate?: Prisma.orden_trabajoCreateOrConnectWithoutEpsInput | Prisma.orden_trabajoCreateOrConnectWithoutEpsInput[];
    upsert?: Prisma.orden_trabajoUpsertWithWhereUniqueWithoutEpsInput | Prisma.orden_trabajoUpsertWithWhereUniqueWithoutEpsInput[];
    createMany?: Prisma.orden_trabajoCreateManyEpsInputEnvelope;
    set?: Prisma.orden_trabajoWhereUniqueInput | Prisma.orden_trabajoWhereUniqueInput[];
    disconnect?: Prisma.orden_trabajoWhereUniqueInput | Prisma.orden_trabajoWhereUniqueInput[];
    delete?: Prisma.orden_trabajoWhereUniqueInput | Prisma.orden_trabajoWhereUniqueInput[];
    connect?: Prisma.orden_trabajoWhereUniqueInput | Prisma.orden_trabajoWhereUniqueInput[];
    update?: Prisma.orden_trabajoUpdateWithWhereUniqueWithoutEpsInput | Prisma.orden_trabajoUpdateWithWhereUniqueWithoutEpsInput[];
    updateMany?: Prisma.orden_trabajoUpdateManyWithWhereWithoutEpsInput | Prisma.orden_trabajoUpdateManyWithWhereWithoutEpsInput[];
    deleteMany?: Prisma.orden_trabajoScalarWhereInput | Prisma.orden_trabajoScalarWhereInput[];
};
export type orden_trabajoUncheckedUpdateManyWithoutEpsNestedInput = {
    create?: Prisma.XOR<Prisma.orden_trabajoCreateWithoutEpsInput, Prisma.orden_trabajoUncheckedCreateWithoutEpsInput> | Prisma.orden_trabajoCreateWithoutEpsInput[] | Prisma.orden_trabajoUncheckedCreateWithoutEpsInput[];
    connectOrCreate?: Prisma.orden_trabajoCreateOrConnectWithoutEpsInput | Prisma.orden_trabajoCreateOrConnectWithoutEpsInput[];
    upsert?: Prisma.orden_trabajoUpsertWithWhereUniqueWithoutEpsInput | Prisma.orden_trabajoUpsertWithWhereUniqueWithoutEpsInput[];
    createMany?: Prisma.orden_trabajoCreateManyEpsInputEnvelope;
    set?: Prisma.orden_trabajoWhereUniqueInput | Prisma.orden_trabajoWhereUniqueInput[];
    disconnect?: Prisma.orden_trabajoWhereUniqueInput | Prisma.orden_trabajoWhereUniqueInput[];
    delete?: Prisma.orden_trabajoWhereUniqueInput | Prisma.orden_trabajoWhereUniqueInput[];
    connect?: Prisma.orden_trabajoWhereUniqueInput | Prisma.orden_trabajoWhereUniqueInput[];
    update?: Prisma.orden_trabajoUpdateWithWhereUniqueWithoutEpsInput | Prisma.orden_trabajoUpdateWithWhereUniqueWithoutEpsInput[];
    updateMany?: Prisma.orden_trabajoUpdateManyWithWhereWithoutEpsInput | Prisma.orden_trabajoUpdateManyWithWhereWithoutEpsInput[];
    deleteMany?: Prisma.orden_trabajoScalarWhereInput | Prisma.orden_trabajoScalarWhereInput[];
};
export type orden_trabajoCreateNestedManyWithoutSuministroInput = {
    create?: Prisma.XOR<Prisma.orden_trabajoCreateWithoutSuministroInput, Prisma.orden_trabajoUncheckedCreateWithoutSuministroInput> | Prisma.orden_trabajoCreateWithoutSuministroInput[] | Prisma.orden_trabajoUncheckedCreateWithoutSuministroInput[];
    connectOrCreate?: Prisma.orden_trabajoCreateOrConnectWithoutSuministroInput | Prisma.orden_trabajoCreateOrConnectWithoutSuministroInput[];
    createMany?: Prisma.orden_trabajoCreateManySuministroInputEnvelope;
    connect?: Prisma.orden_trabajoWhereUniqueInput | Prisma.orden_trabajoWhereUniqueInput[];
};
export type orden_trabajoUncheckedCreateNestedManyWithoutSuministroInput = {
    create?: Prisma.XOR<Prisma.orden_trabajoCreateWithoutSuministroInput, Prisma.orden_trabajoUncheckedCreateWithoutSuministroInput> | Prisma.orden_trabajoCreateWithoutSuministroInput[] | Prisma.orden_trabajoUncheckedCreateWithoutSuministroInput[];
    connectOrCreate?: Prisma.orden_trabajoCreateOrConnectWithoutSuministroInput | Prisma.orden_trabajoCreateOrConnectWithoutSuministroInput[];
    createMany?: Prisma.orden_trabajoCreateManySuministroInputEnvelope;
    connect?: Prisma.orden_trabajoWhereUniqueInput | Prisma.orden_trabajoWhereUniqueInput[];
};
export type orden_trabajoUpdateManyWithoutSuministroNestedInput = {
    create?: Prisma.XOR<Prisma.orden_trabajoCreateWithoutSuministroInput, Prisma.orden_trabajoUncheckedCreateWithoutSuministroInput> | Prisma.orden_trabajoCreateWithoutSuministroInput[] | Prisma.orden_trabajoUncheckedCreateWithoutSuministroInput[];
    connectOrCreate?: Prisma.orden_trabajoCreateOrConnectWithoutSuministroInput | Prisma.orden_trabajoCreateOrConnectWithoutSuministroInput[];
    upsert?: Prisma.orden_trabajoUpsertWithWhereUniqueWithoutSuministroInput | Prisma.orden_trabajoUpsertWithWhereUniqueWithoutSuministroInput[];
    createMany?: Prisma.orden_trabajoCreateManySuministroInputEnvelope;
    set?: Prisma.orden_trabajoWhereUniqueInput | Prisma.orden_trabajoWhereUniqueInput[];
    disconnect?: Prisma.orden_trabajoWhereUniqueInput | Prisma.orden_trabajoWhereUniqueInput[];
    delete?: Prisma.orden_trabajoWhereUniqueInput | Prisma.orden_trabajoWhereUniqueInput[];
    connect?: Prisma.orden_trabajoWhereUniqueInput | Prisma.orden_trabajoWhereUniqueInput[];
    update?: Prisma.orden_trabajoUpdateWithWhereUniqueWithoutSuministroInput | Prisma.orden_trabajoUpdateWithWhereUniqueWithoutSuministroInput[];
    updateMany?: Prisma.orden_trabajoUpdateManyWithWhereWithoutSuministroInput | Prisma.orden_trabajoUpdateManyWithWhereWithoutSuministroInput[];
    deleteMany?: Prisma.orden_trabajoScalarWhereInput | Prisma.orden_trabajoScalarWhereInput[];
};
export type orden_trabajoUncheckedUpdateManyWithoutSuministroNestedInput = {
    create?: Prisma.XOR<Prisma.orden_trabajoCreateWithoutSuministroInput, Prisma.orden_trabajoUncheckedCreateWithoutSuministroInput> | Prisma.orden_trabajoCreateWithoutSuministroInput[] | Prisma.orden_trabajoUncheckedCreateWithoutSuministroInput[];
    connectOrCreate?: Prisma.orden_trabajoCreateOrConnectWithoutSuministroInput | Prisma.orden_trabajoCreateOrConnectWithoutSuministroInput[];
    upsert?: Prisma.orden_trabajoUpsertWithWhereUniqueWithoutSuministroInput | Prisma.orden_trabajoUpsertWithWhereUniqueWithoutSuministroInput[];
    createMany?: Prisma.orden_trabajoCreateManySuministroInputEnvelope;
    set?: Prisma.orden_trabajoWhereUniqueInput | Prisma.orden_trabajoWhereUniqueInput[];
    disconnect?: Prisma.orden_trabajoWhereUniqueInput | Prisma.orden_trabajoWhereUniqueInput[];
    delete?: Prisma.orden_trabajoWhereUniqueInput | Prisma.orden_trabajoWhereUniqueInput[];
    connect?: Prisma.orden_trabajoWhereUniqueInput | Prisma.orden_trabajoWhereUniqueInput[];
    update?: Prisma.orden_trabajoUpdateWithWhereUniqueWithoutSuministroInput | Prisma.orden_trabajoUpdateWithWhereUniqueWithoutSuministroInput[];
    updateMany?: Prisma.orden_trabajoUpdateManyWithWhereWithoutSuministroInput | Prisma.orden_trabajoUpdateManyWithWhereWithoutSuministroInput[];
    deleteMany?: Prisma.orden_trabajoScalarWhereInput | Prisma.orden_trabajoScalarWhereInput[];
};
export type orden_trabajoCreateNestedManyWithoutActividadInput = {
    create?: Prisma.XOR<Prisma.orden_trabajoCreateWithoutActividadInput, Prisma.orden_trabajoUncheckedCreateWithoutActividadInput> | Prisma.orden_trabajoCreateWithoutActividadInput[] | Prisma.orden_trabajoUncheckedCreateWithoutActividadInput[];
    connectOrCreate?: Prisma.orden_trabajoCreateOrConnectWithoutActividadInput | Prisma.orden_trabajoCreateOrConnectWithoutActividadInput[];
    createMany?: Prisma.orden_trabajoCreateManyActividadInputEnvelope;
    connect?: Prisma.orden_trabajoWhereUniqueInput | Prisma.orden_trabajoWhereUniqueInput[];
};
export type orden_trabajoUncheckedCreateNestedManyWithoutActividadInput = {
    create?: Prisma.XOR<Prisma.orden_trabajoCreateWithoutActividadInput, Prisma.orden_trabajoUncheckedCreateWithoutActividadInput> | Prisma.orden_trabajoCreateWithoutActividadInput[] | Prisma.orden_trabajoUncheckedCreateWithoutActividadInput[];
    connectOrCreate?: Prisma.orden_trabajoCreateOrConnectWithoutActividadInput | Prisma.orden_trabajoCreateOrConnectWithoutActividadInput[];
    createMany?: Prisma.orden_trabajoCreateManyActividadInputEnvelope;
    connect?: Prisma.orden_trabajoWhereUniqueInput | Prisma.orden_trabajoWhereUniqueInput[];
};
export type orden_trabajoUpdateManyWithoutActividadNestedInput = {
    create?: Prisma.XOR<Prisma.orden_trabajoCreateWithoutActividadInput, Prisma.orden_trabajoUncheckedCreateWithoutActividadInput> | Prisma.orden_trabajoCreateWithoutActividadInput[] | Prisma.orden_trabajoUncheckedCreateWithoutActividadInput[];
    connectOrCreate?: Prisma.orden_trabajoCreateOrConnectWithoutActividadInput | Prisma.orden_trabajoCreateOrConnectWithoutActividadInput[];
    upsert?: Prisma.orden_trabajoUpsertWithWhereUniqueWithoutActividadInput | Prisma.orden_trabajoUpsertWithWhereUniqueWithoutActividadInput[];
    createMany?: Prisma.orden_trabajoCreateManyActividadInputEnvelope;
    set?: Prisma.orden_trabajoWhereUniqueInput | Prisma.orden_trabajoWhereUniqueInput[];
    disconnect?: Prisma.orden_trabajoWhereUniqueInput | Prisma.orden_trabajoWhereUniqueInput[];
    delete?: Prisma.orden_trabajoWhereUniqueInput | Prisma.orden_trabajoWhereUniqueInput[];
    connect?: Prisma.orden_trabajoWhereUniqueInput | Prisma.orden_trabajoWhereUniqueInput[];
    update?: Prisma.orden_trabajoUpdateWithWhereUniqueWithoutActividadInput | Prisma.orden_trabajoUpdateWithWhereUniqueWithoutActividadInput[];
    updateMany?: Prisma.orden_trabajoUpdateManyWithWhereWithoutActividadInput | Prisma.orden_trabajoUpdateManyWithWhereWithoutActividadInput[];
    deleteMany?: Prisma.orden_trabajoScalarWhereInput | Prisma.orden_trabajoScalarWhereInput[];
};
export type orden_trabajoUncheckedUpdateManyWithoutActividadNestedInput = {
    create?: Prisma.XOR<Prisma.orden_trabajoCreateWithoutActividadInput, Prisma.orden_trabajoUncheckedCreateWithoutActividadInput> | Prisma.orden_trabajoCreateWithoutActividadInput[] | Prisma.orden_trabajoUncheckedCreateWithoutActividadInput[];
    connectOrCreate?: Prisma.orden_trabajoCreateOrConnectWithoutActividadInput | Prisma.orden_trabajoCreateOrConnectWithoutActividadInput[];
    upsert?: Prisma.orden_trabajoUpsertWithWhereUniqueWithoutActividadInput | Prisma.orden_trabajoUpsertWithWhereUniqueWithoutActividadInput[];
    createMany?: Prisma.orden_trabajoCreateManyActividadInputEnvelope;
    set?: Prisma.orden_trabajoWhereUniqueInput | Prisma.orden_trabajoWhereUniqueInput[];
    disconnect?: Prisma.orden_trabajoWhereUniqueInput | Prisma.orden_trabajoWhereUniqueInput[];
    delete?: Prisma.orden_trabajoWhereUniqueInput | Prisma.orden_trabajoWhereUniqueInput[];
    connect?: Prisma.orden_trabajoWhereUniqueInput | Prisma.orden_trabajoWhereUniqueInput[];
    update?: Prisma.orden_trabajoUpdateWithWhereUniqueWithoutActividadInput | Prisma.orden_trabajoUpdateWithWhereUniqueWithoutActividadInput[];
    updateMany?: Prisma.orden_trabajoUpdateManyWithWhereWithoutActividadInput | Prisma.orden_trabajoUpdateManyWithWhereWithoutActividadInput[];
    deleteMany?: Prisma.orden_trabajoScalarWhereInput | Prisma.orden_trabajoScalarWhereInput[];
};
export type orden_trabajoCreateNestedOneWithoutEjecucionesInput = {
    create?: Prisma.XOR<Prisma.orden_trabajoCreateWithoutEjecucionesInput, Prisma.orden_trabajoUncheckedCreateWithoutEjecucionesInput>;
    connectOrCreate?: Prisma.orden_trabajoCreateOrConnectWithoutEjecucionesInput;
    connect?: Prisma.orden_trabajoWhereUniqueInput;
};
export type orden_trabajoUpdateOneWithoutEjecucionesNestedInput = {
    create?: Prisma.XOR<Prisma.orden_trabajoCreateWithoutEjecucionesInput, Prisma.orden_trabajoUncheckedCreateWithoutEjecucionesInput>;
    connectOrCreate?: Prisma.orden_trabajoCreateOrConnectWithoutEjecucionesInput;
    upsert?: Prisma.orden_trabajoUpsertWithoutEjecucionesInput;
    disconnect?: Prisma.orden_trabajoWhereInput | boolean;
    delete?: Prisma.orden_trabajoWhereInput | boolean;
    connect?: Prisma.orden_trabajoWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.orden_trabajoUpdateToOneWithWhereWithoutEjecucionesInput, Prisma.orden_trabajoUpdateWithoutEjecucionesInput>, Prisma.orden_trabajoUncheckedUpdateWithoutEjecucionesInput>;
};
export type orden_trabajoCreateWithoutPaisInput = {
    prioridad?: string | null;
    fecha_asignacion?: Date | string | null;
    fecha_programada?: Date | string | null;
    fecha_limite?: Date | string | null;
    estado_orden?: string | null;
    canal_origen?: string | null;
    eps?: Prisma.epsCreateNestedOneWithoutOrdenTrabajosInput;
    actividad?: Prisma.actividadCreateNestedOneWithoutOrdenes_trabajoInput;
    suministro?: Prisma.suministroCreateNestedOneWithoutOrdenTrabajosInput;
    ejecuciones?: Prisma.ejecucionCreateNestedManyWithoutOrdenInput;
};
export type orden_trabajoUncheckedCreateWithoutPaisInput = {
    id_orden?: number;
    id_eps?: number | null;
    id_actividad?: number | null;
    id_suministro?: number | null;
    prioridad?: string | null;
    fecha_asignacion?: Date | string | null;
    fecha_programada?: Date | string | null;
    fecha_limite?: Date | string | null;
    estado_orden?: string | null;
    canal_origen?: string | null;
    ejecuciones?: Prisma.ejecucionUncheckedCreateNestedManyWithoutOrdenInput;
};
export type orden_trabajoCreateOrConnectWithoutPaisInput = {
    where: Prisma.orden_trabajoWhereUniqueInput;
    create: Prisma.XOR<Prisma.orden_trabajoCreateWithoutPaisInput, Prisma.orden_trabajoUncheckedCreateWithoutPaisInput>;
};
export type orden_trabajoCreateManyPaisInputEnvelope = {
    data: Prisma.orden_trabajoCreateManyPaisInput | Prisma.orden_trabajoCreateManyPaisInput[];
    skipDuplicates?: boolean;
};
export type orden_trabajoUpsertWithWhereUniqueWithoutPaisInput = {
    where: Prisma.orden_trabajoWhereUniqueInput;
    update: Prisma.XOR<Prisma.orden_trabajoUpdateWithoutPaisInput, Prisma.orden_trabajoUncheckedUpdateWithoutPaisInput>;
    create: Prisma.XOR<Prisma.orden_trabajoCreateWithoutPaisInput, Prisma.orden_trabajoUncheckedCreateWithoutPaisInput>;
};
export type orden_trabajoUpdateWithWhereUniqueWithoutPaisInput = {
    where: Prisma.orden_trabajoWhereUniqueInput;
    data: Prisma.XOR<Prisma.orden_trabajoUpdateWithoutPaisInput, Prisma.orden_trabajoUncheckedUpdateWithoutPaisInput>;
};
export type orden_trabajoUpdateManyWithWhereWithoutPaisInput = {
    where: Prisma.orden_trabajoScalarWhereInput;
    data: Prisma.XOR<Prisma.orden_trabajoUpdateManyMutationInput, Prisma.orden_trabajoUncheckedUpdateManyWithoutPaisInput>;
};
export type orden_trabajoScalarWhereInput = {
    AND?: Prisma.orden_trabajoScalarWhereInput | Prisma.orden_trabajoScalarWhereInput[];
    OR?: Prisma.orden_trabajoScalarWhereInput[];
    NOT?: Prisma.orden_trabajoScalarWhereInput | Prisma.orden_trabajoScalarWhereInput[];
    id_orden?: Prisma.IntFilter<"orden_trabajo"> | number;
    id_pais?: Prisma.IntNullableFilter<"orden_trabajo"> | number | null;
    id_eps?: Prisma.IntNullableFilter<"orden_trabajo"> | number | null;
    id_actividad?: Prisma.IntNullableFilter<"orden_trabajo"> | number | null;
    id_suministro?: Prisma.IntNullableFilter<"orden_trabajo"> | number | null;
    prioridad?: Prisma.StringNullableFilter<"orden_trabajo"> | string | null;
    fecha_asignacion?: Prisma.DateTimeNullableFilter<"orden_trabajo"> | Date | string | null;
    fecha_programada?: Prisma.DateTimeNullableFilter<"orden_trabajo"> | Date | string | null;
    fecha_limite?: Prisma.DateTimeNullableFilter<"orden_trabajo"> | Date | string | null;
    estado_orden?: Prisma.StringNullableFilter<"orden_trabajo"> | string | null;
    canal_origen?: Prisma.StringNullableFilter<"orden_trabajo"> | string | null;
};
export type orden_trabajoCreateWithoutEpsInput = {
    prioridad?: string | null;
    fecha_asignacion?: Date | string | null;
    fecha_programada?: Date | string | null;
    fecha_limite?: Date | string | null;
    estado_orden?: string | null;
    canal_origen?: string | null;
    pais?: Prisma.paisCreateNestedOneWithoutOrdenTrabajosInput;
    actividad?: Prisma.actividadCreateNestedOneWithoutOrdenes_trabajoInput;
    suministro?: Prisma.suministroCreateNestedOneWithoutOrdenTrabajosInput;
    ejecuciones?: Prisma.ejecucionCreateNestedManyWithoutOrdenInput;
};
export type orden_trabajoUncheckedCreateWithoutEpsInput = {
    id_orden?: number;
    id_pais?: number | null;
    id_actividad?: number | null;
    id_suministro?: number | null;
    prioridad?: string | null;
    fecha_asignacion?: Date | string | null;
    fecha_programada?: Date | string | null;
    fecha_limite?: Date | string | null;
    estado_orden?: string | null;
    canal_origen?: string | null;
    ejecuciones?: Prisma.ejecucionUncheckedCreateNestedManyWithoutOrdenInput;
};
export type orden_trabajoCreateOrConnectWithoutEpsInput = {
    where: Prisma.orden_trabajoWhereUniqueInput;
    create: Prisma.XOR<Prisma.orden_trabajoCreateWithoutEpsInput, Prisma.orden_trabajoUncheckedCreateWithoutEpsInput>;
};
export type orden_trabajoCreateManyEpsInputEnvelope = {
    data: Prisma.orden_trabajoCreateManyEpsInput | Prisma.orden_trabajoCreateManyEpsInput[];
    skipDuplicates?: boolean;
};
export type orden_trabajoUpsertWithWhereUniqueWithoutEpsInput = {
    where: Prisma.orden_trabajoWhereUniqueInput;
    update: Prisma.XOR<Prisma.orden_trabajoUpdateWithoutEpsInput, Prisma.orden_trabajoUncheckedUpdateWithoutEpsInput>;
    create: Prisma.XOR<Prisma.orden_trabajoCreateWithoutEpsInput, Prisma.orden_trabajoUncheckedCreateWithoutEpsInput>;
};
export type orden_trabajoUpdateWithWhereUniqueWithoutEpsInput = {
    where: Prisma.orden_trabajoWhereUniqueInput;
    data: Prisma.XOR<Prisma.orden_trabajoUpdateWithoutEpsInput, Prisma.orden_trabajoUncheckedUpdateWithoutEpsInput>;
};
export type orden_trabajoUpdateManyWithWhereWithoutEpsInput = {
    where: Prisma.orden_trabajoScalarWhereInput;
    data: Prisma.XOR<Prisma.orden_trabajoUpdateManyMutationInput, Prisma.orden_trabajoUncheckedUpdateManyWithoutEpsInput>;
};
export type orden_trabajoCreateWithoutSuministroInput = {
    prioridad?: string | null;
    fecha_asignacion?: Date | string | null;
    fecha_programada?: Date | string | null;
    fecha_limite?: Date | string | null;
    estado_orden?: string | null;
    canal_origen?: string | null;
    pais?: Prisma.paisCreateNestedOneWithoutOrdenTrabajosInput;
    eps?: Prisma.epsCreateNestedOneWithoutOrdenTrabajosInput;
    actividad?: Prisma.actividadCreateNestedOneWithoutOrdenes_trabajoInput;
    ejecuciones?: Prisma.ejecucionCreateNestedManyWithoutOrdenInput;
};
export type orden_trabajoUncheckedCreateWithoutSuministroInput = {
    id_orden?: number;
    id_pais?: number | null;
    id_eps?: number | null;
    id_actividad?: number | null;
    prioridad?: string | null;
    fecha_asignacion?: Date | string | null;
    fecha_programada?: Date | string | null;
    fecha_limite?: Date | string | null;
    estado_orden?: string | null;
    canal_origen?: string | null;
    ejecuciones?: Prisma.ejecucionUncheckedCreateNestedManyWithoutOrdenInput;
};
export type orden_trabajoCreateOrConnectWithoutSuministroInput = {
    where: Prisma.orden_trabajoWhereUniqueInput;
    create: Prisma.XOR<Prisma.orden_trabajoCreateWithoutSuministroInput, Prisma.orden_trabajoUncheckedCreateWithoutSuministroInput>;
};
export type orden_trabajoCreateManySuministroInputEnvelope = {
    data: Prisma.orden_trabajoCreateManySuministroInput | Prisma.orden_trabajoCreateManySuministroInput[];
    skipDuplicates?: boolean;
};
export type orden_trabajoUpsertWithWhereUniqueWithoutSuministroInput = {
    where: Prisma.orden_trabajoWhereUniqueInput;
    update: Prisma.XOR<Prisma.orden_trabajoUpdateWithoutSuministroInput, Prisma.orden_trabajoUncheckedUpdateWithoutSuministroInput>;
    create: Prisma.XOR<Prisma.orden_trabajoCreateWithoutSuministroInput, Prisma.orden_trabajoUncheckedCreateWithoutSuministroInput>;
};
export type orden_trabajoUpdateWithWhereUniqueWithoutSuministroInput = {
    where: Prisma.orden_trabajoWhereUniqueInput;
    data: Prisma.XOR<Prisma.orden_trabajoUpdateWithoutSuministroInput, Prisma.orden_trabajoUncheckedUpdateWithoutSuministroInput>;
};
export type orden_trabajoUpdateManyWithWhereWithoutSuministroInput = {
    where: Prisma.orden_trabajoScalarWhereInput;
    data: Prisma.XOR<Prisma.orden_trabajoUpdateManyMutationInput, Prisma.orden_trabajoUncheckedUpdateManyWithoutSuministroInput>;
};
export type orden_trabajoCreateWithoutActividadInput = {
    prioridad?: string | null;
    fecha_asignacion?: Date | string | null;
    fecha_programada?: Date | string | null;
    fecha_limite?: Date | string | null;
    estado_orden?: string | null;
    canal_origen?: string | null;
    pais?: Prisma.paisCreateNestedOneWithoutOrdenTrabajosInput;
    eps?: Prisma.epsCreateNestedOneWithoutOrdenTrabajosInput;
    suministro?: Prisma.suministroCreateNestedOneWithoutOrdenTrabajosInput;
    ejecuciones?: Prisma.ejecucionCreateNestedManyWithoutOrdenInput;
};
export type orden_trabajoUncheckedCreateWithoutActividadInput = {
    id_orden?: number;
    id_pais?: number | null;
    id_eps?: number | null;
    id_suministro?: number | null;
    prioridad?: string | null;
    fecha_asignacion?: Date | string | null;
    fecha_programada?: Date | string | null;
    fecha_limite?: Date | string | null;
    estado_orden?: string | null;
    canal_origen?: string | null;
    ejecuciones?: Prisma.ejecucionUncheckedCreateNestedManyWithoutOrdenInput;
};
export type orden_trabajoCreateOrConnectWithoutActividadInput = {
    where: Prisma.orden_trabajoWhereUniqueInput;
    create: Prisma.XOR<Prisma.orden_trabajoCreateWithoutActividadInput, Prisma.orden_trabajoUncheckedCreateWithoutActividadInput>;
};
export type orden_trabajoCreateManyActividadInputEnvelope = {
    data: Prisma.orden_trabajoCreateManyActividadInput | Prisma.orden_trabajoCreateManyActividadInput[];
    skipDuplicates?: boolean;
};
export type orden_trabajoUpsertWithWhereUniqueWithoutActividadInput = {
    where: Prisma.orden_trabajoWhereUniqueInput;
    update: Prisma.XOR<Prisma.orden_trabajoUpdateWithoutActividadInput, Prisma.orden_trabajoUncheckedUpdateWithoutActividadInput>;
    create: Prisma.XOR<Prisma.orden_trabajoCreateWithoutActividadInput, Prisma.orden_trabajoUncheckedCreateWithoutActividadInput>;
};
export type orden_trabajoUpdateWithWhereUniqueWithoutActividadInput = {
    where: Prisma.orden_trabajoWhereUniqueInput;
    data: Prisma.XOR<Prisma.orden_trabajoUpdateWithoutActividadInput, Prisma.orden_trabajoUncheckedUpdateWithoutActividadInput>;
};
export type orden_trabajoUpdateManyWithWhereWithoutActividadInput = {
    where: Prisma.orden_trabajoScalarWhereInput;
    data: Prisma.XOR<Prisma.orden_trabajoUpdateManyMutationInput, Prisma.orden_trabajoUncheckedUpdateManyWithoutActividadInput>;
};
export type orden_trabajoCreateWithoutEjecucionesInput = {
    prioridad?: string | null;
    fecha_asignacion?: Date | string | null;
    fecha_programada?: Date | string | null;
    fecha_limite?: Date | string | null;
    estado_orden?: string | null;
    canal_origen?: string | null;
    pais?: Prisma.paisCreateNestedOneWithoutOrdenTrabajosInput;
    eps?: Prisma.epsCreateNestedOneWithoutOrdenTrabajosInput;
    actividad?: Prisma.actividadCreateNestedOneWithoutOrdenes_trabajoInput;
    suministro?: Prisma.suministroCreateNestedOneWithoutOrdenTrabajosInput;
};
export type orden_trabajoUncheckedCreateWithoutEjecucionesInput = {
    id_orden?: number;
    id_pais?: number | null;
    id_eps?: number | null;
    id_actividad?: number | null;
    id_suministro?: number | null;
    prioridad?: string | null;
    fecha_asignacion?: Date | string | null;
    fecha_programada?: Date | string | null;
    fecha_limite?: Date | string | null;
    estado_orden?: string | null;
    canal_origen?: string | null;
};
export type orden_trabajoCreateOrConnectWithoutEjecucionesInput = {
    where: Prisma.orden_trabajoWhereUniqueInput;
    create: Prisma.XOR<Prisma.orden_trabajoCreateWithoutEjecucionesInput, Prisma.orden_trabajoUncheckedCreateWithoutEjecucionesInput>;
};
export type orden_trabajoUpsertWithoutEjecucionesInput = {
    update: Prisma.XOR<Prisma.orden_trabajoUpdateWithoutEjecucionesInput, Prisma.orden_trabajoUncheckedUpdateWithoutEjecucionesInput>;
    create: Prisma.XOR<Prisma.orden_trabajoCreateWithoutEjecucionesInput, Prisma.orden_trabajoUncheckedCreateWithoutEjecucionesInput>;
    where?: Prisma.orden_trabajoWhereInput;
};
export type orden_trabajoUpdateToOneWithWhereWithoutEjecucionesInput = {
    where?: Prisma.orden_trabajoWhereInput;
    data: Prisma.XOR<Prisma.orden_trabajoUpdateWithoutEjecucionesInput, Prisma.orden_trabajoUncheckedUpdateWithoutEjecucionesInput>;
};
export type orden_trabajoUpdateWithoutEjecucionesInput = {
    prioridad?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    fecha_asignacion?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fecha_programada?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fecha_limite?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    estado_orden?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    canal_origen?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pais?: Prisma.paisUpdateOneWithoutOrdenTrabajosNestedInput;
    eps?: Prisma.epsUpdateOneWithoutOrdenTrabajosNestedInput;
    actividad?: Prisma.actividadUpdateOneWithoutOrdenes_trabajoNestedInput;
    suministro?: Prisma.suministroUpdateOneWithoutOrdenTrabajosNestedInput;
};
export type orden_trabajoUncheckedUpdateWithoutEjecucionesInput = {
    id_orden?: Prisma.IntFieldUpdateOperationsInput | number;
    id_pais?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_actividad?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_suministro?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    prioridad?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    fecha_asignacion?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fecha_programada?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fecha_limite?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    estado_orden?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    canal_origen?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type orden_trabajoCreateManyPaisInput = {
    id_orden?: number;
    id_eps?: number | null;
    id_actividad?: number | null;
    id_suministro?: number | null;
    prioridad?: string | null;
    fecha_asignacion?: Date | string | null;
    fecha_programada?: Date | string | null;
    fecha_limite?: Date | string | null;
    estado_orden?: string | null;
    canal_origen?: string | null;
};
export type orden_trabajoUpdateWithoutPaisInput = {
    prioridad?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    fecha_asignacion?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fecha_programada?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fecha_limite?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    estado_orden?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    canal_origen?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    eps?: Prisma.epsUpdateOneWithoutOrdenTrabajosNestedInput;
    actividad?: Prisma.actividadUpdateOneWithoutOrdenes_trabajoNestedInput;
    suministro?: Prisma.suministroUpdateOneWithoutOrdenTrabajosNestedInput;
    ejecuciones?: Prisma.ejecucionUpdateManyWithoutOrdenNestedInput;
};
export type orden_trabajoUncheckedUpdateWithoutPaisInput = {
    id_orden?: Prisma.IntFieldUpdateOperationsInput | number;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_actividad?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_suministro?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    prioridad?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    fecha_asignacion?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fecha_programada?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fecha_limite?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    estado_orden?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    canal_origen?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ejecuciones?: Prisma.ejecucionUncheckedUpdateManyWithoutOrdenNestedInput;
};
export type orden_trabajoUncheckedUpdateManyWithoutPaisInput = {
    id_orden?: Prisma.IntFieldUpdateOperationsInput | number;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_actividad?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_suministro?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    prioridad?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    fecha_asignacion?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fecha_programada?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fecha_limite?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    estado_orden?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    canal_origen?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type orden_trabajoCreateManyEpsInput = {
    id_orden?: number;
    id_pais?: number | null;
    id_actividad?: number | null;
    id_suministro?: number | null;
    prioridad?: string | null;
    fecha_asignacion?: Date | string | null;
    fecha_programada?: Date | string | null;
    fecha_limite?: Date | string | null;
    estado_orden?: string | null;
    canal_origen?: string | null;
};
export type orden_trabajoUpdateWithoutEpsInput = {
    prioridad?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    fecha_asignacion?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fecha_programada?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fecha_limite?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    estado_orden?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    canal_origen?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pais?: Prisma.paisUpdateOneWithoutOrdenTrabajosNestedInput;
    actividad?: Prisma.actividadUpdateOneWithoutOrdenes_trabajoNestedInput;
    suministro?: Prisma.suministroUpdateOneWithoutOrdenTrabajosNestedInput;
    ejecuciones?: Prisma.ejecucionUpdateManyWithoutOrdenNestedInput;
};
export type orden_trabajoUncheckedUpdateWithoutEpsInput = {
    id_orden?: Prisma.IntFieldUpdateOperationsInput | number;
    id_pais?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_actividad?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_suministro?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    prioridad?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    fecha_asignacion?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fecha_programada?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fecha_limite?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    estado_orden?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    canal_origen?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ejecuciones?: Prisma.ejecucionUncheckedUpdateManyWithoutOrdenNestedInput;
};
export type orden_trabajoUncheckedUpdateManyWithoutEpsInput = {
    id_orden?: Prisma.IntFieldUpdateOperationsInput | number;
    id_pais?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_actividad?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_suministro?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    prioridad?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    fecha_asignacion?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fecha_programada?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fecha_limite?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    estado_orden?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    canal_origen?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type orden_trabajoCreateManySuministroInput = {
    id_orden?: number;
    id_pais?: number | null;
    id_eps?: number | null;
    id_actividad?: number | null;
    prioridad?: string | null;
    fecha_asignacion?: Date | string | null;
    fecha_programada?: Date | string | null;
    fecha_limite?: Date | string | null;
    estado_orden?: string | null;
    canal_origen?: string | null;
};
export type orden_trabajoUpdateWithoutSuministroInput = {
    prioridad?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    fecha_asignacion?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fecha_programada?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fecha_limite?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    estado_orden?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    canal_origen?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pais?: Prisma.paisUpdateOneWithoutOrdenTrabajosNestedInput;
    eps?: Prisma.epsUpdateOneWithoutOrdenTrabajosNestedInput;
    actividad?: Prisma.actividadUpdateOneWithoutOrdenes_trabajoNestedInput;
    ejecuciones?: Prisma.ejecucionUpdateManyWithoutOrdenNestedInput;
};
export type orden_trabajoUncheckedUpdateWithoutSuministroInput = {
    id_orden?: Prisma.IntFieldUpdateOperationsInput | number;
    id_pais?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_actividad?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    prioridad?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    fecha_asignacion?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fecha_programada?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fecha_limite?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    estado_orden?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    canal_origen?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ejecuciones?: Prisma.ejecucionUncheckedUpdateManyWithoutOrdenNestedInput;
};
export type orden_trabajoUncheckedUpdateManyWithoutSuministroInput = {
    id_orden?: Prisma.IntFieldUpdateOperationsInput | number;
    id_pais?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_actividad?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    prioridad?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    fecha_asignacion?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fecha_programada?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fecha_limite?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    estado_orden?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    canal_origen?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type orden_trabajoCreateManyActividadInput = {
    id_orden?: number;
    id_pais?: number | null;
    id_eps?: number | null;
    id_suministro?: number | null;
    prioridad?: string | null;
    fecha_asignacion?: Date | string | null;
    fecha_programada?: Date | string | null;
    fecha_limite?: Date | string | null;
    estado_orden?: string | null;
    canal_origen?: string | null;
};
export type orden_trabajoUpdateWithoutActividadInput = {
    prioridad?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    fecha_asignacion?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fecha_programada?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fecha_limite?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    estado_orden?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    canal_origen?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pais?: Prisma.paisUpdateOneWithoutOrdenTrabajosNestedInput;
    eps?: Prisma.epsUpdateOneWithoutOrdenTrabajosNestedInput;
    suministro?: Prisma.suministroUpdateOneWithoutOrdenTrabajosNestedInput;
    ejecuciones?: Prisma.ejecucionUpdateManyWithoutOrdenNestedInput;
};
export type orden_trabajoUncheckedUpdateWithoutActividadInput = {
    id_orden?: Prisma.IntFieldUpdateOperationsInput | number;
    id_pais?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_suministro?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    prioridad?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    fecha_asignacion?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fecha_programada?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fecha_limite?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    estado_orden?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    canal_origen?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ejecuciones?: Prisma.ejecucionUncheckedUpdateManyWithoutOrdenNestedInput;
};
export type orden_trabajoUncheckedUpdateManyWithoutActividadInput = {
    id_orden?: Prisma.IntFieldUpdateOperationsInput | number;
    id_pais?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_suministro?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    prioridad?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    fecha_asignacion?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fecha_programada?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fecha_limite?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    estado_orden?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    canal_origen?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
/**
 * Count Type Orden_trabajoCountOutputType
 */
export type Orden_trabajoCountOutputType = {
    ejecuciones: number;
};
export type Orden_trabajoCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    ejecuciones?: boolean | Orden_trabajoCountOutputTypeCountEjecucionesArgs;
};
/**
 * Orden_trabajoCountOutputType without action
 */
export type Orden_trabajoCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Orden_trabajoCountOutputType
     */
    select?: Prisma.Orden_trabajoCountOutputTypeSelect<ExtArgs> | null;
};
/**
 * Orden_trabajoCountOutputType without action
 */
export type Orden_trabajoCountOutputTypeCountEjecucionesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ejecucionWhereInput;
};
export type orden_trabajoSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id_orden?: boolean;
    id_pais?: boolean;
    id_eps?: boolean;
    id_actividad?: boolean;
    id_suministro?: boolean;
    prioridad?: boolean;
    fecha_asignacion?: boolean;
    fecha_programada?: boolean;
    fecha_limite?: boolean;
    estado_orden?: boolean;
    canal_origen?: boolean;
    pais?: boolean | Prisma.orden_trabajo$paisArgs<ExtArgs>;
    eps?: boolean | Prisma.orden_trabajo$epsArgs<ExtArgs>;
    actividad?: boolean | Prisma.orden_trabajo$actividadArgs<ExtArgs>;
    suministro?: boolean | Prisma.orden_trabajo$suministroArgs<ExtArgs>;
    ejecuciones?: boolean | Prisma.orden_trabajo$ejecucionesArgs<ExtArgs>;
    _count?: boolean | Prisma.Orden_trabajoCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["orden_trabajo"]>;
export type orden_trabajoSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id_orden?: boolean;
    id_pais?: boolean;
    id_eps?: boolean;
    id_actividad?: boolean;
    id_suministro?: boolean;
    prioridad?: boolean;
    fecha_asignacion?: boolean;
    fecha_programada?: boolean;
    fecha_limite?: boolean;
    estado_orden?: boolean;
    canal_origen?: boolean;
    pais?: boolean | Prisma.orden_trabajo$paisArgs<ExtArgs>;
    eps?: boolean | Prisma.orden_trabajo$epsArgs<ExtArgs>;
    actividad?: boolean | Prisma.orden_trabajo$actividadArgs<ExtArgs>;
    suministro?: boolean | Prisma.orden_trabajo$suministroArgs<ExtArgs>;
}, ExtArgs["result"]["orden_trabajo"]>;
export type orden_trabajoSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id_orden?: boolean;
    id_pais?: boolean;
    id_eps?: boolean;
    id_actividad?: boolean;
    id_suministro?: boolean;
    prioridad?: boolean;
    fecha_asignacion?: boolean;
    fecha_programada?: boolean;
    fecha_limite?: boolean;
    estado_orden?: boolean;
    canal_origen?: boolean;
    pais?: boolean | Prisma.orden_trabajo$paisArgs<ExtArgs>;
    eps?: boolean | Prisma.orden_trabajo$epsArgs<ExtArgs>;
    actividad?: boolean | Prisma.orden_trabajo$actividadArgs<ExtArgs>;
    suministro?: boolean | Prisma.orden_trabajo$suministroArgs<ExtArgs>;
}, ExtArgs["result"]["orden_trabajo"]>;
export type orden_trabajoSelectScalar = {
    id_orden?: boolean;
    id_pais?: boolean;
    id_eps?: boolean;
    id_actividad?: boolean;
    id_suministro?: boolean;
    prioridad?: boolean;
    fecha_asignacion?: boolean;
    fecha_programada?: boolean;
    fecha_limite?: boolean;
    estado_orden?: boolean;
    canal_origen?: boolean;
};
export type orden_trabajoOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id_orden" | "id_pais" | "id_eps" | "id_actividad" | "id_suministro" | "prioridad" | "fecha_asignacion" | "fecha_programada" | "fecha_limite" | "estado_orden" | "canal_origen", ExtArgs["result"]["orden_trabajo"]>;
export type orden_trabajoInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    pais?: boolean | Prisma.orden_trabajo$paisArgs<ExtArgs>;
    eps?: boolean | Prisma.orden_trabajo$epsArgs<ExtArgs>;
    actividad?: boolean | Prisma.orden_trabajo$actividadArgs<ExtArgs>;
    suministro?: boolean | Prisma.orden_trabajo$suministroArgs<ExtArgs>;
    ejecuciones?: boolean | Prisma.orden_trabajo$ejecucionesArgs<ExtArgs>;
    _count?: boolean | Prisma.Orden_trabajoCountOutputTypeDefaultArgs<ExtArgs>;
};
export type orden_trabajoIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    pais?: boolean | Prisma.orden_trabajo$paisArgs<ExtArgs>;
    eps?: boolean | Prisma.orden_trabajo$epsArgs<ExtArgs>;
    actividad?: boolean | Prisma.orden_trabajo$actividadArgs<ExtArgs>;
    suministro?: boolean | Prisma.orden_trabajo$suministroArgs<ExtArgs>;
};
export type orden_trabajoIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    pais?: boolean | Prisma.orden_trabajo$paisArgs<ExtArgs>;
    eps?: boolean | Prisma.orden_trabajo$epsArgs<ExtArgs>;
    actividad?: boolean | Prisma.orden_trabajo$actividadArgs<ExtArgs>;
    suministro?: boolean | Prisma.orden_trabajo$suministroArgs<ExtArgs>;
};
export type $orden_trabajoPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "orden_trabajo";
    objects: {
        pais: Prisma.$paisPayload<ExtArgs> | null;
        eps: Prisma.$epsPayload<ExtArgs> | null;
        actividad: Prisma.$actividadPayload<ExtArgs> | null;
        suministro: Prisma.$suministroPayload<ExtArgs> | null;
        ejecuciones: Prisma.$ejecucionPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id_orden: number;
        id_pais: number | null;
        id_eps: number | null;
        id_actividad: number | null;
        id_suministro: number | null;
        prioridad: string | null;
        fecha_asignacion: Date | null;
        fecha_programada: Date | null;
        fecha_limite: Date | null;
        estado_orden: string | null;
        canal_origen: string | null;
    }, ExtArgs["result"]["orden_trabajo"]>;
    composites: {};
};
export type orden_trabajoGetPayload<S extends boolean | null | undefined | orden_trabajoDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$orden_trabajoPayload, S>;
export type orden_trabajoCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<orden_trabajoFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: Orden_trabajoCountAggregateInputType | true;
};
export interface orden_trabajoDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['orden_trabajo'];
        meta: {
            name: 'orden_trabajo';
        };
    };
    /**
     * Find zero or one Orden_trabajo that matches the filter.
     * @param {orden_trabajoFindUniqueArgs} args - Arguments to find a Orden_trabajo
     * @example
     * // Get one Orden_trabajo
     * const orden_trabajo = await prisma.orden_trabajo.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends orden_trabajoFindUniqueArgs>(args: Prisma.SelectSubset<T, orden_trabajoFindUniqueArgs<ExtArgs>>): Prisma.Prisma__orden_trabajoClient<runtime.Types.Result.GetResult<Prisma.$orden_trabajoPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one Orden_trabajo that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {orden_trabajoFindUniqueOrThrowArgs} args - Arguments to find a Orden_trabajo
     * @example
     * // Get one Orden_trabajo
     * const orden_trabajo = await prisma.orden_trabajo.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends orden_trabajoFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, orden_trabajoFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__orden_trabajoClient<runtime.Types.Result.GetResult<Prisma.$orden_trabajoPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Orden_trabajo that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {orden_trabajoFindFirstArgs} args - Arguments to find a Orden_trabajo
     * @example
     * // Get one Orden_trabajo
     * const orden_trabajo = await prisma.orden_trabajo.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends orden_trabajoFindFirstArgs>(args?: Prisma.SelectSubset<T, orden_trabajoFindFirstArgs<ExtArgs>>): Prisma.Prisma__orden_trabajoClient<runtime.Types.Result.GetResult<Prisma.$orden_trabajoPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Orden_trabajo that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {orden_trabajoFindFirstOrThrowArgs} args - Arguments to find a Orden_trabajo
     * @example
     * // Get one Orden_trabajo
     * const orden_trabajo = await prisma.orden_trabajo.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends orden_trabajoFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, orden_trabajoFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__orden_trabajoClient<runtime.Types.Result.GetResult<Prisma.$orden_trabajoPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more Orden_trabajos that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {orden_trabajoFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Orden_trabajos
     * const orden_trabajos = await prisma.orden_trabajo.findMany()
     *
     * // Get first 10 Orden_trabajos
     * const orden_trabajos = await prisma.orden_trabajo.findMany({ take: 10 })
     *
     * // Only select the `id_orden`
     * const orden_trabajoWithId_ordenOnly = await prisma.orden_trabajo.findMany({ select: { id_orden: true } })
     *
     */
    findMany<T extends orden_trabajoFindManyArgs>(args?: Prisma.SelectSubset<T, orden_trabajoFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$orden_trabajoPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a Orden_trabajo.
     * @param {orden_trabajoCreateArgs} args - Arguments to create a Orden_trabajo.
     * @example
     * // Create one Orden_trabajo
     * const Orden_trabajo = await prisma.orden_trabajo.create({
     *   data: {
     *     // ... data to create a Orden_trabajo
     *   }
     * })
     *
     */
    create<T extends orden_trabajoCreateArgs>(args: Prisma.SelectSubset<T, orden_trabajoCreateArgs<ExtArgs>>): Prisma.Prisma__orden_trabajoClient<runtime.Types.Result.GetResult<Prisma.$orden_trabajoPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many Orden_trabajos.
     * @param {orden_trabajoCreateManyArgs} args - Arguments to create many Orden_trabajos.
     * @example
     * // Create many Orden_trabajos
     * const orden_trabajo = await prisma.orden_trabajo.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends orden_trabajoCreateManyArgs>(args?: Prisma.SelectSubset<T, orden_trabajoCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create many Orden_trabajos and returns the data saved in the database.
     * @param {orden_trabajoCreateManyAndReturnArgs} args - Arguments to create many Orden_trabajos.
     * @example
     * // Create many Orden_trabajos
     * const orden_trabajo = await prisma.orden_trabajo.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many Orden_trabajos and only return the `id_orden`
     * const orden_trabajoWithId_ordenOnly = await prisma.orden_trabajo.createManyAndReturn({
     *   select: { id_orden: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends orden_trabajoCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, orden_trabajoCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$orden_trabajoPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    /**
     * Delete a Orden_trabajo.
     * @param {orden_trabajoDeleteArgs} args - Arguments to delete one Orden_trabajo.
     * @example
     * // Delete one Orden_trabajo
     * const Orden_trabajo = await prisma.orden_trabajo.delete({
     *   where: {
     *     // ... filter to delete one Orden_trabajo
     *   }
     * })
     *
     */
    delete<T extends orden_trabajoDeleteArgs>(args: Prisma.SelectSubset<T, orden_trabajoDeleteArgs<ExtArgs>>): Prisma.Prisma__orden_trabajoClient<runtime.Types.Result.GetResult<Prisma.$orden_trabajoPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one Orden_trabajo.
     * @param {orden_trabajoUpdateArgs} args - Arguments to update one Orden_trabajo.
     * @example
     * // Update one Orden_trabajo
     * const orden_trabajo = await prisma.orden_trabajo.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends orden_trabajoUpdateArgs>(args: Prisma.SelectSubset<T, orden_trabajoUpdateArgs<ExtArgs>>): Prisma.Prisma__orden_trabajoClient<runtime.Types.Result.GetResult<Prisma.$orden_trabajoPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more Orden_trabajos.
     * @param {orden_trabajoDeleteManyArgs} args - Arguments to filter Orden_trabajos to delete.
     * @example
     * // Delete a few Orden_trabajos
     * const { count } = await prisma.orden_trabajo.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends orden_trabajoDeleteManyArgs>(args?: Prisma.SelectSubset<T, orden_trabajoDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Orden_trabajos.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {orden_trabajoUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Orden_trabajos
     * const orden_trabajo = await prisma.orden_trabajo.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends orden_trabajoUpdateManyArgs>(args: Prisma.SelectSubset<T, orden_trabajoUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Orden_trabajos and returns the data updated in the database.
     * @param {orden_trabajoUpdateManyAndReturnArgs} args - Arguments to update many Orden_trabajos.
     * @example
     * // Update many Orden_trabajos
     * const orden_trabajo = await prisma.orden_trabajo.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more Orden_trabajos and only return the `id_orden`
     * const orden_trabajoWithId_ordenOnly = await prisma.orden_trabajo.updateManyAndReturn({
     *   select: { id_orden: true },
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
    updateManyAndReturn<T extends orden_trabajoUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, orden_trabajoUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$orden_trabajoPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    /**
     * Create or update one Orden_trabajo.
     * @param {orden_trabajoUpsertArgs} args - Arguments to update or create a Orden_trabajo.
     * @example
     * // Update or create a Orden_trabajo
     * const orden_trabajo = await prisma.orden_trabajo.upsert({
     *   create: {
     *     // ... data to create a Orden_trabajo
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Orden_trabajo we want to update
     *   }
     * })
     */
    upsert<T extends orden_trabajoUpsertArgs>(args: Prisma.SelectSubset<T, orden_trabajoUpsertArgs<ExtArgs>>): Prisma.Prisma__orden_trabajoClient<runtime.Types.Result.GetResult<Prisma.$orden_trabajoPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of Orden_trabajos.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {orden_trabajoCountArgs} args - Arguments to filter Orden_trabajos to count.
     * @example
     * // Count the number of Orden_trabajos
     * const count = await prisma.orden_trabajo.count({
     *   where: {
     *     // ... the filter for the Orden_trabajos we want to count
     *   }
     * })
    **/
    count<T extends orden_trabajoCountArgs>(args?: Prisma.Subset<T, orden_trabajoCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], Orden_trabajoCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a Orden_trabajo.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Orden_trabajoAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends Orden_trabajoAggregateArgs>(args: Prisma.Subset<T, Orden_trabajoAggregateArgs>): Prisma.PrismaPromise<GetOrden_trabajoAggregateType<T>>;
    /**
     * Group by Orden_trabajo.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {orden_trabajoGroupByArgs} args - Group by arguments.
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
    groupBy<T extends orden_trabajoGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: orden_trabajoGroupByArgs['orderBy'];
    } : {
        orderBy?: orden_trabajoGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, orden_trabajoGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetOrden_trabajoGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the orden_trabajo model
     */
    readonly fields: orden_trabajoFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for orden_trabajo.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__orden_trabajoClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    pais<T extends Prisma.orden_trabajo$paisArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.orden_trabajo$paisArgs<ExtArgs>>): Prisma.Prisma__paisClient<runtime.Types.Result.GetResult<Prisma.$paisPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    eps<T extends Prisma.orden_trabajo$epsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.orden_trabajo$epsArgs<ExtArgs>>): Prisma.Prisma__epsClient<runtime.Types.Result.GetResult<Prisma.$epsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    actividad<T extends Prisma.orden_trabajo$actividadArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.orden_trabajo$actividadArgs<ExtArgs>>): Prisma.Prisma__actividadClient<runtime.Types.Result.GetResult<Prisma.$actividadPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    suministro<T extends Prisma.orden_trabajo$suministroArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.orden_trabajo$suministroArgs<ExtArgs>>): Prisma.Prisma__suministroClient<runtime.Types.Result.GetResult<Prisma.$suministroPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    ejecuciones<T extends Prisma.orden_trabajo$ejecucionesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.orden_trabajo$ejecucionesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ejecucionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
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
 * Fields of the orden_trabajo model
 */
export interface orden_trabajoFieldRefs {
    readonly id_orden: Prisma.FieldRef<"orden_trabajo", 'Int'>;
    readonly id_pais: Prisma.FieldRef<"orden_trabajo", 'Int'>;
    readonly id_eps: Prisma.FieldRef<"orden_trabajo", 'Int'>;
    readonly id_actividad: Prisma.FieldRef<"orden_trabajo", 'Int'>;
    readonly id_suministro: Prisma.FieldRef<"orden_trabajo", 'Int'>;
    readonly prioridad: Prisma.FieldRef<"orden_trabajo", 'String'>;
    readonly fecha_asignacion: Prisma.FieldRef<"orden_trabajo", 'DateTime'>;
    readonly fecha_programada: Prisma.FieldRef<"orden_trabajo", 'DateTime'>;
    readonly fecha_limite: Prisma.FieldRef<"orden_trabajo", 'DateTime'>;
    readonly estado_orden: Prisma.FieldRef<"orden_trabajo", 'String'>;
    readonly canal_origen: Prisma.FieldRef<"orden_trabajo", 'String'>;
}
/**
 * orden_trabajo findUnique
 */
export type orden_trabajoFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which orden_trabajo to fetch.
     */
    where: Prisma.orden_trabajoWhereUniqueInput;
};
/**
 * orden_trabajo findUniqueOrThrow
 */
export type orden_trabajoFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which orden_trabajo to fetch.
     */
    where: Prisma.orden_trabajoWhereUniqueInput;
};
/**
 * orden_trabajo findFirst
 */
export type orden_trabajoFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which orden_trabajo to fetch.
     */
    where?: Prisma.orden_trabajoWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of orden_trabajos to fetch.
     */
    orderBy?: Prisma.orden_trabajoOrderByWithRelationInput | Prisma.orden_trabajoOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for orden_trabajos.
     */
    cursor?: Prisma.orden_trabajoWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` orden_trabajos from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` orden_trabajos.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of orden_trabajos.
     */
    distinct?: Prisma.Orden_trabajoScalarFieldEnum | Prisma.Orden_trabajoScalarFieldEnum[];
};
/**
 * orden_trabajo findFirstOrThrow
 */
export type orden_trabajoFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which orden_trabajo to fetch.
     */
    where?: Prisma.orden_trabajoWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of orden_trabajos to fetch.
     */
    orderBy?: Prisma.orden_trabajoOrderByWithRelationInput | Prisma.orden_trabajoOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for orden_trabajos.
     */
    cursor?: Prisma.orden_trabajoWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` orden_trabajos from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` orden_trabajos.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of orden_trabajos.
     */
    distinct?: Prisma.Orden_trabajoScalarFieldEnum | Prisma.Orden_trabajoScalarFieldEnum[];
};
/**
 * orden_trabajo findMany
 */
export type orden_trabajoFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which orden_trabajos to fetch.
     */
    where?: Prisma.orden_trabajoWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of orden_trabajos to fetch.
     */
    orderBy?: Prisma.orden_trabajoOrderByWithRelationInput | Prisma.orden_trabajoOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing orden_trabajos.
     */
    cursor?: Prisma.orden_trabajoWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` orden_trabajos from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` orden_trabajos.
     */
    skip?: number;
    distinct?: Prisma.Orden_trabajoScalarFieldEnum | Prisma.Orden_trabajoScalarFieldEnum[];
};
/**
 * orden_trabajo create
 */
export type orden_trabajoCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to create a orden_trabajo.
     */
    data?: Prisma.XOR<Prisma.orden_trabajoCreateInput, Prisma.orden_trabajoUncheckedCreateInput>;
};
/**
 * orden_trabajo createMany
 */
export type orden_trabajoCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many orden_trabajos.
     */
    data: Prisma.orden_trabajoCreateManyInput | Prisma.orden_trabajoCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * orden_trabajo createManyAndReturn
 */
export type orden_trabajoCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the orden_trabajo
     */
    select?: Prisma.orden_trabajoSelectCreateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the orden_trabajo
     */
    omit?: Prisma.orden_trabajoOmit<ExtArgs> | null;
    /**
     * The data used to create many orden_trabajos.
     */
    data: Prisma.orden_trabajoCreateManyInput | Prisma.orden_trabajoCreateManyInput[];
    skipDuplicates?: boolean;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.orden_trabajoIncludeCreateManyAndReturn<ExtArgs> | null;
};
/**
 * orden_trabajo update
 */
export type orden_trabajoUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to update a orden_trabajo.
     */
    data: Prisma.XOR<Prisma.orden_trabajoUpdateInput, Prisma.orden_trabajoUncheckedUpdateInput>;
    /**
     * Choose, which orden_trabajo to update.
     */
    where: Prisma.orden_trabajoWhereUniqueInput;
};
/**
 * orden_trabajo updateMany
 */
export type orden_trabajoUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update orden_trabajos.
     */
    data: Prisma.XOR<Prisma.orden_trabajoUpdateManyMutationInput, Prisma.orden_trabajoUncheckedUpdateManyInput>;
    /**
     * Filter which orden_trabajos to update
     */
    where?: Prisma.orden_trabajoWhereInput;
    /**
     * Limit how many orden_trabajos to update.
     */
    limit?: number;
};
/**
 * orden_trabajo updateManyAndReturn
 */
export type orden_trabajoUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the orden_trabajo
     */
    select?: Prisma.orden_trabajoSelectUpdateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the orden_trabajo
     */
    omit?: Prisma.orden_trabajoOmit<ExtArgs> | null;
    /**
     * The data used to update orden_trabajos.
     */
    data: Prisma.XOR<Prisma.orden_trabajoUpdateManyMutationInput, Prisma.orden_trabajoUncheckedUpdateManyInput>;
    /**
     * Filter which orden_trabajos to update
     */
    where?: Prisma.orden_trabajoWhereInput;
    /**
     * Limit how many orden_trabajos to update.
     */
    limit?: number;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.orden_trabajoIncludeUpdateManyAndReturn<ExtArgs> | null;
};
/**
 * orden_trabajo upsert
 */
export type orden_trabajoUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The filter to search for the orden_trabajo to update in case it exists.
     */
    where: Prisma.orden_trabajoWhereUniqueInput;
    /**
     * In case the orden_trabajo found by the `where` argument doesn't exist, create a new orden_trabajo with this data.
     */
    create: Prisma.XOR<Prisma.orden_trabajoCreateInput, Prisma.orden_trabajoUncheckedCreateInput>;
    /**
     * In case the orden_trabajo was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.orden_trabajoUpdateInput, Prisma.orden_trabajoUncheckedUpdateInput>;
};
/**
 * orden_trabajo delete
 */
export type orden_trabajoDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter which orden_trabajo to delete.
     */
    where: Prisma.orden_trabajoWhereUniqueInput;
};
/**
 * orden_trabajo deleteMany
 */
export type orden_trabajoDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which orden_trabajos to delete
     */
    where?: Prisma.orden_trabajoWhereInput;
    /**
     * Limit how many orden_trabajos to delete.
     */
    limit?: number;
};
/**
 * orden_trabajo.pais
 */
export type orden_trabajo$paisArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * orden_trabajo.eps
 */
export type orden_trabajo$epsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * orden_trabajo.actividad
 */
export type orden_trabajo$actividadArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    where?: Prisma.actividadWhereInput;
};
/**
 * orden_trabajo.suministro
 */
export type orden_trabajo$suministroArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * orden_trabajo.ejecuciones
 */
export type orden_trabajo$ejecucionesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    orderBy?: Prisma.ejecucionOrderByWithRelationInput | Prisma.ejecucionOrderByWithRelationInput[];
    cursor?: Prisma.ejecucionWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.EjecucionScalarFieldEnum | Prisma.EjecucionScalarFieldEnum[];
};
/**
 * orden_trabajo without action
 */
export type orden_trabajoDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
};
export {};
//# sourceMappingURL=orden_trabajo.d.ts.map