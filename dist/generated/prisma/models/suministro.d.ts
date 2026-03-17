import type * as runtime from "@prisma/client/runtime/library";
import type * as Prisma from "../internal/prismaNamespace.js";
/**
 * Model suministro
 *
 */
export type suministroModel = runtime.Types.Result.DefaultSelection<Prisma.$suministroPayload>;
export type AggregateSuministro = {
    _count: SuministroCountAggregateOutputType | null;
    _avg: SuministroAvgAggregateOutputType | null;
    _sum: SuministroSumAggregateOutputType | null;
    _min: SuministroMinAggregateOutputType | null;
    _max: SuministroMaxAggregateOutputType | null;
};
export type SuministroAvgAggregateOutputType = {
    id_suministro: number | null;
    id_pais: number | null;
    id_eps: number | null;
    id_ruta: number | null;
    lat_predio: runtime.Decimal | null;
    lon_predio: runtime.Decimal | null;
};
export type SuministroSumAggregateOutputType = {
    id_suministro: number | null;
    id_pais: number | null;
    id_eps: number | null;
    id_ruta: number | null;
    lat_predio: runtime.Decimal | null;
    lon_predio: runtime.Decimal | null;
};
export type SuministroMinAggregateOutputType = {
    id_suministro: number | null;
    id_pais: number | null;
    id_eps: number | null;
    id_ruta: number | null;
    codigo_usuario: string | null;
    nombre_titular: string | null;
    documento_titular: string | null;
    direccion: string | null;
    referencia_direccion: string | null;
    lat_predio: runtime.Decimal | null;
    lon_predio: runtime.Decimal | null;
    categoria_servicio: string | null;
    estado_operativo_real: string | null;
    fecha_alta: Date | null;
    fecha_baja: Date | null;
};
export type SuministroMaxAggregateOutputType = {
    id_suministro: number | null;
    id_pais: number | null;
    id_eps: number | null;
    id_ruta: number | null;
    codigo_usuario: string | null;
    nombre_titular: string | null;
    documento_titular: string | null;
    direccion: string | null;
    referencia_direccion: string | null;
    lat_predio: runtime.Decimal | null;
    lon_predio: runtime.Decimal | null;
    categoria_servicio: string | null;
    estado_operativo_real: string | null;
    fecha_alta: Date | null;
    fecha_baja: Date | null;
};
export type SuministroCountAggregateOutputType = {
    id_suministro: number;
    id_pais: number;
    id_eps: number;
    id_ruta: number;
    codigo_usuario: number;
    nombre_titular: number;
    documento_titular: number;
    direccion: number;
    referencia_direccion: number;
    lat_predio: number;
    lon_predio: number;
    categoria_servicio: number;
    estado_operativo_real: number;
    fecha_alta: number;
    fecha_baja: number;
    _all: number;
};
export type SuministroAvgAggregateInputType = {
    id_suministro?: true;
    id_pais?: true;
    id_eps?: true;
    id_ruta?: true;
    lat_predio?: true;
    lon_predio?: true;
};
export type SuministroSumAggregateInputType = {
    id_suministro?: true;
    id_pais?: true;
    id_eps?: true;
    id_ruta?: true;
    lat_predio?: true;
    lon_predio?: true;
};
export type SuministroMinAggregateInputType = {
    id_suministro?: true;
    id_pais?: true;
    id_eps?: true;
    id_ruta?: true;
    codigo_usuario?: true;
    nombre_titular?: true;
    documento_titular?: true;
    direccion?: true;
    referencia_direccion?: true;
    lat_predio?: true;
    lon_predio?: true;
    categoria_servicio?: true;
    estado_operativo_real?: true;
    fecha_alta?: true;
    fecha_baja?: true;
};
export type SuministroMaxAggregateInputType = {
    id_suministro?: true;
    id_pais?: true;
    id_eps?: true;
    id_ruta?: true;
    codigo_usuario?: true;
    nombre_titular?: true;
    documento_titular?: true;
    direccion?: true;
    referencia_direccion?: true;
    lat_predio?: true;
    lon_predio?: true;
    categoria_servicio?: true;
    estado_operativo_real?: true;
    fecha_alta?: true;
    fecha_baja?: true;
};
export type SuministroCountAggregateInputType = {
    id_suministro?: true;
    id_pais?: true;
    id_eps?: true;
    id_ruta?: true;
    codigo_usuario?: true;
    nombre_titular?: true;
    documento_titular?: true;
    direccion?: true;
    referencia_direccion?: true;
    lat_predio?: true;
    lon_predio?: true;
    categoria_servicio?: true;
    estado_operativo_real?: true;
    fecha_alta?: true;
    fecha_baja?: true;
    _all?: true;
};
export type SuministroAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which suministro to aggregate.
     */
    where?: Prisma.suministroWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of suministros to fetch.
     */
    orderBy?: Prisma.suministroOrderByWithRelationInput | Prisma.suministroOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.suministroWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` suministros from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` suministros.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned suministros
    **/
    _count?: true | SuministroCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
    **/
    _avg?: SuministroAvgAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
    **/
    _sum?: SuministroSumAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: SuministroMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: SuministroMaxAggregateInputType;
};
export type GetSuministroAggregateType<T extends SuministroAggregateArgs> = {
    [P in keyof T & keyof AggregateSuministro]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateSuministro[P]> : Prisma.GetScalarType<T[P], AggregateSuministro[P]>;
};
export type suministroGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.suministroWhereInput;
    orderBy?: Prisma.suministroOrderByWithAggregationInput | Prisma.suministroOrderByWithAggregationInput[];
    by: Prisma.SuministroScalarFieldEnum[] | Prisma.SuministroScalarFieldEnum;
    having?: Prisma.suministroScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: SuministroCountAggregateInputType | true;
    _avg?: SuministroAvgAggregateInputType;
    _sum?: SuministroSumAggregateInputType;
    _min?: SuministroMinAggregateInputType;
    _max?: SuministroMaxAggregateInputType;
};
export type SuministroGroupByOutputType = {
    id_suministro: number;
    id_pais: number | null;
    id_eps: number | null;
    id_ruta: number | null;
    codigo_usuario: string | null;
    nombre_titular: string | null;
    documento_titular: string | null;
    direccion: string | null;
    referencia_direccion: string | null;
    lat_predio: runtime.Decimal | null;
    lon_predio: runtime.Decimal | null;
    categoria_servicio: string | null;
    estado_operativo_real: string | null;
    fecha_alta: Date | null;
    fecha_baja: Date | null;
    _count: SuministroCountAggregateOutputType | null;
    _avg: SuministroAvgAggregateOutputType | null;
    _sum: SuministroSumAggregateOutputType | null;
    _min: SuministroMinAggregateOutputType | null;
    _max: SuministroMaxAggregateOutputType | null;
};
type GetSuministroGroupByPayload<T extends suministroGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<SuministroGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof SuministroGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], SuministroGroupByOutputType[P]> : Prisma.GetScalarType<T[P], SuministroGroupByOutputType[P]>;
}>>;
export type suministroWhereInput = {
    AND?: Prisma.suministroWhereInput | Prisma.suministroWhereInput[];
    OR?: Prisma.suministroWhereInput[];
    NOT?: Prisma.suministroWhereInput | Prisma.suministroWhereInput[];
    id_suministro?: Prisma.IntFilter<"suministro"> | number;
    id_pais?: Prisma.IntNullableFilter<"suministro"> | number | null;
    id_eps?: Prisma.IntNullableFilter<"suministro"> | number | null;
    id_ruta?: Prisma.IntNullableFilter<"suministro"> | number | null;
    codigo_usuario?: Prisma.StringNullableFilter<"suministro"> | string | null;
    nombre_titular?: Prisma.StringNullableFilter<"suministro"> | string | null;
    documento_titular?: Prisma.StringNullableFilter<"suministro"> | string | null;
    direccion?: Prisma.StringNullableFilter<"suministro"> | string | null;
    referencia_direccion?: Prisma.StringNullableFilter<"suministro"> | string | null;
    lat_predio?: Prisma.DecimalNullableFilter<"suministro"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    lon_predio?: Prisma.DecimalNullableFilter<"suministro"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    categoria_servicio?: Prisma.StringNullableFilter<"suministro"> | string | null;
    estado_operativo_real?: Prisma.StringNullableFilter<"suministro"> | string | null;
    fecha_alta?: Prisma.DateTimeNullableFilter<"suministro"> | Date | string | null;
    fecha_baja?: Prisma.DateTimeNullableFilter<"suministro"> | Date | string | null;
    pais?: Prisma.XOR<Prisma.PaisNullableScalarRelationFilter, Prisma.paisWhereInput> | null;
    eps?: Prisma.XOR<Prisma.EpsNullableScalarRelationFilter, Prisma.epsWhereInput> | null;
    ruta?: Prisma.XOR<Prisma.RutaNullableScalarRelationFilter, Prisma.rutaWhereInput> | null;
    conexiones_agua?: Prisma.Conexion_aguaListRelationFilter;
    conexiones_desague?: Prisma.Conexion_desagueListRelationFilter;
    medidores?: Prisma.MedidorListRelationFilter;
    ordenTrabajos?: Prisma.Orden_trabajoListRelationFilter;
};
export type suministroOrderByWithRelationInput = {
    id_suministro?: Prisma.SortOrder;
    id_pais?: Prisma.SortOrderInput | Prisma.SortOrder;
    id_eps?: Prisma.SortOrderInput | Prisma.SortOrder;
    id_ruta?: Prisma.SortOrderInput | Prisma.SortOrder;
    codigo_usuario?: Prisma.SortOrderInput | Prisma.SortOrder;
    nombre_titular?: Prisma.SortOrderInput | Prisma.SortOrder;
    documento_titular?: Prisma.SortOrderInput | Prisma.SortOrder;
    direccion?: Prisma.SortOrderInput | Prisma.SortOrder;
    referencia_direccion?: Prisma.SortOrderInput | Prisma.SortOrder;
    lat_predio?: Prisma.SortOrderInput | Prisma.SortOrder;
    lon_predio?: Prisma.SortOrderInput | Prisma.SortOrder;
    categoria_servicio?: Prisma.SortOrderInput | Prisma.SortOrder;
    estado_operativo_real?: Prisma.SortOrderInput | Prisma.SortOrder;
    fecha_alta?: Prisma.SortOrderInput | Prisma.SortOrder;
    fecha_baja?: Prisma.SortOrderInput | Prisma.SortOrder;
    pais?: Prisma.paisOrderByWithRelationInput;
    eps?: Prisma.epsOrderByWithRelationInput;
    ruta?: Prisma.rutaOrderByWithRelationInput;
    conexiones_agua?: Prisma.conexion_aguaOrderByRelationAggregateInput;
    conexiones_desague?: Prisma.conexion_desagueOrderByRelationAggregateInput;
    medidores?: Prisma.medidorOrderByRelationAggregateInput;
    ordenTrabajos?: Prisma.orden_trabajoOrderByRelationAggregateInput;
};
export type suministroWhereUniqueInput = Prisma.AtLeast<{
    id_suministro?: number;
    AND?: Prisma.suministroWhereInput | Prisma.suministroWhereInput[];
    OR?: Prisma.suministroWhereInput[];
    NOT?: Prisma.suministroWhereInput | Prisma.suministroWhereInput[];
    id_pais?: Prisma.IntNullableFilter<"suministro"> | number | null;
    id_eps?: Prisma.IntNullableFilter<"suministro"> | number | null;
    id_ruta?: Prisma.IntNullableFilter<"suministro"> | number | null;
    codigo_usuario?: Prisma.StringNullableFilter<"suministro"> | string | null;
    nombre_titular?: Prisma.StringNullableFilter<"suministro"> | string | null;
    documento_titular?: Prisma.StringNullableFilter<"suministro"> | string | null;
    direccion?: Prisma.StringNullableFilter<"suministro"> | string | null;
    referencia_direccion?: Prisma.StringNullableFilter<"suministro"> | string | null;
    lat_predio?: Prisma.DecimalNullableFilter<"suministro"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    lon_predio?: Prisma.DecimalNullableFilter<"suministro"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    categoria_servicio?: Prisma.StringNullableFilter<"suministro"> | string | null;
    estado_operativo_real?: Prisma.StringNullableFilter<"suministro"> | string | null;
    fecha_alta?: Prisma.DateTimeNullableFilter<"suministro"> | Date | string | null;
    fecha_baja?: Prisma.DateTimeNullableFilter<"suministro"> | Date | string | null;
    pais?: Prisma.XOR<Prisma.PaisNullableScalarRelationFilter, Prisma.paisWhereInput> | null;
    eps?: Prisma.XOR<Prisma.EpsNullableScalarRelationFilter, Prisma.epsWhereInput> | null;
    ruta?: Prisma.XOR<Prisma.RutaNullableScalarRelationFilter, Prisma.rutaWhereInput> | null;
    conexiones_agua?: Prisma.Conexion_aguaListRelationFilter;
    conexiones_desague?: Prisma.Conexion_desagueListRelationFilter;
    medidores?: Prisma.MedidorListRelationFilter;
    ordenTrabajos?: Prisma.Orden_trabajoListRelationFilter;
}, "id_suministro">;
export type suministroOrderByWithAggregationInput = {
    id_suministro?: Prisma.SortOrder;
    id_pais?: Prisma.SortOrderInput | Prisma.SortOrder;
    id_eps?: Prisma.SortOrderInput | Prisma.SortOrder;
    id_ruta?: Prisma.SortOrderInput | Prisma.SortOrder;
    codigo_usuario?: Prisma.SortOrderInput | Prisma.SortOrder;
    nombre_titular?: Prisma.SortOrderInput | Prisma.SortOrder;
    documento_titular?: Prisma.SortOrderInput | Prisma.SortOrder;
    direccion?: Prisma.SortOrderInput | Prisma.SortOrder;
    referencia_direccion?: Prisma.SortOrderInput | Prisma.SortOrder;
    lat_predio?: Prisma.SortOrderInput | Prisma.SortOrder;
    lon_predio?: Prisma.SortOrderInput | Prisma.SortOrder;
    categoria_servicio?: Prisma.SortOrderInput | Prisma.SortOrder;
    estado_operativo_real?: Prisma.SortOrderInput | Prisma.SortOrder;
    fecha_alta?: Prisma.SortOrderInput | Prisma.SortOrder;
    fecha_baja?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.suministroCountOrderByAggregateInput;
    _avg?: Prisma.suministroAvgOrderByAggregateInput;
    _max?: Prisma.suministroMaxOrderByAggregateInput;
    _min?: Prisma.suministroMinOrderByAggregateInput;
    _sum?: Prisma.suministroSumOrderByAggregateInput;
};
export type suministroScalarWhereWithAggregatesInput = {
    AND?: Prisma.suministroScalarWhereWithAggregatesInput | Prisma.suministroScalarWhereWithAggregatesInput[];
    OR?: Prisma.suministroScalarWhereWithAggregatesInput[];
    NOT?: Prisma.suministroScalarWhereWithAggregatesInput | Prisma.suministroScalarWhereWithAggregatesInput[];
    id_suministro?: Prisma.IntWithAggregatesFilter<"suministro"> | number;
    id_pais?: Prisma.IntNullableWithAggregatesFilter<"suministro"> | number | null;
    id_eps?: Prisma.IntNullableWithAggregatesFilter<"suministro"> | number | null;
    id_ruta?: Prisma.IntNullableWithAggregatesFilter<"suministro"> | number | null;
    codigo_usuario?: Prisma.StringNullableWithAggregatesFilter<"suministro"> | string | null;
    nombre_titular?: Prisma.StringNullableWithAggregatesFilter<"suministro"> | string | null;
    documento_titular?: Prisma.StringNullableWithAggregatesFilter<"suministro"> | string | null;
    direccion?: Prisma.StringNullableWithAggregatesFilter<"suministro"> | string | null;
    referencia_direccion?: Prisma.StringNullableWithAggregatesFilter<"suministro"> | string | null;
    lat_predio?: Prisma.DecimalNullableWithAggregatesFilter<"suministro"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    lon_predio?: Prisma.DecimalNullableWithAggregatesFilter<"suministro"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    categoria_servicio?: Prisma.StringNullableWithAggregatesFilter<"suministro"> | string | null;
    estado_operativo_real?: Prisma.StringNullableWithAggregatesFilter<"suministro"> | string | null;
    fecha_alta?: Prisma.DateTimeNullableWithAggregatesFilter<"suministro"> | Date | string | null;
    fecha_baja?: Prisma.DateTimeNullableWithAggregatesFilter<"suministro"> | Date | string | null;
};
export type suministroCreateInput = {
    codigo_usuario?: string | null;
    nombre_titular?: string | null;
    documento_titular?: string | null;
    direccion?: string | null;
    referencia_direccion?: string | null;
    lat_predio?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    lon_predio?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    categoria_servicio?: string | null;
    estado_operativo_real?: string | null;
    fecha_alta?: Date | string | null;
    fecha_baja?: Date | string | null;
    pais?: Prisma.paisCreateNestedOneWithoutSuministrosInput;
    eps?: Prisma.epsCreateNestedOneWithoutSuministrosInput;
    ruta?: Prisma.rutaCreateNestedOneWithoutSuministrosInput;
    conexiones_agua?: Prisma.conexion_aguaCreateNestedManyWithoutSuministroInput;
    conexiones_desague?: Prisma.conexion_desagueCreateNestedManyWithoutSuministroInput;
    medidores?: Prisma.medidorCreateNestedManyWithoutSuministroInput;
    ordenTrabajos?: Prisma.orden_trabajoCreateNestedManyWithoutSuministroInput;
};
export type suministroUncheckedCreateInput = {
    id_suministro?: number;
    id_pais?: number | null;
    id_eps?: number | null;
    id_ruta?: number | null;
    codigo_usuario?: string | null;
    nombre_titular?: string | null;
    documento_titular?: string | null;
    direccion?: string | null;
    referencia_direccion?: string | null;
    lat_predio?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    lon_predio?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    categoria_servicio?: string | null;
    estado_operativo_real?: string | null;
    fecha_alta?: Date | string | null;
    fecha_baja?: Date | string | null;
    conexiones_agua?: Prisma.conexion_aguaUncheckedCreateNestedManyWithoutSuministroInput;
    conexiones_desague?: Prisma.conexion_desagueUncheckedCreateNestedManyWithoutSuministroInput;
    medidores?: Prisma.medidorUncheckedCreateNestedManyWithoutSuministroInput;
    ordenTrabajos?: Prisma.orden_trabajoUncheckedCreateNestedManyWithoutSuministroInput;
};
export type suministroUpdateInput = {
    codigo_usuario?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nombre_titular?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    documento_titular?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    direccion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    referencia_direccion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lat_predio?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    lon_predio?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    categoria_servicio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado_operativo_real?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    fecha_alta?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fecha_baja?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    pais?: Prisma.paisUpdateOneWithoutSuministrosNestedInput;
    eps?: Prisma.epsUpdateOneWithoutSuministrosNestedInput;
    ruta?: Prisma.rutaUpdateOneWithoutSuministrosNestedInput;
    conexiones_agua?: Prisma.conexion_aguaUpdateManyWithoutSuministroNestedInput;
    conexiones_desague?: Prisma.conexion_desagueUpdateManyWithoutSuministroNestedInput;
    medidores?: Prisma.medidorUpdateManyWithoutSuministroNestedInput;
    ordenTrabajos?: Prisma.orden_trabajoUpdateManyWithoutSuministroNestedInput;
};
export type suministroUncheckedUpdateInput = {
    id_suministro?: Prisma.IntFieldUpdateOperationsInput | number;
    id_pais?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_ruta?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    codigo_usuario?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nombre_titular?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    documento_titular?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    direccion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    referencia_direccion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lat_predio?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    lon_predio?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    categoria_servicio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado_operativo_real?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    fecha_alta?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fecha_baja?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    conexiones_agua?: Prisma.conexion_aguaUncheckedUpdateManyWithoutSuministroNestedInput;
    conexiones_desague?: Prisma.conexion_desagueUncheckedUpdateManyWithoutSuministroNestedInput;
    medidores?: Prisma.medidorUncheckedUpdateManyWithoutSuministroNestedInput;
    ordenTrabajos?: Prisma.orden_trabajoUncheckedUpdateManyWithoutSuministroNestedInput;
};
export type suministroCreateManyInput = {
    id_suministro?: number;
    id_pais?: number | null;
    id_eps?: number | null;
    id_ruta?: number | null;
    codigo_usuario?: string | null;
    nombre_titular?: string | null;
    documento_titular?: string | null;
    direccion?: string | null;
    referencia_direccion?: string | null;
    lat_predio?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    lon_predio?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    categoria_servicio?: string | null;
    estado_operativo_real?: string | null;
    fecha_alta?: Date | string | null;
    fecha_baja?: Date | string | null;
};
export type suministroUpdateManyMutationInput = {
    codigo_usuario?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nombre_titular?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    documento_titular?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    direccion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    referencia_direccion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lat_predio?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    lon_predio?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    categoria_servicio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado_operativo_real?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    fecha_alta?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fecha_baja?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type suministroUncheckedUpdateManyInput = {
    id_suministro?: Prisma.IntFieldUpdateOperationsInput | number;
    id_pais?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_ruta?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    codigo_usuario?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nombre_titular?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    documento_titular?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    direccion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    referencia_direccion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lat_predio?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    lon_predio?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    categoria_servicio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado_operativo_real?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    fecha_alta?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fecha_baja?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type SuministroListRelationFilter = {
    every?: Prisma.suministroWhereInput;
    some?: Prisma.suministroWhereInput;
    none?: Prisma.suministroWhereInput;
};
export type suministroOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type suministroCountOrderByAggregateInput = {
    id_suministro?: Prisma.SortOrder;
    id_pais?: Prisma.SortOrder;
    id_eps?: Prisma.SortOrder;
    id_ruta?: Prisma.SortOrder;
    codigo_usuario?: Prisma.SortOrder;
    nombre_titular?: Prisma.SortOrder;
    documento_titular?: Prisma.SortOrder;
    direccion?: Prisma.SortOrder;
    referencia_direccion?: Prisma.SortOrder;
    lat_predio?: Prisma.SortOrder;
    lon_predio?: Prisma.SortOrder;
    categoria_servicio?: Prisma.SortOrder;
    estado_operativo_real?: Prisma.SortOrder;
    fecha_alta?: Prisma.SortOrder;
    fecha_baja?: Prisma.SortOrder;
};
export type suministroAvgOrderByAggregateInput = {
    id_suministro?: Prisma.SortOrder;
    id_pais?: Prisma.SortOrder;
    id_eps?: Prisma.SortOrder;
    id_ruta?: Prisma.SortOrder;
    lat_predio?: Prisma.SortOrder;
    lon_predio?: Prisma.SortOrder;
};
export type suministroMaxOrderByAggregateInput = {
    id_suministro?: Prisma.SortOrder;
    id_pais?: Prisma.SortOrder;
    id_eps?: Prisma.SortOrder;
    id_ruta?: Prisma.SortOrder;
    codigo_usuario?: Prisma.SortOrder;
    nombre_titular?: Prisma.SortOrder;
    documento_titular?: Prisma.SortOrder;
    direccion?: Prisma.SortOrder;
    referencia_direccion?: Prisma.SortOrder;
    lat_predio?: Prisma.SortOrder;
    lon_predio?: Prisma.SortOrder;
    categoria_servicio?: Prisma.SortOrder;
    estado_operativo_real?: Prisma.SortOrder;
    fecha_alta?: Prisma.SortOrder;
    fecha_baja?: Prisma.SortOrder;
};
export type suministroMinOrderByAggregateInput = {
    id_suministro?: Prisma.SortOrder;
    id_pais?: Prisma.SortOrder;
    id_eps?: Prisma.SortOrder;
    id_ruta?: Prisma.SortOrder;
    codigo_usuario?: Prisma.SortOrder;
    nombre_titular?: Prisma.SortOrder;
    documento_titular?: Prisma.SortOrder;
    direccion?: Prisma.SortOrder;
    referencia_direccion?: Prisma.SortOrder;
    lat_predio?: Prisma.SortOrder;
    lon_predio?: Prisma.SortOrder;
    categoria_servicio?: Prisma.SortOrder;
    estado_operativo_real?: Prisma.SortOrder;
    fecha_alta?: Prisma.SortOrder;
    fecha_baja?: Prisma.SortOrder;
};
export type suministroSumOrderByAggregateInput = {
    id_suministro?: Prisma.SortOrder;
    id_pais?: Prisma.SortOrder;
    id_eps?: Prisma.SortOrder;
    id_ruta?: Prisma.SortOrder;
    lat_predio?: Prisma.SortOrder;
    lon_predio?: Prisma.SortOrder;
};
export type SuministroNullableScalarRelationFilter = {
    is?: Prisma.suministroWhereInput | null;
    isNot?: Prisma.suministroWhereInput | null;
};
export type suministroCreateNestedManyWithoutPaisInput = {
    create?: Prisma.XOR<Prisma.suministroCreateWithoutPaisInput, Prisma.suministroUncheckedCreateWithoutPaisInput> | Prisma.suministroCreateWithoutPaisInput[] | Prisma.suministroUncheckedCreateWithoutPaisInput[];
    connectOrCreate?: Prisma.suministroCreateOrConnectWithoutPaisInput | Prisma.suministroCreateOrConnectWithoutPaisInput[];
    createMany?: Prisma.suministroCreateManyPaisInputEnvelope;
    connect?: Prisma.suministroWhereUniqueInput | Prisma.suministroWhereUniqueInput[];
};
export type suministroUncheckedCreateNestedManyWithoutPaisInput = {
    create?: Prisma.XOR<Prisma.suministroCreateWithoutPaisInput, Prisma.suministroUncheckedCreateWithoutPaisInput> | Prisma.suministroCreateWithoutPaisInput[] | Prisma.suministroUncheckedCreateWithoutPaisInput[];
    connectOrCreate?: Prisma.suministroCreateOrConnectWithoutPaisInput | Prisma.suministroCreateOrConnectWithoutPaisInput[];
    createMany?: Prisma.suministroCreateManyPaisInputEnvelope;
    connect?: Prisma.suministroWhereUniqueInput | Prisma.suministroWhereUniqueInput[];
};
export type suministroUpdateManyWithoutPaisNestedInput = {
    create?: Prisma.XOR<Prisma.suministroCreateWithoutPaisInput, Prisma.suministroUncheckedCreateWithoutPaisInput> | Prisma.suministroCreateWithoutPaisInput[] | Prisma.suministroUncheckedCreateWithoutPaisInput[];
    connectOrCreate?: Prisma.suministroCreateOrConnectWithoutPaisInput | Prisma.suministroCreateOrConnectWithoutPaisInput[];
    upsert?: Prisma.suministroUpsertWithWhereUniqueWithoutPaisInput | Prisma.suministroUpsertWithWhereUniqueWithoutPaisInput[];
    createMany?: Prisma.suministroCreateManyPaisInputEnvelope;
    set?: Prisma.suministroWhereUniqueInput | Prisma.suministroWhereUniqueInput[];
    disconnect?: Prisma.suministroWhereUniqueInput | Prisma.suministroWhereUniqueInput[];
    delete?: Prisma.suministroWhereUniqueInput | Prisma.suministroWhereUniqueInput[];
    connect?: Prisma.suministroWhereUniqueInput | Prisma.suministroWhereUniqueInput[];
    update?: Prisma.suministroUpdateWithWhereUniqueWithoutPaisInput | Prisma.suministroUpdateWithWhereUniqueWithoutPaisInput[];
    updateMany?: Prisma.suministroUpdateManyWithWhereWithoutPaisInput | Prisma.suministroUpdateManyWithWhereWithoutPaisInput[];
    deleteMany?: Prisma.suministroScalarWhereInput | Prisma.suministroScalarWhereInput[];
};
export type suministroUncheckedUpdateManyWithoutPaisNestedInput = {
    create?: Prisma.XOR<Prisma.suministroCreateWithoutPaisInput, Prisma.suministroUncheckedCreateWithoutPaisInput> | Prisma.suministroCreateWithoutPaisInput[] | Prisma.suministroUncheckedCreateWithoutPaisInput[];
    connectOrCreate?: Prisma.suministroCreateOrConnectWithoutPaisInput | Prisma.suministroCreateOrConnectWithoutPaisInput[];
    upsert?: Prisma.suministroUpsertWithWhereUniqueWithoutPaisInput | Prisma.suministroUpsertWithWhereUniqueWithoutPaisInput[];
    createMany?: Prisma.suministroCreateManyPaisInputEnvelope;
    set?: Prisma.suministroWhereUniqueInput | Prisma.suministroWhereUniqueInput[];
    disconnect?: Prisma.suministroWhereUniqueInput | Prisma.suministroWhereUniqueInput[];
    delete?: Prisma.suministroWhereUniqueInput | Prisma.suministroWhereUniqueInput[];
    connect?: Prisma.suministroWhereUniqueInput | Prisma.suministroWhereUniqueInput[];
    update?: Prisma.suministroUpdateWithWhereUniqueWithoutPaisInput | Prisma.suministroUpdateWithWhereUniqueWithoutPaisInput[];
    updateMany?: Prisma.suministroUpdateManyWithWhereWithoutPaisInput | Prisma.suministroUpdateManyWithWhereWithoutPaisInput[];
    deleteMany?: Prisma.suministroScalarWhereInput | Prisma.suministroScalarWhereInput[];
};
export type suministroCreateNestedManyWithoutEpsInput = {
    create?: Prisma.XOR<Prisma.suministroCreateWithoutEpsInput, Prisma.suministroUncheckedCreateWithoutEpsInput> | Prisma.suministroCreateWithoutEpsInput[] | Prisma.suministroUncheckedCreateWithoutEpsInput[];
    connectOrCreate?: Prisma.suministroCreateOrConnectWithoutEpsInput | Prisma.suministroCreateOrConnectWithoutEpsInput[];
    createMany?: Prisma.suministroCreateManyEpsInputEnvelope;
    connect?: Prisma.suministroWhereUniqueInput | Prisma.suministroWhereUniqueInput[];
};
export type suministroUncheckedCreateNestedManyWithoutEpsInput = {
    create?: Prisma.XOR<Prisma.suministroCreateWithoutEpsInput, Prisma.suministroUncheckedCreateWithoutEpsInput> | Prisma.suministroCreateWithoutEpsInput[] | Prisma.suministroUncheckedCreateWithoutEpsInput[];
    connectOrCreate?: Prisma.suministroCreateOrConnectWithoutEpsInput | Prisma.suministroCreateOrConnectWithoutEpsInput[];
    createMany?: Prisma.suministroCreateManyEpsInputEnvelope;
    connect?: Prisma.suministroWhereUniqueInput | Prisma.suministroWhereUniqueInput[];
};
export type suministroUpdateManyWithoutEpsNestedInput = {
    create?: Prisma.XOR<Prisma.suministroCreateWithoutEpsInput, Prisma.suministroUncheckedCreateWithoutEpsInput> | Prisma.suministroCreateWithoutEpsInput[] | Prisma.suministroUncheckedCreateWithoutEpsInput[];
    connectOrCreate?: Prisma.suministroCreateOrConnectWithoutEpsInput | Prisma.suministroCreateOrConnectWithoutEpsInput[];
    upsert?: Prisma.suministroUpsertWithWhereUniqueWithoutEpsInput | Prisma.suministroUpsertWithWhereUniqueWithoutEpsInput[];
    createMany?: Prisma.suministroCreateManyEpsInputEnvelope;
    set?: Prisma.suministroWhereUniqueInput | Prisma.suministroWhereUniqueInput[];
    disconnect?: Prisma.suministroWhereUniqueInput | Prisma.suministroWhereUniqueInput[];
    delete?: Prisma.suministroWhereUniqueInput | Prisma.suministroWhereUniqueInput[];
    connect?: Prisma.suministroWhereUniqueInput | Prisma.suministroWhereUniqueInput[];
    update?: Prisma.suministroUpdateWithWhereUniqueWithoutEpsInput | Prisma.suministroUpdateWithWhereUniqueWithoutEpsInput[];
    updateMany?: Prisma.suministroUpdateManyWithWhereWithoutEpsInput | Prisma.suministroUpdateManyWithWhereWithoutEpsInput[];
    deleteMany?: Prisma.suministroScalarWhereInput | Prisma.suministroScalarWhereInput[];
};
export type suministroUncheckedUpdateManyWithoutEpsNestedInput = {
    create?: Prisma.XOR<Prisma.suministroCreateWithoutEpsInput, Prisma.suministroUncheckedCreateWithoutEpsInput> | Prisma.suministroCreateWithoutEpsInput[] | Prisma.suministroUncheckedCreateWithoutEpsInput[];
    connectOrCreate?: Prisma.suministroCreateOrConnectWithoutEpsInput | Prisma.suministroCreateOrConnectWithoutEpsInput[];
    upsert?: Prisma.suministroUpsertWithWhereUniqueWithoutEpsInput | Prisma.suministroUpsertWithWhereUniqueWithoutEpsInput[];
    createMany?: Prisma.suministroCreateManyEpsInputEnvelope;
    set?: Prisma.suministroWhereUniqueInput | Prisma.suministroWhereUniqueInput[];
    disconnect?: Prisma.suministroWhereUniqueInput | Prisma.suministroWhereUniqueInput[];
    delete?: Prisma.suministroWhereUniqueInput | Prisma.suministroWhereUniqueInput[];
    connect?: Prisma.suministroWhereUniqueInput | Prisma.suministroWhereUniqueInput[];
    update?: Prisma.suministroUpdateWithWhereUniqueWithoutEpsInput | Prisma.suministroUpdateWithWhereUniqueWithoutEpsInput[];
    updateMany?: Prisma.suministroUpdateManyWithWhereWithoutEpsInput | Prisma.suministroUpdateManyWithWhereWithoutEpsInput[];
    deleteMany?: Prisma.suministroScalarWhereInput | Prisma.suministroScalarWhereInput[];
};
export type suministroCreateNestedManyWithoutRutaInput = {
    create?: Prisma.XOR<Prisma.suministroCreateWithoutRutaInput, Prisma.suministroUncheckedCreateWithoutRutaInput> | Prisma.suministroCreateWithoutRutaInput[] | Prisma.suministroUncheckedCreateWithoutRutaInput[];
    connectOrCreate?: Prisma.suministroCreateOrConnectWithoutRutaInput | Prisma.suministroCreateOrConnectWithoutRutaInput[];
    createMany?: Prisma.suministroCreateManyRutaInputEnvelope;
    connect?: Prisma.suministroWhereUniqueInput | Prisma.suministroWhereUniqueInput[];
};
export type suministroUncheckedCreateNestedManyWithoutRutaInput = {
    create?: Prisma.XOR<Prisma.suministroCreateWithoutRutaInput, Prisma.suministroUncheckedCreateWithoutRutaInput> | Prisma.suministroCreateWithoutRutaInput[] | Prisma.suministroUncheckedCreateWithoutRutaInput[];
    connectOrCreate?: Prisma.suministroCreateOrConnectWithoutRutaInput | Prisma.suministroCreateOrConnectWithoutRutaInput[];
    createMany?: Prisma.suministroCreateManyRutaInputEnvelope;
    connect?: Prisma.suministroWhereUniqueInput | Prisma.suministroWhereUniqueInput[];
};
export type suministroUpdateManyWithoutRutaNestedInput = {
    create?: Prisma.XOR<Prisma.suministroCreateWithoutRutaInput, Prisma.suministroUncheckedCreateWithoutRutaInput> | Prisma.suministroCreateWithoutRutaInput[] | Prisma.suministroUncheckedCreateWithoutRutaInput[];
    connectOrCreate?: Prisma.suministroCreateOrConnectWithoutRutaInput | Prisma.suministroCreateOrConnectWithoutRutaInput[];
    upsert?: Prisma.suministroUpsertWithWhereUniqueWithoutRutaInput | Prisma.suministroUpsertWithWhereUniqueWithoutRutaInput[];
    createMany?: Prisma.suministroCreateManyRutaInputEnvelope;
    set?: Prisma.suministroWhereUniqueInput | Prisma.suministroWhereUniqueInput[];
    disconnect?: Prisma.suministroWhereUniqueInput | Prisma.suministroWhereUniqueInput[];
    delete?: Prisma.suministroWhereUniqueInput | Prisma.suministroWhereUniqueInput[];
    connect?: Prisma.suministroWhereUniqueInput | Prisma.suministroWhereUniqueInput[];
    update?: Prisma.suministroUpdateWithWhereUniqueWithoutRutaInput | Prisma.suministroUpdateWithWhereUniqueWithoutRutaInput[];
    updateMany?: Prisma.suministroUpdateManyWithWhereWithoutRutaInput | Prisma.suministroUpdateManyWithWhereWithoutRutaInput[];
    deleteMany?: Prisma.suministroScalarWhereInput | Prisma.suministroScalarWhereInput[];
};
export type suministroUncheckedUpdateManyWithoutRutaNestedInput = {
    create?: Prisma.XOR<Prisma.suministroCreateWithoutRutaInput, Prisma.suministroUncheckedCreateWithoutRutaInput> | Prisma.suministroCreateWithoutRutaInput[] | Prisma.suministroUncheckedCreateWithoutRutaInput[];
    connectOrCreate?: Prisma.suministroCreateOrConnectWithoutRutaInput | Prisma.suministroCreateOrConnectWithoutRutaInput[];
    upsert?: Prisma.suministroUpsertWithWhereUniqueWithoutRutaInput | Prisma.suministroUpsertWithWhereUniqueWithoutRutaInput[];
    createMany?: Prisma.suministroCreateManyRutaInputEnvelope;
    set?: Prisma.suministroWhereUniqueInput | Prisma.suministroWhereUniqueInput[];
    disconnect?: Prisma.suministroWhereUniqueInput | Prisma.suministroWhereUniqueInput[];
    delete?: Prisma.suministroWhereUniqueInput | Prisma.suministroWhereUniqueInput[];
    connect?: Prisma.suministroWhereUniqueInput | Prisma.suministroWhereUniqueInput[];
    update?: Prisma.suministroUpdateWithWhereUniqueWithoutRutaInput | Prisma.suministroUpdateWithWhereUniqueWithoutRutaInput[];
    updateMany?: Prisma.suministroUpdateManyWithWhereWithoutRutaInput | Prisma.suministroUpdateManyWithWhereWithoutRutaInput[];
    deleteMany?: Prisma.suministroScalarWhereInput | Prisma.suministroScalarWhereInput[];
};
export type NullableDecimalFieldUpdateOperationsInput = {
    set?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    increment?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    decrement?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    multiply?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    divide?: runtime.Decimal | runtime.DecimalJsLike | number | string;
};
export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null;
};
export type suministroCreateNestedOneWithoutConexiones_aguaInput = {
    create?: Prisma.XOR<Prisma.suministroCreateWithoutConexiones_aguaInput, Prisma.suministroUncheckedCreateWithoutConexiones_aguaInput>;
    connectOrCreate?: Prisma.suministroCreateOrConnectWithoutConexiones_aguaInput;
    connect?: Prisma.suministroWhereUniqueInput;
};
export type suministroUpdateOneWithoutConexiones_aguaNestedInput = {
    create?: Prisma.XOR<Prisma.suministroCreateWithoutConexiones_aguaInput, Prisma.suministroUncheckedCreateWithoutConexiones_aguaInput>;
    connectOrCreate?: Prisma.suministroCreateOrConnectWithoutConexiones_aguaInput;
    upsert?: Prisma.suministroUpsertWithoutConexiones_aguaInput;
    disconnect?: Prisma.suministroWhereInput | boolean;
    delete?: Prisma.suministroWhereInput | boolean;
    connect?: Prisma.suministroWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.suministroUpdateToOneWithWhereWithoutConexiones_aguaInput, Prisma.suministroUpdateWithoutConexiones_aguaInput>, Prisma.suministroUncheckedUpdateWithoutConexiones_aguaInput>;
};
export type suministroCreateNestedOneWithoutConexiones_desagueInput = {
    create?: Prisma.XOR<Prisma.suministroCreateWithoutConexiones_desagueInput, Prisma.suministroUncheckedCreateWithoutConexiones_desagueInput>;
    connectOrCreate?: Prisma.suministroCreateOrConnectWithoutConexiones_desagueInput;
    connect?: Prisma.suministroWhereUniqueInput;
};
export type suministroUpdateOneWithoutConexiones_desagueNestedInput = {
    create?: Prisma.XOR<Prisma.suministroCreateWithoutConexiones_desagueInput, Prisma.suministroUncheckedCreateWithoutConexiones_desagueInput>;
    connectOrCreate?: Prisma.suministroCreateOrConnectWithoutConexiones_desagueInput;
    upsert?: Prisma.suministroUpsertWithoutConexiones_desagueInput;
    disconnect?: Prisma.suministroWhereInput | boolean;
    delete?: Prisma.suministroWhereInput | boolean;
    connect?: Prisma.suministroWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.suministroUpdateToOneWithWhereWithoutConexiones_desagueInput, Prisma.suministroUpdateWithoutConexiones_desagueInput>, Prisma.suministroUncheckedUpdateWithoutConexiones_desagueInput>;
};
export type suministroCreateNestedOneWithoutMedidoresInput = {
    create?: Prisma.XOR<Prisma.suministroCreateWithoutMedidoresInput, Prisma.suministroUncheckedCreateWithoutMedidoresInput>;
    connectOrCreate?: Prisma.suministroCreateOrConnectWithoutMedidoresInput;
    connect?: Prisma.suministroWhereUniqueInput;
};
export type suministroUpdateOneWithoutMedidoresNestedInput = {
    create?: Prisma.XOR<Prisma.suministroCreateWithoutMedidoresInput, Prisma.suministroUncheckedCreateWithoutMedidoresInput>;
    connectOrCreate?: Prisma.suministroCreateOrConnectWithoutMedidoresInput;
    upsert?: Prisma.suministroUpsertWithoutMedidoresInput;
    disconnect?: Prisma.suministroWhereInput | boolean;
    delete?: Prisma.suministroWhereInput | boolean;
    connect?: Prisma.suministroWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.suministroUpdateToOneWithWhereWithoutMedidoresInput, Prisma.suministroUpdateWithoutMedidoresInput>, Prisma.suministroUncheckedUpdateWithoutMedidoresInput>;
};
export type suministroCreateNestedOneWithoutOrdenTrabajosInput = {
    create?: Prisma.XOR<Prisma.suministroCreateWithoutOrdenTrabajosInput, Prisma.suministroUncheckedCreateWithoutOrdenTrabajosInput>;
    connectOrCreate?: Prisma.suministroCreateOrConnectWithoutOrdenTrabajosInput;
    connect?: Prisma.suministroWhereUniqueInput;
};
export type suministroUpdateOneWithoutOrdenTrabajosNestedInput = {
    create?: Prisma.XOR<Prisma.suministroCreateWithoutOrdenTrabajosInput, Prisma.suministroUncheckedCreateWithoutOrdenTrabajosInput>;
    connectOrCreate?: Prisma.suministroCreateOrConnectWithoutOrdenTrabajosInput;
    upsert?: Prisma.suministroUpsertWithoutOrdenTrabajosInput;
    disconnect?: Prisma.suministroWhereInput | boolean;
    delete?: Prisma.suministroWhereInput | boolean;
    connect?: Prisma.suministroWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.suministroUpdateToOneWithWhereWithoutOrdenTrabajosInput, Prisma.suministroUpdateWithoutOrdenTrabajosInput>, Prisma.suministroUncheckedUpdateWithoutOrdenTrabajosInput>;
};
export type suministroCreateWithoutPaisInput = {
    codigo_usuario?: string | null;
    nombre_titular?: string | null;
    documento_titular?: string | null;
    direccion?: string | null;
    referencia_direccion?: string | null;
    lat_predio?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    lon_predio?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    categoria_servicio?: string | null;
    estado_operativo_real?: string | null;
    fecha_alta?: Date | string | null;
    fecha_baja?: Date | string | null;
    eps?: Prisma.epsCreateNestedOneWithoutSuministrosInput;
    ruta?: Prisma.rutaCreateNestedOneWithoutSuministrosInput;
    conexiones_agua?: Prisma.conexion_aguaCreateNestedManyWithoutSuministroInput;
    conexiones_desague?: Prisma.conexion_desagueCreateNestedManyWithoutSuministroInput;
    medidores?: Prisma.medidorCreateNestedManyWithoutSuministroInput;
    ordenTrabajos?: Prisma.orden_trabajoCreateNestedManyWithoutSuministroInput;
};
export type suministroUncheckedCreateWithoutPaisInput = {
    id_suministro?: number;
    id_eps?: number | null;
    id_ruta?: number | null;
    codigo_usuario?: string | null;
    nombre_titular?: string | null;
    documento_titular?: string | null;
    direccion?: string | null;
    referencia_direccion?: string | null;
    lat_predio?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    lon_predio?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    categoria_servicio?: string | null;
    estado_operativo_real?: string | null;
    fecha_alta?: Date | string | null;
    fecha_baja?: Date | string | null;
    conexiones_agua?: Prisma.conexion_aguaUncheckedCreateNestedManyWithoutSuministroInput;
    conexiones_desague?: Prisma.conexion_desagueUncheckedCreateNestedManyWithoutSuministroInput;
    medidores?: Prisma.medidorUncheckedCreateNestedManyWithoutSuministroInput;
    ordenTrabajos?: Prisma.orden_trabajoUncheckedCreateNestedManyWithoutSuministroInput;
};
export type suministroCreateOrConnectWithoutPaisInput = {
    where: Prisma.suministroWhereUniqueInput;
    create: Prisma.XOR<Prisma.suministroCreateWithoutPaisInput, Prisma.suministroUncheckedCreateWithoutPaisInput>;
};
export type suministroCreateManyPaisInputEnvelope = {
    data: Prisma.suministroCreateManyPaisInput | Prisma.suministroCreateManyPaisInput[];
    skipDuplicates?: boolean;
};
export type suministroUpsertWithWhereUniqueWithoutPaisInput = {
    where: Prisma.suministroWhereUniqueInput;
    update: Prisma.XOR<Prisma.suministroUpdateWithoutPaisInput, Prisma.suministroUncheckedUpdateWithoutPaisInput>;
    create: Prisma.XOR<Prisma.suministroCreateWithoutPaisInput, Prisma.suministroUncheckedCreateWithoutPaisInput>;
};
export type suministroUpdateWithWhereUniqueWithoutPaisInput = {
    where: Prisma.suministroWhereUniqueInput;
    data: Prisma.XOR<Prisma.suministroUpdateWithoutPaisInput, Prisma.suministroUncheckedUpdateWithoutPaisInput>;
};
export type suministroUpdateManyWithWhereWithoutPaisInput = {
    where: Prisma.suministroScalarWhereInput;
    data: Prisma.XOR<Prisma.suministroUpdateManyMutationInput, Prisma.suministroUncheckedUpdateManyWithoutPaisInput>;
};
export type suministroScalarWhereInput = {
    AND?: Prisma.suministroScalarWhereInput | Prisma.suministroScalarWhereInput[];
    OR?: Prisma.suministroScalarWhereInput[];
    NOT?: Prisma.suministroScalarWhereInput | Prisma.suministroScalarWhereInput[];
    id_suministro?: Prisma.IntFilter<"suministro"> | number;
    id_pais?: Prisma.IntNullableFilter<"suministro"> | number | null;
    id_eps?: Prisma.IntNullableFilter<"suministro"> | number | null;
    id_ruta?: Prisma.IntNullableFilter<"suministro"> | number | null;
    codigo_usuario?: Prisma.StringNullableFilter<"suministro"> | string | null;
    nombre_titular?: Prisma.StringNullableFilter<"suministro"> | string | null;
    documento_titular?: Prisma.StringNullableFilter<"suministro"> | string | null;
    direccion?: Prisma.StringNullableFilter<"suministro"> | string | null;
    referencia_direccion?: Prisma.StringNullableFilter<"suministro"> | string | null;
    lat_predio?: Prisma.DecimalNullableFilter<"suministro"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    lon_predio?: Prisma.DecimalNullableFilter<"suministro"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    categoria_servicio?: Prisma.StringNullableFilter<"suministro"> | string | null;
    estado_operativo_real?: Prisma.StringNullableFilter<"suministro"> | string | null;
    fecha_alta?: Prisma.DateTimeNullableFilter<"suministro"> | Date | string | null;
    fecha_baja?: Prisma.DateTimeNullableFilter<"suministro"> | Date | string | null;
};
export type suministroCreateWithoutEpsInput = {
    codigo_usuario?: string | null;
    nombre_titular?: string | null;
    documento_titular?: string | null;
    direccion?: string | null;
    referencia_direccion?: string | null;
    lat_predio?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    lon_predio?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    categoria_servicio?: string | null;
    estado_operativo_real?: string | null;
    fecha_alta?: Date | string | null;
    fecha_baja?: Date | string | null;
    pais?: Prisma.paisCreateNestedOneWithoutSuministrosInput;
    ruta?: Prisma.rutaCreateNestedOneWithoutSuministrosInput;
    conexiones_agua?: Prisma.conexion_aguaCreateNestedManyWithoutSuministroInput;
    conexiones_desague?: Prisma.conexion_desagueCreateNestedManyWithoutSuministroInput;
    medidores?: Prisma.medidorCreateNestedManyWithoutSuministroInput;
    ordenTrabajos?: Prisma.orden_trabajoCreateNestedManyWithoutSuministroInput;
};
export type suministroUncheckedCreateWithoutEpsInput = {
    id_suministro?: number;
    id_pais?: number | null;
    id_ruta?: number | null;
    codigo_usuario?: string | null;
    nombre_titular?: string | null;
    documento_titular?: string | null;
    direccion?: string | null;
    referencia_direccion?: string | null;
    lat_predio?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    lon_predio?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    categoria_servicio?: string | null;
    estado_operativo_real?: string | null;
    fecha_alta?: Date | string | null;
    fecha_baja?: Date | string | null;
    conexiones_agua?: Prisma.conexion_aguaUncheckedCreateNestedManyWithoutSuministroInput;
    conexiones_desague?: Prisma.conexion_desagueUncheckedCreateNestedManyWithoutSuministroInput;
    medidores?: Prisma.medidorUncheckedCreateNestedManyWithoutSuministroInput;
    ordenTrabajos?: Prisma.orden_trabajoUncheckedCreateNestedManyWithoutSuministroInput;
};
export type suministroCreateOrConnectWithoutEpsInput = {
    where: Prisma.suministroWhereUniqueInput;
    create: Prisma.XOR<Prisma.suministroCreateWithoutEpsInput, Prisma.suministroUncheckedCreateWithoutEpsInput>;
};
export type suministroCreateManyEpsInputEnvelope = {
    data: Prisma.suministroCreateManyEpsInput | Prisma.suministroCreateManyEpsInput[];
    skipDuplicates?: boolean;
};
export type suministroUpsertWithWhereUniqueWithoutEpsInput = {
    where: Prisma.suministroWhereUniqueInput;
    update: Prisma.XOR<Prisma.suministroUpdateWithoutEpsInput, Prisma.suministroUncheckedUpdateWithoutEpsInput>;
    create: Prisma.XOR<Prisma.suministroCreateWithoutEpsInput, Prisma.suministroUncheckedCreateWithoutEpsInput>;
};
export type suministroUpdateWithWhereUniqueWithoutEpsInput = {
    where: Prisma.suministroWhereUniqueInput;
    data: Prisma.XOR<Prisma.suministroUpdateWithoutEpsInput, Prisma.suministroUncheckedUpdateWithoutEpsInput>;
};
export type suministroUpdateManyWithWhereWithoutEpsInput = {
    where: Prisma.suministroScalarWhereInput;
    data: Prisma.XOR<Prisma.suministroUpdateManyMutationInput, Prisma.suministroUncheckedUpdateManyWithoutEpsInput>;
};
export type suministroCreateWithoutRutaInput = {
    codigo_usuario?: string | null;
    nombre_titular?: string | null;
    documento_titular?: string | null;
    direccion?: string | null;
    referencia_direccion?: string | null;
    lat_predio?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    lon_predio?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    categoria_servicio?: string | null;
    estado_operativo_real?: string | null;
    fecha_alta?: Date | string | null;
    fecha_baja?: Date | string | null;
    pais?: Prisma.paisCreateNestedOneWithoutSuministrosInput;
    eps?: Prisma.epsCreateNestedOneWithoutSuministrosInput;
    conexiones_agua?: Prisma.conexion_aguaCreateNestedManyWithoutSuministroInput;
    conexiones_desague?: Prisma.conexion_desagueCreateNestedManyWithoutSuministroInput;
    medidores?: Prisma.medidorCreateNestedManyWithoutSuministroInput;
    ordenTrabajos?: Prisma.orden_trabajoCreateNestedManyWithoutSuministroInput;
};
export type suministroUncheckedCreateWithoutRutaInput = {
    id_suministro?: number;
    id_pais?: number | null;
    id_eps?: number | null;
    codigo_usuario?: string | null;
    nombre_titular?: string | null;
    documento_titular?: string | null;
    direccion?: string | null;
    referencia_direccion?: string | null;
    lat_predio?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    lon_predio?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    categoria_servicio?: string | null;
    estado_operativo_real?: string | null;
    fecha_alta?: Date | string | null;
    fecha_baja?: Date | string | null;
    conexiones_agua?: Prisma.conexion_aguaUncheckedCreateNestedManyWithoutSuministroInput;
    conexiones_desague?: Prisma.conexion_desagueUncheckedCreateNestedManyWithoutSuministroInput;
    medidores?: Prisma.medidorUncheckedCreateNestedManyWithoutSuministroInput;
    ordenTrabajos?: Prisma.orden_trabajoUncheckedCreateNestedManyWithoutSuministroInput;
};
export type suministroCreateOrConnectWithoutRutaInput = {
    where: Prisma.suministroWhereUniqueInput;
    create: Prisma.XOR<Prisma.suministroCreateWithoutRutaInput, Prisma.suministroUncheckedCreateWithoutRutaInput>;
};
export type suministroCreateManyRutaInputEnvelope = {
    data: Prisma.suministroCreateManyRutaInput | Prisma.suministroCreateManyRutaInput[];
    skipDuplicates?: boolean;
};
export type suministroUpsertWithWhereUniqueWithoutRutaInput = {
    where: Prisma.suministroWhereUniqueInput;
    update: Prisma.XOR<Prisma.suministroUpdateWithoutRutaInput, Prisma.suministroUncheckedUpdateWithoutRutaInput>;
    create: Prisma.XOR<Prisma.suministroCreateWithoutRutaInput, Prisma.suministroUncheckedCreateWithoutRutaInput>;
};
export type suministroUpdateWithWhereUniqueWithoutRutaInput = {
    where: Prisma.suministroWhereUniqueInput;
    data: Prisma.XOR<Prisma.suministroUpdateWithoutRutaInput, Prisma.suministroUncheckedUpdateWithoutRutaInput>;
};
export type suministroUpdateManyWithWhereWithoutRutaInput = {
    where: Prisma.suministroScalarWhereInput;
    data: Prisma.XOR<Prisma.suministroUpdateManyMutationInput, Prisma.suministroUncheckedUpdateManyWithoutRutaInput>;
};
export type suministroCreateWithoutConexiones_aguaInput = {
    codigo_usuario?: string | null;
    nombre_titular?: string | null;
    documento_titular?: string | null;
    direccion?: string | null;
    referencia_direccion?: string | null;
    lat_predio?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    lon_predio?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    categoria_servicio?: string | null;
    estado_operativo_real?: string | null;
    fecha_alta?: Date | string | null;
    fecha_baja?: Date | string | null;
    pais?: Prisma.paisCreateNestedOneWithoutSuministrosInput;
    eps?: Prisma.epsCreateNestedOneWithoutSuministrosInput;
    ruta?: Prisma.rutaCreateNestedOneWithoutSuministrosInput;
    conexiones_desague?: Prisma.conexion_desagueCreateNestedManyWithoutSuministroInput;
    medidores?: Prisma.medidorCreateNestedManyWithoutSuministroInput;
    ordenTrabajos?: Prisma.orden_trabajoCreateNestedManyWithoutSuministroInput;
};
export type suministroUncheckedCreateWithoutConexiones_aguaInput = {
    id_suministro?: number;
    id_pais?: number | null;
    id_eps?: number | null;
    id_ruta?: number | null;
    codigo_usuario?: string | null;
    nombre_titular?: string | null;
    documento_titular?: string | null;
    direccion?: string | null;
    referencia_direccion?: string | null;
    lat_predio?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    lon_predio?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    categoria_servicio?: string | null;
    estado_operativo_real?: string | null;
    fecha_alta?: Date | string | null;
    fecha_baja?: Date | string | null;
    conexiones_desague?: Prisma.conexion_desagueUncheckedCreateNestedManyWithoutSuministroInput;
    medidores?: Prisma.medidorUncheckedCreateNestedManyWithoutSuministroInput;
    ordenTrabajos?: Prisma.orden_trabajoUncheckedCreateNestedManyWithoutSuministroInput;
};
export type suministroCreateOrConnectWithoutConexiones_aguaInput = {
    where: Prisma.suministroWhereUniqueInput;
    create: Prisma.XOR<Prisma.suministroCreateWithoutConexiones_aguaInput, Prisma.suministroUncheckedCreateWithoutConexiones_aguaInput>;
};
export type suministroUpsertWithoutConexiones_aguaInput = {
    update: Prisma.XOR<Prisma.suministroUpdateWithoutConexiones_aguaInput, Prisma.suministroUncheckedUpdateWithoutConexiones_aguaInput>;
    create: Prisma.XOR<Prisma.suministroCreateWithoutConexiones_aguaInput, Prisma.suministroUncheckedCreateWithoutConexiones_aguaInput>;
    where?: Prisma.suministroWhereInput;
};
export type suministroUpdateToOneWithWhereWithoutConexiones_aguaInput = {
    where?: Prisma.suministroWhereInput;
    data: Prisma.XOR<Prisma.suministroUpdateWithoutConexiones_aguaInput, Prisma.suministroUncheckedUpdateWithoutConexiones_aguaInput>;
};
export type suministroUpdateWithoutConexiones_aguaInput = {
    codigo_usuario?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nombre_titular?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    documento_titular?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    direccion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    referencia_direccion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lat_predio?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    lon_predio?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    categoria_servicio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado_operativo_real?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    fecha_alta?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fecha_baja?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    pais?: Prisma.paisUpdateOneWithoutSuministrosNestedInput;
    eps?: Prisma.epsUpdateOneWithoutSuministrosNestedInput;
    ruta?: Prisma.rutaUpdateOneWithoutSuministrosNestedInput;
    conexiones_desague?: Prisma.conexion_desagueUpdateManyWithoutSuministroNestedInput;
    medidores?: Prisma.medidorUpdateManyWithoutSuministroNestedInput;
    ordenTrabajos?: Prisma.orden_trabajoUpdateManyWithoutSuministroNestedInput;
};
export type suministroUncheckedUpdateWithoutConexiones_aguaInput = {
    id_suministro?: Prisma.IntFieldUpdateOperationsInput | number;
    id_pais?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_ruta?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    codigo_usuario?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nombre_titular?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    documento_titular?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    direccion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    referencia_direccion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lat_predio?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    lon_predio?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    categoria_servicio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado_operativo_real?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    fecha_alta?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fecha_baja?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    conexiones_desague?: Prisma.conexion_desagueUncheckedUpdateManyWithoutSuministroNestedInput;
    medidores?: Prisma.medidorUncheckedUpdateManyWithoutSuministroNestedInput;
    ordenTrabajos?: Prisma.orden_trabajoUncheckedUpdateManyWithoutSuministroNestedInput;
};
export type suministroCreateWithoutConexiones_desagueInput = {
    codigo_usuario?: string | null;
    nombre_titular?: string | null;
    documento_titular?: string | null;
    direccion?: string | null;
    referencia_direccion?: string | null;
    lat_predio?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    lon_predio?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    categoria_servicio?: string | null;
    estado_operativo_real?: string | null;
    fecha_alta?: Date | string | null;
    fecha_baja?: Date | string | null;
    pais?: Prisma.paisCreateNestedOneWithoutSuministrosInput;
    eps?: Prisma.epsCreateNestedOneWithoutSuministrosInput;
    ruta?: Prisma.rutaCreateNestedOneWithoutSuministrosInput;
    conexiones_agua?: Prisma.conexion_aguaCreateNestedManyWithoutSuministroInput;
    medidores?: Prisma.medidorCreateNestedManyWithoutSuministroInput;
    ordenTrabajos?: Prisma.orden_trabajoCreateNestedManyWithoutSuministroInput;
};
export type suministroUncheckedCreateWithoutConexiones_desagueInput = {
    id_suministro?: number;
    id_pais?: number | null;
    id_eps?: number | null;
    id_ruta?: number | null;
    codigo_usuario?: string | null;
    nombre_titular?: string | null;
    documento_titular?: string | null;
    direccion?: string | null;
    referencia_direccion?: string | null;
    lat_predio?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    lon_predio?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    categoria_servicio?: string | null;
    estado_operativo_real?: string | null;
    fecha_alta?: Date | string | null;
    fecha_baja?: Date | string | null;
    conexiones_agua?: Prisma.conexion_aguaUncheckedCreateNestedManyWithoutSuministroInput;
    medidores?: Prisma.medidorUncheckedCreateNestedManyWithoutSuministroInput;
    ordenTrabajos?: Prisma.orden_trabajoUncheckedCreateNestedManyWithoutSuministroInput;
};
export type suministroCreateOrConnectWithoutConexiones_desagueInput = {
    where: Prisma.suministroWhereUniqueInput;
    create: Prisma.XOR<Prisma.suministroCreateWithoutConexiones_desagueInput, Prisma.suministroUncheckedCreateWithoutConexiones_desagueInput>;
};
export type suministroUpsertWithoutConexiones_desagueInput = {
    update: Prisma.XOR<Prisma.suministroUpdateWithoutConexiones_desagueInput, Prisma.suministroUncheckedUpdateWithoutConexiones_desagueInput>;
    create: Prisma.XOR<Prisma.suministroCreateWithoutConexiones_desagueInput, Prisma.suministroUncheckedCreateWithoutConexiones_desagueInput>;
    where?: Prisma.suministroWhereInput;
};
export type suministroUpdateToOneWithWhereWithoutConexiones_desagueInput = {
    where?: Prisma.suministroWhereInput;
    data: Prisma.XOR<Prisma.suministroUpdateWithoutConexiones_desagueInput, Prisma.suministroUncheckedUpdateWithoutConexiones_desagueInput>;
};
export type suministroUpdateWithoutConexiones_desagueInput = {
    codigo_usuario?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nombre_titular?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    documento_titular?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    direccion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    referencia_direccion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lat_predio?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    lon_predio?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    categoria_servicio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado_operativo_real?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    fecha_alta?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fecha_baja?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    pais?: Prisma.paisUpdateOneWithoutSuministrosNestedInput;
    eps?: Prisma.epsUpdateOneWithoutSuministrosNestedInput;
    ruta?: Prisma.rutaUpdateOneWithoutSuministrosNestedInput;
    conexiones_agua?: Prisma.conexion_aguaUpdateManyWithoutSuministroNestedInput;
    medidores?: Prisma.medidorUpdateManyWithoutSuministroNestedInput;
    ordenTrabajos?: Prisma.orden_trabajoUpdateManyWithoutSuministroNestedInput;
};
export type suministroUncheckedUpdateWithoutConexiones_desagueInput = {
    id_suministro?: Prisma.IntFieldUpdateOperationsInput | number;
    id_pais?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_ruta?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    codigo_usuario?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nombre_titular?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    documento_titular?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    direccion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    referencia_direccion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lat_predio?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    lon_predio?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    categoria_servicio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado_operativo_real?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    fecha_alta?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fecha_baja?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    conexiones_agua?: Prisma.conexion_aguaUncheckedUpdateManyWithoutSuministroNestedInput;
    medidores?: Prisma.medidorUncheckedUpdateManyWithoutSuministroNestedInput;
    ordenTrabajos?: Prisma.orden_trabajoUncheckedUpdateManyWithoutSuministroNestedInput;
};
export type suministroCreateWithoutMedidoresInput = {
    codigo_usuario?: string | null;
    nombre_titular?: string | null;
    documento_titular?: string | null;
    direccion?: string | null;
    referencia_direccion?: string | null;
    lat_predio?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    lon_predio?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    categoria_servicio?: string | null;
    estado_operativo_real?: string | null;
    fecha_alta?: Date | string | null;
    fecha_baja?: Date | string | null;
    pais?: Prisma.paisCreateNestedOneWithoutSuministrosInput;
    eps?: Prisma.epsCreateNestedOneWithoutSuministrosInput;
    ruta?: Prisma.rutaCreateNestedOneWithoutSuministrosInput;
    conexiones_agua?: Prisma.conexion_aguaCreateNestedManyWithoutSuministroInput;
    conexiones_desague?: Prisma.conexion_desagueCreateNestedManyWithoutSuministroInput;
    ordenTrabajos?: Prisma.orden_trabajoCreateNestedManyWithoutSuministroInput;
};
export type suministroUncheckedCreateWithoutMedidoresInput = {
    id_suministro?: number;
    id_pais?: number | null;
    id_eps?: number | null;
    id_ruta?: number | null;
    codigo_usuario?: string | null;
    nombre_titular?: string | null;
    documento_titular?: string | null;
    direccion?: string | null;
    referencia_direccion?: string | null;
    lat_predio?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    lon_predio?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    categoria_servicio?: string | null;
    estado_operativo_real?: string | null;
    fecha_alta?: Date | string | null;
    fecha_baja?: Date | string | null;
    conexiones_agua?: Prisma.conexion_aguaUncheckedCreateNestedManyWithoutSuministroInput;
    conexiones_desague?: Prisma.conexion_desagueUncheckedCreateNestedManyWithoutSuministroInput;
    ordenTrabajos?: Prisma.orden_trabajoUncheckedCreateNestedManyWithoutSuministroInput;
};
export type suministroCreateOrConnectWithoutMedidoresInput = {
    where: Prisma.suministroWhereUniqueInput;
    create: Prisma.XOR<Prisma.suministroCreateWithoutMedidoresInput, Prisma.suministroUncheckedCreateWithoutMedidoresInput>;
};
export type suministroUpsertWithoutMedidoresInput = {
    update: Prisma.XOR<Prisma.suministroUpdateWithoutMedidoresInput, Prisma.suministroUncheckedUpdateWithoutMedidoresInput>;
    create: Prisma.XOR<Prisma.suministroCreateWithoutMedidoresInput, Prisma.suministroUncheckedCreateWithoutMedidoresInput>;
    where?: Prisma.suministroWhereInput;
};
export type suministroUpdateToOneWithWhereWithoutMedidoresInput = {
    where?: Prisma.suministroWhereInput;
    data: Prisma.XOR<Prisma.suministroUpdateWithoutMedidoresInput, Prisma.suministroUncheckedUpdateWithoutMedidoresInput>;
};
export type suministroUpdateWithoutMedidoresInput = {
    codigo_usuario?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nombre_titular?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    documento_titular?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    direccion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    referencia_direccion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lat_predio?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    lon_predio?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    categoria_servicio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado_operativo_real?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    fecha_alta?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fecha_baja?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    pais?: Prisma.paisUpdateOneWithoutSuministrosNestedInput;
    eps?: Prisma.epsUpdateOneWithoutSuministrosNestedInput;
    ruta?: Prisma.rutaUpdateOneWithoutSuministrosNestedInput;
    conexiones_agua?: Prisma.conexion_aguaUpdateManyWithoutSuministroNestedInput;
    conexiones_desague?: Prisma.conexion_desagueUpdateManyWithoutSuministroNestedInput;
    ordenTrabajos?: Prisma.orden_trabajoUpdateManyWithoutSuministroNestedInput;
};
export type suministroUncheckedUpdateWithoutMedidoresInput = {
    id_suministro?: Prisma.IntFieldUpdateOperationsInput | number;
    id_pais?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_ruta?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    codigo_usuario?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nombre_titular?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    documento_titular?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    direccion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    referencia_direccion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lat_predio?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    lon_predio?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    categoria_servicio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado_operativo_real?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    fecha_alta?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fecha_baja?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    conexiones_agua?: Prisma.conexion_aguaUncheckedUpdateManyWithoutSuministroNestedInput;
    conexiones_desague?: Prisma.conexion_desagueUncheckedUpdateManyWithoutSuministroNestedInput;
    ordenTrabajos?: Prisma.orden_trabajoUncheckedUpdateManyWithoutSuministroNestedInput;
};
export type suministroCreateWithoutOrdenTrabajosInput = {
    codigo_usuario?: string | null;
    nombre_titular?: string | null;
    documento_titular?: string | null;
    direccion?: string | null;
    referencia_direccion?: string | null;
    lat_predio?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    lon_predio?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    categoria_servicio?: string | null;
    estado_operativo_real?: string | null;
    fecha_alta?: Date | string | null;
    fecha_baja?: Date | string | null;
    pais?: Prisma.paisCreateNestedOneWithoutSuministrosInput;
    eps?: Prisma.epsCreateNestedOneWithoutSuministrosInput;
    ruta?: Prisma.rutaCreateNestedOneWithoutSuministrosInput;
    conexiones_agua?: Prisma.conexion_aguaCreateNestedManyWithoutSuministroInput;
    conexiones_desague?: Prisma.conexion_desagueCreateNestedManyWithoutSuministroInput;
    medidores?: Prisma.medidorCreateNestedManyWithoutSuministroInput;
};
export type suministroUncheckedCreateWithoutOrdenTrabajosInput = {
    id_suministro?: number;
    id_pais?: number | null;
    id_eps?: number | null;
    id_ruta?: number | null;
    codigo_usuario?: string | null;
    nombre_titular?: string | null;
    documento_titular?: string | null;
    direccion?: string | null;
    referencia_direccion?: string | null;
    lat_predio?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    lon_predio?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    categoria_servicio?: string | null;
    estado_operativo_real?: string | null;
    fecha_alta?: Date | string | null;
    fecha_baja?: Date | string | null;
    conexiones_agua?: Prisma.conexion_aguaUncheckedCreateNestedManyWithoutSuministroInput;
    conexiones_desague?: Prisma.conexion_desagueUncheckedCreateNestedManyWithoutSuministroInput;
    medidores?: Prisma.medidorUncheckedCreateNestedManyWithoutSuministroInput;
};
export type suministroCreateOrConnectWithoutOrdenTrabajosInput = {
    where: Prisma.suministroWhereUniqueInput;
    create: Prisma.XOR<Prisma.suministroCreateWithoutOrdenTrabajosInput, Prisma.suministroUncheckedCreateWithoutOrdenTrabajosInput>;
};
export type suministroUpsertWithoutOrdenTrabajosInput = {
    update: Prisma.XOR<Prisma.suministroUpdateWithoutOrdenTrabajosInput, Prisma.suministroUncheckedUpdateWithoutOrdenTrabajosInput>;
    create: Prisma.XOR<Prisma.suministroCreateWithoutOrdenTrabajosInput, Prisma.suministroUncheckedCreateWithoutOrdenTrabajosInput>;
    where?: Prisma.suministroWhereInput;
};
export type suministroUpdateToOneWithWhereWithoutOrdenTrabajosInput = {
    where?: Prisma.suministroWhereInput;
    data: Prisma.XOR<Prisma.suministroUpdateWithoutOrdenTrabajosInput, Prisma.suministroUncheckedUpdateWithoutOrdenTrabajosInput>;
};
export type suministroUpdateWithoutOrdenTrabajosInput = {
    codigo_usuario?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nombre_titular?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    documento_titular?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    direccion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    referencia_direccion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lat_predio?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    lon_predio?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    categoria_servicio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado_operativo_real?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    fecha_alta?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fecha_baja?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    pais?: Prisma.paisUpdateOneWithoutSuministrosNestedInput;
    eps?: Prisma.epsUpdateOneWithoutSuministrosNestedInput;
    ruta?: Prisma.rutaUpdateOneWithoutSuministrosNestedInput;
    conexiones_agua?: Prisma.conexion_aguaUpdateManyWithoutSuministroNestedInput;
    conexiones_desague?: Prisma.conexion_desagueUpdateManyWithoutSuministroNestedInput;
    medidores?: Prisma.medidorUpdateManyWithoutSuministroNestedInput;
};
export type suministroUncheckedUpdateWithoutOrdenTrabajosInput = {
    id_suministro?: Prisma.IntFieldUpdateOperationsInput | number;
    id_pais?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_ruta?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    codigo_usuario?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nombre_titular?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    documento_titular?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    direccion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    referencia_direccion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lat_predio?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    lon_predio?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    categoria_servicio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado_operativo_real?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    fecha_alta?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fecha_baja?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    conexiones_agua?: Prisma.conexion_aguaUncheckedUpdateManyWithoutSuministroNestedInput;
    conexiones_desague?: Prisma.conexion_desagueUncheckedUpdateManyWithoutSuministroNestedInput;
    medidores?: Prisma.medidorUncheckedUpdateManyWithoutSuministroNestedInput;
};
export type suministroCreateManyPaisInput = {
    id_suministro?: number;
    id_eps?: number | null;
    id_ruta?: number | null;
    codigo_usuario?: string | null;
    nombre_titular?: string | null;
    documento_titular?: string | null;
    direccion?: string | null;
    referencia_direccion?: string | null;
    lat_predio?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    lon_predio?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    categoria_servicio?: string | null;
    estado_operativo_real?: string | null;
    fecha_alta?: Date | string | null;
    fecha_baja?: Date | string | null;
};
export type suministroUpdateWithoutPaisInput = {
    codigo_usuario?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nombre_titular?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    documento_titular?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    direccion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    referencia_direccion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lat_predio?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    lon_predio?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    categoria_servicio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado_operativo_real?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    fecha_alta?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fecha_baja?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    eps?: Prisma.epsUpdateOneWithoutSuministrosNestedInput;
    ruta?: Prisma.rutaUpdateOneWithoutSuministrosNestedInput;
    conexiones_agua?: Prisma.conexion_aguaUpdateManyWithoutSuministroNestedInput;
    conexiones_desague?: Prisma.conexion_desagueUpdateManyWithoutSuministroNestedInput;
    medidores?: Prisma.medidorUpdateManyWithoutSuministroNestedInput;
    ordenTrabajos?: Prisma.orden_trabajoUpdateManyWithoutSuministroNestedInput;
};
export type suministroUncheckedUpdateWithoutPaisInput = {
    id_suministro?: Prisma.IntFieldUpdateOperationsInput | number;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_ruta?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    codigo_usuario?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nombre_titular?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    documento_titular?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    direccion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    referencia_direccion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lat_predio?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    lon_predio?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    categoria_servicio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado_operativo_real?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    fecha_alta?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fecha_baja?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    conexiones_agua?: Prisma.conexion_aguaUncheckedUpdateManyWithoutSuministroNestedInput;
    conexiones_desague?: Prisma.conexion_desagueUncheckedUpdateManyWithoutSuministroNestedInput;
    medidores?: Prisma.medidorUncheckedUpdateManyWithoutSuministroNestedInput;
    ordenTrabajos?: Prisma.orden_trabajoUncheckedUpdateManyWithoutSuministroNestedInput;
};
export type suministroUncheckedUpdateManyWithoutPaisInput = {
    id_suministro?: Prisma.IntFieldUpdateOperationsInput | number;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_ruta?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    codigo_usuario?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nombre_titular?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    documento_titular?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    direccion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    referencia_direccion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lat_predio?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    lon_predio?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    categoria_servicio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado_operativo_real?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    fecha_alta?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fecha_baja?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type suministroCreateManyEpsInput = {
    id_suministro?: number;
    id_pais?: number | null;
    id_ruta?: number | null;
    codigo_usuario?: string | null;
    nombre_titular?: string | null;
    documento_titular?: string | null;
    direccion?: string | null;
    referencia_direccion?: string | null;
    lat_predio?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    lon_predio?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    categoria_servicio?: string | null;
    estado_operativo_real?: string | null;
    fecha_alta?: Date | string | null;
    fecha_baja?: Date | string | null;
};
export type suministroUpdateWithoutEpsInput = {
    codigo_usuario?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nombre_titular?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    documento_titular?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    direccion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    referencia_direccion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lat_predio?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    lon_predio?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    categoria_servicio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado_operativo_real?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    fecha_alta?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fecha_baja?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    pais?: Prisma.paisUpdateOneWithoutSuministrosNestedInput;
    ruta?: Prisma.rutaUpdateOneWithoutSuministrosNestedInput;
    conexiones_agua?: Prisma.conexion_aguaUpdateManyWithoutSuministroNestedInput;
    conexiones_desague?: Prisma.conexion_desagueUpdateManyWithoutSuministroNestedInput;
    medidores?: Prisma.medidorUpdateManyWithoutSuministroNestedInput;
    ordenTrabajos?: Prisma.orden_trabajoUpdateManyWithoutSuministroNestedInput;
};
export type suministroUncheckedUpdateWithoutEpsInput = {
    id_suministro?: Prisma.IntFieldUpdateOperationsInput | number;
    id_pais?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_ruta?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    codigo_usuario?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nombre_titular?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    documento_titular?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    direccion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    referencia_direccion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lat_predio?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    lon_predio?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    categoria_servicio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado_operativo_real?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    fecha_alta?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fecha_baja?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    conexiones_agua?: Prisma.conexion_aguaUncheckedUpdateManyWithoutSuministroNestedInput;
    conexiones_desague?: Prisma.conexion_desagueUncheckedUpdateManyWithoutSuministroNestedInput;
    medidores?: Prisma.medidorUncheckedUpdateManyWithoutSuministroNestedInput;
    ordenTrabajos?: Prisma.orden_trabajoUncheckedUpdateManyWithoutSuministroNestedInput;
};
export type suministroUncheckedUpdateManyWithoutEpsInput = {
    id_suministro?: Prisma.IntFieldUpdateOperationsInput | number;
    id_pais?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_ruta?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    codigo_usuario?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nombre_titular?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    documento_titular?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    direccion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    referencia_direccion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lat_predio?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    lon_predio?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    categoria_servicio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado_operativo_real?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    fecha_alta?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fecha_baja?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type suministroCreateManyRutaInput = {
    id_suministro?: number;
    id_pais?: number | null;
    id_eps?: number | null;
    codigo_usuario?: string | null;
    nombre_titular?: string | null;
    documento_titular?: string | null;
    direccion?: string | null;
    referencia_direccion?: string | null;
    lat_predio?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    lon_predio?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    categoria_servicio?: string | null;
    estado_operativo_real?: string | null;
    fecha_alta?: Date | string | null;
    fecha_baja?: Date | string | null;
};
export type suministroUpdateWithoutRutaInput = {
    codigo_usuario?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nombre_titular?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    documento_titular?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    direccion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    referencia_direccion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lat_predio?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    lon_predio?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    categoria_servicio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado_operativo_real?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    fecha_alta?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fecha_baja?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    pais?: Prisma.paisUpdateOneWithoutSuministrosNestedInput;
    eps?: Prisma.epsUpdateOneWithoutSuministrosNestedInput;
    conexiones_agua?: Prisma.conexion_aguaUpdateManyWithoutSuministroNestedInput;
    conexiones_desague?: Prisma.conexion_desagueUpdateManyWithoutSuministroNestedInput;
    medidores?: Prisma.medidorUpdateManyWithoutSuministroNestedInput;
    ordenTrabajos?: Prisma.orden_trabajoUpdateManyWithoutSuministroNestedInput;
};
export type suministroUncheckedUpdateWithoutRutaInput = {
    id_suministro?: Prisma.IntFieldUpdateOperationsInput | number;
    id_pais?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    codigo_usuario?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nombre_titular?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    documento_titular?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    direccion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    referencia_direccion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lat_predio?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    lon_predio?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    categoria_servicio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado_operativo_real?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    fecha_alta?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fecha_baja?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    conexiones_agua?: Prisma.conexion_aguaUncheckedUpdateManyWithoutSuministroNestedInput;
    conexiones_desague?: Prisma.conexion_desagueUncheckedUpdateManyWithoutSuministroNestedInput;
    medidores?: Prisma.medidorUncheckedUpdateManyWithoutSuministroNestedInput;
    ordenTrabajos?: Prisma.orden_trabajoUncheckedUpdateManyWithoutSuministroNestedInput;
};
export type suministroUncheckedUpdateManyWithoutRutaInput = {
    id_suministro?: Prisma.IntFieldUpdateOperationsInput | number;
    id_pais?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    codigo_usuario?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nombre_titular?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    documento_titular?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    direccion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    referencia_direccion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lat_predio?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    lon_predio?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    categoria_servicio?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado_operativo_real?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    fecha_alta?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    fecha_baja?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
/**
 * Count Type SuministroCountOutputType
 */
export type SuministroCountOutputType = {
    conexiones_agua: number;
    conexiones_desague: number;
    medidores: number;
    ordenTrabajos: number;
};
export type SuministroCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    conexiones_agua?: boolean | SuministroCountOutputTypeCountConexiones_aguaArgs;
    conexiones_desague?: boolean | SuministroCountOutputTypeCountConexiones_desagueArgs;
    medidores?: boolean | SuministroCountOutputTypeCountMedidoresArgs;
    ordenTrabajos?: boolean | SuministroCountOutputTypeCountOrdenTrabajosArgs;
};
/**
 * SuministroCountOutputType without action
 */
export type SuministroCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SuministroCountOutputType
     */
    select?: Prisma.SuministroCountOutputTypeSelect<ExtArgs> | null;
};
/**
 * SuministroCountOutputType without action
 */
export type SuministroCountOutputTypeCountConexiones_aguaArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.conexion_aguaWhereInput;
};
/**
 * SuministroCountOutputType without action
 */
export type SuministroCountOutputTypeCountConexiones_desagueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.conexion_desagueWhereInput;
};
/**
 * SuministroCountOutputType without action
 */
export type SuministroCountOutputTypeCountMedidoresArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.medidorWhereInput;
};
/**
 * SuministroCountOutputType without action
 */
export type SuministroCountOutputTypeCountOrdenTrabajosArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.orden_trabajoWhereInput;
};
export type suministroSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id_suministro?: boolean;
    id_pais?: boolean;
    id_eps?: boolean;
    id_ruta?: boolean;
    codigo_usuario?: boolean;
    nombre_titular?: boolean;
    documento_titular?: boolean;
    direccion?: boolean;
    referencia_direccion?: boolean;
    lat_predio?: boolean;
    lon_predio?: boolean;
    categoria_servicio?: boolean;
    estado_operativo_real?: boolean;
    fecha_alta?: boolean;
    fecha_baja?: boolean;
    pais?: boolean | Prisma.suministro$paisArgs<ExtArgs>;
    eps?: boolean | Prisma.suministro$epsArgs<ExtArgs>;
    ruta?: boolean | Prisma.suministro$rutaArgs<ExtArgs>;
    conexiones_agua?: boolean | Prisma.suministro$conexiones_aguaArgs<ExtArgs>;
    conexiones_desague?: boolean | Prisma.suministro$conexiones_desagueArgs<ExtArgs>;
    medidores?: boolean | Prisma.suministro$medidoresArgs<ExtArgs>;
    ordenTrabajos?: boolean | Prisma.suministro$ordenTrabajosArgs<ExtArgs>;
    _count?: boolean | Prisma.SuministroCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["suministro"]>;
export type suministroSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id_suministro?: boolean;
    id_pais?: boolean;
    id_eps?: boolean;
    id_ruta?: boolean;
    codigo_usuario?: boolean;
    nombre_titular?: boolean;
    documento_titular?: boolean;
    direccion?: boolean;
    referencia_direccion?: boolean;
    lat_predio?: boolean;
    lon_predio?: boolean;
    categoria_servicio?: boolean;
    estado_operativo_real?: boolean;
    fecha_alta?: boolean;
    fecha_baja?: boolean;
    pais?: boolean | Prisma.suministro$paisArgs<ExtArgs>;
    eps?: boolean | Prisma.suministro$epsArgs<ExtArgs>;
    ruta?: boolean | Prisma.suministro$rutaArgs<ExtArgs>;
}, ExtArgs["result"]["suministro"]>;
export type suministroSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id_suministro?: boolean;
    id_pais?: boolean;
    id_eps?: boolean;
    id_ruta?: boolean;
    codigo_usuario?: boolean;
    nombre_titular?: boolean;
    documento_titular?: boolean;
    direccion?: boolean;
    referencia_direccion?: boolean;
    lat_predio?: boolean;
    lon_predio?: boolean;
    categoria_servicio?: boolean;
    estado_operativo_real?: boolean;
    fecha_alta?: boolean;
    fecha_baja?: boolean;
    pais?: boolean | Prisma.suministro$paisArgs<ExtArgs>;
    eps?: boolean | Prisma.suministro$epsArgs<ExtArgs>;
    ruta?: boolean | Prisma.suministro$rutaArgs<ExtArgs>;
}, ExtArgs["result"]["suministro"]>;
export type suministroSelectScalar = {
    id_suministro?: boolean;
    id_pais?: boolean;
    id_eps?: boolean;
    id_ruta?: boolean;
    codigo_usuario?: boolean;
    nombre_titular?: boolean;
    documento_titular?: boolean;
    direccion?: boolean;
    referencia_direccion?: boolean;
    lat_predio?: boolean;
    lon_predio?: boolean;
    categoria_servicio?: boolean;
    estado_operativo_real?: boolean;
    fecha_alta?: boolean;
    fecha_baja?: boolean;
};
export type suministroOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id_suministro" | "id_pais" | "id_eps" | "id_ruta" | "codigo_usuario" | "nombre_titular" | "documento_titular" | "direccion" | "referencia_direccion" | "lat_predio" | "lon_predio" | "categoria_servicio" | "estado_operativo_real" | "fecha_alta" | "fecha_baja", ExtArgs["result"]["suministro"]>;
export type suministroInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    pais?: boolean | Prisma.suministro$paisArgs<ExtArgs>;
    eps?: boolean | Prisma.suministro$epsArgs<ExtArgs>;
    ruta?: boolean | Prisma.suministro$rutaArgs<ExtArgs>;
    conexiones_agua?: boolean | Prisma.suministro$conexiones_aguaArgs<ExtArgs>;
    conexiones_desague?: boolean | Prisma.suministro$conexiones_desagueArgs<ExtArgs>;
    medidores?: boolean | Prisma.suministro$medidoresArgs<ExtArgs>;
    ordenTrabajos?: boolean | Prisma.suministro$ordenTrabajosArgs<ExtArgs>;
    _count?: boolean | Prisma.SuministroCountOutputTypeDefaultArgs<ExtArgs>;
};
export type suministroIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    pais?: boolean | Prisma.suministro$paisArgs<ExtArgs>;
    eps?: boolean | Prisma.suministro$epsArgs<ExtArgs>;
    ruta?: boolean | Prisma.suministro$rutaArgs<ExtArgs>;
};
export type suministroIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    pais?: boolean | Prisma.suministro$paisArgs<ExtArgs>;
    eps?: boolean | Prisma.suministro$epsArgs<ExtArgs>;
    ruta?: boolean | Prisma.suministro$rutaArgs<ExtArgs>;
};
export type $suministroPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "suministro";
    objects: {
        pais: Prisma.$paisPayload<ExtArgs> | null;
        eps: Prisma.$epsPayload<ExtArgs> | null;
        ruta: Prisma.$rutaPayload<ExtArgs> | null;
        conexiones_agua: Prisma.$conexion_aguaPayload<ExtArgs>[];
        conexiones_desague: Prisma.$conexion_desaguePayload<ExtArgs>[];
        medidores: Prisma.$medidorPayload<ExtArgs>[];
        ordenTrabajos: Prisma.$orden_trabajoPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id_suministro: number;
        id_pais: number | null;
        id_eps: number | null;
        id_ruta: number | null;
        codigo_usuario: string | null;
        nombre_titular: string | null;
        documento_titular: string | null;
        direccion: string | null;
        referencia_direccion: string | null;
        lat_predio: runtime.Decimal | null;
        lon_predio: runtime.Decimal | null;
        categoria_servicio: string | null;
        estado_operativo_real: string | null;
        fecha_alta: Date | null;
        fecha_baja: Date | null;
    }, ExtArgs["result"]["suministro"]>;
    composites: {};
};
export type suministroGetPayload<S extends boolean | null | undefined | suministroDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$suministroPayload, S>;
export type suministroCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<suministroFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: SuministroCountAggregateInputType | true;
};
export interface suministroDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['suministro'];
        meta: {
            name: 'suministro';
        };
    };
    /**
     * Find zero or one Suministro that matches the filter.
     * @param {suministroFindUniqueArgs} args - Arguments to find a Suministro
     * @example
     * // Get one Suministro
     * const suministro = await prisma.suministro.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends suministroFindUniqueArgs>(args: Prisma.SelectSubset<T, suministroFindUniqueArgs<ExtArgs>>): Prisma.Prisma__suministroClient<runtime.Types.Result.GetResult<Prisma.$suministroPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one Suministro that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {suministroFindUniqueOrThrowArgs} args - Arguments to find a Suministro
     * @example
     * // Get one Suministro
     * const suministro = await prisma.suministro.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends suministroFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, suministroFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__suministroClient<runtime.Types.Result.GetResult<Prisma.$suministroPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Suministro that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {suministroFindFirstArgs} args - Arguments to find a Suministro
     * @example
     * // Get one Suministro
     * const suministro = await prisma.suministro.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends suministroFindFirstArgs>(args?: Prisma.SelectSubset<T, suministroFindFirstArgs<ExtArgs>>): Prisma.Prisma__suministroClient<runtime.Types.Result.GetResult<Prisma.$suministroPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Suministro that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {suministroFindFirstOrThrowArgs} args - Arguments to find a Suministro
     * @example
     * // Get one Suministro
     * const suministro = await prisma.suministro.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends suministroFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, suministroFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__suministroClient<runtime.Types.Result.GetResult<Prisma.$suministroPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more Suministros that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {suministroFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Suministros
     * const suministros = await prisma.suministro.findMany()
     *
     * // Get first 10 Suministros
     * const suministros = await prisma.suministro.findMany({ take: 10 })
     *
     * // Only select the `id_suministro`
     * const suministroWithId_suministroOnly = await prisma.suministro.findMany({ select: { id_suministro: true } })
     *
     */
    findMany<T extends suministroFindManyArgs>(args?: Prisma.SelectSubset<T, suministroFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$suministroPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a Suministro.
     * @param {suministroCreateArgs} args - Arguments to create a Suministro.
     * @example
     * // Create one Suministro
     * const Suministro = await prisma.suministro.create({
     *   data: {
     *     // ... data to create a Suministro
     *   }
     * })
     *
     */
    create<T extends suministroCreateArgs>(args: Prisma.SelectSubset<T, suministroCreateArgs<ExtArgs>>): Prisma.Prisma__suministroClient<runtime.Types.Result.GetResult<Prisma.$suministroPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many Suministros.
     * @param {suministroCreateManyArgs} args - Arguments to create many Suministros.
     * @example
     * // Create many Suministros
     * const suministro = await prisma.suministro.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends suministroCreateManyArgs>(args?: Prisma.SelectSubset<T, suministroCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create many Suministros and returns the data saved in the database.
     * @param {suministroCreateManyAndReturnArgs} args - Arguments to create many Suministros.
     * @example
     * // Create many Suministros
     * const suministro = await prisma.suministro.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many Suministros and only return the `id_suministro`
     * const suministroWithId_suministroOnly = await prisma.suministro.createManyAndReturn({
     *   select: { id_suministro: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends suministroCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, suministroCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$suministroPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    /**
     * Delete a Suministro.
     * @param {suministroDeleteArgs} args - Arguments to delete one Suministro.
     * @example
     * // Delete one Suministro
     * const Suministro = await prisma.suministro.delete({
     *   where: {
     *     // ... filter to delete one Suministro
     *   }
     * })
     *
     */
    delete<T extends suministroDeleteArgs>(args: Prisma.SelectSubset<T, suministroDeleteArgs<ExtArgs>>): Prisma.Prisma__suministroClient<runtime.Types.Result.GetResult<Prisma.$suministroPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one Suministro.
     * @param {suministroUpdateArgs} args - Arguments to update one Suministro.
     * @example
     * // Update one Suministro
     * const suministro = await prisma.suministro.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends suministroUpdateArgs>(args: Prisma.SelectSubset<T, suministroUpdateArgs<ExtArgs>>): Prisma.Prisma__suministroClient<runtime.Types.Result.GetResult<Prisma.$suministroPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more Suministros.
     * @param {suministroDeleteManyArgs} args - Arguments to filter Suministros to delete.
     * @example
     * // Delete a few Suministros
     * const { count } = await prisma.suministro.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends suministroDeleteManyArgs>(args?: Prisma.SelectSubset<T, suministroDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Suministros.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {suministroUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Suministros
     * const suministro = await prisma.suministro.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends suministroUpdateManyArgs>(args: Prisma.SelectSubset<T, suministroUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Suministros and returns the data updated in the database.
     * @param {suministroUpdateManyAndReturnArgs} args - Arguments to update many Suministros.
     * @example
     * // Update many Suministros
     * const suministro = await prisma.suministro.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more Suministros and only return the `id_suministro`
     * const suministroWithId_suministroOnly = await prisma.suministro.updateManyAndReturn({
     *   select: { id_suministro: true },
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
    updateManyAndReturn<T extends suministroUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, suministroUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$suministroPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    /**
     * Create or update one Suministro.
     * @param {suministroUpsertArgs} args - Arguments to update or create a Suministro.
     * @example
     * // Update or create a Suministro
     * const suministro = await prisma.suministro.upsert({
     *   create: {
     *     // ... data to create a Suministro
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Suministro we want to update
     *   }
     * })
     */
    upsert<T extends suministroUpsertArgs>(args: Prisma.SelectSubset<T, suministroUpsertArgs<ExtArgs>>): Prisma.Prisma__suministroClient<runtime.Types.Result.GetResult<Prisma.$suministroPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of Suministros.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {suministroCountArgs} args - Arguments to filter Suministros to count.
     * @example
     * // Count the number of Suministros
     * const count = await prisma.suministro.count({
     *   where: {
     *     // ... the filter for the Suministros we want to count
     *   }
     * })
    **/
    count<T extends suministroCountArgs>(args?: Prisma.Subset<T, suministroCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], SuministroCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a Suministro.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SuministroAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends SuministroAggregateArgs>(args: Prisma.Subset<T, SuministroAggregateArgs>): Prisma.PrismaPromise<GetSuministroAggregateType<T>>;
    /**
     * Group by Suministro.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {suministroGroupByArgs} args - Group by arguments.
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
    groupBy<T extends suministroGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: suministroGroupByArgs['orderBy'];
    } : {
        orderBy?: suministroGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, suministroGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSuministroGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the suministro model
     */
    readonly fields: suministroFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for suministro.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__suministroClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    pais<T extends Prisma.suministro$paisArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.suministro$paisArgs<ExtArgs>>): Prisma.Prisma__paisClient<runtime.Types.Result.GetResult<Prisma.$paisPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    eps<T extends Prisma.suministro$epsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.suministro$epsArgs<ExtArgs>>): Prisma.Prisma__epsClient<runtime.Types.Result.GetResult<Prisma.$epsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    ruta<T extends Prisma.suministro$rutaArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.suministro$rutaArgs<ExtArgs>>): Prisma.Prisma__rutaClient<runtime.Types.Result.GetResult<Prisma.$rutaPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    conexiones_agua<T extends Prisma.suministro$conexiones_aguaArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.suministro$conexiones_aguaArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$conexion_aguaPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    conexiones_desague<T extends Prisma.suministro$conexiones_desagueArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.suministro$conexiones_desagueArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$conexion_desaguePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    medidores<T extends Prisma.suministro$medidoresArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.suministro$medidoresArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$medidorPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    ordenTrabajos<T extends Prisma.suministro$ordenTrabajosArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.suministro$ordenTrabajosArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$orden_trabajoPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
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
 * Fields of the suministro model
 */
export interface suministroFieldRefs {
    readonly id_suministro: Prisma.FieldRef<"suministro", 'Int'>;
    readonly id_pais: Prisma.FieldRef<"suministro", 'Int'>;
    readonly id_eps: Prisma.FieldRef<"suministro", 'Int'>;
    readonly id_ruta: Prisma.FieldRef<"suministro", 'Int'>;
    readonly codigo_usuario: Prisma.FieldRef<"suministro", 'String'>;
    readonly nombre_titular: Prisma.FieldRef<"suministro", 'String'>;
    readonly documento_titular: Prisma.FieldRef<"suministro", 'String'>;
    readonly direccion: Prisma.FieldRef<"suministro", 'String'>;
    readonly referencia_direccion: Prisma.FieldRef<"suministro", 'String'>;
    readonly lat_predio: Prisma.FieldRef<"suministro", 'Decimal'>;
    readonly lon_predio: Prisma.FieldRef<"suministro", 'Decimal'>;
    readonly categoria_servicio: Prisma.FieldRef<"suministro", 'String'>;
    readonly estado_operativo_real: Prisma.FieldRef<"suministro", 'String'>;
    readonly fecha_alta: Prisma.FieldRef<"suministro", 'DateTime'>;
    readonly fecha_baja: Prisma.FieldRef<"suministro", 'DateTime'>;
}
/**
 * suministro findUnique
 */
export type suministroFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which suministro to fetch.
     */
    where: Prisma.suministroWhereUniqueInput;
};
/**
 * suministro findUniqueOrThrow
 */
export type suministroFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which suministro to fetch.
     */
    where: Prisma.suministroWhereUniqueInput;
};
/**
 * suministro findFirst
 */
export type suministroFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which suministro to fetch.
     */
    where?: Prisma.suministroWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of suministros to fetch.
     */
    orderBy?: Prisma.suministroOrderByWithRelationInput | Prisma.suministroOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for suministros.
     */
    cursor?: Prisma.suministroWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` suministros from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` suministros.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of suministros.
     */
    distinct?: Prisma.SuministroScalarFieldEnum | Prisma.SuministroScalarFieldEnum[];
};
/**
 * suministro findFirstOrThrow
 */
export type suministroFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which suministro to fetch.
     */
    where?: Prisma.suministroWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of suministros to fetch.
     */
    orderBy?: Prisma.suministroOrderByWithRelationInput | Prisma.suministroOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for suministros.
     */
    cursor?: Prisma.suministroWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` suministros from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` suministros.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of suministros.
     */
    distinct?: Prisma.SuministroScalarFieldEnum | Prisma.SuministroScalarFieldEnum[];
};
/**
 * suministro findMany
 */
export type suministroFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which suministros to fetch.
     */
    where?: Prisma.suministroWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of suministros to fetch.
     */
    orderBy?: Prisma.suministroOrderByWithRelationInput | Prisma.suministroOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing suministros.
     */
    cursor?: Prisma.suministroWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` suministros from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` suministros.
     */
    skip?: number;
    distinct?: Prisma.SuministroScalarFieldEnum | Prisma.SuministroScalarFieldEnum[];
};
/**
 * suministro create
 */
export type suministroCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to create a suministro.
     */
    data?: Prisma.XOR<Prisma.suministroCreateInput, Prisma.suministroUncheckedCreateInput>;
};
/**
 * suministro createMany
 */
export type suministroCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many suministros.
     */
    data: Prisma.suministroCreateManyInput | Prisma.suministroCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * suministro createManyAndReturn
 */
export type suministroCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the suministro
     */
    select?: Prisma.suministroSelectCreateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the suministro
     */
    omit?: Prisma.suministroOmit<ExtArgs> | null;
    /**
     * The data used to create many suministros.
     */
    data: Prisma.suministroCreateManyInput | Prisma.suministroCreateManyInput[];
    skipDuplicates?: boolean;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.suministroIncludeCreateManyAndReturn<ExtArgs> | null;
};
/**
 * suministro update
 */
export type suministroUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to update a suministro.
     */
    data: Prisma.XOR<Prisma.suministroUpdateInput, Prisma.suministroUncheckedUpdateInput>;
    /**
     * Choose, which suministro to update.
     */
    where: Prisma.suministroWhereUniqueInput;
};
/**
 * suministro updateMany
 */
export type suministroUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update suministros.
     */
    data: Prisma.XOR<Prisma.suministroUpdateManyMutationInput, Prisma.suministroUncheckedUpdateManyInput>;
    /**
     * Filter which suministros to update
     */
    where?: Prisma.suministroWhereInput;
    /**
     * Limit how many suministros to update.
     */
    limit?: number;
};
/**
 * suministro updateManyAndReturn
 */
export type suministroUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the suministro
     */
    select?: Prisma.suministroSelectUpdateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the suministro
     */
    omit?: Prisma.suministroOmit<ExtArgs> | null;
    /**
     * The data used to update suministros.
     */
    data: Prisma.XOR<Prisma.suministroUpdateManyMutationInput, Prisma.suministroUncheckedUpdateManyInput>;
    /**
     * Filter which suministros to update
     */
    where?: Prisma.suministroWhereInput;
    /**
     * Limit how many suministros to update.
     */
    limit?: number;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.suministroIncludeUpdateManyAndReturn<ExtArgs> | null;
};
/**
 * suministro upsert
 */
export type suministroUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The filter to search for the suministro to update in case it exists.
     */
    where: Prisma.suministroWhereUniqueInput;
    /**
     * In case the suministro found by the `where` argument doesn't exist, create a new suministro with this data.
     */
    create: Prisma.XOR<Prisma.suministroCreateInput, Prisma.suministroUncheckedCreateInput>;
    /**
     * In case the suministro was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.suministroUpdateInput, Prisma.suministroUncheckedUpdateInput>;
};
/**
 * suministro delete
 */
export type suministroDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter which suministro to delete.
     */
    where: Prisma.suministroWhereUniqueInput;
};
/**
 * suministro deleteMany
 */
export type suministroDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which suministros to delete
     */
    where?: Prisma.suministroWhereInput;
    /**
     * Limit how many suministros to delete.
     */
    limit?: number;
};
/**
 * suministro.pais
 */
export type suministro$paisArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * suministro.eps
 */
export type suministro$epsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * suministro.ruta
 */
export type suministro$rutaArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ruta
     */
    select?: Prisma.rutaSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ruta
     */
    omit?: Prisma.rutaOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.rutaInclude<ExtArgs> | null;
    where?: Prisma.rutaWhereInput;
};
/**
 * suministro.conexiones_agua
 */
export type suministro$conexiones_aguaArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the conexion_agua
     */
    select?: Prisma.conexion_aguaSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the conexion_agua
     */
    omit?: Prisma.conexion_aguaOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.conexion_aguaInclude<ExtArgs> | null;
    where?: Prisma.conexion_aguaWhereInput;
    orderBy?: Prisma.conexion_aguaOrderByWithRelationInput | Prisma.conexion_aguaOrderByWithRelationInput[];
    cursor?: Prisma.conexion_aguaWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.Conexion_aguaScalarFieldEnum | Prisma.Conexion_aguaScalarFieldEnum[];
};
/**
 * suministro.conexiones_desague
 */
export type suministro$conexiones_desagueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the conexion_desague
     */
    select?: Prisma.conexion_desagueSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the conexion_desague
     */
    omit?: Prisma.conexion_desagueOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.conexion_desagueInclude<ExtArgs> | null;
    where?: Prisma.conexion_desagueWhereInput;
    orderBy?: Prisma.conexion_desagueOrderByWithRelationInput | Prisma.conexion_desagueOrderByWithRelationInput[];
    cursor?: Prisma.conexion_desagueWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.Conexion_desagueScalarFieldEnum | Prisma.Conexion_desagueScalarFieldEnum[];
};
/**
 * suministro.medidores
 */
export type suministro$medidoresArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    where?: Prisma.medidorWhereInput;
    orderBy?: Prisma.medidorOrderByWithRelationInput | Prisma.medidorOrderByWithRelationInput[];
    cursor?: Prisma.medidorWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.MedidorScalarFieldEnum | Prisma.MedidorScalarFieldEnum[];
};
/**
 * suministro.ordenTrabajos
 */
export type suministro$ordenTrabajosArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * suministro without action
 */
export type suministroDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
};
export {};
//# sourceMappingURL=suministro.d.ts.map