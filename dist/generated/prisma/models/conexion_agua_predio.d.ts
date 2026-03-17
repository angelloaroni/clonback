import type * as runtime from "@prisma/client/runtime/library";
import type * as Prisma from "../internal/prismaNamespace.js";
/**
 * Model conexion_agua_predio
 *
 */
export type conexion_agua_predioModel = runtime.Types.Result.DefaultSelection<Prisma.$conexion_agua_predioPayload>;
export type AggregateConexion_agua_predio = {
    _count: Conexion_agua_predioCountAggregateOutputType | null;
    _avg: Conexion_agua_predioAvgAggregateOutputType | null;
    _sum: Conexion_agua_predioSumAggregateOutputType | null;
    _min: Conexion_agua_predioMinAggregateOutputType | null;
    _max: Conexion_agua_predioMaxAggregateOutputType | null;
};
export type Conexion_agua_predioAvgAggregateOutputType = {
    id_conexion_agua: number | null;
    id_ficha: number | null;
    id_Uconexion: number | null;
    id_geoConexion: number | null;
    id_Sconexion: number | null;
    id_estado_caja: number | null;
    id_Lconexion: number | null;
    id_Dconexion: number | null;
    id_eps: number | null;
};
export type Conexion_agua_predioSumAggregateOutputType = {
    id_conexion_agua: number | null;
    id_ficha: number | null;
    id_Uconexion: number | null;
    id_geoConexion: number | null;
    id_Sconexion: number | null;
    id_estado_caja: number | null;
    id_Lconexion: number | null;
    id_Dconexion: number | null;
    id_eps: number | null;
};
export type Conexion_agua_predioMinAggregateOutputType = {
    id_conexion_agua: number | null;
    id_ficha: number | null;
    id_Uconexion: number | null;
    id_geoConexion: number | null;
    evidencia_conexion: string | null;
    id_Sconexion: number | null;
    id_estado_caja: number | null;
    id_Lconexion: number | null;
    material_pista: string | null;
    evidencia_material_pista: string | null;
    material_vereda: string | null;
    evidencia_material_vereda: string | null;
    id_Dconexion: number | null;
    id_eps: number | null;
};
export type Conexion_agua_predioMaxAggregateOutputType = {
    id_conexion_agua: number | null;
    id_ficha: number | null;
    id_Uconexion: number | null;
    id_geoConexion: number | null;
    evidencia_conexion: string | null;
    id_Sconexion: number | null;
    id_estado_caja: number | null;
    id_Lconexion: number | null;
    material_pista: string | null;
    evidencia_material_pista: string | null;
    material_vereda: string | null;
    evidencia_material_vereda: string | null;
    id_Dconexion: number | null;
    id_eps: number | null;
};
export type Conexion_agua_predioCountAggregateOutputType = {
    id_conexion_agua: number;
    id_ficha: number;
    id_Uconexion: number;
    id_geoConexion: number;
    evidencia_conexion: number;
    id_Sconexion: number;
    id_estado_caja: number;
    id_Lconexion: number;
    material_pista: number;
    evidencia_material_pista: number;
    material_vereda: number;
    evidencia_material_vereda: number;
    id_Dconexion: number;
    id_eps: number;
    _all: number;
};
export type Conexion_agua_predioAvgAggregateInputType = {
    id_conexion_agua?: true;
    id_ficha?: true;
    id_Uconexion?: true;
    id_geoConexion?: true;
    id_Sconexion?: true;
    id_estado_caja?: true;
    id_Lconexion?: true;
    id_Dconexion?: true;
    id_eps?: true;
};
export type Conexion_agua_predioSumAggregateInputType = {
    id_conexion_agua?: true;
    id_ficha?: true;
    id_Uconexion?: true;
    id_geoConexion?: true;
    id_Sconexion?: true;
    id_estado_caja?: true;
    id_Lconexion?: true;
    id_Dconexion?: true;
    id_eps?: true;
};
export type Conexion_agua_predioMinAggregateInputType = {
    id_conexion_agua?: true;
    id_ficha?: true;
    id_Uconexion?: true;
    id_geoConexion?: true;
    evidencia_conexion?: true;
    id_Sconexion?: true;
    id_estado_caja?: true;
    id_Lconexion?: true;
    material_pista?: true;
    evidencia_material_pista?: true;
    material_vereda?: true;
    evidencia_material_vereda?: true;
    id_Dconexion?: true;
    id_eps?: true;
};
export type Conexion_agua_predioMaxAggregateInputType = {
    id_conexion_agua?: true;
    id_ficha?: true;
    id_Uconexion?: true;
    id_geoConexion?: true;
    evidencia_conexion?: true;
    id_Sconexion?: true;
    id_estado_caja?: true;
    id_Lconexion?: true;
    material_pista?: true;
    evidencia_material_pista?: true;
    material_vereda?: true;
    evidencia_material_vereda?: true;
    id_Dconexion?: true;
    id_eps?: true;
};
export type Conexion_agua_predioCountAggregateInputType = {
    id_conexion_agua?: true;
    id_ficha?: true;
    id_Uconexion?: true;
    id_geoConexion?: true;
    evidencia_conexion?: true;
    id_Sconexion?: true;
    id_estado_caja?: true;
    id_Lconexion?: true;
    material_pista?: true;
    evidencia_material_pista?: true;
    material_vereda?: true;
    evidencia_material_vereda?: true;
    id_Dconexion?: true;
    id_eps?: true;
    _all?: true;
};
export type Conexion_agua_predioAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which conexion_agua_predio to aggregate.
     */
    where?: Prisma.conexion_agua_predioWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of conexion_agua_predios to fetch.
     */
    orderBy?: Prisma.conexion_agua_predioOrderByWithRelationInput | Prisma.conexion_agua_predioOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.conexion_agua_predioWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` conexion_agua_predios from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` conexion_agua_predios.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned conexion_agua_predios
    **/
    _count?: true | Conexion_agua_predioCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
    **/
    _avg?: Conexion_agua_predioAvgAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
    **/
    _sum?: Conexion_agua_predioSumAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: Conexion_agua_predioMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: Conexion_agua_predioMaxAggregateInputType;
};
export type GetConexion_agua_predioAggregateType<T extends Conexion_agua_predioAggregateArgs> = {
    [P in keyof T & keyof AggregateConexion_agua_predio]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateConexion_agua_predio[P]> : Prisma.GetScalarType<T[P], AggregateConexion_agua_predio[P]>;
};
export type conexion_agua_predioGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.conexion_agua_predioWhereInput;
    orderBy?: Prisma.conexion_agua_predioOrderByWithAggregationInput | Prisma.conexion_agua_predioOrderByWithAggregationInput[];
    by: Prisma.Conexion_agua_predioScalarFieldEnum[] | Prisma.Conexion_agua_predioScalarFieldEnum;
    having?: Prisma.conexion_agua_predioScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: Conexion_agua_predioCountAggregateInputType | true;
    _avg?: Conexion_agua_predioAvgAggregateInputType;
    _sum?: Conexion_agua_predioSumAggregateInputType;
    _min?: Conexion_agua_predioMinAggregateInputType;
    _max?: Conexion_agua_predioMaxAggregateInputType;
};
export type Conexion_agua_predioGroupByOutputType = {
    id_conexion_agua: number;
    id_ficha: number | null;
    id_Uconexion: number | null;
    id_geoConexion: number | null;
    evidencia_conexion: string | null;
    id_Sconexion: number | null;
    id_estado_caja: number | null;
    id_Lconexion: number | null;
    material_pista: string | null;
    evidencia_material_pista: string | null;
    material_vereda: string | null;
    evidencia_material_vereda: string | null;
    id_Dconexion: number | null;
    id_eps: number | null;
    _count: Conexion_agua_predioCountAggregateOutputType | null;
    _avg: Conexion_agua_predioAvgAggregateOutputType | null;
    _sum: Conexion_agua_predioSumAggregateOutputType | null;
    _min: Conexion_agua_predioMinAggregateOutputType | null;
    _max: Conexion_agua_predioMaxAggregateOutputType | null;
};
type GetConexion_agua_predioGroupByPayload<T extends conexion_agua_predioGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<Conexion_agua_predioGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof Conexion_agua_predioGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], Conexion_agua_predioGroupByOutputType[P]> : Prisma.GetScalarType<T[P], Conexion_agua_predioGroupByOutputType[P]>;
}>>;
export type conexion_agua_predioWhereInput = {
    AND?: Prisma.conexion_agua_predioWhereInput | Prisma.conexion_agua_predioWhereInput[];
    OR?: Prisma.conexion_agua_predioWhereInput[];
    NOT?: Prisma.conexion_agua_predioWhereInput | Prisma.conexion_agua_predioWhereInput[];
    id_conexion_agua?: Prisma.IntFilter<"conexion_agua_predio"> | number;
    id_ficha?: Prisma.IntNullableFilter<"conexion_agua_predio"> | number | null;
    id_Uconexion?: Prisma.IntNullableFilter<"conexion_agua_predio"> | number | null;
    id_geoConexion?: Prisma.IntNullableFilter<"conexion_agua_predio"> | number | null;
    evidencia_conexion?: Prisma.StringNullableFilter<"conexion_agua_predio"> | string | null;
    id_Sconexion?: Prisma.IntNullableFilter<"conexion_agua_predio"> | number | null;
    id_estado_caja?: Prisma.IntNullableFilter<"conexion_agua_predio"> | number | null;
    id_Lconexion?: Prisma.IntNullableFilter<"conexion_agua_predio"> | number | null;
    material_pista?: Prisma.StringNullableFilter<"conexion_agua_predio"> | string | null;
    evidencia_material_pista?: Prisma.StringNullableFilter<"conexion_agua_predio"> | string | null;
    material_vereda?: Prisma.StringNullableFilter<"conexion_agua_predio"> | string | null;
    evidencia_material_vereda?: Prisma.StringNullableFilter<"conexion_agua_predio"> | string | null;
    id_Dconexion?: Prisma.IntNullableFilter<"conexion_agua_predio"> | number | null;
    id_eps?: Prisma.IntNullableFilter<"conexion_agua_predio"> | number | null;
    ficha?: Prisma.XOR<Prisma.FichaNullableScalarRelationFilter, Prisma.fichaWhereInput> | null;
    ubicacion?: Prisma.XOR<Prisma.Ubicacion_conexionNullableScalarRelationFilter, Prisma.ubicacion_conexionWhereInput> | null;
    georef?: Prisma.XOR<Prisma.Georeferencia_conexionNullableScalarRelationFilter, Prisma.georeferencia_conexionWhereInput> | null;
    situacion?: Prisma.XOR<Prisma.Situacion_conexionNullableScalarRelationFilter, Prisma.situacion_conexionWhereInput> | null;
    estado?: Prisma.XOR<Prisma.Estado_cajaNullableScalarRelationFilter, Prisma.estado_cajaWhereInput> | null;
    lugar?: Prisma.XOR<Prisma.Lugar_conexionNullableScalarRelationFilter, Prisma.lugar_conexionWhereInput> | null;
    datos?: Prisma.XOR<Prisma.Datos_conexion_impedimentosNullableScalarRelationFilter, Prisma.datos_conexion_impedimentosWhereInput> | null;
    eps?: Prisma.XOR<Prisma.EpsNullableScalarRelationFilter, Prisma.epsWhereInput> | null;
};
export type conexion_agua_predioOrderByWithRelationInput = {
    id_conexion_agua?: Prisma.SortOrder;
    id_ficha?: Prisma.SortOrderInput | Prisma.SortOrder;
    id_Uconexion?: Prisma.SortOrderInput | Prisma.SortOrder;
    id_geoConexion?: Prisma.SortOrderInput | Prisma.SortOrder;
    evidencia_conexion?: Prisma.SortOrderInput | Prisma.SortOrder;
    id_Sconexion?: Prisma.SortOrderInput | Prisma.SortOrder;
    id_estado_caja?: Prisma.SortOrderInput | Prisma.SortOrder;
    id_Lconexion?: Prisma.SortOrderInput | Prisma.SortOrder;
    material_pista?: Prisma.SortOrderInput | Prisma.SortOrder;
    evidencia_material_pista?: Prisma.SortOrderInput | Prisma.SortOrder;
    material_vereda?: Prisma.SortOrderInput | Prisma.SortOrder;
    evidencia_material_vereda?: Prisma.SortOrderInput | Prisma.SortOrder;
    id_Dconexion?: Prisma.SortOrderInput | Prisma.SortOrder;
    id_eps?: Prisma.SortOrderInput | Prisma.SortOrder;
    ficha?: Prisma.fichaOrderByWithRelationInput;
    ubicacion?: Prisma.ubicacion_conexionOrderByWithRelationInput;
    georef?: Prisma.georeferencia_conexionOrderByWithRelationInput;
    situacion?: Prisma.situacion_conexionOrderByWithRelationInput;
    estado?: Prisma.estado_cajaOrderByWithRelationInput;
    lugar?: Prisma.lugar_conexionOrderByWithRelationInput;
    datos?: Prisma.datos_conexion_impedimentosOrderByWithRelationInput;
    eps?: Prisma.epsOrderByWithRelationInput;
};
export type conexion_agua_predioWhereUniqueInput = Prisma.AtLeast<{
    id_conexion_agua?: number;
    AND?: Prisma.conexion_agua_predioWhereInput | Prisma.conexion_agua_predioWhereInput[];
    OR?: Prisma.conexion_agua_predioWhereInput[];
    NOT?: Prisma.conexion_agua_predioWhereInput | Prisma.conexion_agua_predioWhereInput[];
    id_ficha?: Prisma.IntNullableFilter<"conexion_agua_predio"> | number | null;
    id_Uconexion?: Prisma.IntNullableFilter<"conexion_agua_predio"> | number | null;
    id_geoConexion?: Prisma.IntNullableFilter<"conexion_agua_predio"> | number | null;
    evidencia_conexion?: Prisma.StringNullableFilter<"conexion_agua_predio"> | string | null;
    id_Sconexion?: Prisma.IntNullableFilter<"conexion_agua_predio"> | number | null;
    id_estado_caja?: Prisma.IntNullableFilter<"conexion_agua_predio"> | number | null;
    id_Lconexion?: Prisma.IntNullableFilter<"conexion_agua_predio"> | number | null;
    material_pista?: Prisma.StringNullableFilter<"conexion_agua_predio"> | string | null;
    evidencia_material_pista?: Prisma.StringNullableFilter<"conexion_agua_predio"> | string | null;
    material_vereda?: Prisma.StringNullableFilter<"conexion_agua_predio"> | string | null;
    evidencia_material_vereda?: Prisma.StringNullableFilter<"conexion_agua_predio"> | string | null;
    id_Dconexion?: Prisma.IntNullableFilter<"conexion_agua_predio"> | number | null;
    id_eps?: Prisma.IntNullableFilter<"conexion_agua_predio"> | number | null;
    ficha?: Prisma.XOR<Prisma.FichaNullableScalarRelationFilter, Prisma.fichaWhereInput> | null;
    ubicacion?: Prisma.XOR<Prisma.Ubicacion_conexionNullableScalarRelationFilter, Prisma.ubicacion_conexionWhereInput> | null;
    georef?: Prisma.XOR<Prisma.Georeferencia_conexionNullableScalarRelationFilter, Prisma.georeferencia_conexionWhereInput> | null;
    situacion?: Prisma.XOR<Prisma.Situacion_conexionNullableScalarRelationFilter, Prisma.situacion_conexionWhereInput> | null;
    estado?: Prisma.XOR<Prisma.Estado_cajaNullableScalarRelationFilter, Prisma.estado_cajaWhereInput> | null;
    lugar?: Prisma.XOR<Prisma.Lugar_conexionNullableScalarRelationFilter, Prisma.lugar_conexionWhereInput> | null;
    datos?: Prisma.XOR<Prisma.Datos_conexion_impedimentosNullableScalarRelationFilter, Prisma.datos_conexion_impedimentosWhereInput> | null;
    eps?: Prisma.XOR<Prisma.EpsNullableScalarRelationFilter, Prisma.epsWhereInput> | null;
}, "id_conexion_agua">;
export type conexion_agua_predioOrderByWithAggregationInput = {
    id_conexion_agua?: Prisma.SortOrder;
    id_ficha?: Prisma.SortOrderInput | Prisma.SortOrder;
    id_Uconexion?: Prisma.SortOrderInput | Prisma.SortOrder;
    id_geoConexion?: Prisma.SortOrderInput | Prisma.SortOrder;
    evidencia_conexion?: Prisma.SortOrderInput | Prisma.SortOrder;
    id_Sconexion?: Prisma.SortOrderInput | Prisma.SortOrder;
    id_estado_caja?: Prisma.SortOrderInput | Prisma.SortOrder;
    id_Lconexion?: Prisma.SortOrderInput | Prisma.SortOrder;
    material_pista?: Prisma.SortOrderInput | Prisma.SortOrder;
    evidencia_material_pista?: Prisma.SortOrderInput | Prisma.SortOrder;
    material_vereda?: Prisma.SortOrderInput | Prisma.SortOrder;
    evidencia_material_vereda?: Prisma.SortOrderInput | Prisma.SortOrder;
    id_Dconexion?: Prisma.SortOrderInput | Prisma.SortOrder;
    id_eps?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.conexion_agua_predioCountOrderByAggregateInput;
    _avg?: Prisma.conexion_agua_predioAvgOrderByAggregateInput;
    _max?: Prisma.conexion_agua_predioMaxOrderByAggregateInput;
    _min?: Prisma.conexion_agua_predioMinOrderByAggregateInput;
    _sum?: Prisma.conexion_agua_predioSumOrderByAggregateInput;
};
export type conexion_agua_predioScalarWhereWithAggregatesInput = {
    AND?: Prisma.conexion_agua_predioScalarWhereWithAggregatesInput | Prisma.conexion_agua_predioScalarWhereWithAggregatesInput[];
    OR?: Prisma.conexion_agua_predioScalarWhereWithAggregatesInput[];
    NOT?: Prisma.conexion_agua_predioScalarWhereWithAggregatesInput | Prisma.conexion_agua_predioScalarWhereWithAggregatesInput[];
    id_conexion_agua?: Prisma.IntWithAggregatesFilter<"conexion_agua_predio"> | number;
    id_ficha?: Prisma.IntNullableWithAggregatesFilter<"conexion_agua_predio"> | number | null;
    id_Uconexion?: Prisma.IntNullableWithAggregatesFilter<"conexion_agua_predio"> | number | null;
    id_geoConexion?: Prisma.IntNullableWithAggregatesFilter<"conexion_agua_predio"> | number | null;
    evidencia_conexion?: Prisma.StringNullableWithAggregatesFilter<"conexion_agua_predio"> | string | null;
    id_Sconexion?: Prisma.IntNullableWithAggregatesFilter<"conexion_agua_predio"> | number | null;
    id_estado_caja?: Prisma.IntNullableWithAggregatesFilter<"conexion_agua_predio"> | number | null;
    id_Lconexion?: Prisma.IntNullableWithAggregatesFilter<"conexion_agua_predio"> | number | null;
    material_pista?: Prisma.StringNullableWithAggregatesFilter<"conexion_agua_predio"> | string | null;
    evidencia_material_pista?: Prisma.StringNullableWithAggregatesFilter<"conexion_agua_predio"> | string | null;
    material_vereda?: Prisma.StringNullableWithAggregatesFilter<"conexion_agua_predio"> | string | null;
    evidencia_material_vereda?: Prisma.StringNullableWithAggregatesFilter<"conexion_agua_predio"> | string | null;
    id_Dconexion?: Prisma.IntNullableWithAggregatesFilter<"conexion_agua_predio"> | number | null;
    id_eps?: Prisma.IntNullableWithAggregatesFilter<"conexion_agua_predio"> | number | null;
};
export type conexion_agua_predioCreateInput = {
    evidencia_conexion?: string | null;
    material_pista?: string | null;
    evidencia_material_pista?: string | null;
    material_vereda?: string | null;
    evidencia_material_vereda?: string | null;
    ficha?: Prisma.fichaCreateNestedOneWithoutConexiones_aguaInput;
    ubicacion?: Prisma.ubicacion_conexionCreateNestedOneWithoutConexionesInput;
    georef?: Prisma.georeferencia_conexionCreateNestedOneWithoutConexionesInput;
    situacion?: Prisma.situacion_conexionCreateNestedOneWithoutConexionesInput;
    estado?: Prisma.estado_cajaCreateNestedOneWithoutConexionesInput;
    lugar?: Prisma.lugar_conexionCreateNestedOneWithoutConexionesInput;
    datos?: Prisma.datos_conexion_impedimentosCreateNestedOneWithoutConexionesInput;
    eps?: Prisma.epsCreateNestedOneWithoutConexionAguaPrediosInput;
};
export type conexion_agua_predioUncheckedCreateInput = {
    id_conexion_agua?: number;
    id_ficha?: number | null;
    id_Uconexion?: number | null;
    id_geoConexion?: number | null;
    evidencia_conexion?: string | null;
    id_Sconexion?: number | null;
    id_estado_caja?: number | null;
    id_Lconexion?: number | null;
    material_pista?: string | null;
    evidencia_material_pista?: string | null;
    material_vereda?: string | null;
    evidencia_material_vereda?: string | null;
    id_Dconexion?: number | null;
    id_eps?: number | null;
};
export type conexion_agua_predioUpdateInput = {
    evidencia_conexion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    material_pista?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    evidencia_material_pista?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    material_vereda?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    evidencia_material_vereda?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ficha?: Prisma.fichaUpdateOneWithoutConexiones_aguaNestedInput;
    ubicacion?: Prisma.ubicacion_conexionUpdateOneWithoutConexionesNestedInput;
    georef?: Prisma.georeferencia_conexionUpdateOneWithoutConexionesNestedInput;
    situacion?: Prisma.situacion_conexionUpdateOneWithoutConexionesNestedInput;
    estado?: Prisma.estado_cajaUpdateOneWithoutConexionesNestedInput;
    lugar?: Prisma.lugar_conexionUpdateOneWithoutConexionesNestedInput;
    datos?: Prisma.datos_conexion_impedimentosUpdateOneWithoutConexionesNestedInput;
    eps?: Prisma.epsUpdateOneWithoutConexionAguaPrediosNestedInput;
};
export type conexion_agua_predioUncheckedUpdateInput = {
    id_conexion_agua?: Prisma.IntFieldUpdateOperationsInput | number;
    id_ficha?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_Uconexion?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_geoConexion?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    evidencia_conexion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    id_Sconexion?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_estado_caja?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_Lconexion?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    material_pista?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    evidencia_material_pista?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    material_vereda?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    evidencia_material_vereda?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    id_Dconexion?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type conexion_agua_predioCreateManyInput = {
    id_conexion_agua?: number;
    id_ficha?: number | null;
    id_Uconexion?: number | null;
    id_geoConexion?: number | null;
    evidencia_conexion?: string | null;
    id_Sconexion?: number | null;
    id_estado_caja?: number | null;
    id_Lconexion?: number | null;
    material_pista?: string | null;
    evidencia_material_pista?: string | null;
    material_vereda?: string | null;
    evidencia_material_vereda?: string | null;
    id_Dconexion?: number | null;
    id_eps?: number | null;
};
export type conexion_agua_predioUpdateManyMutationInput = {
    evidencia_conexion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    material_pista?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    evidencia_material_pista?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    material_vereda?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    evidencia_material_vereda?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type conexion_agua_predioUncheckedUpdateManyInput = {
    id_conexion_agua?: Prisma.IntFieldUpdateOperationsInput | number;
    id_ficha?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_Uconexion?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_geoConexion?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    evidencia_conexion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    id_Sconexion?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_estado_caja?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_Lconexion?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    material_pista?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    evidencia_material_pista?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    material_vereda?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    evidencia_material_vereda?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    id_Dconexion?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type Conexion_agua_predioListRelationFilter = {
    every?: Prisma.conexion_agua_predioWhereInput;
    some?: Prisma.conexion_agua_predioWhereInput;
    none?: Prisma.conexion_agua_predioWhereInput;
};
export type conexion_agua_predioOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type conexion_agua_predioCountOrderByAggregateInput = {
    id_conexion_agua?: Prisma.SortOrder;
    id_ficha?: Prisma.SortOrder;
    id_Uconexion?: Prisma.SortOrder;
    id_geoConexion?: Prisma.SortOrder;
    evidencia_conexion?: Prisma.SortOrder;
    id_Sconexion?: Prisma.SortOrder;
    id_estado_caja?: Prisma.SortOrder;
    id_Lconexion?: Prisma.SortOrder;
    material_pista?: Prisma.SortOrder;
    evidencia_material_pista?: Prisma.SortOrder;
    material_vereda?: Prisma.SortOrder;
    evidencia_material_vereda?: Prisma.SortOrder;
    id_Dconexion?: Prisma.SortOrder;
    id_eps?: Prisma.SortOrder;
};
export type conexion_agua_predioAvgOrderByAggregateInput = {
    id_conexion_agua?: Prisma.SortOrder;
    id_ficha?: Prisma.SortOrder;
    id_Uconexion?: Prisma.SortOrder;
    id_geoConexion?: Prisma.SortOrder;
    id_Sconexion?: Prisma.SortOrder;
    id_estado_caja?: Prisma.SortOrder;
    id_Lconexion?: Prisma.SortOrder;
    id_Dconexion?: Prisma.SortOrder;
    id_eps?: Prisma.SortOrder;
};
export type conexion_agua_predioMaxOrderByAggregateInput = {
    id_conexion_agua?: Prisma.SortOrder;
    id_ficha?: Prisma.SortOrder;
    id_Uconexion?: Prisma.SortOrder;
    id_geoConexion?: Prisma.SortOrder;
    evidencia_conexion?: Prisma.SortOrder;
    id_Sconexion?: Prisma.SortOrder;
    id_estado_caja?: Prisma.SortOrder;
    id_Lconexion?: Prisma.SortOrder;
    material_pista?: Prisma.SortOrder;
    evidencia_material_pista?: Prisma.SortOrder;
    material_vereda?: Prisma.SortOrder;
    evidencia_material_vereda?: Prisma.SortOrder;
    id_Dconexion?: Prisma.SortOrder;
    id_eps?: Prisma.SortOrder;
};
export type conexion_agua_predioMinOrderByAggregateInput = {
    id_conexion_agua?: Prisma.SortOrder;
    id_ficha?: Prisma.SortOrder;
    id_Uconexion?: Prisma.SortOrder;
    id_geoConexion?: Prisma.SortOrder;
    evidencia_conexion?: Prisma.SortOrder;
    id_Sconexion?: Prisma.SortOrder;
    id_estado_caja?: Prisma.SortOrder;
    id_Lconexion?: Prisma.SortOrder;
    material_pista?: Prisma.SortOrder;
    evidencia_material_pista?: Prisma.SortOrder;
    material_vereda?: Prisma.SortOrder;
    evidencia_material_vereda?: Prisma.SortOrder;
    id_Dconexion?: Prisma.SortOrder;
    id_eps?: Prisma.SortOrder;
};
export type conexion_agua_predioSumOrderByAggregateInput = {
    id_conexion_agua?: Prisma.SortOrder;
    id_ficha?: Prisma.SortOrder;
    id_Uconexion?: Prisma.SortOrder;
    id_geoConexion?: Prisma.SortOrder;
    id_Sconexion?: Prisma.SortOrder;
    id_estado_caja?: Prisma.SortOrder;
    id_Lconexion?: Prisma.SortOrder;
    id_Dconexion?: Prisma.SortOrder;
    id_eps?: Prisma.SortOrder;
};
export type conexion_agua_predioCreateNestedManyWithoutEpsInput = {
    create?: Prisma.XOR<Prisma.conexion_agua_predioCreateWithoutEpsInput, Prisma.conexion_agua_predioUncheckedCreateWithoutEpsInput> | Prisma.conexion_agua_predioCreateWithoutEpsInput[] | Prisma.conexion_agua_predioUncheckedCreateWithoutEpsInput[];
    connectOrCreate?: Prisma.conexion_agua_predioCreateOrConnectWithoutEpsInput | Prisma.conexion_agua_predioCreateOrConnectWithoutEpsInput[];
    createMany?: Prisma.conexion_agua_predioCreateManyEpsInputEnvelope;
    connect?: Prisma.conexion_agua_predioWhereUniqueInput | Prisma.conexion_agua_predioWhereUniqueInput[];
};
export type conexion_agua_predioUncheckedCreateNestedManyWithoutEpsInput = {
    create?: Prisma.XOR<Prisma.conexion_agua_predioCreateWithoutEpsInput, Prisma.conexion_agua_predioUncheckedCreateWithoutEpsInput> | Prisma.conexion_agua_predioCreateWithoutEpsInput[] | Prisma.conexion_agua_predioUncheckedCreateWithoutEpsInput[];
    connectOrCreate?: Prisma.conexion_agua_predioCreateOrConnectWithoutEpsInput | Prisma.conexion_agua_predioCreateOrConnectWithoutEpsInput[];
    createMany?: Prisma.conexion_agua_predioCreateManyEpsInputEnvelope;
    connect?: Prisma.conexion_agua_predioWhereUniqueInput | Prisma.conexion_agua_predioWhereUniqueInput[];
};
export type conexion_agua_predioUpdateManyWithoutEpsNestedInput = {
    create?: Prisma.XOR<Prisma.conexion_agua_predioCreateWithoutEpsInput, Prisma.conexion_agua_predioUncheckedCreateWithoutEpsInput> | Prisma.conexion_agua_predioCreateWithoutEpsInput[] | Prisma.conexion_agua_predioUncheckedCreateWithoutEpsInput[];
    connectOrCreate?: Prisma.conexion_agua_predioCreateOrConnectWithoutEpsInput | Prisma.conexion_agua_predioCreateOrConnectWithoutEpsInput[];
    upsert?: Prisma.conexion_agua_predioUpsertWithWhereUniqueWithoutEpsInput | Prisma.conexion_agua_predioUpsertWithWhereUniqueWithoutEpsInput[];
    createMany?: Prisma.conexion_agua_predioCreateManyEpsInputEnvelope;
    set?: Prisma.conexion_agua_predioWhereUniqueInput | Prisma.conexion_agua_predioWhereUniqueInput[];
    disconnect?: Prisma.conexion_agua_predioWhereUniqueInput | Prisma.conexion_agua_predioWhereUniqueInput[];
    delete?: Prisma.conexion_agua_predioWhereUniqueInput | Prisma.conexion_agua_predioWhereUniqueInput[];
    connect?: Prisma.conexion_agua_predioWhereUniqueInput | Prisma.conexion_agua_predioWhereUniqueInput[];
    update?: Prisma.conexion_agua_predioUpdateWithWhereUniqueWithoutEpsInput | Prisma.conexion_agua_predioUpdateWithWhereUniqueWithoutEpsInput[];
    updateMany?: Prisma.conexion_agua_predioUpdateManyWithWhereWithoutEpsInput | Prisma.conexion_agua_predioUpdateManyWithWhereWithoutEpsInput[];
    deleteMany?: Prisma.conexion_agua_predioScalarWhereInput | Prisma.conexion_agua_predioScalarWhereInput[];
};
export type conexion_agua_predioUncheckedUpdateManyWithoutEpsNestedInput = {
    create?: Prisma.XOR<Prisma.conexion_agua_predioCreateWithoutEpsInput, Prisma.conexion_agua_predioUncheckedCreateWithoutEpsInput> | Prisma.conexion_agua_predioCreateWithoutEpsInput[] | Prisma.conexion_agua_predioUncheckedCreateWithoutEpsInput[];
    connectOrCreate?: Prisma.conexion_agua_predioCreateOrConnectWithoutEpsInput | Prisma.conexion_agua_predioCreateOrConnectWithoutEpsInput[];
    upsert?: Prisma.conexion_agua_predioUpsertWithWhereUniqueWithoutEpsInput | Prisma.conexion_agua_predioUpsertWithWhereUniqueWithoutEpsInput[];
    createMany?: Prisma.conexion_agua_predioCreateManyEpsInputEnvelope;
    set?: Prisma.conexion_agua_predioWhereUniqueInput | Prisma.conexion_agua_predioWhereUniqueInput[];
    disconnect?: Prisma.conexion_agua_predioWhereUniqueInput | Prisma.conexion_agua_predioWhereUniqueInput[];
    delete?: Prisma.conexion_agua_predioWhereUniqueInput | Prisma.conexion_agua_predioWhereUniqueInput[];
    connect?: Prisma.conexion_agua_predioWhereUniqueInput | Prisma.conexion_agua_predioWhereUniqueInput[];
    update?: Prisma.conexion_agua_predioUpdateWithWhereUniqueWithoutEpsInput | Prisma.conexion_agua_predioUpdateWithWhereUniqueWithoutEpsInput[];
    updateMany?: Prisma.conexion_agua_predioUpdateManyWithWhereWithoutEpsInput | Prisma.conexion_agua_predioUpdateManyWithWhereWithoutEpsInput[];
    deleteMany?: Prisma.conexion_agua_predioScalarWhereInput | Prisma.conexion_agua_predioScalarWhereInput[];
};
export type conexion_agua_predioCreateNestedManyWithoutFichaInput = {
    create?: Prisma.XOR<Prisma.conexion_agua_predioCreateWithoutFichaInput, Prisma.conexion_agua_predioUncheckedCreateWithoutFichaInput> | Prisma.conexion_agua_predioCreateWithoutFichaInput[] | Prisma.conexion_agua_predioUncheckedCreateWithoutFichaInput[];
    connectOrCreate?: Prisma.conexion_agua_predioCreateOrConnectWithoutFichaInput | Prisma.conexion_agua_predioCreateOrConnectWithoutFichaInput[];
    createMany?: Prisma.conexion_agua_predioCreateManyFichaInputEnvelope;
    connect?: Prisma.conexion_agua_predioWhereUniqueInput | Prisma.conexion_agua_predioWhereUniqueInput[];
};
export type conexion_agua_predioUncheckedCreateNestedManyWithoutFichaInput = {
    create?: Prisma.XOR<Prisma.conexion_agua_predioCreateWithoutFichaInput, Prisma.conexion_agua_predioUncheckedCreateWithoutFichaInput> | Prisma.conexion_agua_predioCreateWithoutFichaInput[] | Prisma.conexion_agua_predioUncheckedCreateWithoutFichaInput[];
    connectOrCreate?: Prisma.conexion_agua_predioCreateOrConnectWithoutFichaInput | Prisma.conexion_agua_predioCreateOrConnectWithoutFichaInput[];
    createMany?: Prisma.conexion_agua_predioCreateManyFichaInputEnvelope;
    connect?: Prisma.conexion_agua_predioWhereUniqueInput | Prisma.conexion_agua_predioWhereUniqueInput[];
};
export type conexion_agua_predioUpdateManyWithoutFichaNestedInput = {
    create?: Prisma.XOR<Prisma.conexion_agua_predioCreateWithoutFichaInput, Prisma.conexion_agua_predioUncheckedCreateWithoutFichaInput> | Prisma.conexion_agua_predioCreateWithoutFichaInput[] | Prisma.conexion_agua_predioUncheckedCreateWithoutFichaInput[];
    connectOrCreate?: Prisma.conexion_agua_predioCreateOrConnectWithoutFichaInput | Prisma.conexion_agua_predioCreateOrConnectWithoutFichaInput[];
    upsert?: Prisma.conexion_agua_predioUpsertWithWhereUniqueWithoutFichaInput | Prisma.conexion_agua_predioUpsertWithWhereUniqueWithoutFichaInput[];
    createMany?: Prisma.conexion_agua_predioCreateManyFichaInputEnvelope;
    set?: Prisma.conexion_agua_predioWhereUniqueInput | Prisma.conexion_agua_predioWhereUniqueInput[];
    disconnect?: Prisma.conexion_agua_predioWhereUniqueInput | Prisma.conexion_agua_predioWhereUniqueInput[];
    delete?: Prisma.conexion_agua_predioWhereUniqueInput | Prisma.conexion_agua_predioWhereUniqueInput[];
    connect?: Prisma.conexion_agua_predioWhereUniqueInput | Prisma.conexion_agua_predioWhereUniqueInput[];
    update?: Prisma.conexion_agua_predioUpdateWithWhereUniqueWithoutFichaInput | Prisma.conexion_agua_predioUpdateWithWhereUniqueWithoutFichaInput[];
    updateMany?: Prisma.conexion_agua_predioUpdateManyWithWhereWithoutFichaInput | Prisma.conexion_agua_predioUpdateManyWithWhereWithoutFichaInput[];
    deleteMany?: Prisma.conexion_agua_predioScalarWhereInput | Prisma.conexion_agua_predioScalarWhereInput[];
};
export type conexion_agua_predioUncheckedUpdateManyWithoutFichaNestedInput = {
    create?: Prisma.XOR<Prisma.conexion_agua_predioCreateWithoutFichaInput, Prisma.conexion_agua_predioUncheckedCreateWithoutFichaInput> | Prisma.conexion_agua_predioCreateWithoutFichaInput[] | Prisma.conexion_agua_predioUncheckedCreateWithoutFichaInput[];
    connectOrCreate?: Prisma.conexion_agua_predioCreateOrConnectWithoutFichaInput | Prisma.conexion_agua_predioCreateOrConnectWithoutFichaInput[];
    upsert?: Prisma.conexion_agua_predioUpsertWithWhereUniqueWithoutFichaInput | Prisma.conexion_agua_predioUpsertWithWhereUniqueWithoutFichaInput[];
    createMany?: Prisma.conexion_agua_predioCreateManyFichaInputEnvelope;
    set?: Prisma.conexion_agua_predioWhereUniqueInput | Prisma.conexion_agua_predioWhereUniqueInput[];
    disconnect?: Prisma.conexion_agua_predioWhereUniqueInput | Prisma.conexion_agua_predioWhereUniqueInput[];
    delete?: Prisma.conexion_agua_predioWhereUniqueInput | Prisma.conexion_agua_predioWhereUniqueInput[];
    connect?: Prisma.conexion_agua_predioWhereUniqueInput | Prisma.conexion_agua_predioWhereUniqueInput[];
    update?: Prisma.conexion_agua_predioUpdateWithWhereUniqueWithoutFichaInput | Prisma.conexion_agua_predioUpdateWithWhereUniqueWithoutFichaInput[];
    updateMany?: Prisma.conexion_agua_predioUpdateManyWithWhereWithoutFichaInput | Prisma.conexion_agua_predioUpdateManyWithWhereWithoutFichaInput[];
    deleteMany?: Prisma.conexion_agua_predioScalarWhereInput | Prisma.conexion_agua_predioScalarWhereInput[];
};
export type conexion_agua_predioCreateNestedManyWithoutUbicacionInput = {
    create?: Prisma.XOR<Prisma.conexion_agua_predioCreateWithoutUbicacionInput, Prisma.conexion_agua_predioUncheckedCreateWithoutUbicacionInput> | Prisma.conexion_agua_predioCreateWithoutUbicacionInput[] | Prisma.conexion_agua_predioUncheckedCreateWithoutUbicacionInput[];
    connectOrCreate?: Prisma.conexion_agua_predioCreateOrConnectWithoutUbicacionInput | Prisma.conexion_agua_predioCreateOrConnectWithoutUbicacionInput[];
    createMany?: Prisma.conexion_agua_predioCreateManyUbicacionInputEnvelope;
    connect?: Prisma.conexion_agua_predioWhereUniqueInput | Prisma.conexion_agua_predioWhereUniqueInput[];
};
export type conexion_agua_predioUncheckedCreateNestedManyWithoutUbicacionInput = {
    create?: Prisma.XOR<Prisma.conexion_agua_predioCreateWithoutUbicacionInput, Prisma.conexion_agua_predioUncheckedCreateWithoutUbicacionInput> | Prisma.conexion_agua_predioCreateWithoutUbicacionInput[] | Prisma.conexion_agua_predioUncheckedCreateWithoutUbicacionInput[];
    connectOrCreate?: Prisma.conexion_agua_predioCreateOrConnectWithoutUbicacionInput | Prisma.conexion_agua_predioCreateOrConnectWithoutUbicacionInput[];
    createMany?: Prisma.conexion_agua_predioCreateManyUbicacionInputEnvelope;
    connect?: Prisma.conexion_agua_predioWhereUniqueInput | Prisma.conexion_agua_predioWhereUniqueInput[];
};
export type conexion_agua_predioUpdateManyWithoutUbicacionNestedInput = {
    create?: Prisma.XOR<Prisma.conexion_agua_predioCreateWithoutUbicacionInput, Prisma.conexion_agua_predioUncheckedCreateWithoutUbicacionInput> | Prisma.conexion_agua_predioCreateWithoutUbicacionInput[] | Prisma.conexion_agua_predioUncheckedCreateWithoutUbicacionInput[];
    connectOrCreate?: Prisma.conexion_agua_predioCreateOrConnectWithoutUbicacionInput | Prisma.conexion_agua_predioCreateOrConnectWithoutUbicacionInput[];
    upsert?: Prisma.conexion_agua_predioUpsertWithWhereUniqueWithoutUbicacionInput | Prisma.conexion_agua_predioUpsertWithWhereUniqueWithoutUbicacionInput[];
    createMany?: Prisma.conexion_agua_predioCreateManyUbicacionInputEnvelope;
    set?: Prisma.conexion_agua_predioWhereUniqueInput | Prisma.conexion_agua_predioWhereUniqueInput[];
    disconnect?: Prisma.conexion_agua_predioWhereUniqueInput | Prisma.conexion_agua_predioWhereUniqueInput[];
    delete?: Prisma.conexion_agua_predioWhereUniqueInput | Prisma.conexion_agua_predioWhereUniqueInput[];
    connect?: Prisma.conexion_agua_predioWhereUniqueInput | Prisma.conexion_agua_predioWhereUniqueInput[];
    update?: Prisma.conexion_agua_predioUpdateWithWhereUniqueWithoutUbicacionInput | Prisma.conexion_agua_predioUpdateWithWhereUniqueWithoutUbicacionInput[];
    updateMany?: Prisma.conexion_agua_predioUpdateManyWithWhereWithoutUbicacionInput | Prisma.conexion_agua_predioUpdateManyWithWhereWithoutUbicacionInput[];
    deleteMany?: Prisma.conexion_agua_predioScalarWhereInput | Prisma.conexion_agua_predioScalarWhereInput[];
};
export type conexion_agua_predioUncheckedUpdateManyWithoutUbicacionNestedInput = {
    create?: Prisma.XOR<Prisma.conexion_agua_predioCreateWithoutUbicacionInput, Prisma.conexion_agua_predioUncheckedCreateWithoutUbicacionInput> | Prisma.conexion_agua_predioCreateWithoutUbicacionInput[] | Prisma.conexion_agua_predioUncheckedCreateWithoutUbicacionInput[];
    connectOrCreate?: Prisma.conexion_agua_predioCreateOrConnectWithoutUbicacionInput | Prisma.conexion_agua_predioCreateOrConnectWithoutUbicacionInput[];
    upsert?: Prisma.conexion_agua_predioUpsertWithWhereUniqueWithoutUbicacionInput | Prisma.conexion_agua_predioUpsertWithWhereUniqueWithoutUbicacionInput[];
    createMany?: Prisma.conexion_agua_predioCreateManyUbicacionInputEnvelope;
    set?: Prisma.conexion_agua_predioWhereUniqueInput | Prisma.conexion_agua_predioWhereUniqueInput[];
    disconnect?: Prisma.conexion_agua_predioWhereUniqueInput | Prisma.conexion_agua_predioWhereUniqueInput[];
    delete?: Prisma.conexion_agua_predioWhereUniqueInput | Prisma.conexion_agua_predioWhereUniqueInput[];
    connect?: Prisma.conexion_agua_predioWhereUniqueInput | Prisma.conexion_agua_predioWhereUniqueInput[];
    update?: Prisma.conexion_agua_predioUpdateWithWhereUniqueWithoutUbicacionInput | Prisma.conexion_agua_predioUpdateWithWhereUniqueWithoutUbicacionInput[];
    updateMany?: Prisma.conexion_agua_predioUpdateManyWithWhereWithoutUbicacionInput | Prisma.conexion_agua_predioUpdateManyWithWhereWithoutUbicacionInput[];
    deleteMany?: Prisma.conexion_agua_predioScalarWhereInput | Prisma.conexion_agua_predioScalarWhereInput[];
};
export type conexion_agua_predioCreateNestedManyWithoutGeorefInput = {
    create?: Prisma.XOR<Prisma.conexion_agua_predioCreateWithoutGeorefInput, Prisma.conexion_agua_predioUncheckedCreateWithoutGeorefInput> | Prisma.conexion_agua_predioCreateWithoutGeorefInput[] | Prisma.conexion_agua_predioUncheckedCreateWithoutGeorefInput[];
    connectOrCreate?: Prisma.conexion_agua_predioCreateOrConnectWithoutGeorefInput | Prisma.conexion_agua_predioCreateOrConnectWithoutGeorefInput[];
    createMany?: Prisma.conexion_agua_predioCreateManyGeorefInputEnvelope;
    connect?: Prisma.conexion_agua_predioWhereUniqueInput | Prisma.conexion_agua_predioWhereUniqueInput[];
};
export type conexion_agua_predioUncheckedCreateNestedManyWithoutGeorefInput = {
    create?: Prisma.XOR<Prisma.conexion_agua_predioCreateWithoutGeorefInput, Prisma.conexion_agua_predioUncheckedCreateWithoutGeorefInput> | Prisma.conexion_agua_predioCreateWithoutGeorefInput[] | Prisma.conexion_agua_predioUncheckedCreateWithoutGeorefInput[];
    connectOrCreate?: Prisma.conexion_agua_predioCreateOrConnectWithoutGeorefInput | Prisma.conexion_agua_predioCreateOrConnectWithoutGeorefInput[];
    createMany?: Prisma.conexion_agua_predioCreateManyGeorefInputEnvelope;
    connect?: Prisma.conexion_agua_predioWhereUniqueInput | Prisma.conexion_agua_predioWhereUniqueInput[];
};
export type conexion_agua_predioUpdateManyWithoutGeorefNestedInput = {
    create?: Prisma.XOR<Prisma.conexion_agua_predioCreateWithoutGeorefInput, Prisma.conexion_agua_predioUncheckedCreateWithoutGeorefInput> | Prisma.conexion_agua_predioCreateWithoutGeorefInput[] | Prisma.conexion_agua_predioUncheckedCreateWithoutGeorefInput[];
    connectOrCreate?: Prisma.conexion_agua_predioCreateOrConnectWithoutGeorefInput | Prisma.conexion_agua_predioCreateOrConnectWithoutGeorefInput[];
    upsert?: Prisma.conexion_agua_predioUpsertWithWhereUniqueWithoutGeorefInput | Prisma.conexion_agua_predioUpsertWithWhereUniqueWithoutGeorefInput[];
    createMany?: Prisma.conexion_agua_predioCreateManyGeorefInputEnvelope;
    set?: Prisma.conexion_agua_predioWhereUniqueInput | Prisma.conexion_agua_predioWhereUniqueInput[];
    disconnect?: Prisma.conexion_agua_predioWhereUniqueInput | Prisma.conexion_agua_predioWhereUniqueInput[];
    delete?: Prisma.conexion_agua_predioWhereUniqueInput | Prisma.conexion_agua_predioWhereUniqueInput[];
    connect?: Prisma.conexion_agua_predioWhereUniqueInput | Prisma.conexion_agua_predioWhereUniqueInput[];
    update?: Prisma.conexion_agua_predioUpdateWithWhereUniqueWithoutGeorefInput | Prisma.conexion_agua_predioUpdateWithWhereUniqueWithoutGeorefInput[];
    updateMany?: Prisma.conexion_agua_predioUpdateManyWithWhereWithoutGeorefInput | Prisma.conexion_agua_predioUpdateManyWithWhereWithoutGeorefInput[];
    deleteMany?: Prisma.conexion_agua_predioScalarWhereInput | Prisma.conexion_agua_predioScalarWhereInput[];
};
export type conexion_agua_predioUncheckedUpdateManyWithoutGeorefNestedInput = {
    create?: Prisma.XOR<Prisma.conexion_agua_predioCreateWithoutGeorefInput, Prisma.conexion_agua_predioUncheckedCreateWithoutGeorefInput> | Prisma.conexion_agua_predioCreateWithoutGeorefInput[] | Prisma.conexion_agua_predioUncheckedCreateWithoutGeorefInput[];
    connectOrCreate?: Prisma.conexion_agua_predioCreateOrConnectWithoutGeorefInput | Prisma.conexion_agua_predioCreateOrConnectWithoutGeorefInput[];
    upsert?: Prisma.conexion_agua_predioUpsertWithWhereUniqueWithoutGeorefInput | Prisma.conexion_agua_predioUpsertWithWhereUniqueWithoutGeorefInput[];
    createMany?: Prisma.conexion_agua_predioCreateManyGeorefInputEnvelope;
    set?: Prisma.conexion_agua_predioWhereUniqueInput | Prisma.conexion_agua_predioWhereUniqueInput[];
    disconnect?: Prisma.conexion_agua_predioWhereUniqueInput | Prisma.conexion_agua_predioWhereUniqueInput[];
    delete?: Prisma.conexion_agua_predioWhereUniqueInput | Prisma.conexion_agua_predioWhereUniqueInput[];
    connect?: Prisma.conexion_agua_predioWhereUniqueInput | Prisma.conexion_agua_predioWhereUniqueInput[];
    update?: Prisma.conexion_agua_predioUpdateWithWhereUniqueWithoutGeorefInput | Prisma.conexion_agua_predioUpdateWithWhereUniqueWithoutGeorefInput[];
    updateMany?: Prisma.conexion_agua_predioUpdateManyWithWhereWithoutGeorefInput | Prisma.conexion_agua_predioUpdateManyWithWhereWithoutGeorefInput[];
    deleteMany?: Prisma.conexion_agua_predioScalarWhereInput | Prisma.conexion_agua_predioScalarWhereInput[];
};
export type conexion_agua_predioCreateNestedManyWithoutSituacionInput = {
    create?: Prisma.XOR<Prisma.conexion_agua_predioCreateWithoutSituacionInput, Prisma.conexion_agua_predioUncheckedCreateWithoutSituacionInput> | Prisma.conexion_agua_predioCreateWithoutSituacionInput[] | Prisma.conexion_agua_predioUncheckedCreateWithoutSituacionInput[];
    connectOrCreate?: Prisma.conexion_agua_predioCreateOrConnectWithoutSituacionInput | Prisma.conexion_agua_predioCreateOrConnectWithoutSituacionInput[];
    createMany?: Prisma.conexion_agua_predioCreateManySituacionInputEnvelope;
    connect?: Prisma.conexion_agua_predioWhereUniqueInput | Prisma.conexion_agua_predioWhereUniqueInput[];
};
export type conexion_agua_predioUncheckedCreateNestedManyWithoutSituacionInput = {
    create?: Prisma.XOR<Prisma.conexion_agua_predioCreateWithoutSituacionInput, Prisma.conexion_agua_predioUncheckedCreateWithoutSituacionInput> | Prisma.conexion_agua_predioCreateWithoutSituacionInput[] | Prisma.conexion_agua_predioUncheckedCreateWithoutSituacionInput[];
    connectOrCreate?: Prisma.conexion_agua_predioCreateOrConnectWithoutSituacionInput | Prisma.conexion_agua_predioCreateOrConnectWithoutSituacionInput[];
    createMany?: Prisma.conexion_agua_predioCreateManySituacionInputEnvelope;
    connect?: Prisma.conexion_agua_predioWhereUniqueInput | Prisma.conexion_agua_predioWhereUniqueInput[];
};
export type conexion_agua_predioUpdateManyWithoutSituacionNestedInput = {
    create?: Prisma.XOR<Prisma.conexion_agua_predioCreateWithoutSituacionInput, Prisma.conexion_agua_predioUncheckedCreateWithoutSituacionInput> | Prisma.conexion_agua_predioCreateWithoutSituacionInput[] | Prisma.conexion_agua_predioUncheckedCreateWithoutSituacionInput[];
    connectOrCreate?: Prisma.conexion_agua_predioCreateOrConnectWithoutSituacionInput | Prisma.conexion_agua_predioCreateOrConnectWithoutSituacionInput[];
    upsert?: Prisma.conexion_agua_predioUpsertWithWhereUniqueWithoutSituacionInput | Prisma.conexion_agua_predioUpsertWithWhereUniqueWithoutSituacionInput[];
    createMany?: Prisma.conexion_agua_predioCreateManySituacionInputEnvelope;
    set?: Prisma.conexion_agua_predioWhereUniqueInput | Prisma.conexion_agua_predioWhereUniqueInput[];
    disconnect?: Prisma.conexion_agua_predioWhereUniqueInput | Prisma.conexion_agua_predioWhereUniqueInput[];
    delete?: Prisma.conexion_agua_predioWhereUniqueInput | Prisma.conexion_agua_predioWhereUniqueInput[];
    connect?: Prisma.conexion_agua_predioWhereUniqueInput | Prisma.conexion_agua_predioWhereUniqueInput[];
    update?: Prisma.conexion_agua_predioUpdateWithWhereUniqueWithoutSituacionInput | Prisma.conexion_agua_predioUpdateWithWhereUniqueWithoutSituacionInput[];
    updateMany?: Prisma.conexion_agua_predioUpdateManyWithWhereWithoutSituacionInput | Prisma.conexion_agua_predioUpdateManyWithWhereWithoutSituacionInput[];
    deleteMany?: Prisma.conexion_agua_predioScalarWhereInput | Prisma.conexion_agua_predioScalarWhereInput[];
};
export type conexion_agua_predioUncheckedUpdateManyWithoutSituacionNestedInput = {
    create?: Prisma.XOR<Prisma.conexion_agua_predioCreateWithoutSituacionInput, Prisma.conexion_agua_predioUncheckedCreateWithoutSituacionInput> | Prisma.conexion_agua_predioCreateWithoutSituacionInput[] | Prisma.conexion_agua_predioUncheckedCreateWithoutSituacionInput[];
    connectOrCreate?: Prisma.conexion_agua_predioCreateOrConnectWithoutSituacionInput | Prisma.conexion_agua_predioCreateOrConnectWithoutSituacionInput[];
    upsert?: Prisma.conexion_agua_predioUpsertWithWhereUniqueWithoutSituacionInput | Prisma.conexion_agua_predioUpsertWithWhereUniqueWithoutSituacionInput[];
    createMany?: Prisma.conexion_agua_predioCreateManySituacionInputEnvelope;
    set?: Prisma.conexion_agua_predioWhereUniqueInput | Prisma.conexion_agua_predioWhereUniqueInput[];
    disconnect?: Prisma.conexion_agua_predioWhereUniqueInput | Prisma.conexion_agua_predioWhereUniqueInput[];
    delete?: Prisma.conexion_agua_predioWhereUniqueInput | Prisma.conexion_agua_predioWhereUniqueInput[];
    connect?: Prisma.conexion_agua_predioWhereUniqueInput | Prisma.conexion_agua_predioWhereUniqueInput[];
    update?: Prisma.conexion_agua_predioUpdateWithWhereUniqueWithoutSituacionInput | Prisma.conexion_agua_predioUpdateWithWhereUniqueWithoutSituacionInput[];
    updateMany?: Prisma.conexion_agua_predioUpdateManyWithWhereWithoutSituacionInput | Prisma.conexion_agua_predioUpdateManyWithWhereWithoutSituacionInput[];
    deleteMany?: Prisma.conexion_agua_predioScalarWhereInput | Prisma.conexion_agua_predioScalarWhereInput[];
};
export type conexion_agua_predioCreateNestedManyWithoutEstadoInput = {
    create?: Prisma.XOR<Prisma.conexion_agua_predioCreateWithoutEstadoInput, Prisma.conexion_agua_predioUncheckedCreateWithoutEstadoInput> | Prisma.conexion_agua_predioCreateWithoutEstadoInput[] | Prisma.conexion_agua_predioUncheckedCreateWithoutEstadoInput[];
    connectOrCreate?: Prisma.conexion_agua_predioCreateOrConnectWithoutEstadoInput | Prisma.conexion_agua_predioCreateOrConnectWithoutEstadoInput[];
    createMany?: Prisma.conexion_agua_predioCreateManyEstadoInputEnvelope;
    connect?: Prisma.conexion_agua_predioWhereUniqueInput | Prisma.conexion_agua_predioWhereUniqueInput[];
};
export type conexion_agua_predioUncheckedCreateNestedManyWithoutEstadoInput = {
    create?: Prisma.XOR<Prisma.conexion_agua_predioCreateWithoutEstadoInput, Prisma.conexion_agua_predioUncheckedCreateWithoutEstadoInput> | Prisma.conexion_agua_predioCreateWithoutEstadoInput[] | Prisma.conexion_agua_predioUncheckedCreateWithoutEstadoInput[];
    connectOrCreate?: Prisma.conexion_agua_predioCreateOrConnectWithoutEstadoInput | Prisma.conexion_agua_predioCreateOrConnectWithoutEstadoInput[];
    createMany?: Prisma.conexion_agua_predioCreateManyEstadoInputEnvelope;
    connect?: Prisma.conexion_agua_predioWhereUniqueInput | Prisma.conexion_agua_predioWhereUniqueInput[];
};
export type conexion_agua_predioUpdateManyWithoutEstadoNestedInput = {
    create?: Prisma.XOR<Prisma.conexion_agua_predioCreateWithoutEstadoInput, Prisma.conexion_agua_predioUncheckedCreateWithoutEstadoInput> | Prisma.conexion_agua_predioCreateWithoutEstadoInput[] | Prisma.conexion_agua_predioUncheckedCreateWithoutEstadoInput[];
    connectOrCreate?: Prisma.conexion_agua_predioCreateOrConnectWithoutEstadoInput | Prisma.conexion_agua_predioCreateOrConnectWithoutEstadoInput[];
    upsert?: Prisma.conexion_agua_predioUpsertWithWhereUniqueWithoutEstadoInput | Prisma.conexion_agua_predioUpsertWithWhereUniqueWithoutEstadoInput[];
    createMany?: Prisma.conexion_agua_predioCreateManyEstadoInputEnvelope;
    set?: Prisma.conexion_agua_predioWhereUniqueInput | Prisma.conexion_agua_predioWhereUniqueInput[];
    disconnect?: Prisma.conexion_agua_predioWhereUniqueInput | Prisma.conexion_agua_predioWhereUniqueInput[];
    delete?: Prisma.conexion_agua_predioWhereUniqueInput | Prisma.conexion_agua_predioWhereUniqueInput[];
    connect?: Prisma.conexion_agua_predioWhereUniqueInput | Prisma.conexion_agua_predioWhereUniqueInput[];
    update?: Prisma.conexion_agua_predioUpdateWithWhereUniqueWithoutEstadoInput | Prisma.conexion_agua_predioUpdateWithWhereUniqueWithoutEstadoInput[];
    updateMany?: Prisma.conexion_agua_predioUpdateManyWithWhereWithoutEstadoInput | Prisma.conexion_agua_predioUpdateManyWithWhereWithoutEstadoInput[];
    deleteMany?: Prisma.conexion_agua_predioScalarWhereInput | Prisma.conexion_agua_predioScalarWhereInput[];
};
export type conexion_agua_predioUncheckedUpdateManyWithoutEstadoNestedInput = {
    create?: Prisma.XOR<Prisma.conexion_agua_predioCreateWithoutEstadoInput, Prisma.conexion_agua_predioUncheckedCreateWithoutEstadoInput> | Prisma.conexion_agua_predioCreateWithoutEstadoInput[] | Prisma.conexion_agua_predioUncheckedCreateWithoutEstadoInput[];
    connectOrCreate?: Prisma.conexion_agua_predioCreateOrConnectWithoutEstadoInput | Prisma.conexion_agua_predioCreateOrConnectWithoutEstadoInput[];
    upsert?: Prisma.conexion_agua_predioUpsertWithWhereUniqueWithoutEstadoInput | Prisma.conexion_agua_predioUpsertWithWhereUniqueWithoutEstadoInput[];
    createMany?: Prisma.conexion_agua_predioCreateManyEstadoInputEnvelope;
    set?: Prisma.conexion_agua_predioWhereUniqueInput | Prisma.conexion_agua_predioWhereUniqueInput[];
    disconnect?: Prisma.conexion_agua_predioWhereUniqueInput | Prisma.conexion_agua_predioWhereUniqueInput[];
    delete?: Prisma.conexion_agua_predioWhereUniqueInput | Prisma.conexion_agua_predioWhereUniqueInput[];
    connect?: Prisma.conexion_agua_predioWhereUniqueInput | Prisma.conexion_agua_predioWhereUniqueInput[];
    update?: Prisma.conexion_agua_predioUpdateWithWhereUniqueWithoutEstadoInput | Prisma.conexion_agua_predioUpdateWithWhereUniqueWithoutEstadoInput[];
    updateMany?: Prisma.conexion_agua_predioUpdateManyWithWhereWithoutEstadoInput | Prisma.conexion_agua_predioUpdateManyWithWhereWithoutEstadoInput[];
    deleteMany?: Prisma.conexion_agua_predioScalarWhereInput | Prisma.conexion_agua_predioScalarWhereInput[];
};
export type conexion_agua_predioCreateNestedManyWithoutLugarInput = {
    create?: Prisma.XOR<Prisma.conexion_agua_predioCreateWithoutLugarInput, Prisma.conexion_agua_predioUncheckedCreateWithoutLugarInput> | Prisma.conexion_agua_predioCreateWithoutLugarInput[] | Prisma.conexion_agua_predioUncheckedCreateWithoutLugarInput[];
    connectOrCreate?: Prisma.conexion_agua_predioCreateOrConnectWithoutLugarInput | Prisma.conexion_agua_predioCreateOrConnectWithoutLugarInput[];
    createMany?: Prisma.conexion_agua_predioCreateManyLugarInputEnvelope;
    connect?: Prisma.conexion_agua_predioWhereUniqueInput | Prisma.conexion_agua_predioWhereUniqueInput[];
};
export type conexion_agua_predioUncheckedCreateNestedManyWithoutLugarInput = {
    create?: Prisma.XOR<Prisma.conexion_agua_predioCreateWithoutLugarInput, Prisma.conexion_agua_predioUncheckedCreateWithoutLugarInput> | Prisma.conexion_agua_predioCreateWithoutLugarInput[] | Prisma.conexion_agua_predioUncheckedCreateWithoutLugarInput[];
    connectOrCreate?: Prisma.conexion_agua_predioCreateOrConnectWithoutLugarInput | Prisma.conexion_agua_predioCreateOrConnectWithoutLugarInput[];
    createMany?: Prisma.conexion_agua_predioCreateManyLugarInputEnvelope;
    connect?: Prisma.conexion_agua_predioWhereUniqueInput | Prisma.conexion_agua_predioWhereUniqueInput[];
};
export type conexion_agua_predioUpdateManyWithoutLugarNestedInput = {
    create?: Prisma.XOR<Prisma.conexion_agua_predioCreateWithoutLugarInput, Prisma.conexion_agua_predioUncheckedCreateWithoutLugarInput> | Prisma.conexion_agua_predioCreateWithoutLugarInput[] | Prisma.conexion_agua_predioUncheckedCreateWithoutLugarInput[];
    connectOrCreate?: Prisma.conexion_agua_predioCreateOrConnectWithoutLugarInput | Prisma.conexion_agua_predioCreateOrConnectWithoutLugarInput[];
    upsert?: Prisma.conexion_agua_predioUpsertWithWhereUniqueWithoutLugarInput | Prisma.conexion_agua_predioUpsertWithWhereUniqueWithoutLugarInput[];
    createMany?: Prisma.conexion_agua_predioCreateManyLugarInputEnvelope;
    set?: Prisma.conexion_agua_predioWhereUniqueInput | Prisma.conexion_agua_predioWhereUniqueInput[];
    disconnect?: Prisma.conexion_agua_predioWhereUniqueInput | Prisma.conexion_agua_predioWhereUniqueInput[];
    delete?: Prisma.conexion_agua_predioWhereUniqueInput | Prisma.conexion_agua_predioWhereUniqueInput[];
    connect?: Prisma.conexion_agua_predioWhereUniqueInput | Prisma.conexion_agua_predioWhereUniqueInput[];
    update?: Prisma.conexion_agua_predioUpdateWithWhereUniqueWithoutLugarInput | Prisma.conexion_agua_predioUpdateWithWhereUniqueWithoutLugarInput[];
    updateMany?: Prisma.conexion_agua_predioUpdateManyWithWhereWithoutLugarInput | Prisma.conexion_agua_predioUpdateManyWithWhereWithoutLugarInput[];
    deleteMany?: Prisma.conexion_agua_predioScalarWhereInput | Prisma.conexion_agua_predioScalarWhereInput[];
};
export type conexion_agua_predioUncheckedUpdateManyWithoutLugarNestedInput = {
    create?: Prisma.XOR<Prisma.conexion_agua_predioCreateWithoutLugarInput, Prisma.conexion_agua_predioUncheckedCreateWithoutLugarInput> | Prisma.conexion_agua_predioCreateWithoutLugarInput[] | Prisma.conexion_agua_predioUncheckedCreateWithoutLugarInput[];
    connectOrCreate?: Prisma.conexion_agua_predioCreateOrConnectWithoutLugarInput | Prisma.conexion_agua_predioCreateOrConnectWithoutLugarInput[];
    upsert?: Prisma.conexion_agua_predioUpsertWithWhereUniqueWithoutLugarInput | Prisma.conexion_agua_predioUpsertWithWhereUniqueWithoutLugarInput[];
    createMany?: Prisma.conexion_agua_predioCreateManyLugarInputEnvelope;
    set?: Prisma.conexion_agua_predioWhereUniqueInput | Prisma.conexion_agua_predioWhereUniqueInput[];
    disconnect?: Prisma.conexion_agua_predioWhereUniqueInput | Prisma.conexion_agua_predioWhereUniqueInput[];
    delete?: Prisma.conexion_agua_predioWhereUniqueInput | Prisma.conexion_agua_predioWhereUniqueInput[];
    connect?: Prisma.conexion_agua_predioWhereUniqueInput | Prisma.conexion_agua_predioWhereUniqueInput[];
    update?: Prisma.conexion_agua_predioUpdateWithWhereUniqueWithoutLugarInput | Prisma.conexion_agua_predioUpdateWithWhereUniqueWithoutLugarInput[];
    updateMany?: Prisma.conexion_agua_predioUpdateManyWithWhereWithoutLugarInput | Prisma.conexion_agua_predioUpdateManyWithWhereWithoutLugarInput[];
    deleteMany?: Prisma.conexion_agua_predioScalarWhereInput | Prisma.conexion_agua_predioScalarWhereInput[];
};
export type conexion_agua_predioCreateNestedManyWithoutDatosInput = {
    create?: Prisma.XOR<Prisma.conexion_agua_predioCreateWithoutDatosInput, Prisma.conexion_agua_predioUncheckedCreateWithoutDatosInput> | Prisma.conexion_agua_predioCreateWithoutDatosInput[] | Prisma.conexion_agua_predioUncheckedCreateWithoutDatosInput[];
    connectOrCreate?: Prisma.conexion_agua_predioCreateOrConnectWithoutDatosInput | Prisma.conexion_agua_predioCreateOrConnectWithoutDatosInput[];
    createMany?: Prisma.conexion_agua_predioCreateManyDatosInputEnvelope;
    connect?: Prisma.conexion_agua_predioWhereUniqueInput | Prisma.conexion_agua_predioWhereUniqueInput[];
};
export type conexion_agua_predioUncheckedCreateNestedManyWithoutDatosInput = {
    create?: Prisma.XOR<Prisma.conexion_agua_predioCreateWithoutDatosInput, Prisma.conexion_agua_predioUncheckedCreateWithoutDatosInput> | Prisma.conexion_agua_predioCreateWithoutDatosInput[] | Prisma.conexion_agua_predioUncheckedCreateWithoutDatosInput[];
    connectOrCreate?: Prisma.conexion_agua_predioCreateOrConnectWithoutDatosInput | Prisma.conexion_agua_predioCreateOrConnectWithoutDatosInput[];
    createMany?: Prisma.conexion_agua_predioCreateManyDatosInputEnvelope;
    connect?: Prisma.conexion_agua_predioWhereUniqueInput | Prisma.conexion_agua_predioWhereUniqueInput[];
};
export type conexion_agua_predioUpdateManyWithoutDatosNestedInput = {
    create?: Prisma.XOR<Prisma.conexion_agua_predioCreateWithoutDatosInput, Prisma.conexion_agua_predioUncheckedCreateWithoutDatosInput> | Prisma.conexion_agua_predioCreateWithoutDatosInput[] | Prisma.conexion_agua_predioUncheckedCreateWithoutDatosInput[];
    connectOrCreate?: Prisma.conexion_agua_predioCreateOrConnectWithoutDatosInput | Prisma.conexion_agua_predioCreateOrConnectWithoutDatosInput[];
    upsert?: Prisma.conexion_agua_predioUpsertWithWhereUniqueWithoutDatosInput | Prisma.conexion_agua_predioUpsertWithWhereUniqueWithoutDatosInput[];
    createMany?: Prisma.conexion_agua_predioCreateManyDatosInputEnvelope;
    set?: Prisma.conexion_agua_predioWhereUniqueInput | Prisma.conexion_agua_predioWhereUniqueInput[];
    disconnect?: Prisma.conexion_agua_predioWhereUniqueInput | Prisma.conexion_agua_predioWhereUniqueInput[];
    delete?: Prisma.conexion_agua_predioWhereUniqueInput | Prisma.conexion_agua_predioWhereUniqueInput[];
    connect?: Prisma.conexion_agua_predioWhereUniqueInput | Prisma.conexion_agua_predioWhereUniqueInput[];
    update?: Prisma.conexion_agua_predioUpdateWithWhereUniqueWithoutDatosInput | Prisma.conexion_agua_predioUpdateWithWhereUniqueWithoutDatosInput[];
    updateMany?: Prisma.conexion_agua_predioUpdateManyWithWhereWithoutDatosInput | Prisma.conexion_agua_predioUpdateManyWithWhereWithoutDatosInput[];
    deleteMany?: Prisma.conexion_agua_predioScalarWhereInput | Prisma.conexion_agua_predioScalarWhereInput[];
};
export type conexion_agua_predioUncheckedUpdateManyWithoutDatosNestedInput = {
    create?: Prisma.XOR<Prisma.conexion_agua_predioCreateWithoutDatosInput, Prisma.conexion_agua_predioUncheckedCreateWithoutDatosInput> | Prisma.conexion_agua_predioCreateWithoutDatosInput[] | Prisma.conexion_agua_predioUncheckedCreateWithoutDatosInput[];
    connectOrCreate?: Prisma.conexion_agua_predioCreateOrConnectWithoutDatosInput | Prisma.conexion_agua_predioCreateOrConnectWithoutDatosInput[];
    upsert?: Prisma.conexion_agua_predioUpsertWithWhereUniqueWithoutDatosInput | Prisma.conexion_agua_predioUpsertWithWhereUniqueWithoutDatosInput[];
    createMany?: Prisma.conexion_agua_predioCreateManyDatosInputEnvelope;
    set?: Prisma.conexion_agua_predioWhereUniqueInput | Prisma.conexion_agua_predioWhereUniqueInput[];
    disconnect?: Prisma.conexion_agua_predioWhereUniqueInput | Prisma.conexion_agua_predioWhereUniqueInput[];
    delete?: Prisma.conexion_agua_predioWhereUniqueInput | Prisma.conexion_agua_predioWhereUniqueInput[];
    connect?: Prisma.conexion_agua_predioWhereUniqueInput | Prisma.conexion_agua_predioWhereUniqueInput[];
    update?: Prisma.conexion_agua_predioUpdateWithWhereUniqueWithoutDatosInput | Prisma.conexion_agua_predioUpdateWithWhereUniqueWithoutDatosInput[];
    updateMany?: Prisma.conexion_agua_predioUpdateManyWithWhereWithoutDatosInput | Prisma.conexion_agua_predioUpdateManyWithWhereWithoutDatosInput[];
    deleteMany?: Prisma.conexion_agua_predioScalarWhereInput | Prisma.conexion_agua_predioScalarWhereInput[];
};
export type conexion_agua_predioCreateWithoutEpsInput = {
    evidencia_conexion?: string | null;
    material_pista?: string | null;
    evidencia_material_pista?: string | null;
    material_vereda?: string | null;
    evidencia_material_vereda?: string | null;
    ficha?: Prisma.fichaCreateNestedOneWithoutConexiones_aguaInput;
    ubicacion?: Prisma.ubicacion_conexionCreateNestedOneWithoutConexionesInput;
    georef?: Prisma.georeferencia_conexionCreateNestedOneWithoutConexionesInput;
    situacion?: Prisma.situacion_conexionCreateNestedOneWithoutConexionesInput;
    estado?: Prisma.estado_cajaCreateNestedOneWithoutConexionesInput;
    lugar?: Prisma.lugar_conexionCreateNestedOneWithoutConexionesInput;
    datos?: Prisma.datos_conexion_impedimentosCreateNestedOneWithoutConexionesInput;
};
export type conexion_agua_predioUncheckedCreateWithoutEpsInput = {
    id_conexion_agua?: number;
    id_ficha?: number | null;
    id_Uconexion?: number | null;
    id_geoConexion?: number | null;
    evidencia_conexion?: string | null;
    id_Sconexion?: number | null;
    id_estado_caja?: number | null;
    id_Lconexion?: number | null;
    material_pista?: string | null;
    evidencia_material_pista?: string | null;
    material_vereda?: string | null;
    evidencia_material_vereda?: string | null;
    id_Dconexion?: number | null;
};
export type conexion_agua_predioCreateOrConnectWithoutEpsInput = {
    where: Prisma.conexion_agua_predioWhereUniqueInput;
    create: Prisma.XOR<Prisma.conexion_agua_predioCreateWithoutEpsInput, Prisma.conexion_agua_predioUncheckedCreateWithoutEpsInput>;
};
export type conexion_agua_predioCreateManyEpsInputEnvelope = {
    data: Prisma.conexion_agua_predioCreateManyEpsInput | Prisma.conexion_agua_predioCreateManyEpsInput[];
    skipDuplicates?: boolean;
};
export type conexion_agua_predioUpsertWithWhereUniqueWithoutEpsInput = {
    where: Prisma.conexion_agua_predioWhereUniqueInput;
    update: Prisma.XOR<Prisma.conexion_agua_predioUpdateWithoutEpsInput, Prisma.conexion_agua_predioUncheckedUpdateWithoutEpsInput>;
    create: Prisma.XOR<Prisma.conexion_agua_predioCreateWithoutEpsInput, Prisma.conexion_agua_predioUncheckedCreateWithoutEpsInput>;
};
export type conexion_agua_predioUpdateWithWhereUniqueWithoutEpsInput = {
    where: Prisma.conexion_agua_predioWhereUniqueInput;
    data: Prisma.XOR<Prisma.conexion_agua_predioUpdateWithoutEpsInput, Prisma.conexion_agua_predioUncheckedUpdateWithoutEpsInput>;
};
export type conexion_agua_predioUpdateManyWithWhereWithoutEpsInput = {
    where: Prisma.conexion_agua_predioScalarWhereInput;
    data: Prisma.XOR<Prisma.conexion_agua_predioUpdateManyMutationInput, Prisma.conexion_agua_predioUncheckedUpdateManyWithoutEpsInput>;
};
export type conexion_agua_predioScalarWhereInput = {
    AND?: Prisma.conexion_agua_predioScalarWhereInput | Prisma.conexion_agua_predioScalarWhereInput[];
    OR?: Prisma.conexion_agua_predioScalarWhereInput[];
    NOT?: Prisma.conexion_agua_predioScalarWhereInput | Prisma.conexion_agua_predioScalarWhereInput[];
    id_conexion_agua?: Prisma.IntFilter<"conexion_agua_predio"> | number;
    id_ficha?: Prisma.IntNullableFilter<"conexion_agua_predio"> | number | null;
    id_Uconexion?: Prisma.IntNullableFilter<"conexion_agua_predio"> | number | null;
    id_geoConexion?: Prisma.IntNullableFilter<"conexion_agua_predio"> | number | null;
    evidencia_conexion?: Prisma.StringNullableFilter<"conexion_agua_predio"> | string | null;
    id_Sconexion?: Prisma.IntNullableFilter<"conexion_agua_predio"> | number | null;
    id_estado_caja?: Prisma.IntNullableFilter<"conexion_agua_predio"> | number | null;
    id_Lconexion?: Prisma.IntNullableFilter<"conexion_agua_predio"> | number | null;
    material_pista?: Prisma.StringNullableFilter<"conexion_agua_predio"> | string | null;
    evidencia_material_pista?: Prisma.StringNullableFilter<"conexion_agua_predio"> | string | null;
    material_vereda?: Prisma.StringNullableFilter<"conexion_agua_predio"> | string | null;
    evidencia_material_vereda?: Prisma.StringNullableFilter<"conexion_agua_predio"> | string | null;
    id_Dconexion?: Prisma.IntNullableFilter<"conexion_agua_predio"> | number | null;
    id_eps?: Prisma.IntNullableFilter<"conexion_agua_predio"> | number | null;
};
export type conexion_agua_predioCreateWithoutFichaInput = {
    evidencia_conexion?: string | null;
    material_pista?: string | null;
    evidencia_material_pista?: string | null;
    material_vereda?: string | null;
    evidencia_material_vereda?: string | null;
    ubicacion?: Prisma.ubicacion_conexionCreateNestedOneWithoutConexionesInput;
    georef?: Prisma.georeferencia_conexionCreateNestedOneWithoutConexionesInput;
    situacion?: Prisma.situacion_conexionCreateNestedOneWithoutConexionesInput;
    estado?: Prisma.estado_cajaCreateNestedOneWithoutConexionesInput;
    lugar?: Prisma.lugar_conexionCreateNestedOneWithoutConexionesInput;
    datos?: Prisma.datos_conexion_impedimentosCreateNestedOneWithoutConexionesInput;
    eps?: Prisma.epsCreateNestedOneWithoutConexionAguaPrediosInput;
};
export type conexion_agua_predioUncheckedCreateWithoutFichaInput = {
    id_conexion_agua?: number;
    id_Uconexion?: number | null;
    id_geoConexion?: number | null;
    evidencia_conexion?: string | null;
    id_Sconexion?: number | null;
    id_estado_caja?: number | null;
    id_Lconexion?: number | null;
    material_pista?: string | null;
    evidencia_material_pista?: string | null;
    material_vereda?: string | null;
    evidencia_material_vereda?: string | null;
    id_Dconexion?: number | null;
    id_eps?: number | null;
};
export type conexion_agua_predioCreateOrConnectWithoutFichaInput = {
    where: Prisma.conexion_agua_predioWhereUniqueInput;
    create: Prisma.XOR<Prisma.conexion_agua_predioCreateWithoutFichaInput, Prisma.conexion_agua_predioUncheckedCreateWithoutFichaInput>;
};
export type conexion_agua_predioCreateManyFichaInputEnvelope = {
    data: Prisma.conexion_agua_predioCreateManyFichaInput | Prisma.conexion_agua_predioCreateManyFichaInput[];
    skipDuplicates?: boolean;
};
export type conexion_agua_predioUpsertWithWhereUniqueWithoutFichaInput = {
    where: Prisma.conexion_agua_predioWhereUniqueInput;
    update: Prisma.XOR<Prisma.conexion_agua_predioUpdateWithoutFichaInput, Prisma.conexion_agua_predioUncheckedUpdateWithoutFichaInput>;
    create: Prisma.XOR<Prisma.conexion_agua_predioCreateWithoutFichaInput, Prisma.conexion_agua_predioUncheckedCreateWithoutFichaInput>;
};
export type conexion_agua_predioUpdateWithWhereUniqueWithoutFichaInput = {
    where: Prisma.conexion_agua_predioWhereUniqueInput;
    data: Prisma.XOR<Prisma.conexion_agua_predioUpdateWithoutFichaInput, Prisma.conexion_agua_predioUncheckedUpdateWithoutFichaInput>;
};
export type conexion_agua_predioUpdateManyWithWhereWithoutFichaInput = {
    where: Prisma.conexion_agua_predioScalarWhereInput;
    data: Prisma.XOR<Prisma.conexion_agua_predioUpdateManyMutationInput, Prisma.conexion_agua_predioUncheckedUpdateManyWithoutFichaInput>;
};
export type conexion_agua_predioCreateWithoutUbicacionInput = {
    evidencia_conexion?: string | null;
    material_pista?: string | null;
    evidencia_material_pista?: string | null;
    material_vereda?: string | null;
    evidencia_material_vereda?: string | null;
    ficha?: Prisma.fichaCreateNestedOneWithoutConexiones_aguaInput;
    georef?: Prisma.georeferencia_conexionCreateNestedOneWithoutConexionesInput;
    situacion?: Prisma.situacion_conexionCreateNestedOneWithoutConexionesInput;
    estado?: Prisma.estado_cajaCreateNestedOneWithoutConexionesInput;
    lugar?: Prisma.lugar_conexionCreateNestedOneWithoutConexionesInput;
    datos?: Prisma.datos_conexion_impedimentosCreateNestedOneWithoutConexionesInput;
    eps?: Prisma.epsCreateNestedOneWithoutConexionAguaPrediosInput;
};
export type conexion_agua_predioUncheckedCreateWithoutUbicacionInput = {
    id_conexion_agua?: number;
    id_ficha?: number | null;
    id_geoConexion?: number | null;
    evidencia_conexion?: string | null;
    id_Sconexion?: number | null;
    id_estado_caja?: number | null;
    id_Lconexion?: number | null;
    material_pista?: string | null;
    evidencia_material_pista?: string | null;
    material_vereda?: string | null;
    evidencia_material_vereda?: string | null;
    id_Dconexion?: number | null;
    id_eps?: number | null;
};
export type conexion_agua_predioCreateOrConnectWithoutUbicacionInput = {
    where: Prisma.conexion_agua_predioWhereUniqueInput;
    create: Prisma.XOR<Prisma.conexion_agua_predioCreateWithoutUbicacionInput, Prisma.conexion_agua_predioUncheckedCreateWithoutUbicacionInput>;
};
export type conexion_agua_predioCreateManyUbicacionInputEnvelope = {
    data: Prisma.conexion_agua_predioCreateManyUbicacionInput | Prisma.conexion_agua_predioCreateManyUbicacionInput[];
    skipDuplicates?: boolean;
};
export type conexion_agua_predioUpsertWithWhereUniqueWithoutUbicacionInput = {
    where: Prisma.conexion_agua_predioWhereUniqueInput;
    update: Prisma.XOR<Prisma.conexion_agua_predioUpdateWithoutUbicacionInput, Prisma.conexion_agua_predioUncheckedUpdateWithoutUbicacionInput>;
    create: Prisma.XOR<Prisma.conexion_agua_predioCreateWithoutUbicacionInput, Prisma.conexion_agua_predioUncheckedCreateWithoutUbicacionInput>;
};
export type conexion_agua_predioUpdateWithWhereUniqueWithoutUbicacionInput = {
    where: Prisma.conexion_agua_predioWhereUniqueInput;
    data: Prisma.XOR<Prisma.conexion_agua_predioUpdateWithoutUbicacionInput, Prisma.conexion_agua_predioUncheckedUpdateWithoutUbicacionInput>;
};
export type conexion_agua_predioUpdateManyWithWhereWithoutUbicacionInput = {
    where: Prisma.conexion_agua_predioScalarWhereInput;
    data: Prisma.XOR<Prisma.conexion_agua_predioUpdateManyMutationInput, Prisma.conexion_agua_predioUncheckedUpdateManyWithoutUbicacionInput>;
};
export type conexion_agua_predioCreateWithoutGeorefInput = {
    evidencia_conexion?: string | null;
    material_pista?: string | null;
    evidencia_material_pista?: string | null;
    material_vereda?: string | null;
    evidencia_material_vereda?: string | null;
    ficha?: Prisma.fichaCreateNestedOneWithoutConexiones_aguaInput;
    ubicacion?: Prisma.ubicacion_conexionCreateNestedOneWithoutConexionesInput;
    situacion?: Prisma.situacion_conexionCreateNestedOneWithoutConexionesInput;
    estado?: Prisma.estado_cajaCreateNestedOneWithoutConexionesInput;
    lugar?: Prisma.lugar_conexionCreateNestedOneWithoutConexionesInput;
    datos?: Prisma.datos_conexion_impedimentosCreateNestedOneWithoutConexionesInput;
    eps?: Prisma.epsCreateNestedOneWithoutConexionAguaPrediosInput;
};
export type conexion_agua_predioUncheckedCreateWithoutGeorefInput = {
    id_conexion_agua?: number;
    id_ficha?: number | null;
    id_Uconexion?: number | null;
    evidencia_conexion?: string | null;
    id_Sconexion?: number | null;
    id_estado_caja?: number | null;
    id_Lconexion?: number | null;
    material_pista?: string | null;
    evidencia_material_pista?: string | null;
    material_vereda?: string | null;
    evidencia_material_vereda?: string | null;
    id_Dconexion?: number | null;
    id_eps?: number | null;
};
export type conexion_agua_predioCreateOrConnectWithoutGeorefInput = {
    where: Prisma.conexion_agua_predioWhereUniqueInput;
    create: Prisma.XOR<Prisma.conexion_agua_predioCreateWithoutGeorefInput, Prisma.conexion_agua_predioUncheckedCreateWithoutGeorefInput>;
};
export type conexion_agua_predioCreateManyGeorefInputEnvelope = {
    data: Prisma.conexion_agua_predioCreateManyGeorefInput | Prisma.conexion_agua_predioCreateManyGeorefInput[];
    skipDuplicates?: boolean;
};
export type conexion_agua_predioUpsertWithWhereUniqueWithoutGeorefInput = {
    where: Prisma.conexion_agua_predioWhereUniqueInput;
    update: Prisma.XOR<Prisma.conexion_agua_predioUpdateWithoutGeorefInput, Prisma.conexion_agua_predioUncheckedUpdateWithoutGeorefInput>;
    create: Prisma.XOR<Prisma.conexion_agua_predioCreateWithoutGeorefInput, Prisma.conexion_agua_predioUncheckedCreateWithoutGeorefInput>;
};
export type conexion_agua_predioUpdateWithWhereUniqueWithoutGeorefInput = {
    where: Prisma.conexion_agua_predioWhereUniqueInput;
    data: Prisma.XOR<Prisma.conexion_agua_predioUpdateWithoutGeorefInput, Prisma.conexion_agua_predioUncheckedUpdateWithoutGeorefInput>;
};
export type conexion_agua_predioUpdateManyWithWhereWithoutGeorefInput = {
    where: Prisma.conexion_agua_predioScalarWhereInput;
    data: Prisma.XOR<Prisma.conexion_agua_predioUpdateManyMutationInput, Prisma.conexion_agua_predioUncheckedUpdateManyWithoutGeorefInput>;
};
export type conexion_agua_predioCreateWithoutSituacionInput = {
    evidencia_conexion?: string | null;
    material_pista?: string | null;
    evidencia_material_pista?: string | null;
    material_vereda?: string | null;
    evidencia_material_vereda?: string | null;
    ficha?: Prisma.fichaCreateNestedOneWithoutConexiones_aguaInput;
    ubicacion?: Prisma.ubicacion_conexionCreateNestedOneWithoutConexionesInput;
    georef?: Prisma.georeferencia_conexionCreateNestedOneWithoutConexionesInput;
    estado?: Prisma.estado_cajaCreateNestedOneWithoutConexionesInput;
    lugar?: Prisma.lugar_conexionCreateNestedOneWithoutConexionesInput;
    datos?: Prisma.datos_conexion_impedimentosCreateNestedOneWithoutConexionesInput;
    eps?: Prisma.epsCreateNestedOneWithoutConexionAguaPrediosInput;
};
export type conexion_agua_predioUncheckedCreateWithoutSituacionInput = {
    id_conexion_agua?: number;
    id_ficha?: number | null;
    id_Uconexion?: number | null;
    id_geoConexion?: number | null;
    evidencia_conexion?: string | null;
    id_estado_caja?: number | null;
    id_Lconexion?: number | null;
    material_pista?: string | null;
    evidencia_material_pista?: string | null;
    material_vereda?: string | null;
    evidencia_material_vereda?: string | null;
    id_Dconexion?: number | null;
    id_eps?: number | null;
};
export type conexion_agua_predioCreateOrConnectWithoutSituacionInput = {
    where: Prisma.conexion_agua_predioWhereUniqueInput;
    create: Prisma.XOR<Prisma.conexion_agua_predioCreateWithoutSituacionInput, Prisma.conexion_agua_predioUncheckedCreateWithoutSituacionInput>;
};
export type conexion_agua_predioCreateManySituacionInputEnvelope = {
    data: Prisma.conexion_agua_predioCreateManySituacionInput | Prisma.conexion_agua_predioCreateManySituacionInput[];
    skipDuplicates?: boolean;
};
export type conexion_agua_predioUpsertWithWhereUniqueWithoutSituacionInput = {
    where: Prisma.conexion_agua_predioWhereUniqueInput;
    update: Prisma.XOR<Prisma.conexion_agua_predioUpdateWithoutSituacionInput, Prisma.conexion_agua_predioUncheckedUpdateWithoutSituacionInput>;
    create: Prisma.XOR<Prisma.conexion_agua_predioCreateWithoutSituacionInput, Prisma.conexion_agua_predioUncheckedCreateWithoutSituacionInput>;
};
export type conexion_agua_predioUpdateWithWhereUniqueWithoutSituacionInput = {
    where: Prisma.conexion_agua_predioWhereUniqueInput;
    data: Prisma.XOR<Prisma.conexion_agua_predioUpdateWithoutSituacionInput, Prisma.conexion_agua_predioUncheckedUpdateWithoutSituacionInput>;
};
export type conexion_agua_predioUpdateManyWithWhereWithoutSituacionInput = {
    where: Prisma.conexion_agua_predioScalarWhereInput;
    data: Prisma.XOR<Prisma.conexion_agua_predioUpdateManyMutationInput, Prisma.conexion_agua_predioUncheckedUpdateManyWithoutSituacionInput>;
};
export type conexion_agua_predioCreateWithoutEstadoInput = {
    evidencia_conexion?: string | null;
    material_pista?: string | null;
    evidencia_material_pista?: string | null;
    material_vereda?: string | null;
    evidencia_material_vereda?: string | null;
    ficha?: Prisma.fichaCreateNestedOneWithoutConexiones_aguaInput;
    ubicacion?: Prisma.ubicacion_conexionCreateNestedOneWithoutConexionesInput;
    georef?: Prisma.georeferencia_conexionCreateNestedOneWithoutConexionesInput;
    situacion?: Prisma.situacion_conexionCreateNestedOneWithoutConexionesInput;
    lugar?: Prisma.lugar_conexionCreateNestedOneWithoutConexionesInput;
    datos?: Prisma.datos_conexion_impedimentosCreateNestedOneWithoutConexionesInput;
    eps?: Prisma.epsCreateNestedOneWithoutConexionAguaPrediosInput;
};
export type conexion_agua_predioUncheckedCreateWithoutEstadoInput = {
    id_conexion_agua?: number;
    id_ficha?: number | null;
    id_Uconexion?: number | null;
    id_geoConexion?: number | null;
    evidencia_conexion?: string | null;
    id_Sconexion?: number | null;
    id_Lconexion?: number | null;
    material_pista?: string | null;
    evidencia_material_pista?: string | null;
    material_vereda?: string | null;
    evidencia_material_vereda?: string | null;
    id_Dconexion?: number | null;
    id_eps?: number | null;
};
export type conexion_agua_predioCreateOrConnectWithoutEstadoInput = {
    where: Prisma.conexion_agua_predioWhereUniqueInput;
    create: Prisma.XOR<Prisma.conexion_agua_predioCreateWithoutEstadoInput, Prisma.conexion_agua_predioUncheckedCreateWithoutEstadoInput>;
};
export type conexion_agua_predioCreateManyEstadoInputEnvelope = {
    data: Prisma.conexion_agua_predioCreateManyEstadoInput | Prisma.conexion_agua_predioCreateManyEstadoInput[];
    skipDuplicates?: boolean;
};
export type conexion_agua_predioUpsertWithWhereUniqueWithoutEstadoInput = {
    where: Prisma.conexion_agua_predioWhereUniqueInput;
    update: Prisma.XOR<Prisma.conexion_agua_predioUpdateWithoutEstadoInput, Prisma.conexion_agua_predioUncheckedUpdateWithoutEstadoInput>;
    create: Prisma.XOR<Prisma.conexion_agua_predioCreateWithoutEstadoInput, Prisma.conexion_agua_predioUncheckedCreateWithoutEstadoInput>;
};
export type conexion_agua_predioUpdateWithWhereUniqueWithoutEstadoInput = {
    where: Prisma.conexion_agua_predioWhereUniqueInput;
    data: Prisma.XOR<Prisma.conexion_agua_predioUpdateWithoutEstadoInput, Prisma.conexion_agua_predioUncheckedUpdateWithoutEstadoInput>;
};
export type conexion_agua_predioUpdateManyWithWhereWithoutEstadoInput = {
    where: Prisma.conexion_agua_predioScalarWhereInput;
    data: Prisma.XOR<Prisma.conexion_agua_predioUpdateManyMutationInput, Prisma.conexion_agua_predioUncheckedUpdateManyWithoutEstadoInput>;
};
export type conexion_agua_predioCreateWithoutLugarInput = {
    evidencia_conexion?: string | null;
    material_pista?: string | null;
    evidencia_material_pista?: string | null;
    material_vereda?: string | null;
    evidencia_material_vereda?: string | null;
    ficha?: Prisma.fichaCreateNestedOneWithoutConexiones_aguaInput;
    ubicacion?: Prisma.ubicacion_conexionCreateNestedOneWithoutConexionesInput;
    georef?: Prisma.georeferencia_conexionCreateNestedOneWithoutConexionesInput;
    situacion?: Prisma.situacion_conexionCreateNestedOneWithoutConexionesInput;
    estado?: Prisma.estado_cajaCreateNestedOneWithoutConexionesInput;
    datos?: Prisma.datos_conexion_impedimentosCreateNestedOneWithoutConexionesInput;
    eps?: Prisma.epsCreateNestedOneWithoutConexionAguaPrediosInput;
};
export type conexion_agua_predioUncheckedCreateWithoutLugarInput = {
    id_conexion_agua?: number;
    id_ficha?: number | null;
    id_Uconexion?: number | null;
    id_geoConexion?: number | null;
    evidencia_conexion?: string | null;
    id_Sconexion?: number | null;
    id_estado_caja?: number | null;
    material_pista?: string | null;
    evidencia_material_pista?: string | null;
    material_vereda?: string | null;
    evidencia_material_vereda?: string | null;
    id_Dconexion?: number | null;
    id_eps?: number | null;
};
export type conexion_agua_predioCreateOrConnectWithoutLugarInput = {
    where: Prisma.conexion_agua_predioWhereUniqueInput;
    create: Prisma.XOR<Prisma.conexion_agua_predioCreateWithoutLugarInput, Prisma.conexion_agua_predioUncheckedCreateWithoutLugarInput>;
};
export type conexion_agua_predioCreateManyLugarInputEnvelope = {
    data: Prisma.conexion_agua_predioCreateManyLugarInput | Prisma.conexion_agua_predioCreateManyLugarInput[];
    skipDuplicates?: boolean;
};
export type conexion_agua_predioUpsertWithWhereUniqueWithoutLugarInput = {
    where: Prisma.conexion_agua_predioWhereUniqueInput;
    update: Prisma.XOR<Prisma.conexion_agua_predioUpdateWithoutLugarInput, Prisma.conexion_agua_predioUncheckedUpdateWithoutLugarInput>;
    create: Prisma.XOR<Prisma.conexion_agua_predioCreateWithoutLugarInput, Prisma.conexion_agua_predioUncheckedCreateWithoutLugarInput>;
};
export type conexion_agua_predioUpdateWithWhereUniqueWithoutLugarInput = {
    where: Prisma.conexion_agua_predioWhereUniqueInput;
    data: Prisma.XOR<Prisma.conexion_agua_predioUpdateWithoutLugarInput, Prisma.conexion_agua_predioUncheckedUpdateWithoutLugarInput>;
};
export type conexion_agua_predioUpdateManyWithWhereWithoutLugarInput = {
    where: Prisma.conexion_agua_predioScalarWhereInput;
    data: Prisma.XOR<Prisma.conexion_agua_predioUpdateManyMutationInput, Prisma.conexion_agua_predioUncheckedUpdateManyWithoutLugarInput>;
};
export type conexion_agua_predioCreateWithoutDatosInput = {
    evidencia_conexion?: string | null;
    material_pista?: string | null;
    evidencia_material_pista?: string | null;
    material_vereda?: string | null;
    evidencia_material_vereda?: string | null;
    ficha?: Prisma.fichaCreateNestedOneWithoutConexiones_aguaInput;
    ubicacion?: Prisma.ubicacion_conexionCreateNestedOneWithoutConexionesInput;
    georef?: Prisma.georeferencia_conexionCreateNestedOneWithoutConexionesInput;
    situacion?: Prisma.situacion_conexionCreateNestedOneWithoutConexionesInput;
    estado?: Prisma.estado_cajaCreateNestedOneWithoutConexionesInput;
    lugar?: Prisma.lugar_conexionCreateNestedOneWithoutConexionesInput;
    eps?: Prisma.epsCreateNestedOneWithoutConexionAguaPrediosInput;
};
export type conexion_agua_predioUncheckedCreateWithoutDatosInput = {
    id_conexion_agua?: number;
    id_ficha?: number | null;
    id_Uconexion?: number | null;
    id_geoConexion?: number | null;
    evidencia_conexion?: string | null;
    id_Sconexion?: number | null;
    id_estado_caja?: number | null;
    id_Lconexion?: number | null;
    material_pista?: string | null;
    evidencia_material_pista?: string | null;
    material_vereda?: string | null;
    evidencia_material_vereda?: string | null;
    id_eps?: number | null;
};
export type conexion_agua_predioCreateOrConnectWithoutDatosInput = {
    where: Prisma.conexion_agua_predioWhereUniqueInput;
    create: Prisma.XOR<Prisma.conexion_agua_predioCreateWithoutDatosInput, Prisma.conexion_agua_predioUncheckedCreateWithoutDatosInput>;
};
export type conexion_agua_predioCreateManyDatosInputEnvelope = {
    data: Prisma.conexion_agua_predioCreateManyDatosInput | Prisma.conexion_agua_predioCreateManyDatosInput[];
    skipDuplicates?: boolean;
};
export type conexion_agua_predioUpsertWithWhereUniqueWithoutDatosInput = {
    where: Prisma.conexion_agua_predioWhereUniqueInput;
    update: Prisma.XOR<Prisma.conexion_agua_predioUpdateWithoutDatosInput, Prisma.conexion_agua_predioUncheckedUpdateWithoutDatosInput>;
    create: Prisma.XOR<Prisma.conexion_agua_predioCreateWithoutDatosInput, Prisma.conexion_agua_predioUncheckedCreateWithoutDatosInput>;
};
export type conexion_agua_predioUpdateWithWhereUniqueWithoutDatosInput = {
    where: Prisma.conexion_agua_predioWhereUniqueInput;
    data: Prisma.XOR<Prisma.conexion_agua_predioUpdateWithoutDatosInput, Prisma.conexion_agua_predioUncheckedUpdateWithoutDatosInput>;
};
export type conexion_agua_predioUpdateManyWithWhereWithoutDatosInput = {
    where: Prisma.conexion_agua_predioScalarWhereInput;
    data: Prisma.XOR<Prisma.conexion_agua_predioUpdateManyMutationInput, Prisma.conexion_agua_predioUncheckedUpdateManyWithoutDatosInput>;
};
export type conexion_agua_predioCreateManyEpsInput = {
    id_conexion_agua?: number;
    id_ficha?: number | null;
    id_Uconexion?: number | null;
    id_geoConexion?: number | null;
    evidencia_conexion?: string | null;
    id_Sconexion?: number | null;
    id_estado_caja?: number | null;
    id_Lconexion?: number | null;
    material_pista?: string | null;
    evidencia_material_pista?: string | null;
    material_vereda?: string | null;
    evidencia_material_vereda?: string | null;
    id_Dconexion?: number | null;
};
export type conexion_agua_predioUpdateWithoutEpsInput = {
    evidencia_conexion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    material_pista?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    evidencia_material_pista?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    material_vereda?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    evidencia_material_vereda?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ficha?: Prisma.fichaUpdateOneWithoutConexiones_aguaNestedInput;
    ubicacion?: Prisma.ubicacion_conexionUpdateOneWithoutConexionesNestedInput;
    georef?: Prisma.georeferencia_conexionUpdateOneWithoutConexionesNestedInput;
    situacion?: Prisma.situacion_conexionUpdateOneWithoutConexionesNestedInput;
    estado?: Prisma.estado_cajaUpdateOneWithoutConexionesNestedInput;
    lugar?: Prisma.lugar_conexionUpdateOneWithoutConexionesNestedInput;
    datos?: Prisma.datos_conexion_impedimentosUpdateOneWithoutConexionesNestedInput;
};
export type conexion_agua_predioUncheckedUpdateWithoutEpsInput = {
    id_conexion_agua?: Prisma.IntFieldUpdateOperationsInput | number;
    id_ficha?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_Uconexion?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_geoConexion?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    evidencia_conexion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    id_Sconexion?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_estado_caja?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_Lconexion?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    material_pista?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    evidencia_material_pista?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    material_vereda?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    evidencia_material_vereda?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    id_Dconexion?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type conexion_agua_predioUncheckedUpdateManyWithoutEpsInput = {
    id_conexion_agua?: Prisma.IntFieldUpdateOperationsInput | number;
    id_ficha?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_Uconexion?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_geoConexion?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    evidencia_conexion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    id_Sconexion?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_estado_caja?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_Lconexion?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    material_pista?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    evidencia_material_pista?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    material_vereda?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    evidencia_material_vereda?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    id_Dconexion?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type conexion_agua_predioCreateManyFichaInput = {
    id_conexion_agua?: number;
    id_Uconexion?: number | null;
    id_geoConexion?: number | null;
    evidencia_conexion?: string | null;
    id_Sconexion?: number | null;
    id_estado_caja?: number | null;
    id_Lconexion?: number | null;
    material_pista?: string | null;
    evidencia_material_pista?: string | null;
    material_vereda?: string | null;
    evidencia_material_vereda?: string | null;
    id_Dconexion?: number | null;
    id_eps?: number | null;
};
export type conexion_agua_predioUpdateWithoutFichaInput = {
    evidencia_conexion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    material_pista?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    evidencia_material_pista?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    material_vereda?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    evidencia_material_vereda?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ubicacion?: Prisma.ubicacion_conexionUpdateOneWithoutConexionesNestedInput;
    georef?: Prisma.georeferencia_conexionUpdateOneWithoutConexionesNestedInput;
    situacion?: Prisma.situacion_conexionUpdateOneWithoutConexionesNestedInput;
    estado?: Prisma.estado_cajaUpdateOneWithoutConexionesNestedInput;
    lugar?: Prisma.lugar_conexionUpdateOneWithoutConexionesNestedInput;
    datos?: Prisma.datos_conexion_impedimentosUpdateOneWithoutConexionesNestedInput;
    eps?: Prisma.epsUpdateOneWithoutConexionAguaPrediosNestedInput;
};
export type conexion_agua_predioUncheckedUpdateWithoutFichaInput = {
    id_conexion_agua?: Prisma.IntFieldUpdateOperationsInput | number;
    id_Uconexion?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_geoConexion?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    evidencia_conexion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    id_Sconexion?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_estado_caja?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_Lconexion?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    material_pista?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    evidencia_material_pista?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    material_vereda?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    evidencia_material_vereda?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    id_Dconexion?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type conexion_agua_predioUncheckedUpdateManyWithoutFichaInput = {
    id_conexion_agua?: Prisma.IntFieldUpdateOperationsInput | number;
    id_Uconexion?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_geoConexion?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    evidencia_conexion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    id_Sconexion?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_estado_caja?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_Lconexion?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    material_pista?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    evidencia_material_pista?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    material_vereda?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    evidencia_material_vereda?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    id_Dconexion?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type conexion_agua_predioCreateManyUbicacionInput = {
    id_conexion_agua?: number;
    id_ficha?: number | null;
    id_geoConexion?: number | null;
    evidencia_conexion?: string | null;
    id_Sconexion?: number | null;
    id_estado_caja?: number | null;
    id_Lconexion?: number | null;
    material_pista?: string | null;
    evidencia_material_pista?: string | null;
    material_vereda?: string | null;
    evidencia_material_vereda?: string | null;
    id_Dconexion?: number | null;
    id_eps?: number | null;
};
export type conexion_agua_predioUpdateWithoutUbicacionInput = {
    evidencia_conexion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    material_pista?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    evidencia_material_pista?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    material_vereda?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    evidencia_material_vereda?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ficha?: Prisma.fichaUpdateOneWithoutConexiones_aguaNestedInput;
    georef?: Prisma.georeferencia_conexionUpdateOneWithoutConexionesNestedInput;
    situacion?: Prisma.situacion_conexionUpdateOneWithoutConexionesNestedInput;
    estado?: Prisma.estado_cajaUpdateOneWithoutConexionesNestedInput;
    lugar?: Prisma.lugar_conexionUpdateOneWithoutConexionesNestedInput;
    datos?: Prisma.datos_conexion_impedimentosUpdateOneWithoutConexionesNestedInput;
    eps?: Prisma.epsUpdateOneWithoutConexionAguaPrediosNestedInput;
};
export type conexion_agua_predioUncheckedUpdateWithoutUbicacionInput = {
    id_conexion_agua?: Prisma.IntFieldUpdateOperationsInput | number;
    id_ficha?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_geoConexion?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    evidencia_conexion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    id_Sconexion?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_estado_caja?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_Lconexion?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    material_pista?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    evidencia_material_pista?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    material_vereda?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    evidencia_material_vereda?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    id_Dconexion?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type conexion_agua_predioUncheckedUpdateManyWithoutUbicacionInput = {
    id_conexion_agua?: Prisma.IntFieldUpdateOperationsInput | number;
    id_ficha?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_geoConexion?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    evidencia_conexion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    id_Sconexion?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_estado_caja?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_Lconexion?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    material_pista?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    evidencia_material_pista?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    material_vereda?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    evidencia_material_vereda?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    id_Dconexion?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type conexion_agua_predioCreateManyGeorefInput = {
    id_conexion_agua?: number;
    id_ficha?: number | null;
    id_Uconexion?: number | null;
    evidencia_conexion?: string | null;
    id_Sconexion?: number | null;
    id_estado_caja?: number | null;
    id_Lconexion?: number | null;
    material_pista?: string | null;
    evidencia_material_pista?: string | null;
    material_vereda?: string | null;
    evidencia_material_vereda?: string | null;
    id_Dconexion?: number | null;
    id_eps?: number | null;
};
export type conexion_agua_predioUpdateWithoutGeorefInput = {
    evidencia_conexion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    material_pista?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    evidencia_material_pista?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    material_vereda?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    evidencia_material_vereda?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ficha?: Prisma.fichaUpdateOneWithoutConexiones_aguaNestedInput;
    ubicacion?: Prisma.ubicacion_conexionUpdateOneWithoutConexionesNestedInput;
    situacion?: Prisma.situacion_conexionUpdateOneWithoutConexionesNestedInput;
    estado?: Prisma.estado_cajaUpdateOneWithoutConexionesNestedInput;
    lugar?: Prisma.lugar_conexionUpdateOneWithoutConexionesNestedInput;
    datos?: Prisma.datos_conexion_impedimentosUpdateOneWithoutConexionesNestedInput;
    eps?: Prisma.epsUpdateOneWithoutConexionAguaPrediosNestedInput;
};
export type conexion_agua_predioUncheckedUpdateWithoutGeorefInput = {
    id_conexion_agua?: Prisma.IntFieldUpdateOperationsInput | number;
    id_ficha?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_Uconexion?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    evidencia_conexion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    id_Sconexion?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_estado_caja?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_Lconexion?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    material_pista?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    evidencia_material_pista?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    material_vereda?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    evidencia_material_vereda?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    id_Dconexion?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type conexion_agua_predioUncheckedUpdateManyWithoutGeorefInput = {
    id_conexion_agua?: Prisma.IntFieldUpdateOperationsInput | number;
    id_ficha?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_Uconexion?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    evidencia_conexion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    id_Sconexion?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_estado_caja?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_Lconexion?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    material_pista?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    evidencia_material_pista?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    material_vereda?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    evidencia_material_vereda?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    id_Dconexion?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type conexion_agua_predioCreateManySituacionInput = {
    id_conexion_agua?: number;
    id_ficha?: number | null;
    id_Uconexion?: number | null;
    id_geoConexion?: number | null;
    evidencia_conexion?: string | null;
    id_estado_caja?: number | null;
    id_Lconexion?: number | null;
    material_pista?: string | null;
    evidencia_material_pista?: string | null;
    material_vereda?: string | null;
    evidencia_material_vereda?: string | null;
    id_Dconexion?: number | null;
    id_eps?: number | null;
};
export type conexion_agua_predioUpdateWithoutSituacionInput = {
    evidencia_conexion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    material_pista?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    evidencia_material_pista?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    material_vereda?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    evidencia_material_vereda?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ficha?: Prisma.fichaUpdateOneWithoutConexiones_aguaNestedInput;
    ubicacion?: Prisma.ubicacion_conexionUpdateOneWithoutConexionesNestedInput;
    georef?: Prisma.georeferencia_conexionUpdateOneWithoutConexionesNestedInput;
    estado?: Prisma.estado_cajaUpdateOneWithoutConexionesNestedInput;
    lugar?: Prisma.lugar_conexionUpdateOneWithoutConexionesNestedInput;
    datos?: Prisma.datos_conexion_impedimentosUpdateOneWithoutConexionesNestedInput;
    eps?: Prisma.epsUpdateOneWithoutConexionAguaPrediosNestedInput;
};
export type conexion_agua_predioUncheckedUpdateWithoutSituacionInput = {
    id_conexion_agua?: Prisma.IntFieldUpdateOperationsInput | number;
    id_ficha?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_Uconexion?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_geoConexion?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    evidencia_conexion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    id_estado_caja?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_Lconexion?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    material_pista?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    evidencia_material_pista?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    material_vereda?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    evidencia_material_vereda?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    id_Dconexion?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type conexion_agua_predioUncheckedUpdateManyWithoutSituacionInput = {
    id_conexion_agua?: Prisma.IntFieldUpdateOperationsInput | number;
    id_ficha?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_Uconexion?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_geoConexion?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    evidencia_conexion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    id_estado_caja?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_Lconexion?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    material_pista?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    evidencia_material_pista?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    material_vereda?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    evidencia_material_vereda?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    id_Dconexion?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type conexion_agua_predioCreateManyEstadoInput = {
    id_conexion_agua?: number;
    id_ficha?: number | null;
    id_Uconexion?: number | null;
    id_geoConexion?: number | null;
    evidencia_conexion?: string | null;
    id_Sconexion?: number | null;
    id_Lconexion?: number | null;
    material_pista?: string | null;
    evidencia_material_pista?: string | null;
    material_vereda?: string | null;
    evidencia_material_vereda?: string | null;
    id_Dconexion?: number | null;
    id_eps?: number | null;
};
export type conexion_agua_predioUpdateWithoutEstadoInput = {
    evidencia_conexion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    material_pista?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    evidencia_material_pista?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    material_vereda?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    evidencia_material_vereda?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ficha?: Prisma.fichaUpdateOneWithoutConexiones_aguaNestedInput;
    ubicacion?: Prisma.ubicacion_conexionUpdateOneWithoutConexionesNestedInput;
    georef?: Prisma.georeferencia_conexionUpdateOneWithoutConexionesNestedInput;
    situacion?: Prisma.situacion_conexionUpdateOneWithoutConexionesNestedInput;
    lugar?: Prisma.lugar_conexionUpdateOneWithoutConexionesNestedInput;
    datos?: Prisma.datos_conexion_impedimentosUpdateOneWithoutConexionesNestedInput;
    eps?: Prisma.epsUpdateOneWithoutConexionAguaPrediosNestedInput;
};
export type conexion_agua_predioUncheckedUpdateWithoutEstadoInput = {
    id_conexion_agua?: Prisma.IntFieldUpdateOperationsInput | number;
    id_ficha?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_Uconexion?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_geoConexion?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    evidencia_conexion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    id_Sconexion?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_Lconexion?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    material_pista?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    evidencia_material_pista?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    material_vereda?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    evidencia_material_vereda?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    id_Dconexion?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type conexion_agua_predioUncheckedUpdateManyWithoutEstadoInput = {
    id_conexion_agua?: Prisma.IntFieldUpdateOperationsInput | number;
    id_ficha?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_Uconexion?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_geoConexion?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    evidencia_conexion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    id_Sconexion?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_Lconexion?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    material_pista?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    evidencia_material_pista?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    material_vereda?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    evidencia_material_vereda?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    id_Dconexion?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type conexion_agua_predioCreateManyLugarInput = {
    id_conexion_agua?: number;
    id_ficha?: number | null;
    id_Uconexion?: number | null;
    id_geoConexion?: number | null;
    evidencia_conexion?: string | null;
    id_Sconexion?: number | null;
    id_estado_caja?: number | null;
    material_pista?: string | null;
    evidencia_material_pista?: string | null;
    material_vereda?: string | null;
    evidencia_material_vereda?: string | null;
    id_Dconexion?: number | null;
    id_eps?: number | null;
};
export type conexion_agua_predioUpdateWithoutLugarInput = {
    evidencia_conexion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    material_pista?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    evidencia_material_pista?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    material_vereda?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    evidencia_material_vereda?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ficha?: Prisma.fichaUpdateOneWithoutConexiones_aguaNestedInput;
    ubicacion?: Prisma.ubicacion_conexionUpdateOneWithoutConexionesNestedInput;
    georef?: Prisma.georeferencia_conexionUpdateOneWithoutConexionesNestedInput;
    situacion?: Prisma.situacion_conexionUpdateOneWithoutConexionesNestedInput;
    estado?: Prisma.estado_cajaUpdateOneWithoutConexionesNestedInput;
    datos?: Prisma.datos_conexion_impedimentosUpdateOneWithoutConexionesNestedInput;
    eps?: Prisma.epsUpdateOneWithoutConexionAguaPrediosNestedInput;
};
export type conexion_agua_predioUncheckedUpdateWithoutLugarInput = {
    id_conexion_agua?: Prisma.IntFieldUpdateOperationsInput | number;
    id_ficha?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_Uconexion?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_geoConexion?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    evidencia_conexion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    id_Sconexion?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_estado_caja?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    material_pista?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    evidencia_material_pista?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    material_vereda?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    evidencia_material_vereda?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    id_Dconexion?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type conexion_agua_predioUncheckedUpdateManyWithoutLugarInput = {
    id_conexion_agua?: Prisma.IntFieldUpdateOperationsInput | number;
    id_ficha?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_Uconexion?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_geoConexion?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    evidencia_conexion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    id_Sconexion?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_estado_caja?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    material_pista?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    evidencia_material_pista?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    material_vereda?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    evidencia_material_vereda?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    id_Dconexion?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type conexion_agua_predioCreateManyDatosInput = {
    id_conexion_agua?: number;
    id_ficha?: number | null;
    id_Uconexion?: number | null;
    id_geoConexion?: number | null;
    evidencia_conexion?: string | null;
    id_Sconexion?: number | null;
    id_estado_caja?: number | null;
    id_Lconexion?: number | null;
    material_pista?: string | null;
    evidencia_material_pista?: string | null;
    material_vereda?: string | null;
    evidencia_material_vereda?: string | null;
    id_eps?: number | null;
};
export type conexion_agua_predioUpdateWithoutDatosInput = {
    evidencia_conexion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    material_pista?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    evidencia_material_pista?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    material_vereda?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    evidencia_material_vereda?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ficha?: Prisma.fichaUpdateOneWithoutConexiones_aguaNestedInput;
    ubicacion?: Prisma.ubicacion_conexionUpdateOneWithoutConexionesNestedInput;
    georef?: Prisma.georeferencia_conexionUpdateOneWithoutConexionesNestedInput;
    situacion?: Prisma.situacion_conexionUpdateOneWithoutConexionesNestedInput;
    estado?: Prisma.estado_cajaUpdateOneWithoutConexionesNestedInput;
    lugar?: Prisma.lugar_conexionUpdateOneWithoutConexionesNestedInput;
    eps?: Prisma.epsUpdateOneWithoutConexionAguaPrediosNestedInput;
};
export type conexion_agua_predioUncheckedUpdateWithoutDatosInput = {
    id_conexion_agua?: Prisma.IntFieldUpdateOperationsInput | number;
    id_ficha?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_Uconexion?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_geoConexion?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    evidencia_conexion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    id_Sconexion?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_estado_caja?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_Lconexion?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    material_pista?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    evidencia_material_pista?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    material_vereda?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    evidencia_material_vereda?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type conexion_agua_predioUncheckedUpdateManyWithoutDatosInput = {
    id_conexion_agua?: Prisma.IntFieldUpdateOperationsInput | number;
    id_ficha?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_Uconexion?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_geoConexion?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    evidencia_conexion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    id_Sconexion?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_estado_caja?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_Lconexion?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    material_pista?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    evidencia_material_pista?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    material_vereda?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    evidencia_material_vereda?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type conexion_agua_predioSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id_conexion_agua?: boolean;
    id_ficha?: boolean;
    id_Uconexion?: boolean;
    id_geoConexion?: boolean;
    evidencia_conexion?: boolean;
    id_Sconexion?: boolean;
    id_estado_caja?: boolean;
    id_Lconexion?: boolean;
    material_pista?: boolean;
    evidencia_material_pista?: boolean;
    material_vereda?: boolean;
    evidencia_material_vereda?: boolean;
    id_Dconexion?: boolean;
    id_eps?: boolean;
    ficha?: boolean | Prisma.conexion_agua_predio$fichaArgs<ExtArgs>;
    ubicacion?: boolean | Prisma.conexion_agua_predio$ubicacionArgs<ExtArgs>;
    georef?: boolean | Prisma.conexion_agua_predio$georefArgs<ExtArgs>;
    situacion?: boolean | Prisma.conexion_agua_predio$situacionArgs<ExtArgs>;
    estado?: boolean | Prisma.conexion_agua_predio$estadoArgs<ExtArgs>;
    lugar?: boolean | Prisma.conexion_agua_predio$lugarArgs<ExtArgs>;
    datos?: boolean | Prisma.conexion_agua_predio$datosArgs<ExtArgs>;
    eps?: boolean | Prisma.conexion_agua_predio$epsArgs<ExtArgs>;
}, ExtArgs["result"]["conexion_agua_predio"]>;
export type conexion_agua_predioSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id_conexion_agua?: boolean;
    id_ficha?: boolean;
    id_Uconexion?: boolean;
    id_geoConexion?: boolean;
    evidencia_conexion?: boolean;
    id_Sconexion?: boolean;
    id_estado_caja?: boolean;
    id_Lconexion?: boolean;
    material_pista?: boolean;
    evidencia_material_pista?: boolean;
    material_vereda?: boolean;
    evidencia_material_vereda?: boolean;
    id_Dconexion?: boolean;
    id_eps?: boolean;
    ficha?: boolean | Prisma.conexion_agua_predio$fichaArgs<ExtArgs>;
    ubicacion?: boolean | Prisma.conexion_agua_predio$ubicacionArgs<ExtArgs>;
    georef?: boolean | Prisma.conexion_agua_predio$georefArgs<ExtArgs>;
    situacion?: boolean | Prisma.conexion_agua_predio$situacionArgs<ExtArgs>;
    estado?: boolean | Prisma.conexion_agua_predio$estadoArgs<ExtArgs>;
    lugar?: boolean | Prisma.conexion_agua_predio$lugarArgs<ExtArgs>;
    datos?: boolean | Prisma.conexion_agua_predio$datosArgs<ExtArgs>;
    eps?: boolean | Prisma.conexion_agua_predio$epsArgs<ExtArgs>;
}, ExtArgs["result"]["conexion_agua_predio"]>;
export type conexion_agua_predioSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id_conexion_agua?: boolean;
    id_ficha?: boolean;
    id_Uconexion?: boolean;
    id_geoConexion?: boolean;
    evidencia_conexion?: boolean;
    id_Sconexion?: boolean;
    id_estado_caja?: boolean;
    id_Lconexion?: boolean;
    material_pista?: boolean;
    evidencia_material_pista?: boolean;
    material_vereda?: boolean;
    evidencia_material_vereda?: boolean;
    id_Dconexion?: boolean;
    id_eps?: boolean;
    ficha?: boolean | Prisma.conexion_agua_predio$fichaArgs<ExtArgs>;
    ubicacion?: boolean | Prisma.conexion_agua_predio$ubicacionArgs<ExtArgs>;
    georef?: boolean | Prisma.conexion_agua_predio$georefArgs<ExtArgs>;
    situacion?: boolean | Prisma.conexion_agua_predio$situacionArgs<ExtArgs>;
    estado?: boolean | Prisma.conexion_agua_predio$estadoArgs<ExtArgs>;
    lugar?: boolean | Prisma.conexion_agua_predio$lugarArgs<ExtArgs>;
    datos?: boolean | Prisma.conexion_agua_predio$datosArgs<ExtArgs>;
    eps?: boolean | Prisma.conexion_agua_predio$epsArgs<ExtArgs>;
}, ExtArgs["result"]["conexion_agua_predio"]>;
export type conexion_agua_predioSelectScalar = {
    id_conexion_agua?: boolean;
    id_ficha?: boolean;
    id_Uconexion?: boolean;
    id_geoConexion?: boolean;
    evidencia_conexion?: boolean;
    id_Sconexion?: boolean;
    id_estado_caja?: boolean;
    id_Lconexion?: boolean;
    material_pista?: boolean;
    evidencia_material_pista?: boolean;
    material_vereda?: boolean;
    evidencia_material_vereda?: boolean;
    id_Dconexion?: boolean;
    id_eps?: boolean;
};
export type conexion_agua_predioOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id_conexion_agua" | "id_ficha" | "id_Uconexion" | "id_geoConexion" | "evidencia_conexion" | "id_Sconexion" | "id_estado_caja" | "id_Lconexion" | "material_pista" | "evidencia_material_pista" | "material_vereda" | "evidencia_material_vereda" | "id_Dconexion" | "id_eps", ExtArgs["result"]["conexion_agua_predio"]>;
export type conexion_agua_predioInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    ficha?: boolean | Prisma.conexion_agua_predio$fichaArgs<ExtArgs>;
    ubicacion?: boolean | Prisma.conexion_agua_predio$ubicacionArgs<ExtArgs>;
    georef?: boolean | Prisma.conexion_agua_predio$georefArgs<ExtArgs>;
    situacion?: boolean | Prisma.conexion_agua_predio$situacionArgs<ExtArgs>;
    estado?: boolean | Prisma.conexion_agua_predio$estadoArgs<ExtArgs>;
    lugar?: boolean | Prisma.conexion_agua_predio$lugarArgs<ExtArgs>;
    datos?: boolean | Prisma.conexion_agua_predio$datosArgs<ExtArgs>;
    eps?: boolean | Prisma.conexion_agua_predio$epsArgs<ExtArgs>;
};
export type conexion_agua_predioIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    ficha?: boolean | Prisma.conexion_agua_predio$fichaArgs<ExtArgs>;
    ubicacion?: boolean | Prisma.conexion_agua_predio$ubicacionArgs<ExtArgs>;
    georef?: boolean | Prisma.conexion_agua_predio$georefArgs<ExtArgs>;
    situacion?: boolean | Prisma.conexion_agua_predio$situacionArgs<ExtArgs>;
    estado?: boolean | Prisma.conexion_agua_predio$estadoArgs<ExtArgs>;
    lugar?: boolean | Prisma.conexion_agua_predio$lugarArgs<ExtArgs>;
    datos?: boolean | Prisma.conexion_agua_predio$datosArgs<ExtArgs>;
    eps?: boolean | Prisma.conexion_agua_predio$epsArgs<ExtArgs>;
};
export type conexion_agua_predioIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    ficha?: boolean | Prisma.conexion_agua_predio$fichaArgs<ExtArgs>;
    ubicacion?: boolean | Prisma.conexion_agua_predio$ubicacionArgs<ExtArgs>;
    georef?: boolean | Prisma.conexion_agua_predio$georefArgs<ExtArgs>;
    situacion?: boolean | Prisma.conexion_agua_predio$situacionArgs<ExtArgs>;
    estado?: boolean | Prisma.conexion_agua_predio$estadoArgs<ExtArgs>;
    lugar?: boolean | Prisma.conexion_agua_predio$lugarArgs<ExtArgs>;
    datos?: boolean | Prisma.conexion_agua_predio$datosArgs<ExtArgs>;
    eps?: boolean | Prisma.conexion_agua_predio$epsArgs<ExtArgs>;
};
export type $conexion_agua_predioPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "conexion_agua_predio";
    objects: {
        ficha: Prisma.$fichaPayload<ExtArgs> | null;
        ubicacion: Prisma.$ubicacion_conexionPayload<ExtArgs> | null;
        georef: Prisma.$georeferencia_conexionPayload<ExtArgs> | null;
        situacion: Prisma.$situacion_conexionPayload<ExtArgs> | null;
        estado: Prisma.$estado_cajaPayload<ExtArgs> | null;
        lugar: Prisma.$lugar_conexionPayload<ExtArgs> | null;
        datos: Prisma.$datos_conexion_impedimentosPayload<ExtArgs> | null;
        eps: Prisma.$epsPayload<ExtArgs> | null;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id_conexion_agua: number;
        id_ficha: number | null;
        id_Uconexion: number | null;
        id_geoConexion: number | null;
        evidencia_conexion: string | null;
        id_Sconexion: number | null;
        id_estado_caja: number | null;
        id_Lconexion: number | null;
        material_pista: string | null;
        evidencia_material_pista: string | null;
        material_vereda: string | null;
        evidencia_material_vereda: string | null;
        id_Dconexion: number | null;
        id_eps: number | null;
    }, ExtArgs["result"]["conexion_agua_predio"]>;
    composites: {};
};
export type conexion_agua_predioGetPayload<S extends boolean | null | undefined | conexion_agua_predioDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$conexion_agua_predioPayload, S>;
export type conexion_agua_predioCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<conexion_agua_predioFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: Conexion_agua_predioCountAggregateInputType | true;
};
export interface conexion_agua_predioDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['conexion_agua_predio'];
        meta: {
            name: 'conexion_agua_predio';
        };
    };
    /**
     * Find zero or one Conexion_agua_predio that matches the filter.
     * @param {conexion_agua_predioFindUniqueArgs} args - Arguments to find a Conexion_agua_predio
     * @example
     * // Get one Conexion_agua_predio
     * const conexion_agua_predio = await prisma.conexion_agua_predio.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends conexion_agua_predioFindUniqueArgs>(args: Prisma.SelectSubset<T, conexion_agua_predioFindUniqueArgs<ExtArgs>>): Prisma.Prisma__conexion_agua_predioClient<runtime.Types.Result.GetResult<Prisma.$conexion_agua_predioPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one Conexion_agua_predio that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {conexion_agua_predioFindUniqueOrThrowArgs} args - Arguments to find a Conexion_agua_predio
     * @example
     * // Get one Conexion_agua_predio
     * const conexion_agua_predio = await prisma.conexion_agua_predio.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends conexion_agua_predioFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, conexion_agua_predioFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__conexion_agua_predioClient<runtime.Types.Result.GetResult<Prisma.$conexion_agua_predioPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Conexion_agua_predio that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {conexion_agua_predioFindFirstArgs} args - Arguments to find a Conexion_agua_predio
     * @example
     * // Get one Conexion_agua_predio
     * const conexion_agua_predio = await prisma.conexion_agua_predio.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends conexion_agua_predioFindFirstArgs>(args?: Prisma.SelectSubset<T, conexion_agua_predioFindFirstArgs<ExtArgs>>): Prisma.Prisma__conexion_agua_predioClient<runtime.Types.Result.GetResult<Prisma.$conexion_agua_predioPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Conexion_agua_predio that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {conexion_agua_predioFindFirstOrThrowArgs} args - Arguments to find a Conexion_agua_predio
     * @example
     * // Get one Conexion_agua_predio
     * const conexion_agua_predio = await prisma.conexion_agua_predio.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends conexion_agua_predioFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, conexion_agua_predioFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__conexion_agua_predioClient<runtime.Types.Result.GetResult<Prisma.$conexion_agua_predioPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more Conexion_agua_predios that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {conexion_agua_predioFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Conexion_agua_predios
     * const conexion_agua_predios = await prisma.conexion_agua_predio.findMany()
     *
     * // Get first 10 Conexion_agua_predios
     * const conexion_agua_predios = await prisma.conexion_agua_predio.findMany({ take: 10 })
     *
     * // Only select the `id_conexion_agua`
     * const conexion_agua_predioWithId_conexion_aguaOnly = await prisma.conexion_agua_predio.findMany({ select: { id_conexion_agua: true } })
     *
     */
    findMany<T extends conexion_agua_predioFindManyArgs>(args?: Prisma.SelectSubset<T, conexion_agua_predioFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$conexion_agua_predioPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a Conexion_agua_predio.
     * @param {conexion_agua_predioCreateArgs} args - Arguments to create a Conexion_agua_predio.
     * @example
     * // Create one Conexion_agua_predio
     * const Conexion_agua_predio = await prisma.conexion_agua_predio.create({
     *   data: {
     *     // ... data to create a Conexion_agua_predio
     *   }
     * })
     *
     */
    create<T extends conexion_agua_predioCreateArgs>(args: Prisma.SelectSubset<T, conexion_agua_predioCreateArgs<ExtArgs>>): Prisma.Prisma__conexion_agua_predioClient<runtime.Types.Result.GetResult<Prisma.$conexion_agua_predioPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many Conexion_agua_predios.
     * @param {conexion_agua_predioCreateManyArgs} args - Arguments to create many Conexion_agua_predios.
     * @example
     * // Create many Conexion_agua_predios
     * const conexion_agua_predio = await prisma.conexion_agua_predio.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends conexion_agua_predioCreateManyArgs>(args?: Prisma.SelectSubset<T, conexion_agua_predioCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create many Conexion_agua_predios and returns the data saved in the database.
     * @param {conexion_agua_predioCreateManyAndReturnArgs} args - Arguments to create many Conexion_agua_predios.
     * @example
     * // Create many Conexion_agua_predios
     * const conexion_agua_predio = await prisma.conexion_agua_predio.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many Conexion_agua_predios and only return the `id_conexion_agua`
     * const conexion_agua_predioWithId_conexion_aguaOnly = await prisma.conexion_agua_predio.createManyAndReturn({
     *   select: { id_conexion_agua: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends conexion_agua_predioCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, conexion_agua_predioCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$conexion_agua_predioPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    /**
     * Delete a Conexion_agua_predio.
     * @param {conexion_agua_predioDeleteArgs} args - Arguments to delete one Conexion_agua_predio.
     * @example
     * // Delete one Conexion_agua_predio
     * const Conexion_agua_predio = await prisma.conexion_agua_predio.delete({
     *   where: {
     *     // ... filter to delete one Conexion_agua_predio
     *   }
     * })
     *
     */
    delete<T extends conexion_agua_predioDeleteArgs>(args: Prisma.SelectSubset<T, conexion_agua_predioDeleteArgs<ExtArgs>>): Prisma.Prisma__conexion_agua_predioClient<runtime.Types.Result.GetResult<Prisma.$conexion_agua_predioPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one Conexion_agua_predio.
     * @param {conexion_agua_predioUpdateArgs} args - Arguments to update one Conexion_agua_predio.
     * @example
     * // Update one Conexion_agua_predio
     * const conexion_agua_predio = await prisma.conexion_agua_predio.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends conexion_agua_predioUpdateArgs>(args: Prisma.SelectSubset<T, conexion_agua_predioUpdateArgs<ExtArgs>>): Prisma.Prisma__conexion_agua_predioClient<runtime.Types.Result.GetResult<Prisma.$conexion_agua_predioPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more Conexion_agua_predios.
     * @param {conexion_agua_predioDeleteManyArgs} args - Arguments to filter Conexion_agua_predios to delete.
     * @example
     * // Delete a few Conexion_agua_predios
     * const { count } = await prisma.conexion_agua_predio.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends conexion_agua_predioDeleteManyArgs>(args?: Prisma.SelectSubset<T, conexion_agua_predioDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Conexion_agua_predios.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {conexion_agua_predioUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Conexion_agua_predios
     * const conexion_agua_predio = await prisma.conexion_agua_predio.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends conexion_agua_predioUpdateManyArgs>(args: Prisma.SelectSubset<T, conexion_agua_predioUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Conexion_agua_predios and returns the data updated in the database.
     * @param {conexion_agua_predioUpdateManyAndReturnArgs} args - Arguments to update many Conexion_agua_predios.
     * @example
     * // Update many Conexion_agua_predios
     * const conexion_agua_predio = await prisma.conexion_agua_predio.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more Conexion_agua_predios and only return the `id_conexion_agua`
     * const conexion_agua_predioWithId_conexion_aguaOnly = await prisma.conexion_agua_predio.updateManyAndReturn({
     *   select: { id_conexion_agua: true },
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
    updateManyAndReturn<T extends conexion_agua_predioUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, conexion_agua_predioUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$conexion_agua_predioPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    /**
     * Create or update one Conexion_agua_predio.
     * @param {conexion_agua_predioUpsertArgs} args - Arguments to update or create a Conexion_agua_predio.
     * @example
     * // Update or create a Conexion_agua_predio
     * const conexion_agua_predio = await prisma.conexion_agua_predio.upsert({
     *   create: {
     *     // ... data to create a Conexion_agua_predio
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Conexion_agua_predio we want to update
     *   }
     * })
     */
    upsert<T extends conexion_agua_predioUpsertArgs>(args: Prisma.SelectSubset<T, conexion_agua_predioUpsertArgs<ExtArgs>>): Prisma.Prisma__conexion_agua_predioClient<runtime.Types.Result.GetResult<Prisma.$conexion_agua_predioPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of Conexion_agua_predios.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {conexion_agua_predioCountArgs} args - Arguments to filter Conexion_agua_predios to count.
     * @example
     * // Count the number of Conexion_agua_predios
     * const count = await prisma.conexion_agua_predio.count({
     *   where: {
     *     // ... the filter for the Conexion_agua_predios we want to count
     *   }
     * })
    **/
    count<T extends conexion_agua_predioCountArgs>(args?: Prisma.Subset<T, conexion_agua_predioCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], Conexion_agua_predioCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a Conexion_agua_predio.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Conexion_agua_predioAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends Conexion_agua_predioAggregateArgs>(args: Prisma.Subset<T, Conexion_agua_predioAggregateArgs>): Prisma.PrismaPromise<GetConexion_agua_predioAggregateType<T>>;
    /**
     * Group by Conexion_agua_predio.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {conexion_agua_predioGroupByArgs} args - Group by arguments.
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
    groupBy<T extends conexion_agua_predioGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: conexion_agua_predioGroupByArgs['orderBy'];
    } : {
        orderBy?: conexion_agua_predioGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, conexion_agua_predioGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetConexion_agua_predioGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the conexion_agua_predio model
     */
    readonly fields: conexion_agua_predioFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for conexion_agua_predio.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__conexion_agua_predioClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    ficha<T extends Prisma.conexion_agua_predio$fichaArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.conexion_agua_predio$fichaArgs<ExtArgs>>): Prisma.Prisma__fichaClient<runtime.Types.Result.GetResult<Prisma.$fichaPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    ubicacion<T extends Prisma.conexion_agua_predio$ubicacionArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.conexion_agua_predio$ubicacionArgs<ExtArgs>>): Prisma.Prisma__ubicacion_conexionClient<runtime.Types.Result.GetResult<Prisma.$ubicacion_conexionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    georef<T extends Prisma.conexion_agua_predio$georefArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.conexion_agua_predio$georefArgs<ExtArgs>>): Prisma.Prisma__georeferencia_conexionClient<runtime.Types.Result.GetResult<Prisma.$georeferencia_conexionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    situacion<T extends Prisma.conexion_agua_predio$situacionArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.conexion_agua_predio$situacionArgs<ExtArgs>>): Prisma.Prisma__situacion_conexionClient<runtime.Types.Result.GetResult<Prisma.$situacion_conexionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    estado<T extends Prisma.conexion_agua_predio$estadoArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.conexion_agua_predio$estadoArgs<ExtArgs>>): Prisma.Prisma__estado_cajaClient<runtime.Types.Result.GetResult<Prisma.$estado_cajaPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    lugar<T extends Prisma.conexion_agua_predio$lugarArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.conexion_agua_predio$lugarArgs<ExtArgs>>): Prisma.Prisma__lugar_conexionClient<runtime.Types.Result.GetResult<Prisma.$lugar_conexionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    datos<T extends Prisma.conexion_agua_predio$datosArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.conexion_agua_predio$datosArgs<ExtArgs>>): Prisma.Prisma__datos_conexion_impedimentosClient<runtime.Types.Result.GetResult<Prisma.$datos_conexion_impedimentosPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    eps<T extends Prisma.conexion_agua_predio$epsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.conexion_agua_predio$epsArgs<ExtArgs>>): Prisma.Prisma__epsClient<runtime.Types.Result.GetResult<Prisma.$epsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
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
 * Fields of the conexion_agua_predio model
 */
export interface conexion_agua_predioFieldRefs {
    readonly id_conexion_agua: Prisma.FieldRef<"conexion_agua_predio", 'Int'>;
    readonly id_ficha: Prisma.FieldRef<"conexion_agua_predio", 'Int'>;
    readonly id_Uconexion: Prisma.FieldRef<"conexion_agua_predio", 'Int'>;
    readonly id_geoConexion: Prisma.FieldRef<"conexion_agua_predio", 'Int'>;
    readonly evidencia_conexion: Prisma.FieldRef<"conexion_agua_predio", 'String'>;
    readonly id_Sconexion: Prisma.FieldRef<"conexion_agua_predio", 'Int'>;
    readonly id_estado_caja: Prisma.FieldRef<"conexion_agua_predio", 'Int'>;
    readonly id_Lconexion: Prisma.FieldRef<"conexion_agua_predio", 'Int'>;
    readonly material_pista: Prisma.FieldRef<"conexion_agua_predio", 'String'>;
    readonly evidencia_material_pista: Prisma.FieldRef<"conexion_agua_predio", 'String'>;
    readonly material_vereda: Prisma.FieldRef<"conexion_agua_predio", 'String'>;
    readonly evidencia_material_vereda: Prisma.FieldRef<"conexion_agua_predio", 'String'>;
    readonly id_Dconexion: Prisma.FieldRef<"conexion_agua_predio", 'Int'>;
    readonly id_eps: Prisma.FieldRef<"conexion_agua_predio", 'Int'>;
}
/**
 * conexion_agua_predio findUnique
 */
export type conexion_agua_predioFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the conexion_agua_predio
     */
    select?: Prisma.conexion_agua_predioSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the conexion_agua_predio
     */
    omit?: Prisma.conexion_agua_predioOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.conexion_agua_predioInclude<ExtArgs> | null;
    /**
     * Filter, which conexion_agua_predio to fetch.
     */
    where: Prisma.conexion_agua_predioWhereUniqueInput;
};
/**
 * conexion_agua_predio findUniqueOrThrow
 */
export type conexion_agua_predioFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the conexion_agua_predio
     */
    select?: Prisma.conexion_agua_predioSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the conexion_agua_predio
     */
    omit?: Prisma.conexion_agua_predioOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.conexion_agua_predioInclude<ExtArgs> | null;
    /**
     * Filter, which conexion_agua_predio to fetch.
     */
    where: Prisma.conexion_agua_predioWhereUniqueInput;
};
/**
 * conexion_agua_predio findFirst
 */
export type conexion_agua_predioFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the conexion_agua_predio
     */
    select?: Prisma.conexion_agua_predioSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the conexion_agua_predio
     */
    omit?: Prisma.conexion_agua_predioOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.conexion_agua_predioInclude<ExtArgs> | null;
    /**
     * Filter, which conexion_agua_predio to fetch.
     */
    where?: Prisma.conexion_agua_predioWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of conexion_agua_predios to fetch.
     */
    orderBy?: Prisma.conexion_agua_predioOrderByWithRelationInput | Prisma.conexion_agua_predioOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for conexion_agua_predios.
     */
    cursor?: Prisma.conexion_agua_predioWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` conexion_agua_predios from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` conexion_agua_predios.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of conexion_agua_predios.
     */
    distinct?: Prisma.Conexion_agua_predioScalarFieldEnum | Prisma.Conexion_agua_predioScalarFieldEnum[];
};
/**
 * conexion_agua_predio findFirstOrThrow
 */
export type conexion_agua_predioFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the conexion_agua_predio
     */
    select?: Prisma.conexion_agua_predioSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the conexion_agua_predio
     */
    omit?: Prisma.conexion_agua_predioOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.conexion_agua_predioInclude<ExtArgs> | null;
    /**
     * Filter, which conexion_agua_predio to fetch.
     */
    where?: Prisma.conexion_agua_predioWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of conexion_agua_predios to fetch.
     */
    orderBy?: Prisma.conexion_agua_predioOrderByWithRelationInput | Prisma.conexion_agua_predioOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for conexion_agua_predios.
     */
    cursor?: Prisma.conexion_agua_predioWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` conexion_agua_predios from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` conexion_agua_predios.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of conexion_agua_predios.
     */
    distinct?: Prisma.Conexion_agua_predioScalarFieldEnum | Prisma.Conexion_agua_predioScalarFieldEnum[];
};
/**
 * conexion_agua_predio findMany
 */
export type conexion_agua_predioFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the conexion_agua_predio
     */
    select?: Prisma.conexion_agua_predioSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the conexion_agua_predio
     */
    omit?: Prisma.conexion_agua_predioOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.conexion_agua_predioInclude<ExtArgs> | null;
    /**
     * Filter, which conexion_agua_predios to fetch.
     */
    where?: Prisma.conexion_agua_predioWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of conexion_agua_predios to fetch.
     */
    orderBy?: Prisma.conexion_agua_predioOrderByWithRelationInput | Prisma.conexion_agua_predioOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing conexion_agua_predios.
     */
    cursor?: Prisma.conexion_agua_predioWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` conexion_agua_predios from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` conexion_agua_predios.
     */
    skip?: number;
    distinct?: Prisma.Conexion_agua_predioScalarFieldEnum | Prisma.Conexion_agua_predioScalarFieldEnum[];
};
/**
 * conexion_agua_predio create
 */
export type conexion_agua_predioCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the conexion_agua_predio
     */
    select?: Prisma.conexion_agua_predioSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the conexion_agua_predio
     */
    omit?: Prisma.conexion_agua_predioOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.conexion_agua_predioInclude<ExtArgs> | null;
    /**
     * The data needed to create a conexion_agua_predio.
     */
    data?: Prisma.XOR<Prisma.conexion_agua_predioCreateInput, Prisma.conexion_agua_predioUncheckedCreateInput>;
};
/**
 * conexion_agua_predio createMany
 */
export type conexion_agua_predioCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many conexion_agua_predios.
     */
    data: Prisma.conexion_agua_predioCreateManyInput | Prisma.conexion_agua_predioCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * conexion_agua_predio createManyAndReturn
 */
export type conexion_agua_predioCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the conexion_agua_predio
     */
    select?: Prisma.conexion_agua_predioSelectCreateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the conexion_agua_predio
     */
    omit?: Prisma.conexion_agua_predioOmit<ExtArgs> | null;
    /**
     * The data used to create many conexion_agua_predios.
     */
    data: Prisma.conexion_agua_predioCreateManyInput | Prisma.conexion_agua_predioCreateManyInput[];
    skipDuplicates?: boolean;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.conexion_agua_predioIncludeCreateManyAndReturn<ExtArgs> | null;
};
/**
 * conexion_agua_predio update
 */
export type conexion_agua_predioUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the conexion_agua_predio
     */
    select?: Prisma.conexion_agua_predioSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the conexion_agua_predio
     */
    omit?: Prisma.conexion_agua_predioOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.conexion_agua_predioInclude<ExtArgs> | null;
    /**
     * The data needed to update a conexion_agua_predio.
     */
    data: Prisma.XOR<Prisma.conexion_agua_predioUpdateInput, Prisma.conexion_agua_predioUncheckedUpdateInput>;
    /**
     * Choose, which conexion_agua_predio to update.
     */
    where: Prisma.conexion_agua_predioWhereUniqueInput;
};
/**
 * conexion_agua_predio updateMany
 */
export type conexion_agua_predioUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update conexion_agua_predios.
     */
    data: Prisma.XOR<Prisma.conexion_agua_predioUpdateManyMutationInput, Prisma.conexion_agua_predioUncheckedUpdateManyInput>;
    /**
     * Filter which conexion_agua_predios to update
     */
    where?: Prisma.conexion_agua_predioWhereInput;
    /**
     * Limit how many conexion_agua_predios to update.
     */
    limit?: number;
};
/**
 * conexion_agua_predio updateManyAndReturn
 */
export type conexion_agua_predioUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the conexion_agua_predio
     */
    select?: Prisma.conexion_agua_predioSelectUpdateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the conexion_agua_predio
     */
    omit?: Prisma.conexion_agua_predioOmit<ExtArgs> | null;
    /**
     * The data used to update conexion_agua_predios.
     */
    data: Prisma.XOR<Prisma.conexion_agua_predioUpdateManyMutationInput, Prisma.conexion_agua_predioUncheckedUpdateManyInput>;
    /**
     * Filter which conexion_agua_predios to update
     */
    where?: Prisma.conexion_agua_predioWhereInput;
    /**
     * Limit how many conexion_agua_predios to update.
     */
    limit?: number;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.conexion_agua_predioIncludeUpdateManyAndReturn<ExtArgs> | null;
};
/**
 * conexion_agua_predio upsert
 */
export type conexion_agua_predioUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the conexion_agua_predio
     */
    select?: Prisma.conexion_agua_predioSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the conexion_agua_predio
     */
    omit?: Prisma.conexion_agua_predioOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.conexion_agua_predioInclude<ExtArgs> | null;
    /**
     * The filter to search for the conexion_agua_predio to update in case it exists.
     */
    where: Prisma.conexion_agua_predioWhereUniqueInput;
    /**
     * In case the conexion_agua_predio found by the `where` argument doesn't exist, create a new conexion_agua_predio with this data.
     */
    create: Prisma.XOR<Prisma.conexion_agua_predioCreateInput, Prisma.conexion_agua_predioUncheckedCreateInput>;
    /**
     * In case the conexion_agua_predio was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.conexion_agua_predioUpdateInput, Prisma.conexion_agua_predioUncheckedUpdateInput>;
};
/**
 * conexion_agua_predio delete
 */
export type conexion_agua_predioDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the conexion_agua_predio
     */
    select?: Prisma.conexion_agua_predioSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the conexion_agua_predio
     */
    omit?: Prisma.conexion_agua_predioOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.conexion_agua_predioInclude<ExtArgs> | null;
    /**
     * Filter which conexion_agua_predio to delete.
     */
    where: Prisma.conexion_agua_predioWhereUniqueInput;
};
/**
 * conexion_agua_predio deleteMany
 */
export type conexion_agua_predioDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which conexion_agua_predios to delete
     */
    where?: Prisma.conexion_agua_predioWhereInput;
    /**
     * Limit how many conexion_agua_predios to delete.
     */
    limit?: number;
};
/**
 * conexion_agua_predio.ficha
 */
export type conexion_agua_predio$fichaArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ficha
     */
    select?: Prisma.fichaSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ficha
     */
    omit?: Prisma.fichaOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.fichaInclude<ExtArgs> | null;
    where?: Prisma.fichaWhereInput;
};
/**
 * conexion_agua_predio.ubicacion
 */
export type conexion_agua_predio$ubicacionArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ubicacion_conexion
     */
    select?: Prisma.ubicacion_conexionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ubicacion_conexion
     */
    omit?: Prisma.ubicacion_conexionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ubicacion_conexionInclude<ExtArgs> | null;
    where?: Prisma.ubicacion_conexionWhereInput;
};
/**
 * conexion_agua_predio.georef
 */
export type conexion_agua_predio$georefArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the georeferencia_conexion
     */
    select?: Prisma.georeferencia_conexionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the georeferencia_conexion
     */
    omit?: Prisma.georeferencia_conexionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.georeferencia_conexionInclude<ExtArgs> | null;
    where?: Prisma.georeferencia_conexionWhereInput;
};
/**
 * conexion_agua_predio.situacion
 */
export type conexion_agua_predio$situacionArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the situacion_conexion
     */
    select?: Prisma.situacion_conexionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the situacion_conexion
     */
    omit?: Prisma.situacion_conexionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.situacion_conexionInclude<ExtArgs> | null;
    where?: Prisma.situacion_conexionWhereInput;
};
/**
 * conexion_agua_predio.estado
 */
export type conexion_agua_predio$estadoArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the estado_caja
     */
    select?: Prisma.estado_cajaSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the estado_caja
     */
    omit?: Prisma.estado_cajaOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.estado_cajaInclude<ExtArgs> | null;
    where?: Prisma.estado_cajaWhereInput;
};
/**
 * conexion_agua_predio.lugar
 */
export type conexion_agua_predio$lugarArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the lugar_conexion
     */
    select?: Prisma.lugar_conexionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the lugar_conexion
     */
    omit?: Prisma.lugar_conexionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.lugar_conexionInclude<ExtArgs> | null;
    where?: Prisma.lugar_conexionWhereInput;
};
/**
 * conexion_agua_predio.datos
 */
export type conexion_agua_predio$datosArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the datos_conexion_impedimentos
     */
    select?: Prisma.datos_conexion_impedimentosSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the datos_conexion_impedimentos
     */
    omit?: Prisma.datos_conexion_impedimentosOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.datos_conexion_impedimentosInclude<ExtArgs> | null;
    where?: Prisma.datos_conexion_impedimentosWhereInput;
};
/**
 * conexion_agua_predio.eps
 */
export type conexion_agua_predio$epsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * conexion_agua_predio without action
 */
export type conexion_agua_predioDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the conexion_agua_predio
     */
    select?: Prisma.conexion_agua_predioSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the conexion_agua_predio
     */
    omit?: Prisma.conexion_agua_predioOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.conexion_agua_predioInclude<ExtArgs> | null;
};
export {};
//# sourceMappingURL=conexion_agua_predio.d.ts.map