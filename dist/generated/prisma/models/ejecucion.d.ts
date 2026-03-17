import type * as runtime from "@prisma/client/runtime/library";
import type * as Prisma from "../internal/prismaNamespace.js";
/**
 * Model ejecucion
 *
 */
export type ejecucionModel = runtime.Types.Result.DefaultSelection<Prisma.$ejecucionPayload>;
export type AggregateEjecucion = {
    _count: EjecucionCountAggregateOutputType | null;
    _avg: EjecucionAvgAggregateOutputType | null;
    _sum: EjecucionSumAggregateOutputType | null;
    _min: EjecucionMinAggregateOutputType | null;
    _max: EjecucionMaxAggregateOutputType | null;
};
export type EjecucionAvgAggregateOutputType = {
    id_ejecucion: number | null;
    id_orden: number | null;
    id_usuario: number | null;
    lat_ejecucion: runtime.Decimal | null;
    lon_ejecucion: runtime.Decimal | null;
};
export type EjecucionSumAggregateOutputType = {
    id_ejecucion: number | null;
    id_orden: number | null;
    id_usuario: number | null;
    lat_ejecucion: runtime.Decimal | null;
    lon_ejecucion: runtime.Decimal | null;
};
export type EjecucionMinAggregateOutputType = {
    id_ejecucion: number | null;
    id_orden: number | null;
    id_usuario: number | null;
    fecha_inicio: Date | null;
    fecha_fin: Date | null;
    lat_ejecucion: runtime.Decimal | null;
    lon_ejecucion: runtime.Decimal | null;
    resultado: string | null;
    descripcion_trabajo: string | null;
    cumple_plazo: boolean | null;
    requiere_subsanacion: boolean | null;
    estado_validacion: string | null;
};
export type EjecucionMaxAggregateOutputType = {
    id_ejecucion: number | null;
    id_orden: number | null;
    id_usuario: number | null;
    fecha_inicio: Date | null;
    fecha_fin: Date | null;
    lat_ejecucion: runtime.Decimal | null;
    lon_ejecucion: runtime.Decimal | null;
    resultado: string | null;
    descripcion_trabajo: string | null;
    cumple_plazo: boolean | null;
    requiere_subsanacion: boolean | null;
    estado_validacion: string | null;
};
export type EjecucionCountAggregateOutputType = {
    id_ejecucion: number;
    id_orden: number;
    id_usuario: number;
    fecha_inicio: number;
    fecha_fin: number;
    lat_ejecucion: number;
    lon_ejecucion: number;
    resultado: number;
    descripcion_trabajo: number;
    cumple_plazo: number;
    requiere_subsanacion: number;
    estado_validacion: number;
    _all: number;
};
export type EjecucionAvgAggregateInputType = {
    id_ejecucion?: true;
    id_orden?: true;
    id_usuario?: true;
    lat_ejecucion?: true;
    lon_ejecucion?: true;
};
export type EjecucionSumAggregateInputType = {
    id_ejecucion?: true;
    id_orden?: true;
    id_usuario?: true;
    lat_ejecucion?: true;
    lon_ejecucion?: true;
};
export type EjecucionMinAggregateInputType = {
    id_ejecucion?: true;
    id_orden?: true;
    id_usuario?: true;
    fecha_inicio?: true;
    fecha_fin?: true;
    lat_ejecucion?: true;
    lon_ejecucion?: true;
    resultado?: true;
    descripcion_trabajo?: true;
    cumple_plazo?: true;
    requiere_subsanacion?: true;
    estado_validacion?: true;
};
export type EjecucionMaxAggregateInputType = {
    id_ejecucion?: true;
    id_orden?: true;
    id_usuario?: true;
    fecha_inicio?: true;
    fecha_fin?: true;
    lat_ejecucion?: true;
    lon_ejecucion?: true;
    resultado?: true;
    descripcion_trabajo?: true;
    cumple_plazo?: true;
    requiere_subsanacion?: true;
    estado_validacion?: true;
};
export type EjecucionCountAggregateInputType = {
    id_ejecucion?: true;
    id_orden?: true;
    id_usuario?: true;
    fecha_inicio?: true;
    fecha_fin?: true;
    lat_ejecucion?: true;
    lon_ejecucion?: true;
    resultado?: true;
    descripcion_trabajo?: true;
    cumple_plazo?: true;
    requiere_subsanacion?: true;
    estado_validacion?: true;
    _all?: true;
};
export type EjecucionAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which ejecucion to aggregate.
     */
    where?: Prisma.ejecucionWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of ejecucions to fetch.
     */
    orderBy?: Prisma.ejecucionOrderByWithRelationInput | Prisma.ejecucionOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.ejecucionWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` ejecucions from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` ejecucions.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned ejecucions
    **/
    _count?: true | EjecucionCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
    **/
    _avg?: EjecucionAvgAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
    **/
    _sum?: EjecucionSumAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: EjecucionMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: EjecucionMaxAggregateInputType;
};
export type GetEjecucionAggregateType<T extends EjecucionAggregateArgs> = {
    [P in keyof T & keyof AggregateEjecucion]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateEjecucion[P]> : Prisma.GetScalarType<T[P], AggregateEjecucion[P]>;
};
export type ejecucionGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ejecucionWhereInput;
    orderBy?: Prisma.ejecucionOrderByWithAggregationInput | Prisma.ejecucionOrderByWithAggregationInput[];
    by: Prisma.EjecucionScalarFieldEnum[] | Prisma.EjecucionScalarFieldEnum;
    having?: Prisma.ejecucionScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: EjecucionCountAggregateInputType | true;
    _avg?: EjecucionAvgAggregateInputType;
    _sum?: EjecucionSumAggregateInputType;
    _min?: EjecucionMinAggregateInputType;
    _max?: EjecucionMaxAggregateInputType;
};
export type EjecucionGroupByOutputType = {
    id_ejecucion: number;
    id_orden: number | null;
    id_usuario: number | null;
    fecha_inicio: Date | null;
    fecha_fin: Date | null;
    lat_ejecucion: runtime.Decimal | null;
    lon_ejecucion: runtime.Decimal | null;
    resultado: string | null;
    descripcion_trabajo: string | null;
    cumple_plazo: boolean | null;
    requiere_subsanacion: boolean | null;
    estado_validacion: string | null;
    _count: EjecucionCountAggregateOutputType | null;
    _avg: EjecucionAvgAggregateOutputType | null;
    _sum: EjecucionSumAggregateOutputType | null;
    _min: EjecucionMinAggregateOutputType | null;
    _max: EjecucionMaxAggregateOutputType | null;
};
type GetEjecucionGroupByPayload<T extends ejecucionGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<EjecucionGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof EjecucionGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], EjecucionGroupByOutputType[P]> : Prisma.GetScalarType<T[P], EjecucionGroupByOutputType[P]>;
}>>;
export type ejecucionWhereInput = {
    AND?: Prisma.ejecucionWhereInput | Prisma.ejecucionWhereInput[];
    OR?: Prisma.ejecucionWhereInput[];
    NOT?: Prisma.ejecucionWhereInput | Prisma.ejecucionWhereInput[];
    id_ejecucion?: Prisma.IntFilter<"ejecucion"> | number;
    id_orden?: Prisma.IntNullableFilter<"ejecucion"> | number | null;
    id_usuario?: Prisma.IntNullableFilter<"ejecucion"> | number | null;
    fecha_inicio?: Prisma.DateTimeNullableFilter<"ejecucion"> | Date | string | null;
    fecha_fin?: Prisma.DateTimeNullableFilter<"ejecucion"> | Date | string | null;
    lat_ejecucion?: Prisma.DecimalNullableFilter<"ejecucion"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    lon_ejecucion?: Prisma.DecimalNullableFilter<"ejecucion"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    resultado?: Prisma.StringNullableFilter<"ejecucion"> | string | null;
    descripcion_trabajo?: Prisma.StringNullableFilter<"ejecucion"> | string | null;
    cumple_plazo?: Prisma.BoolNullableFilter<"ejecucion"> | boolean | null;
    requiere_subsanacion?: Prisma.BoolNullableFilter<"ejecucion"> | boolean | null;
    estado_validacion?: Prisma.StringNullableFilter<"ejecucion"> | string | null;
    orden?: Prisma.XOR<Prisma.Orden_trabajoNullableScalarRelationFilter, Prisma.orden_trabajoWhereInput> | null;
    evidencias?: Prisma.EvidenciaListRelationFilter;
    ejecucionImpedimentos?: Prisma.Ejecucion_impedimentoListRelationFilter;
    verificacions?: Prisma.VerificacionListRelationFilter;
};
export type ejecucionOrderByWithRelationInput = {
    id_ejecucion?: Prisma.SortOrder;
    id_orden?: Prisma.SortOrderInput | Prisma.SortOrder;
    id_usuario?: Prisma.SortOrderInput | Prisma.SortOrder;
    fecha_inicio?: Prisma.SortOrderInput | Prisma.SortOrder;
    fecha_fin?: Prisma.SortOrderInput | Prisma.SortOrder;
    lat_ejecucion?: Prisma.SortOrderInput | Prisma.SortOrder;
    lon_ejecucion?: Prisma.SortOrderInput | Prisma.SortOrder;
    resultado?: Prisma.SortOrderInput | Prisma.SortOrder;
    descripcion_trabajo?: Prisma.SortOrderInput | Prisma.SortOrder;
    cumple_plazo?: Prisma.SortOrderInput | Prisma.SortOrder;
    requiere_subsanacion?: Prisma.SortOrderInput | Prisma.SortOrder;
    estado_validacion?: Prisma.SortOrderInput | Prisma.SortOrder;
    orden?: Prisma.orden_trabajoOrderByWithRelationInput;
    evidencias?: Prisma.evidenciaOrderByRelationAggregateInput;
    ejecucionImpedimentos?: Prisma.ejecucion_impedimentoOrderByRelationAggregateInput;
    verificacions?: Prisma.verificacionOrderByRelationAggregateInput;
};
export type ejecucionWhereUniqueInput = Prisma.AtLeast<{
    id_ejecucion?: number;
    AND?: Prisma.ejecucionWhereInput | Prisma.ejecucionWhereInput[];
    OR?: Prisma.ejecucionWhereInput[];
    NOT?: Prisma.ejecucionWhereInput | Prisma.ejecucionWhereInput[];
    id_orden?: Prisma.IntNullableFilter<"ejecucion"> | number | null;
    id_usuario?: Prisma.IntNullableFilter<"ejecucion"> | number | null;
    fecha_inicio?: Prisma.DateTimeNullableFilter<"ejecucion"> | Date | string | null;
    fecha_fin?: Prisma.DateTimeNullableFilter<"ejecucion"> | Date | string | null;
    lat_ejecucion?: Prisma.DecimalNullableFilter<"ejecucion"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    lon_ejecucion?: Prisma.DecimalNullableFilter<"ejecucion"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    resultado?: Prisma.StringNullableFilter<"ejecucion"> | string | null;
    descripcion_trabajo?: Prisma.StringNullableFilter<"ejecucion"> | string | null;
    cumple_plazo?: Prisma.BoolNullableFilter<"ejecucion"> | boolean | null;
    requiere_subsanacion?: Prisma.BoolNullableFilter<"ejecucion"> | boolean | null;
    estado_validacion?: Prisma.StringNullableFilter<"ejecucion"> | string | null;
    orden?: Prisma.XOR<Prisma.Orden_trabajoNullableScalarRelationFilter, Prisma.orden_trabajoWhereInput> | null;
    evidencias?: Prisma.EvidenciaListRelationFilter;
    ejecucionImpedimentos?: Prisma.Ejecucion_impedimentoListRelationFilter;
    verificacions?: Prisma.VerificacionListRelationFilter;
}, "id_ejecucion">;
export type ejecucionOrderByWithAggregationInput = {
    id_ejecucion?: Prisma.SortOrder;
    id_orden?: Prisma.SortOrderInput | Prisma.SortOrder;
    id_usuario?: Prisma.SortOrderInput | Prisma.SortOrder;
    fecha_inicio?: Prisma.SortOrderInput | Prisma.SortOrder;
    fecha_fin?: Prisma.SortOrderInput | Prisma.SortOrder;
    lat_ejecucion?: Prisma.SortOrderInput | Prisma.SortOrder;
    lon_ejecucion?: Prisma.SortOrderInput | Prisma.SortOrder;
    resultado?: Prisma.SortOrderInput | Prisma.SortOrder;
    descripcion_trabajo?: Prisma.SortOrderInput | Prisma.SortOrder;
    cumple_plazo?: Prisma.SortOrderInput | Prisma.SortOrder;
    requiere_subsanacion?: Prisma.SortOrderInput | Prisma.SortOrder;
    estado_validacion?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.ejecucionCountOrderByAggregateInput;
    _avg?: Prisma.ejecucionAvgOrderByAggregateInput;
    _max?: Prisma.ejecucionMaxOrderByAggregateInput;
    _min?: Prisma.ejecucionMinOrderByAggregateInput;
    _sum?: Prisma.ejecucionSumOrderByAggregateInput;
};
export type ejecucionScalarWhereWithAggregatesInput = {
    AND?: Prisma.ejecucionScalarWhereWithAggregatesInput | Prisma.ejecucionScalarWhereWithAggregatesInput[];
    OR?: Prisma.ejecucionScalarWhereWithAggregatesInput[];
    NOT?: Prisma.ejecucionScalarWhereWithAggregatesInput | Prisma.ejecucionScalarWhereWithAggregatesInput[];
    id_ejecucion?: Prisma.IntWithAggregatesFilter<"ejecucion"> | number;
    id_orden?: Prisma.IntNullableWithAggregatesFilter<"ejecucion"> | number | null;
    id_usuario?: Prisma.IntNullableWithAggregatesFilter<"ejecucion"> | number | null;
    fecha_inicio?: Prisma.DateTimeNullableWithAggregatesFilter<"ejecucion"> | Date | string | null;
    fecha_fin?: Prisma.DateTimeNullableWithAggregatesFilter<"ejecucion"> | Date | string | null;
    lat_ejecucion?: Prisma.DecimalNullableWithAggregatesFilter<"ejecucion"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    lon_ejecucion?: Prisma.DecimalNullableWithAggregatesFilter<"ejecucion"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    resultado?: Prisma.StringNullableWithAggregatesFilter<"ejecucion"> | string | null;
    descripcion_trabajo?: Prisma.StringNullableWithAggregatesFilter<"ejecucion"> | string | null;
    cumple_plazo?: Prisma.BoolNullableWithAggregatesFilter<"ejecucion"> | boolean | null;
    requiere_subsanacion?: Prisma.BoolNullableWithAggregatesFilter<"ejecucion"> | boolean | null;
    estado_validacion?: Prisma.StringNullableWithAggregatesFilter<"ejecucion"> | string | null;
};
export type ejecucionCreateInput = {
    id_usuario?: number | null;
    fecha_inicio?: Date | string | null;
    fecha_fin?: Date | string | null;
    lat_ejecucion?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    lon_ejecucion?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    resultado?: string | null;
    descripcion_trabajo?: string | null;
    cumple_plazo?: boolean | null;
    requiere_subsanacion?: boolean | null;
    estado_validacion?: string | null;
    orden?: Prisma.orden_trabajoCreateNestedOneWithoutEjecucionesInput;
    evidencias?: Prisma.evidenciaCreateNestedManyWithoutEjecucionInput;
    ejecucionImpedimentos?: Prisma.ejecucion_impedimentoCreateNestedManyWithoutEjecucionInput;
    verificacions?: Prisma.verificacionCreateNestedManyWithoutEjecucionInput;
};
export type ejecucionUncheckedCreateInput = {
    id_ejecucion?: number;
    id_orden?: number | null;
    id_usuario?: number | null;
    fecha_inicio?: Date | string | null;
    fecha_fin?: Date | string | null;
    lat_ejecucion?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    lon_ejecucion?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    resultado?: string | null;
    descripcion_trabajo?: string | null;
    cumple_plazo?: boolean | null;
    requiere_subsanacion?: boolean | null;
    estado_validacion?: string | null;
    evidencias?: Prisma.evidenciaUncheckedCreateNestedManyWithoutEjecucionInput;
    ejecucionImpedimentos?: Prisma.ejecucion_impedimentoUncheckedCreateNestedManyWithoutEjecucionInput;
    verificacions?: Prisma.verificacionUncheckedCreateNestedManyWithoutEjecucionInput;
};
export type ejecucionUpdateInput = {
    id_usuario?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    fecha_inicio?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fecha_fin?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    lat_ejecucion?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    lon_ejecucion?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    resultado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    descripcion_trabajo?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    cumple_plazo?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    requiere_subsanacion?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    estado_validacion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    orden?: Prisma.orden_trabajoUpdateOneWithoutEjecucionesNestedInput;
    evidencias?: Prisma.evidenciaUpdateManyWithoutEjecucionNestedInput;
    ejecucionImpedimentos?: Prisma.ejecucion_impedimentoUpdateManyWithoutEjecucionNestedInput;
    verificacions?: Prisma.verificacionUpdateManyWithoutEjecucionNestedInput;
};
export type ejecucionUncheckedUpdateInput = {
    id_ejecucion?: Prisma.IntFieldUpdateOperationsInput | number;
    id_orden?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_usuario?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    fecha_inicio?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fecha_fin?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    lat_ejecucion?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    lon_ejecucion?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    resultado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    descripcion_trabajo?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    cumple_plazo?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    requiere_subsanacion?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    estado_validacion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    evidencias?: Prisma.evidenciaUncheckedUpdateManyWithoutEjecucionNestedInput;
    ejecucionImpedimentos?: Prisma.ejecucion_impedimentoUncheckedUpdateManyWithoutEjecucionNestedInput;
    verificacions?: Prisma.verificacionUncheckedUpdateManyWithoutEjecucionNestedInput;
};
export type ejecucionCreateManyInput = {
    id_ejecucion?: number;
    id_orden?: number | null;
    id_usuario?: number | null;
    fecha_inicio?: Date | string | null;
    fecha_fin?: Date | string | null;
    lat_ejecucion?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    lon_ejecucion?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    resultado?: string | null;
    descripcion_trabajo?: string | null;
    cumple_plazo?: boolean | null;
    requiere_subsanacion?: boolean | null;
    estado_validacion?: string | null;
};
export type ejecucionUpdateManyMutationInput = {
    id_usuario?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    fecha_inicio?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fecha_fin?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    lat_ejecucion?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    lon_ejecucion?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    resultado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    descripcion_trabajo?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    cumple_plazo?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    requiere_subsanacion?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    estado_validacion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type ejecucionUncheckedUpdateManyInput = {
    id_ejecucion?: Prisma.IntFieldUpdateOperationsInput | number;
    id_orden?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_usuario?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    fecha_inicio?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fecha_fin?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    lat_ejecucion?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    lon_ejecucion?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    resultado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    descripcion_trabajo?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    cumple_plazo?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    requiere_subsanacion?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    estado_validacion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type EjecucionListRelationFilter = {
    every?: Prisma.ejecucionWhereInput;
    some?: Prisma.ejecucionWhereInput;
    none?: Prisma.ejecucionWhereInput;
};
export type ejecucionOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type ejecucionCountOrderByAggregateInput = {
    id_ejecucion?: Prisma.SortOrder;
    id_orden?: Prisma.SortOrder;
    id_usuario?: Prisma.SortOrder;
    fecha_inicio?: Prisma.SortOrder;
    fecha_fin?: Prisma.SortOrder;
    lat_ejecucion?: Prisma.SortOrder;
    lon_ejecucion?: Prisma.SortOrder;
    resultado?: Prisma.SortOrder;
    descripcion_trabajo?: Prisma.SortOrder;
    cumple_plazo?: Prisma.SortOrder;
    requiere_subsanacion?: Prisma.SortOrder;
    estado_validacion?: Prisma.SortOrder;
};
export type ejecucionAvgOrderByAggregateInput = {
    id_ejecucion?: Prisma.SortOrder;
    id_orden?: Prisma.SortOrder;
    id_usuario?: Prisma.SortOrder;
    lat_ejecucion?: Prisma.SortOrder;
    lon_ejecucion?: Prisma.SortOrder;
};
export type ejecucionMaxOrderByAggregateInput = {
    id_ejecucion?: Prisma.SortOrder;
    id_orden?: Prisma.SortOrder;
    id_usuario?: Prisma.SortOrder;
    fecha_inicio?: Prisma.SortOrder;
    fecha_fin?: Prisma.SortOrder;
    lat_ejecucion?: Prisma.SortOrder;
    lon_ejecucion?: Prisma.SortOrder;
    resultado?: Prisma.SortOrder;
    descripcion_trabajo?: Prisma.SortOrder;
    cumple_plazo?: Prisma.SortOrder;
    requiere_subsanacion?: Prisma.SortOrder;
    estado_validacion?: Prisma.SortOrder;
};
export type ejecucionMinOrderByAggregateInput = {
    id_ejecucion?: Prisma.SortOrder;
    id_orden?: Prisma.SortOrder;
    id_usuario?: Prisma.SortOrder;
    fecha_inicio?: Prisma.SortOrder;
    fecha_fin?: Prisma.SortOrder;
    lat_ejecucion?: Prisma.SortOrder;
    lon_ejecucion?: Prisma.SortOrder;
    resultado?: Prisma.SortOrder;
    descripcion_trabajo?: Prisma.SortOrder;
    cumple_plazo?: Prisma.SortOrder;
    requiere_subsanacion?: Prisma.SortOrder;
    estado_validacion?: Prisma.SortOrder;
};
export type ejecucionSumOrderByAggregateInput = {
    id_ejecucion?: Prisma.SortOrder;
    id_orden?: Prisma.SortOrder;
    id_usuario?: Prisma.SortOrder;
    lat_ejecucion?: Prisma.SortOrder;
    lon_ejecucion?: Prisma.SortOrder;
};
export type EjecucionNullableScalarRelationFilter = {
    is?: Prisma.ejecucionWhereInput | null;
    isNot?: Prisma.ejecucionWhereInput | null;
};
export type ejecucionCreateNestedManyWithoutOrdenInput = {
    create?: Prisma.XOR<Prisma.ejecucionCreateWithoutOrdenInput, Prisma.ejecucionUncheckedCreateWithoutOrdenInput> | Prisma.ejecucionCreateWithoutOrdenInput[] | Prisma.ejecucionUncheckedCreateWithoutOrdenInput[];
    connectOrCreate?: Prisma.ejecucionCreateOrConnectWithoutOrdenInput | Prisma.ejecucionCreateOrConnectWithoutOrdenInput[];
    createMany?: Prisma.ejecucionCreateManyOrdenInputEnvelope;
    connect?: Prisma.ejecucionWhereUniqueInput | Prisma.ejecucionWhereUniqueInput[];
};
export type ejecucionUncheckedCreateNestedManyWithoutOrdenInput = {
    create?: Prisma.XOR<Prisma.ejecucionCreateWithoutOrdenInput, Prisma.ejecucionUncheckedCreateWithoutOrdenInput> | Prisma.ejecucionCreateWithoutOrdenInput[] | Prisma.ejecucionUncheckedCreateWithoutOrdenInput[];
    connectOrCreate?: Prisma.ejecucionCreateOrConnectWithoutOrdenInput | Prisma.ejecucionCreateOrConnectWithoutOrdenInput[];
    createMany?: Prisma.ejecucionCreateManyOrdenInputEnvelope;
    connect?: Prisma.ejecucionWhereUniqueInput | Prisma.ejecucionWhereUniqueInput[];
};
export type ejecucionUpdateManyWithoutOrdenNestedInput = {
    create?: Prisma.XOR<Prisma.ejecucionCreateWithoutOrdenInput, Prisma.ejecucionUncheckedCreateWithoutOrdenInput> | Prisma.ejecucionCreateWithoutOrdenInput[] | Prisma.ejecucionUncheckedCreateWithoutOrdenInput[];
    connectOrCreate?: Prisma.ejecucionCreateOrConnectWithoutOrdenInput | Prisma.ejecucionCreateOrConnectWithoutOrdenInput[];
    upsert?: Prisma.ejecucionUpsertWithWhereUniqueWithoutOrdenInput | Prisma.ejecucionUpsertWithWhereUniqueWithoutOrdenInput[];
    createMany?: Prisma.ejecucionCreateManyOrdenInputEnvelope;
    set?: Prisma.ejecucionWhereUniqueInput | Prisma.ejecucionWhereUniqueInput[];
    disconnect?: Prisma.ejecucionWhereUniqueInput | Prisma.ejecucionWhereUniqueInput[];
    delete?: Prisma.ejecucionWhereUniqueInput | Prisma.ejecucionWhereUniqueInput[];
    connect?: Prisma.ejecucionWhereUniqueInput | Prisma.ejecucionWhereUniqueInput[];
    update?: Prisma.ejecucionUpdateWithWhereUniqueWithoutOrdenInput | Prisma.ejecucionUpdateWithWhereUniqueWithoutOrdenInput[];
    updateMany?: Prisma.ejecucionUpdateManyWithWhereWithoutOrdenInput | Prisma.ejecucionUpdateManyWithWhereWithoutOrdenInput[];
    deleteMany?: Prisma.ejecucionScalarWhereInput | Prisma.ejecucionScalarWhereInput[];
};
export type ejecucionUncheckedUpdateManyWithoutOrdenNestedInput = {
    create?: Prisma.XOR<Prisma.ejecucionCreateWithoutOrdenInput, Prisma.ejecucionUncheckedCreateWithoutOrdenInput> | Prisma.ejecucionCreateWithoutOrdenInput[] | Prisma.ejecucionUncheckedCreateWithoutOrdenInput[];
    connectOrCreate?: Prisma.ejecucionCreateOrConnectWithoutOrdenInput | Prisma.ejecucionCreateOrConnectWithoutOrdenInput[];
    upsert?: Prisma.ejecucionUpsertWithWhereUniqueWithoutOrdenInput | Prisma.ejecucionUpsertWithWhereUniqueWithoutOrdenInput[];
    createMany?: Prisma.ejecucionCreateManyOrdenInputEnvelope;
    set?: Prisma.ejecucionWhereUniqueInput | Prisma.ejecucionWhereUniqueInput[];
    disconnect?: Prisma.ejecucionWhereUniqueInput | Prisma.ejecucionWhereUniqueInput[];
    delete?: Prisma.ejecucionWhereUniqueInput | Prisma.ejecucionWhereUniqueInput[];
    connect?: Prisma.ejecucionWhereUniqueInput | Prisma.ejecucionWhereUniqueInput[];
    update?: Prisma.ejecucionUpdateWithWhereUniqueWithoutOrdenInput | Prisma.ejecucionUpdateWithWhereUniqueWithoutOrdenInput[];
    updateMany?: Prisma.ejecucionUpdateManyWithWhereWithoutOrdenInput | Prisma.ejecucionUpdateManyWithWhereWithoutOrdenInput[];
    deleteMany?: Prisma.ejecucionScalarWhereInput | Prisma.ejecucionScalarWhereInput[];
};
export type ejecucionCreateNestedOneWithoutEvidenciasInput = {
    create?: Prisma.XOR<Prisma.ejecucionCreateWithoutEvidenciasInput, Prisma.ejecucionUncheckedCreateWithoutEvidenciasInput>;
    connectOrCreate?: Prisma.ejecucionCreateOrConnectWithoutEvidenciasInput;
    connect?: Prisma.ejecucionWhereUniqueInput;
};
export type ejecucionUpdateOneWithoutEvidenciasNestedInput = {
    create?: Prisma.XOR<Prisma.ejecucionCreateWithoutEvidenciasInput, Prisma.ejecucionUncheckedCreateWithoutEvidenciasInput>;
    connectOrCreate?: Prisma.ejecucionCreateOrConnectWithoutEvidenciasInput;
    upsert?: Prisma.ejecucionUpsertWithoutEvidenciasInput;
    disconnect?: Prisma.ejecucionWhereInput | boolean;
    delete?: Prisma.ejecucionWhereInput | boolean;
    connect?: Prisma.ejecucionWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.ejecucionUpdateToOneWithWhereWithoutEvidenciasInput, Prisma.ejecucionUpdateWithoutEvidenciasInput>, Prisma.ejecucionUncheckedUpdateWithoutEvidenciasInput>;
};
export type ejecucionCreateNestedOneWithoutEjecucionImpedimentosInput = {
    create?: Prisma.XOR<Prisma.ejecucionCreateWithoutEjecucionImpedimentosInput, Prisma.ejecucionUncheckedCreateWithoutEjecucionImpedimentosInput>;
    connectOrCreate?: Prisma.ejecucionCreateOrConnectWithoutEjecucionImpedimentosInput;
    connect?: Prisma.ejecucionWhereUniqueInput;
};
export type ejecucionUpdateOneWithoutEjecucionImpedimentosNestedInput = {
    create?: Prisma.XOR<Prisma.ejecucionCreateWithoutEjecucionImpedimentosInput, Prisma.ejecucionUncheckedCreateWithoutEjecucionImpedimentosInput>;
    connectOrCreate?: Prisma.ejecucionCreateOrConnectWithoutEjecucionImpedimentosInput;
    upsert?: Prisma.ejecucionUpsertWithoutEjecucionImpedimentosInput;
    disconnect?: Prisma.ejecucionWhereInput | boolean;
    delete?: Prisma.ejecucionWhereInput | boolean;
    connect?: Prisma.ejecucionWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.ejecucionUpdateToOneWithWhereWithoutEjecucionImpedimentosInput, Prisma.ejecucionUpdateWithoutEjecucionImpedimentosInput>, Prisma.ejecucionUncheckedUpdateWithoutEjecucionImpedimentosInput>;
};
export type ejecucionCreateNestedOneWithoutVerificacionsInput = {
    create?: Prisma.XOR<Prisma.ejecucionCreateWithoutVerificacionsInput, Prisma.ejecucionUncheckedCreateWithoutVerificacionsInput>;
    connectOrCreate?: Prisma.ejecucionCreateOrConnectWithoutVerificacionsInput;
    connect?: Prisma.ejecucionWhereUniqueInput;
};
export type ejecucionUpdateOneWithoutVerificacionsNestedInput = {
    create?: Prisma.XOR<Prisma.ejecucionCreateWithoutVerificacionsInput, Prisma.ejecucionUncheckedCreateWithoutVerificacionsInput>;
    connectOrCreate?: Prisma.ejecucionCreateOrConnectWithoutVerificacionsInput;
    upsert?: Prisma.ejecucionUpsertWithoutVerificacionsInput;
    disconnect?: Prisma.ejecucionWhereInput | boolean;
    delete?: Prisma.ejecucionWhereInput | boolean;
    connect?: Prisma.ejecucionWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.ejecucionUpdateToOneWithWhereWithoutVerificacionsInput, Prisma.ejecucionUpdateWithoutVerificacionsInput>, Prisma.ejecucionUncheckedUpdateWithoutVerificacionsInput>;
};
export type ejecucionCreateWithoutOrdenInput = {
    id_usuario?: number | null;
    fecha_inicio?: Date | string | null;
    fecha_fin?: Date | string | null;
    lat_ejecucion?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    lon_ejecucion?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    resultado?: string | null;
    descripcion_trabajo?: string | null;
    cumple_plazo?: boolean | null;
    requiere_subsanacion?: boolean | null;
    estado_validacion?: string | null;
    evidencias?: Prisma.evidenciaCreateNestedManyWithoutEjecucionInput;
    ejecucionImpedimentos?: Prisma.ejecucion_impedimentoCreateNestedManyWithoutEjecucionInput;
    verificacions?: Prisma.verificacionCreateNestedManyWithoutEjecucionInput;
};
export type ejecucionUncheckedCreateWithoutOrdenInput = {
    id_ejecucion?: number;
    id_usuario?: number | null;
    fecha_inicio?: Date | string | null;
    fecha_fin?: Date | string | null;
    lat_ejecucion?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    lon_ejecucion?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    resultado?: string | null;
    descripcion_trabajo?: string | null;
    cumple_plazo?: boolean | null;
    requiere_subsanacion?: boolean | null;
    estado_validacion?: string | null;
    evidencias?: Prisma.evidenciaUncheckedCreateNestedManyWithoutEjecucionInput;
    ejecucionImpedimentos?: Prisma.ejecucion_impedimentoUncheckedCreateNestedManyWithoutEjecucionInput;
    verificacions?: Prisma.verificacionUncheckedCreateNestedManyWithoutEjecucionInput;
};
export type ejecucionCreateOrConnectWithoutOrdenInput = {
    where: Prisma.ejecucionWhereUniqueInput;
    create: Prisma.XOR<Prisma.ejecucionCreateWithoutOrdenInput, Prisma.ejecucionUncheckedCreateWithoutOrdenInput>;
};
export type ejecucionCreateManyOrdenInputEnvelope = {
    data: Prisma.ejecucionCreateManyOrdenInput | Prisma.ejecucionCreateManyOrdenInput[];
    skipDuplicates?: boolean;
};
export type ejecucionUpsertWithWhereUniqueWithoutOrdenInput = {
    where: Prisma.ejecucionWhereUniqueInput;
    update: Prisma.XOR<Prisma.ejecucionUpdateWithoutOrdenInput, Prisma.ejecucionUncheckedUpdateWithoutOrdenInput>;
    create: Prisma.XOR<Prisma.ejecucionCreateWithoutOrdenInput, Prisma.ejecucionUncheckedCreateWithoutOrdenInput>;
};
export type ejecucionUpdateWithWhereUniqueWithoutOrdenInput = {
    where: Prisma.ejecucionWhereUniqueInput;
    data: Prisma.XOR<Prisma.ejecucionUpdateWithoutOrdenInput, Prisma.ejecucionUncheckedUpdateWithoutOrdenInput>;
};
export type ejecucionUpdateManyWithWhereWithoutOrdenInput = {
    where: Prisma.ejecucionScalarWhereInput;
    data: Prisma.XOR<Prisma.ejecucionUpdateManyMutationInput, Prisma.ejecucionUncheckedUpdateManyWithoutOrdenInput>;
};
export type ejecucionScalarWhereInput = {
    AND?: Prisma.ejecucionScalarWhereInput | Prisma.ejecucionScalarWhereInput[];
    OR?: Prisma.ejecucionScalarWhereInput[];
    NOT?: Prisma.ejecucionScalarWhereInput | Prisma.ejecucionScalarWhereInput[];
    id_ejecucion?: Prisma.IntFilter<"ejecucion"> | number;
    id_orden?: Prisma.IntNullableFilter<"ejecucion"> | number | null;
    id_usuario?: Prisma.IntNullableFilter<"ejecucion"> | number | null;
    fecha_inicio?: Prisma.DateTimeNullableFilter<"ejecucion"> | Date | string | null;
    fecha_fin?: Prisma.DateTimeNullableFilter<"ejecucion"> | Date | string | null;
    lat_ejecucion?: Prisma.DecimalNullableFilter<"ejecucion"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    lon_ejecucion?: Prisma.DecimalNullableFilter<"ejecucion"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    resultado?: Prisma.StringNullableFilter<"ejecucion"> | string | null;
    descripcion_trabajo?: Prisma.StringNullableFilter<"ejecucion"> | string | null;
    cumple_plazo?: Prisma.BoolNullableFilter<"ejecucion"> | boolean | null;
    requiere_subsanacion?: Prisma.BoolNullableFilter<"ejecucion"> | boolean | null;
    estado_validacion?: Prisma.StringNullableFilter<"ejecucion"> | string | null;
};
export type ejecucionCreateWithoutEvidenciasInput = {
    id_usuario?: number | null;
    fecha_inicio?: Date | string | null;
    fecha_fin?: Date | string | null;
    lat_ejecucion?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    lon_ejecucion?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    resultado?: string | null;
    descripcion_trabajo?: string | null;
    cumple_plazo?: boolean | null;
    requiere_subsanacion?: boolean | null;
    estado_validacion?: string | null;
    orden?: Prisma.orden_trabajoCreateNestedOneWithoutEjecucionesInput;
    ejecucionImpedimentos?: Prisma.ejecucion_impedimentoCreateNestedManyWithoutEjecucionInput;
    verificacions?: Prisma.verificacionCreateNestedManyWithoutEjecucionInput;
};
export type ejecucionUncheckedCreateWithoutEvidenciasInput = {
    id_ejecucion?: number;
    id_orden?: number | null;
    id_usuario?: number | null;
    fecha_inicio?: Date | string | null;
    fecha_fin?: Date | string | null;
    lat_ejecucion?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    lon_ejecucion?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    resultado?: string | null;
    descripcion_trabajo?: string | null;
    cumple_plazo?: boolean | null;
    requiere_subsanacion?: boolean | null;
    estado_validacion?: string | null;
    ejecucionImpedimentos?: Prisma.ejecucion_impedimentoUncheckedCreateNestedManyWithoutEjecucionInput;
    verificacions?: Prisma.verificacionUncheckedCreateNestedManyWithoutEjecucionInput;
};
export type ejecucionCreateOrConnectWithoutEvidenciasInput = {
    where: Prisma.ejecucionWhereUniqueInput;
    create: Prisma.XOR<Prisma.ejecucionCreateWithoutEvidenciasInput, Prisma.ejecucionUncheckedCreateWithoutEvidenciasInput>;
};
export type ejecucionUpsertWithoutEvidenciasInput = {
    update: Prisma.XOR<Prisma.ejecucionUpdateWithoutEvidenciasInput, Prisma.ejecucionUncheckedUpdateWithoutEvidenciasInput>;
    create: Prisma.XOR<Prisma.ejecucionCreateWithoutEvidenciasInput, Prisma.ejecucionUncheckedCreateWithoutEvidenciasInput>;
    where?: Prisma.ejecucionWhereInput;
};
export type ejecucionUpdateToOneWithWhereWithoutEvidenciasInput = {
    where?: Prisma.ejecucionWhereInput;
    data: Prisma.XOR<Prisma.ejecucionUpdateWithoutEvidenciasInput, Prisma.ejecucionUncheckedUpdateWithoutEvidenciasInput>;
};
export type ejecucionUpdateWithoutEvidenciasInput = {
    id_usuario?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    fecha_inicio?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fecha_fin?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    lat_ejecucion?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    lon_ejecucion?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    resultado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    descripcion_trabajo?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    cumple_plazo?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    requiere_subsanacion?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    estado_validacion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    orden?: Prisma.orden_trabajoUpdateOneWithoutEjecucionesNestedInput;
    ejecucionImpedimentos?: Prisma.ejecucion_impedimentoUpdateManyWithoutEjecucionNestedInput;
    verificacions?: Prisma.verificacionUpdateManyWithoutEjecucionNestedInput;
};
export type ejecucionUncheckedUpdateWithoutEvidenciasInput = {
    id_ejecucion?: Prisma.IntFieldUpdateOperationsInput | number;
    id_orden?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_usuario?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    fecha_inicio?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fecha_fin?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    lat_ejecucion?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    lon_ejecucion?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    resultado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    descripcion_trabajo?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    cumple_plazo?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    requiere_subsanacion?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    estado_validacion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ejecucionImpedimentos?: Prisma.ejecucion_impedimentoUncheckedUpdateManyWithoutEjecucionNestedInput;
    verificacions?: Prisma.verificacionUncheckedUpdateManyWithoutEjecucionNestedInput;
};
export type ejecucionCreateWithoutEjecucionImpedimentosInput = {
    id_usuario?: number | null;
    fecha_inicio?: Date | string | null;
    fecha_fin?: Date | string | null;
    lat_ejecucion?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    lon_ejecucion?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    resultado?: string | null;
    descripcion_trabajo?: string | null;
    cumple_plazo?: boolean | null;
    requiere_subsanacion?: boolean | null;
    estado_validacion?: string | null;
    orden?: Prisma.orden_trabajoCreateNestedOneWithoutEjecucionesInput;
    evidencias?: Prisma.evidenciaCreateNestedManyWithoutEjecucionInput;
    verificacions?: Prisma.verificacionCreateNestedManyWithoutEjecucionInput;
};
export type ejecucionUncheckedCreateWithoutEjecucionImpedimentosInput = {
    id_ejecucion?: number;
    id_orden?: number | null;
    id_usuario?: number | null;
    fecha_inicio?: Date | string | null;
    fecha_fin?: Date | string | null;
    lat_ejecucion?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    lon_ejecucion?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    resultado?: string | null;
    descripcion_trabajo?: string | null;
    cumple_plazo?: boolean | null;
    requiere_subsanacion?: boolean | null;
    estado_validacion?: string | null;
    evidencias?: Prisma.evidenciaUncheckedCreateNestedManyWithoutEjecucionInput;
    verificacions?: Prisma.verificacionUncheckedCreateNestedManyWithoutEjecucionInput;
};
export type ejecucionCreateOrConnectWithoutEjecucionImpedimentosInput = {
    where: Prisma.ejecucionWhereUniqueInput;
    create: Prisma.XOR<Prisma.ejecucionCreateWithoutEjecucionImpedimentosInput, Prisma.ejecucionUncheckedCreateWithoutEjecucionImpedimentosInput>;
};
export type ejecucionUpsertWithoutEjecucionImpedimentosInput = {
    update: Prisma.XOR<Prisma.ejecucionUpdateWithoutEjecucionImpedimentosInput, Prisma.ejecucionUncheckedUpdateWithoutEjecucionImpedimentosInput>;
    create: Prisma.XOR<Prisma.ejecucionCreateWithoutEjecucionImpedimentosInput, Prisma.ejecucionUncheckedCreateWithoutEjecucionImpedimentosInput>;
    where?: Prisma.ejecucionWhereInput;
};
export type ejecucionUpdateToOneWithWhereWithoutEjecucionImpedimentosInput = {
    where?: Prisma.ejecucionWhereInput;
    data: Prisma.XOR<Prisma.ejecucionUpdateWithoutEjecucionImpedimentosInput, Prisma.ejecucionUncheckedUpdateWithoutEjecucionImpedimentosInput>;
};
export type ejecucionUpdateWithoutEjecucionImpedimentosInput = {
    id_usuario?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    fecha_inicio?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fecha_fin?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    lat_ejecucion?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    lon_ejecucion?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    resultado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    descripcion_trabajo?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    cumple_plazo?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    requiere_subsanacion?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    estado_validacion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    orden?: Prisma.orden_trabajoUpdateOneWithoutEjecucionesNestedInput;
    evidencias?: Prisma.evidenciaUpdateManyWithoutEjecucionNestedInput;
    verificacions?: Prisma.verificacionUpdateManyWithoutEjecucionNestedInput;
};
export type ejecucionUncheckedUpdateWithoutEjecucionImpedimentosInput = {
    id_ejecucion?: Prisma.IntFieldUpdateOperationsInput | number;
    id_orden?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_usuario?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    fecha_inicio?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fecha_fin?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    lat_ejecucion?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    lon_ejecucion?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    resultado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    descripcion_trabajo?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    cumple_plazo?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    requiere_subsanacion?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    estado_validacion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    evidencias?: Prisma.evidenciaUncheckedUpdateManyWithoutEjecucionNestedInput;
    verificacions?: Prisma.verificacionUncheckedUpdateManyWithoutEjecucionNestedInput;
};
export type ejecucionCreateWithoutVerificacionsInput = {
    id_usuario?: number | null;
    fecha_inicio?: Date | string | null;
    fecha_fin?: Date | string | null;
    lat_ejecucion?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    lon_ejecucion?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    resultado?: string | null;
    descripcion_trabajo?: string | null;
    cumple_plazo?: boolean | null;
    requiere_subsanacion?: boolean | null;
    estado_validacion?: string | null;
    orden?: Prisma.orden_trabajoCreateNestedOneWithoutEjecucionesInput;
    evidencias?: Prisma.evidenciaCreateNestedManyWithoutEjecucionInput;
    ejecucionImpedimentos?: Prisma.ejecucion_impedimentoCreateNestedManyWithoutEjecucionInput;
};
export type ejecucionUncheckedCreateWithoutVerificacionsInput = {
    id_ejecucion?: number;
    id_orden?: number | null;
    id_usuario?: number | null;
    fecha_inicio?: Date | string | null;
    fecha_fin?: Date | string | null;
    lat_ejecucion?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    lon_ejecucion?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    resultado?: string | null;
    descripcion_trabajo?: string | null;
    cumple_plazo?: boolean | null;
    requiere_subsanacion?: boolean | null;
    estado_validacion?: string | null;
    evidencias?: Prisma.evidenciaUncheckedCreateNestedManyWithoutEjecucionInput;
    ejecucionImpedimentos?: Prisma.ejecucion_impedimentoUncheckedCreateNestedManyWithoutEjecucionInput;
};
export type ejecucionCreateOrConnectWithoutVerificacionsInput = {
    where: Prisma.ejecucionWhereUniqueInput;
    create: Prisma.XOR<Prisma.ejecucionCreateWithoutVerificacionsInput, Prisma.ejecucionUncheckedCreateWithoutVerificacionsInput>;
};
export type ejecucionUpsertWithoutVerificacionsInput = {
    update: Prisma.XOR<Prisma.ejecucionUpdateWithoutVerificacionsInput, Prisma.ejecucionUncheckedUpdateWithoutVerificacionsInput>;
    create: Prisma.XOR<Prisma.ejecucionCreateWithoutVerificacionsInput, Prisma.ejecucionUncheckedCreateWithoutVerificacionsInput>;
    where?: Prisma.ejecucionWhereInput;
};
export type ejecucionUpdateToOneWithWhereWithoutVerificacionsInput = {
    where?: Prisma.ejecucionWhereInput;
    data: Prisma.XOR<Prisma.ejecucionUpdateWithoutVerificacionsInput, Prisma.ejecucionUncheckedUpdateWithoutVerificacionsInput>;
};
export type ejecucionUpdateWithoutVerificacionsInput = {
    id_usuario?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    fecha_inicio?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fecha_fin?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    lat_ejecucion?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    lon_ejecucion?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    resultado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    descripcion_trabajo?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    cumple_plazo?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    requiere_subsanacion?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    estado_validacion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    orden?: Prisma.orden_trabajoUpdateOneWithoutEjecucionesNestedInput;
    evidencias?: Prisma.evidenciaUpdateManyWithoutEjecucionNestedInput;
    ejecucionImpedimentos?: Prisma.ejecucion_impedimentoUpdateManyWithoutEjecucionNestedInput;
};
export type ejecucionUncheckedUpdateWithoutVerificacionsInput = {
    id_ejecucion?: Prisma.IntFieldUpdateOperationsInput | number;
    id_orden?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_usuario?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    fecha_inicio?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fecha_fin?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    lat_ejecucion?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    lon_ejecucion?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    resultado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    descripcion_trabajo?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    cumple_plazo?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    requiere_subsanacion?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    estado_validacion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    evidencias?: Prisma.evidenciaUncheckedUpdateManyWithoutEjecucionNestedInput;
    ejecucionImpedimentos?: Prisma.ejecucion_impedimentoUncheckedUpdateManyWithoutEjecucionNestedInput;
};
export type ejecucionCreateManyOrdenInput = {
    id_ejecucion?: number;
    id_usuario?: number | null;
    fecha_inicio?: Date | string | null;
    fecha_fin?: Date | string | null;
    lat_ejecucion?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    lon_ejecucion?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    resultado?: string | null;
    descripcion_trabajo?: string | null;
    cumple_plazo?: boolean | null;
    requiere_subsanacion?: boolean | null;
    estado_validacion?: string | null;
};
export type ejecucionUpdateWithoutOrdenInput = {
    id_usuario?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    fecha_inicio?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fecha_fin?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    lat_ejecucion?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    lon_ejecucion?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    resultado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    descripcion_trabajo?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    cumple_plazo?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    requiere_subsanacion?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    estado_validacion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    evidencias?: Prisma.evidenciaUpdateManyWithoutEjecucionNestedInput;
    ejecucionImpedimentos?: Prisma.ejecucion_impedimentoUpdateManyWithoutEjecucionNestedInput;
    verificacions?: Prisma.verificacionUpdateManyWithoutEjecucionNestedInput;
};
export type ejecucionUncheckedUpdateWithoutOrdenInput = {
    id_ejecucion?: Prisma.IntFieldUpdateOperationsInput | number;
    id_usuario?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    fecha_inicio?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fecha_fin?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    lat_ejecucion?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    lon_ejecucion?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    resultado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    descripcion_trabajo?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    cumple_plazo?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    requiere_subsanacion?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    estado_validacion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    evidencias?: Prisma.evidenciaUncheckedUpdateManyWithoutEjecucionNestedInput;
    ejecucionImpedimentos?: Prisma.ejecucion_impedimentoUncheckedUpdateManyWithoutEjecucionNestedInput;
    verificacions?: Prisma.verificacionUncheckedUpdateManyWithoutEjecucionNestedInput;
};
export type ejecucionUncheckedUpdateManyWithoutOrdenInput = {
    id_ejecucion?: Prisma.IntFieldUpdateOperationsInput | number;
    id_usuario?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    fecha_inicio?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fecha_fin?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    lat_ejecucion?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    lon_ejecucion?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    resultado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    descripcion_trabajo?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    cumple_plazo?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    requiere_subsanacion?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    estado_validacion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
/**
 * Count Type EjecucionCountOutputType
 */
export type EjecucionCountOutputType = {
    evidencias: number;
    ejecucionImpedimentos: number;
    verificacions: number;
};
export type EjecucionCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    evidencias?: boolean | EjecucionCountOutputTypeCountEvidenciasArgs;
    ejecucionImpedimentos?: boolean | EjecucionCountOutputTypeCountEjecucionImpedimentosArgs;
    verificacions?: boolean | EjecucionCountOutputTypeCountVerificacionsArgs;
};
/**
 * EjecucionCountOutputType without action
 */
export type EjecucionCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EjecucionCountOutputType
     */
    select?: Prisma.EjecucionCountOutputTypeSelect<ExtArgs> | null;
};
/**
 * EjecucionCountOutputType without action
 */
export type EjecucionCountOutputTypeCountEvidenciasArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.evidenciaWhereInput;
};
/**
 * EjecucionCountOutputType without action
 */
export type EjecucionCountOutputTypeCountEjecucionImpedimentosArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ejecucion_impedimentoWhereInput;
};
/**
 * EjecucionCountOutputType without action
 */
export type EjecucionCountOutputTypeCountVerificacionsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.verificacionWhereInput;
};
export type ejecucionSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id_ejecucion?: boolean;
    id_orden?: boolean;
    id_usuario?: boolean;
    fecha_inicio?: boolean;
    fecha_fin?: boolean;
    lat_ejecucion?: boolean;
    lon_ejecucion?: boolean;
    resultado?: boolean;
    descripcion_trabajo?: boolean;
    cumple_plazo?: boolean;
    requiere_subsanacion?: boolean;
    estado_validacion?: boolean;
    orden?: boolean | Prisma.ejecucion$ordenArgs<ExtArgs>;
    evidencias?: boolean | Prisma.ejecucion$evidenciasArgs<ExtArgs>;
    ejecucionImpedimentos?: boolean | Prisma.ejecucion$ejecucionImpedimentosArgs<ExtArgs>;
    verificacions?: boolean | Prisma.ejecucion$verificacionsArgs<ExtArgs>;
    _count?: boolean | Prisma.EjecucionCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["ejecucion"]>;
export type ejecucionSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id_ejecucion?: boolean;
    id_orden?: boolean;
    id_usuario?: boolean;
    fecha_inicio?: boolean;
    fecha_fin?: boolean;
    lat_ejecucion?: boolean;
    lon_ejecucion?: boolean;
    resultado?: boolean;
    descripcion_trabajo?: boolean;
    cumple_plazo?: boolean;
    requiere_subsanacion?: boolean;
    estado_validacion?: boolean;
    orden?: boolean | Prisma.ejecucion$ordenArgs<ExtArgs>;
}, ExtArgs["result"]["ejecucion"]>;
export type ejecucionSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id_ejecucion?: boolean;
    id_orden?: boolean;
    id_usuario?: boolean;
    fecha_inicio?: boolean;
    fecha_fin?: boolean;
    lat_ejecucion?: boolean;
    lon_ejecucion?: boolean;
    resultado?: boolean;
    descripcion_trabajo?: boolean;
    cumple_plazo?: boolean;
    requiere_subsanacion?: boolean;
    estado_validacion?: boolean;
    orden?: boolean | Prisma.ejecucion$ordenArgs<ExtArgs>;
}, ExtArgs["result"]["ejecucion"]>;
export type ejecucionSelectScalar = {
    id_ejecucion?: boolean;
    id_orden?: boolean;
    id_usuario?: boolean;
    fecha_inicio?: boolean;
    fecha_fin?: boolean;
    lat_ejecucion?: boolean;
    lon_ejecucion?: boolean;
    resultado?: boolean;
    descripcion_trabajo?: boolean;
    cumple_plazo?: boolean;
    requiere_subsanacion?: boolean;
    estado_validacion?: boolean;
};
export type ejecucionOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id_ejecucion" | "id_orden" | "id_usuario" | "fecha_inicio" | "fecha_fin" | "lat_ejecucion" | "lon_ejecucion" | "resultado" | "descripcion_trabajo" | "cumple_plazo" | "requiere_subsanacion" | "estado_validacion", ExtArgs["result"]["ejecucion"]>;
export type ejecucionInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    orden?: boolean | Prisma.ejecucion$ordenArgs<ExtArgs>;
    evidencias?: boolean | Prisma.ejecucion$evidenciasArgs<ExtArgs>;
    ejecucionImpedimentos?: boolean | Prisma.ejecucion$ejecucionImpedimentosArgs<ExtArgs>;
    verificacions?: boolean | Prisma.ejecucion$verificacionsArgs<ExtArgs>;
    _count?: boolean | Prisma.EjecucionCountOutputTypeDefaultArgs<ExtArgs>;
};
export type ejecucionIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    orden?: boolean | Prisma.ejecucion$ordenArgs<ExtArgs>;
};
export type ejecucionIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    orden?: boolean | Prisma.ejecucion$ordenArgs<ExtArgs>;
};
export type $ejecucionPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "ejecucion";
    objects: {
        orden: Prisma.$orden_trabajoPayload<ExtArgs> | null;
        evidencias: Prisma.$evidenciaPayload<ExtArgs>[];
        ejecucionImpedimentos: Prisma.$ejecucion_impedimentoPayload<ExtArgs>[];
        verificacions: Prisma.$verificacionPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id_ejecucion: number;
        id_orden: number | null;
        id_usuario: number | null;
        fecha_inicio: Date | null;
        fecha_fin: Date | null;
        lat_ejecucion: runtime.Decimal | null;
        lon_ejecucion: runtime.Decimal | null;
        resultado: string | null;
        descripcion_trabajo: string | null;
        cumple_plazo: boolean | null;
        requiere_subsanacion: boolean | null;
        estado_validacion: string | null;
    }, ExtArgs["result"]["ejecucion"]>;
    composites: {};
};
export type ejecucionGetPayload<S extends boolean | null | undefined | ejecucionDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$ejecucionPayload, S>;
export type ejecucionCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<ejecucionFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: EjecucionCountAggregateInputType | true;
};
export interface ejecucionDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['ejecucion'];
        meta: {
            name: 'ejecucion';
        };
    };
    /**
     * Find zero or one Ejecucion that matches the filter.
     * @param {ejecucionFindUniqueArgs} args - Arguments to find a Ejecucion
     * @example
     * // Get one Ejecucion
     * const ejecucion = await prisma.ejecucion.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ejecucionFindUniqueArgs>(args: Prisma.SelectSubset<T, ejecucionFindUniqueArgs<ExtArgs>>): Prisma.Prisma__ejecucionClient<runtime.Types.Result.GetResult<Prisma.$ejecucionPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one Ejecucion that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ejecucionFindUniqueOrThrowArgs} args - Arguments to find a Ejecucion
     * @example
     * // Get one Ejecucion
     * const ejecucion = await prisma.ejecucion.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ejecucionFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, ejecucionFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__ejecucionClient<runtime.Types.Result.GetResult<Prisma.$ejecucionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Ejecucion that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ejecucionFindFirstArgs} args - Arguments to find a Ejecucion
     * @example
     * // Get one Ejecucion
     * const ejecucion = await prisma.ejecucion.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ejecucionFindFirstArgs>(args?: Prisma.SelectSubset<T, ejecucionFindFirstArgs<ExtArgs>>): Prisma.Prisma__ejecucionClient<runtime.Types.Result.GetResult<Prisma.$ejecucionPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Ejecucion that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ejecucionFindFirstOrThrowArgs} args - Arguments to find a Ejecucion
     * @example
     * // Get one Ejecucion
     * const ejecucion = await prisma.ejecucion.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ejecucionFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, ejecucionFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__ejecucionClient<runtime.Types.Result.GetResult<Prisma.$ejecucionPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more Ejecucions that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ejecucionFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Ejecucions
     * const ejecucions = await prisma.ejecucion.findMany()
     *
     * // Get first 10 Ejecucions
     * const ejecucions = await prisma.ejecucion.findMany({ take: 10 })
     *
     * // Only select the `id_ejecucion`
     * const ejecucionWithId_ejecucionOnly = await prisma.ejecucion.findMany({ select: { id_ejecucion: true } })
     *
     */
    findMany<T extends ejecucionFindManyArgs>(args?: Prisma.SelectSubset<T, ejecucionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ejecucionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a Ejecucion.
     * @param {ejecucionCreateArgs} args - Arguments to create a Ejecucion.
     * @example
     * // Create one Ejecucion
     * const Ejecucion = await prisma.ejecucion.create({
     *   data: {
     *     // ... data to create a Ejecucion
     *   }
     * })
     *
     */
    create<T extends ejecucionCreateArgs>(args: Prisma.SelectSubset<T, ejecucionCreateArgs<ExtArgs>>): Prisma.Prisma__ejecucionClient<runtime.Types.Result.GetResult<Prisma.$ejecucionPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many Ejecucions.
     * @param {ejecucionCreateManyArgs} args - Arguments to create many Ejecucions.
     * @example
     * // Create many Ejecucions
     * const ejecucion = await prisma.ejecucion.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends ejecucionCreateManyArgs>(args?: Prisma.SelectSubset<T, ejecucionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create many Ejecucions and returns the data saved in the database.
     * @param {ejecucionCreateManyAndReturnArgs} args - Arguments to create many Ejecucions.
     * @example
     * // Create many Ejecucions
     * const ejecucion = await prisma.ejecucion.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many Ejecucions and only return the `id_ejecucion`
     * const ejecucionWithId_ejecucionOnly = await prisma.ejecucion.createManyAndReturn({
     *   select: { id_ejecucion: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends ejecucionCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, ejecucionCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ejecucionPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    /**
     * Delete a Ejecucion.
     * @param {ejecucionDeleteArgs} args - Arguments to delete one Ejecucion.
     * @example
     * // Delete one Ejecucion
     * const Ejecucion = await prisma.ejecucion.delete({
     *   where: {
     *     // ... filter to delete one Ejecucion
     *   }
     * })
     *
     */
    delete<T extends ejecucionDeleteArgs>(args: Prisma.SelectSubset<T, ejecucionDeleteArgs<ExtArgs>>): Prisma.Prisma__ejecucionClient<runtime.Types.Result.GetResult<Prisma.$ejecucionPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one Ejecucion.
     * @param {ejecucionUpdateArgs} args - Arguments to update one Ejecucion.
     * @example
     * // Update one Ejecucion
     * const ejecucion = await prisma.ejecucion.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends ejecucionUpdateArgs>(args: Prisma.SelectSubset<T, ejecucionUpdateArgs<ExtArgs>>): Prisma.Prisma__ejecucionClient<runtime.Types.Result.GetResult<Prisma.$ejecucionPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more Ejecucions.
     * @param {ejecucionDeleteManyArgs} args - Arguments to filter Ejecucions to delete.
     * @example
     * // Delete a few Ejecucions
     * const { count } = await prisma.ejecucion.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends ejecucionDeleteManyArgs>(args?: Prisma.SelectSubset<T, ejecucionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Ejecucions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ejecucionUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Ejecucions
     * const ejecucion = await prisma.ejecucion.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends ejecucionUpdateManyArgs>(args: Prisma.SelectSubset<T, ejecucionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Ejecucions and returns the data updated in the database.
     * @param {ejecucionUpdateManyAndReturnArgs} args - Arguments to update many Ejecucions.
     * @example
     * // Update many Ejecucions
     * const ejecucion = await prisma.ejecucion.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more Ejecucions and only return the `id_ejecucion`
     * const ejecucionWithId_ejecucionOnly = await prisma.ejecucion.updateManyAndReturn({
     *   select: { id_ejecucion: true },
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
    updateManyAndReturn<T extends ejecucionUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, ejecucionUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ejecucionPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    /**
     * Create or update one Ejecucion.
     * @param {ejecucionUpsertArgs} args - Arguments to update or create a Ejecucion.
     * @example
     * // Update or create a Ejecucion
     * const ejecucion = await prisma.ejecucion.upsert({
     *   create: {
     *     // ... data to create a Ejecucion
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Ejecucion we want to update
     *   }
     * })
     */
    upsert<T extends ejecucionUpsertArgs>(args: Prisma.SelectSubset<T, ejecucionUpsertArgs<ExtArgs>>): Prisma.Prisma__ejecucionClient<runtime.Types.Result.GetResult<Prisma.$ejecucionPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of Ejecucions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ejecucionCountArgs} args - Arguments to filter Ejecucions to count.
     * @example
     * // Count the number of Ejecucions
     * const count = await prisma.ejecucion.count({
     *   where: {
     *     // ... the filter for the Ejecucions we want to count
     *   }
     * })
    **/
    count<T extends ejecucionCountArgs>(args?: Prisma.Subset<T, ejecucionCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], EjecucionCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a Ejecucion.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EjecucionAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends EjecucionAggregateArgs>(args: Prisma.Subset<T, EjecucionAggregateArgs>): Prisma.PrismaPromise<GetEjecucionAggregateType<T>>;
    /**
     * Group by Ejecucion.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ejecucionGroupByArgs} args - Group by arguments.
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
    groupBy<T extends ejecucionGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: ejecucionGroupByArgs['orderBy'];
    } : {
        orderBy?: ejecucionGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, ejecucionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetEjecucionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the ejecucion model
     */
    readonly fields: ejecucionFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for ejecucion.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__ejecucionClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    orden<T extends Prisma.ejecucion$ordenArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.ejecucion$ordenArgs<ExtArgs>>): Prisma.Prisma__orden_trabajoClient<runtime.Types.Result.GetResult<Prisma.$orden_trabajoPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    evidencias<T extends Prisma.ejecucion$evidenciasArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.ejecucion$evidenciasArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$evidenciaPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    ejecucionImpedimentos<T extends Prisma.ejecucion$ejecucionImpedimentosArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.ejecucion$ejecucionImpedimentosArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ejecucion_impedimentoPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    verificacions<T extends Prisma.ejecucion$verificacionsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.ejecucion$verificacionsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$verificacionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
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
 * Fields of the ejecucion model
 */
export interface ejecucionFieldRefs {
    readonly id_ejecucion: Prisma.FieldRef<"ejecucion", 'Int'>;
    readonly id_orden: Prisma.FieldRef<"ejecucion", 'Int'>;
    readonly id_usuario: Prisma.FieldRef<"ejecucion", 'Int'>;
    readonly fecha_inicio: Prisma.FieldRef<"ejecucion", 'DateTime'>;
    readonly fecha_fin: Prisma.FieldRef<"ejecucion", 'DateTime'>;
    readonly lat_ejecucion: Prisma.FieldRef<"ejecucion", 'Decimal'>;
    readonly lon_ejecucion: Prisma.FieldRef<"ejecucion", 'Decimal'>;
    readonly resultado: Prisma.FieldRef<"ejecucion", 'String'>;
    readonly descripcion_trabajo: Prisma.FieldRef<"ejecucion", 'String'>;
    readonly cumple_plazo: Prisma.FieldRef<"ejecucion", 'Boolean'>;
    readonly requiere_subsanacion: Prisma.FieldRef<"ejecucion", 'Boolean'>;
    readonly estado_validacion: Prisma.FieldRef<"ejecucion", 'String'>;
}
/**
 * ejecucion findUnique
 */
export type ejecucionFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which ejecucion to fetch.
     */
    where: Prisma.ejecucionWhereUniqueInput;
};
/**
 * ejecucion findUniqueOrThrow
 */
export type ejecucionFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which ejecucion to fetch.
     */
    where: Prisma.ejecucionWhereUniqueInput;
};
/**
 * ejecucion findFirst
 */
export type ejecucionFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which ejecucion to fetch.
     */
    where?: Prisma.ejecucionWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of ejecucions to fetch.
     */
    orderBy?: Prisma.ejecucionOrderByWithRelationInput | Prisma.ejecucionOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for ejecucions.
     */
    cursor?: Prisma.ejecucionWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` ejecucions from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` ejecucions.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of ejecucions.
     */
    distinct?: Prisma.EjecucionScalarFieldEnum | Prisma.EjecucionScalarFieldEnum[];
};
/**
 * ejecucion findFirstOrThrow
 */
export type ejecucionFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which ejecucion to fetch.
     */
    where?: Prisma.ejecucionWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of ejecucions to fetch.
     */
    orderBy?: Prisma.ejecucionOrderByWithRelationInput | Prisma.ejecucionOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for ejecucions.
     */
    cursor?: Prisma.ejecucionWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` ejecucions from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` ejecucions.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of ejecucions.
     */
    distinct?: Prisma.EjecucionScalarFieldEnum | Prisma.EjecucionScalarFieldEnum[];
};
/**
 * ejecucion findMany
 */
export type ejecucionFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which ejecucions to fetch.
     */
    where?: Prisma.ejecucionWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of ejecucions to fetch.
     */
    orderBy?: Prisma.ejecucionOrderByWithRelationInput | Prisma.ejecucionOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing ejecucions.
     */
    cursor?: Prisma.ejecucionWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` ejecucions from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` ejecucions.
     */
    skip?: number;
    distinct?: Prisma.EjecucionScalarFieldEnum | Prisma.EjecucionScalarFieldEnum[];
};
/**
 * ejecucion create
 */
export type ejecucionCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to create a ejecucion.
     */
    data?: Prisma.XOR<Prisma.ejecucionCreateInput, Prisma.ejecucionUncheckedCreateInput>;
};
/**
 * ejecucion createMany
 */
export type ejecucionCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many ejecucions.
     */
    data: Prisma.ejecucionCreateManyInput | Prisma.ejecucionCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * ejecucion createManyAndReturn
 */
export type ejecucionCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ejecucion
     */
    select?: Prisma.ejecucionSelectCreateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the ejecucion
     */
    omit?: Prisma.ejecucionOmit<ExtArgs> | null;
    /**
     * The data used to create many ejecucions.
     */
    data: Prisma.ejecucionCreateManyInput | Prisma.ejecucionCreateManyInput[];
    skipDuplicates?: boolean;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ejecucionIncludeCreateManyAndReturn<ExtArgs> | null;
};
/**
 * ejecucion update
 */
export type ejecucionUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to update a ejecucion.
     */
    data: Prisma.XOR<Prisma.ejecucionUpdateInput, Prisma.ejecucionUncheckedUpdateInput>;
    /**
     * Choose, which ejecucion to update.
     */
    where: Prisma.ejecucionWhereUniqueInput;
};
/**
 * ejecucion updateMany
 */
export type ejecucionUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update ejecucions.
     */
    data: Prisma.XOR<Prisma.ejecucionUpdateManyMutationInput, Prisma.ejecucionUncheckedUpdateManyInput>;
    /**
     * Filter which ejecucions to update
     */
    where?: Prisma.ejecucionWhereInput;
    /**
     * Limit how many ejecucions to update.
     */
    limit?: number;
};
/**
 * ejecucion updateManyAndReturn
 */
export type ejecucionUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ejecucion
     */
    select?: Prisma.ejecucionSelectUpdateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the ejecucion
     */
    omit?: Prisma.ejecucionOmit<ExtArgs> | null;
    /**
     * The data used to update ejecucions.
     */
    data: Prisma.XOR<Prisma.ejecucionUpdateManyMutationInput, Prisma.ejecucionUncheckedUpdateManyInput>;
    /**
     * Filter which ejecucions to update
     */
    where?: Prisma.ejecucionWhereInput;
    /**
     * Limit how many ejecucions to update.
     */
    limit?: number;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ejecucionIncludeUpdateManyAndReturn<ExtArgs> | null;
};
/**
 * ejecucion upsert
 */
export type ejecucionUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The filter to search for the ejecucion to update in case it exists.
     */
    where: Prisma.ejecucionWhereUniqueInput;
    /**
     * In case the ejecucion found by the `where` argument doesn't exist, create a new ejecucion with this data.
     */
    create: Prisma.XOR<Prisma.ejecucionCreateInput, Prisma.ejecucionUncheckedCreateInput>;
    /**
     * In case the ejecucion was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.ejecucionUpdateInput, Prisma.ejecucionUncheckedUpdateInput>;
};
/**
 * ejecucion delete
 */
export type ejecucionDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter which ejecucion to delete.
     */
    where: Prisma.ejecucionWhereUniqueInput;
};
/**
 * ejecucion deleteMany
 */
export type ejecucionDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which ejecucions to delete
     */
    where?: Prisma.ejecucionWhereInput;
    /**
     * Limit how many ejecucions to delete.
     */
    limit?: number;
};
/**
 * ejecucion.orden
 */
export type ejecucion$ordenArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
};
/**
 * ejecucion.evidencias
 */
export type ejecucion$evidenciasArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    where?: Prisma.evidenciaWhereInput;
    orderBy?: Prisma.evidenciaOrderByWithRelationInput | Prisma.evidenciaOrderByWithRelationInput[];
    cursor?: Prisma.evidenciaWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.EvidenciaScalarFieldEnum | Prisma.EvidenciaScalarFieldEnum[];
};
/**
 * ejecucion.ejecucionImpedimentos
 */
export type ejecucion$ejecucionImpedimentosArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    where?: Prisma.ejecucion_impedimentoWhereInput;
    orderBy?: Prisma.ejecucion_impedimentoOrderByWithRelationInput | Prisma.ejecucion_impedimentoOrderByWithRelationInput[];
    cursor?: Prisma.ejecucion_impedimentoWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.Ejecucion_impedimentoScalarFieldEnum | Prisma.Ejecucion_impedimentoScalarFieldEnum[];
};
/**
 * ejecucion.verificacions
 */
export type ejecucion$verificacionsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    where?: Prisma.verificacionWhereInput;
    orderBy?: Prisma.verificacionOrderByWithRelationInput | Prisma.verificacionOrderByWithRelationInput[];
    cursor?: Prisma.verificacionWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.VerificacionScalarFieldEnum | Prisma.VerificacionScalarFieldEnum[];
};
/**
 * ejecucion without action
 */
export type ejecucionDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
};
export {};
//# sourceMappingURL=ejecucion.d.ts.map