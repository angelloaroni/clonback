import type * as runtime from "@prisma/client/runtime/library";
import type * as Prisma from "../internal/prismaNamespace.js";
/**
 * Model eps
 *
 */
export type epsModel = runtime.Types.Result.DefaultSelection<Prisma.$epsPayload>;
export type AggregateEps = {
    _count: EpsCountAggregateOutputType | null;
    _avg: EpsAvgAggregateOutputType | null;
    _sum: EpsSumAggregateOutputType | null;
    _min: EpsMinAggregateOutputType | null;
    _max: EpsMaxAggregateOutputType | null;
};
export type EpsAvgAggregateOutputType = {
    id_eps: number | null;
    id_pais: number | null;
    id_region: number | null;
};
export type EpsSumAggregateOutputType = {
    id_eps: number | null;
    id_pais: number | null;
    id_region: number | null;
};
export type EpsMinAggregateOutputType = {
    id_eps: number | null;
    id_pais: number | null;
    id_region: number | null;
    codigo_eps: string | null;
    nombre_eps: string | null;
    regulador_local: string | null;
    esquema_tarifario: string | null;
    ruc_equivalente: string | null;
    estado: string | null;
};
export type EpsMaxAggregateOutputType = {
    id_eps: number | null;
    id_pais: number | null;
    id_region: number | null;
    codigo_eps: string | null;
    nombre_eps: string | null;
    regulador_local: string | null;
    esquema_tarifario: string | null;
    ruc_equivalente: string | null;
    estado: string | null;
};
export type EpsCountAggregateOutputType = {
    id_eps: number;
    id_pais: number;
    id_region: number;
    codigo_eps: number;
    nombre_eps: number;
    regulador_local: number;
    esquema_tarifario: number;
    ruc_equivalente: number;
    estado: number;
    _all: number;
};
export type EpsAvgAggregateInputType = {
    id_eps?: true;
    id_pais?: true;
    id_region?: true;
};
export type EpsSumAggregateInputType = {
    id_eps?: true;
    id_pais?: true;
    id_region?: true;
};
export type EpsMinAggregateInputType = {
    id_eps?: true;
    id_pais?: true;
    id_region?: true;
    codigo_eps?: true;
    nombre_eps?: true;
    regulador_local?: true;
    esquema_tarifario?: true;
    ruc_equivalente?: true;
    estado?: true;
};
export type EpsMaxAggregateInputType = {
    id_eps?: true;
    id_pais?: true;
    id_region?: true;
    codigo_eps?: true;
    nombre_eps?: true;
    regulador_local?: true;
    esquema_tarifario?: true;
    ruc_equivalente?: true;
    estado?: true;
};
export type EpsCountAggregateInputType = {
    id_eps?: true;
    id_pais?: true;
    id_region?: true;
    codigo_eps?: true;
    nombre_eps?: true;
    regulador_local?: true;
    esquema_tarifario?: true;
    ruc_equivalente?: true;
    estado?: true;
    _all?: true;
};
export type EpsAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which eps to aggregate.
     */
    where?: Prisma.epsWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of eps to fetch.
     */
    orderBy?: Prisma.epsOrderByWithRelationInput | Prisma.epsOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.epsWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` eps from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` eps.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned eps
    **/
    _count?: true | EpsCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
    **/
    _avg?: EpsAvgAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
    **/
    _sum?: EpsSumAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: EpsMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: EpsMaxAggregateInputType;
};
export type GetEpsAggregateType<T extends EpsAggregateArgs> = {
    [P in keyof T & keyof AggregateEps]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateEps[P]> : Prisma.GetScalarType<T[P], AggregateEps[P]>;
};
export type epsGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.epsWhereInput;
    orderBy?: Prisma.epsOrderByWithAggregationInput | Prisma.epsOrderByWithAggregationInput[];
    by: Prisma.EpsScalarFieldEnum[] | Prisma.EpsScalarFieldEnum;
    having?: Prisma.epsScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: EpsCountAggregateInputType | true;
    _avg?: EpsAvgAggregateInputType;
    _sum?: EpsSumAggregateInputType;
    _min?: EpsMinAggregateInputType;
    _max?: EpsMaxAggregateInputType;
};
export type EpsGroupByOutputType = {
    id_eps: number;
    id_pais: number | null;
    id_region: number | null;
    codigo_eps: string | null;
    nombre_eps: string | null;
    regulador_local: string | null;
    esquema_tarifario: string | null;
    ruc_equivalente: string | null;
    estado: string | null;
    _count: EpsCountAggregateOutputType | null;
    _avg: EpsAvgAggregateOutputType | null;
    _sum: EpsSumAggregateOutputType | null;
    _min: EpsMinAggregateOutputType | null;
    _max: EpsMaxAggregateOutputType | null;
};
type GetEpsGroupByPayload<T extends epsGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<EpsGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof EpsGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], EpsGroupByOutputType[P]> : Prisma.GetScalarType<T[P], EpsGroupByOutputType[P]>;
}>>;
export type epsWhereInput = {
    AND?: Prisma.epsWhereInput | Prisma.epsWhereInput[];
    OR?: Prisma.epsWhereInput[];
    NOT?: Prisma.epsWhereInput | Prisma.epsWhereInput[];
    id_eps?: Prisma.IntFilter<"eps"> | number;
    id_pais?: Prisma.IntNullableFilter<"eps"> | number | null;
    id_region?: Prisma.IntNullableFilter<"eps"> | number | null;
    codigo_eps?: Prisma.StringNullableFilter<"eps"> | string | null;
    nombre_eps?: Prisma.StringNullableFilter<"eps"> | string | null;
    regulador_local?: Prisma.StringNullableFilter<"eps"> | string | null;
    esquema_tarifario?: Prisma.StringNullableFilter<"eps"> | string | null;
    ruc_equivalente?: Prisma.StringNullableFilter<"eps"> | string | null;
    estado?: Prisma.StringNullableFilter<"eps"> | string | null;
    pais?: Prisma.XOR<Prisma.PaisNullableScalarRelationFilter, Prisma.paisWhereInput> | null;
    region?: Prisma.XOR<Prisma.RegionNullableScalarRelationFilter, Prisma.regionWhereInput> | null;
    localidades?: Prisma.LocalidadListRelationFilter;
    rutas?: Prisma.RutaListRelationFilter;
    suministros?: Prisma.SuministroListRelationFilter;
    ordenTrabajos?: Prisma.Orden_trabajoListRelationFilter;
    indicadors?: Prisma.IndicadorListRelationFilter;
    usuarios?: Prisma.UsuarioListRelationFilter;
    fichas?: Prisma.FichaListRelationFilter;
    tipoPredios?: Prisma.Tipo_predioListRelationFilter;
    actividadDelPredios?: Prisma.Actividad_del_predioListRelationFilter;
    georeferenciaPredios?: Prisma.Georeferencia_predioListRelationFilter;
    condicionDelPredios?: Prisma.Condicion_del_predioListRelationFilter;
    medidorPredios?: Prisma.Medidor_predioListRelationFilter;
    ubicacionConexions?: Prisma.Ubicacion_conexionListRelationFilter;
    georeferenciaConexions?: Prisma.Georeferencia_conexionListRelationFilter;
    situacionConexions?: Prisma.Situacion_conexionListRelationFilter;
    estadoCajas?: Prisma.Estado_cajaListRelationFilter;
    lugarConexions?: Prisma.Lugar_conexionListRelationFilter;
    datosConexionImpedimentos?: Prisma.Datos_conexion_impedimentosListRelationFilter;
    conexionAguaPredios?: Prisma.Conexion_agua_predioListRelationFilter;
    estadoCajaDesagues?: Prisma.Estado_caja_desagueListRelationFilter;
    ubicacionConexionDesagues?: Prisma.Ubicacion_conexion_desagueListRelationFilter;
    georreferenciaDesagues?: Prisma.Georreferencia_desagueListRelationFilter;
    usoDesagues?: Prisma.Uso_desagueListRelationFilter;
    inspeccionDesagues?: Prisma.Inspeccion_desagueListRelationFilter;
    verificados?: Prisma.VerificadoListRelationFilter;
};
export type epsOrderByWithRelationInput = {
    id_eps?: Prisma.SortOrder;
    id_pais?: Prisma.SortOrderInput | Prisma.SortOrder;
    id_region?: Prisma.SortOrderInput | Prisma.SortOrder;
    codigo_eps?: Prisma.SortOrderInput | Prisma.SortOrder;
    nombre_eps?: Prisma.SortOrderInput | Prisma.SortOrder;
    regulador_local?: Prisma.SortOrderInput | Prisma.SortOrder;
    esquema_tarifario?: Prisma.SortOrderInput | Prisma.SortOrder;
    ruc_equivalente?: Prisma.SortOrderInput | Prisma.SortOrder;
    estado?: Prisma.SortOrderInput | Prisma.SortOrder;
    pais?: Prisma.paisOrderByWithRelationInput;
    region?: Prisma.regionOrderByWithRelationInput;
    localidades?: Prisma.localidadOrderByRelationAggregateInput;
    rutas?: Prisma.rutaOrderByRelationAggregateInput;
    suministros?: Prisma.suministroOrderByRelationAggregateInput;
    ordenTrabajos?: Prisma.orden_trabajoOrderByRelationAggregateInput;
    indicadors?: Prisma.indicadorOrderByRelationAggregateInput;
    usuarios?: Prisma.usuarioOrderByRelationAggregateInput;
    fichas?: Prisma.fichaOrderByRelationAggregateInput;
    tipoPredios?: Prisma.tipo_predioOrderByRelationAggregateInput;
    actividadDelPredios?: Prisma.actividad_del_predioOrderByRelationAggregateInput;
    georeferenciaPredios?: Prisma.georeferencia_predioOrderByRelationAggregateInput;
    condicionDelPredios?: Prisma.condicion_del_predioOrderByRelationAggregateInput;
    medidorPredios?: Prisma.medidor_predioOrderByRelationAggregateInput;
    ubicacionConexions?: Prisma.ubicacion_conexionOrderByRelationAggregateInput;
    georeferenciaConexions?: Prisma.georeferencia_conexionOrderByRelationAggregateInput;
    situacionConexions?: Prisma.situacion_conexionOrderByRelationAggregateInput;
    estadoCajas?: Prisma.estado_cajaOrderByRelationAggregateInput;
    lugarConexions?: Prisma.lugar_conexionOrderByRelationAggregateInput;
    datosConexionImpedimentos?: Prisma.datos_conexion_impedimentosOrderByRelationAggregateInput;
    conexionAguaPredios?: Prisma.conexion_agua_predioOrderByRelationAggregateInput;
    estadoCajaDesagues?: Prisma.estado_caja_desagueOrderByRelationAggregateInput;
    ubicacionConexionDesagues?: Prisma.ubicacion_conexion_desagueOrderByRelationAggregateInput;
    georreferenciaDesagues?: Prisma.georreferencia_desagueOrderByRelationAggregateInput;
    usoDesagues?: Prisma.uso_desagueOrderByRelationAggregateInput;
    inspeccionDesagues?: Prisma.inspeccion_desagueOrderByRelationAggregateInput;
    verificados?: Prisma.verificadoOrderByRelationAggregateInput;
};
export type epsWhereUniqueInput = Prisma.AtLeast<{
    id_eps?: number;
    AND?: Prisma.epsWhereInput | Prisma.epsWhereInput[];
    OR?: Prisma.epsWhereInput[];
    NOT?: Prisma.epsWhereInput | Prisma.epsWhereInput[];
    id_pais?: Prisma.IntNullableFilter<"eps"> | number | null;
    id_region?: Prisma.IntNullableFilter<"eps"> | number | null;
    codigo_eps?: Prisma.StringNullableFilter<"eps"> | string | null;
    nombre_eps?: Prisma.StringNullableFilter<"eps"> | string | null;
    regulador_local?: Prisma.StringNullableFilter<"eps"> | string | null;
    esquema_tarifario?: Prisma.StringNullableFilter<"eps"> | string | null;
    ruc_equivalente?: Prisma.StringNullableFilter<"eps"> | string | null;
    estado?: Prisma.StringNullableFilter<"eps"> | string | null;
    pais?: Prisma.XOR<Prisma.PaisNullableScalarRelationFilter, Prisma.paisWhereInput> | null;
    region?: Prisma.XOR<Prisma.RegionNullableScalarRelationFilter, Prisma.regionWhereInput> | null;
    localidades?: Prisma.LocalidadListRelationFilter;
    rutas?: Prisma.RutaListRelationFilter;
    suministros?: Prisma.SuministroListRelationFilter;
    ordenTrabajos?: Prisma.Orden_trabajoListRelationFilter;
    indicadors?: Prisma.IndicadorListRelationFilter;
    usuarios?: Prisma.UsuarioListRelationFilter;
    fichas?: Prisma.FichaListRelationFilter;
    tipoPredios?: Prisma.Tipo_predioListRelationFilter;
    actividadDelPredios?: Prisma.Actividad_del_predioListRelationFilter;
    georeferenciaPredios?: Prisma.Georeferencia_predioListRelationFilter;
    condicionDelPredios?: Prisma.Condicion_del_predioListRelationFilter;
    medidorPredios?: Prisma.Medidor_predioListRelationFilter;
    ubicacionConexions?: Prisma.Ubicacion_conexionListRelationFilter;
    georeferenciaConexions?: Prisma.Georeferencia_conexionListRelationFilter;
    situacionConexions?: Prisma.Situacion_conexionListRelationFilter;
    estadoCajas?: Prisma.Estado_cajaListRelationFilter;
    lugarConexions?: Prisma.Lugar_conexionListRelationFilter;
    datosConexionImpedimentos?: Prisma.Datos_conexion_impedimentosListRelationFilter;
    conexionAguaPredios?: Prisma.Conexion_agua_predioListRelationFilter;
    estadoCajaDesagues?: Prisma.Estado_caja_desagueListRelationFilter;
    ubicacionConexionDesagues?: Prisma.Ubicacion_conexion_desagueListRelationFilter;
    georreferenciaDesagues?: Prisma.Georreferencia_desagueListRelationFilter;
    usoDesagues?: Prisma.Uso_desagueListRelationFilter;
    inspeccionDesagues?: Prisma.Inspeccion_desagueListRelationFilter;
    verificados?: Prisma.VerificadoListRelationFilter;
}, "id_eps">;
export type epsOrderByWithAggregationInput = {
    id_eps?: Prisma.SortOrder;
    id_pais?: Prisma.SortOrderInput | Prisma.SortOrder;
    id_region?: Prisma.SortOrderInput | Prisma.SortOrder;
    codigo_eps?: Prisma.SortOrderInput | Prisma.SortOrder;
    nombre_eps?: Prisma.SortOrderInput | Prisma.SortOrder;
    regulador_local?: Prisma.SortOrderInput | Prisma.SortOrder;
    esquema_tarifario?: Prisma.SortOrderInput | Prisma.SortOrder;
    ruc_equivalente?: Prisma.SortOrderInput | Prisma.SortOrder;
    estado?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.epsCountOrderByAggregateInput;
    _avg?: Prisma.epsAvgOrderByAggregateInput;
    _max?: Prisma.epsMaxOrderByAggregateInput;
    _min?: Prisma.epsMinOrderByAggregateInput;
    _sum?: Prisma.epsSumOrderByAggregateInput;
};
export type epsScalarWhereWithAggregatesInput = {
    AND?: Prisma.epsScalarWhereWithAggregatesInput | Prisma.epsScalarWhereWithAggregatesInput[];
    OR?: Prisma.epsScalarWhereWithAggregatesInput[];
    NOT?: Prisma.epsScalarWhereWithAggregatesInput | Prisma.epsScalarWhereWithAggregatesInput[];
    id_eps?: Prisma.IntWithAggregatesFilter<"eps"> | number;
    id_pais?: Prisma.IntNullableWithAggregatesFilter<"eps"> | number | null;
    id_region?: Prisma.IntNullableWithAggregatesFilter<"eps"> | number | null;
    codigo_eps?: Prisma.StringNullableWithAggregatesFilter<"eps"> | string | null;
    nombre_eps?: Prisma.StringNullableWithAggregatesFilter<"eps"> | string | null;
    regulador_local?: Prisma.StringNullableWithAggregatesFilter<"eps"> | string | null;
    esquema_tarifario?: Prisma.StringNullableWithAggregatesFilter<"eps"> | string | null;
    ruc_equivalente?: Prisma.StringNullableWithAggregatesFilter<"eps"> | string | null;
    estado?: Prisma.StringNullableWithAggregatesFilter<"eps"> | string | null;
};
export type epsCreateInput = {
    codigo_eps?: string | null;
    nombre_eps?: string | null;
    regulador_local?: string | null;
    esquema_tarifario?: string | null;
    ruc_equivalente?: string | null;
    estado?: string | null;
    pais?: Prisma.paisCreateNestedOneWithoutEpsInput;
    region?: Prisma.regionCreateNestedOneWithoutEpsInput;
    localidades?: Prisma.localidadCreateNestedManyWithoutEpsInput;
    rutas?: Prisma.rutaCreateNestedManyWithoutEpsInput;
    suministros?: Prisma.suministroCreateNestedManyWithoutEpsInput;
    ordenTrabajos?: Prisma.orden_trabajoCreateNestedManyWithoutEpsInput;
    indicadors?: Prisma.indicadorCreateNestedManyWithoutEpsInput;
    usuarios?: Prisma.usuarioCreateNestedManyWithoutEpsInput;
    fichas?: Prisma.fichaCreateNestedManyWithoutEpsInput;
    tipoPredios?: Prisma.tipo_predioCreateNestedManyWithoutEpsInput;
    actividadDelPredios?: Prisma.actividad_del_predioCreateNestedManyWithoutEpsInput;
    georeferenciaPredios?: Prisma.georeferencia_predioCreateNestedManyWithoutEpsInput;
    condicionDelPredios?: Prisma.condicion_del_predioCreateNestedManyWithoutEpsInput;
    medidorPredios?: Prisma.medidor_predioCreateNestedManyWithoutEpsInput;
    ubicacionConexions?: Prisma.ubicacion_conexionCreateNestedManyWithoutEpsInput;
    georeferenciaConexions?: Prisma.georeferencia_conexionCreateNestedManyWithoutEpsInput;
    situacionConexions?: Prisma.situacion_conexionCreateNestedManyWithoutEpsInput;
    estadoCajas?: Prisma.estado_cajaCreateNestedManyWithoutEpsInput;
    lugarConexions?: Prisma.lugar_conexionCreateNestedManyWithoutEpsInput;
    datosConexionImpedimentos?: Prisma.datos_conexion_impedimentosCreateNestedManyWithoutEpsInput;
    conexionAguaPredios?: Prisma.conexion_agua_predioCreateNestedManyWithoutEpsInput;
    estadoCajaDesagues?: Prisma.estado_caja_desagueCreateNestedManyWithoutEpsInput;
    ubicacionConexionDesagues?: Prisma.ubicacion_conexion_desagueCreateNestedManyWithoutEpsInput;
    georreferenciaDesagues?: Prisma.georreferencia_desagueCreateNestedManyWithoutEpsInput;
    usoDesagues?: Prisma.uso_desagueCreateNestedManyWithoutEpsInput;
    inspeccionDesagues?: Prisma.inspeccion_desagueCreateNestedManyWithoutEpsInput;
    verificados?: Prisma.verificadoCreateNestedManyWithoutEpsInput;
};
export type epsUncheckedCreateInput = {
    id_eps?: number;
    id_pais?: number | null;
    id_region?: number | null;
    codigo_eps?: string | null;
    nombre_eps?: string | null;
    regulador_local?: string | null;
    esquema_tarifario?: string | null;
    ruc_equivalente?: string | null;
    estado?: string | null;
    localidades?: Prisma.localidadUncheckedCreateNestedManyWithoutEpsInput;
    rutas?: Prisma.rutaUncheckedCreateNestedManyWithoutEpsInput;
    suministros?: Prisma.suministroUncheckedCreateNestedManyWithoutEpsInput;
    ordenTrabajos?: Prisma.orden_trabajoUncheckedCreateNestedManyWithoutEpsInput;
    indicadors?: Prisma.indicadorUncheckedCreateNestedManyWithoutEpsInput;
    usuarios?: Prisma.usuarioUncheckedCreateNestedManyWithoutEpsInput;
    fichas?: Prisma.fichaUncheckedCreateNestedManyWithoutEpsInput;
    tipoPredios?: Prisma.tipo_predioUncheckedCreateNestedManyWithoutEpsInput;
    actividadDelPredios?: Prisma.actividad_del_predioUncheckedCreateNestedManyWithoutEpsInput;
    georeferenciaPredios?: Prisma.georeferencia_predioUncheckedCreateNestedManyWithoutEpsInput;
    condicionDelPredios?: Prisma.condicion_del_predioUncheckedCreateNestedManyWithoutEpsInput;
    medidorPredios?: Prisma.medidor_predioUncheckedCreateNestedManyWithoutEpsInput;
    ubicacionConexions?: Prisma.ubicacion_conexionUncheckedCreateNestedManyWithoutEpsInput;
    georeferenciaConexions?: Prisma.georeferencia_conexionUncheckedCreateNestedManyWithoutEpsInput;
    situacionConexions?: Prisma.situacion_conexionUncheckedCreateNestedManyWithoutEpsInput;
    estadoCajas?: Prisma.estado_cajaUncheckedCreateNestedManyWithoutEpsInput;
    lugarConexions?: Prisma.lugar_conexionUncheckedCreateNestedManyWithoutEpsInput;
    datosConexionImpedimentos?: Prisma.datos_conexion_impedimentosUncheckedCreateNestedManyWithoutEpsInput;
    conexionAguaPredios?: Prisma.conexion_agua_predioUncheckedCreateNestedManyWithoutEpsInput;
    estadoCajaDesagues?: Prisma.estado_caja_desagueUncheckedCreateNestedManyWithoutEpsInput;
    ubicacionConexionDesagues?: Prisma.ubicacion_conexion_desagueUncheckedCreateNestedManyWithoutEpsInput;
    georreferenciaDesagues?: Prisma.georreferencia_desagueUncheckedCreateNestedManyWithoutEpsInput;
    usoDesagues?: Prisma.uso_desagueUncheckedCreateNestedManyWithoutEpsInput;
    inspeccionDesagues?: Prisma.inspeccion_desagueUncheckedCreateNestedManyWithoutEpsInput;
    verificados?: Prisma.verificadoUncheckedCreateNestedManyWithoutEpsInput;
};
export type epsUpdateInput = {
    codigo_eps?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nombre_eps?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    regulador_local?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    esquema_tarifario?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ruc_equivalente?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pais?: Prisma.paisUpdateOneWithoutEpsNestedInput;
    region?: Prisma.regionUpdateOneWithoutEpsNestedInput;
    localidades?: Prisma.localidadUpdateManyWithoutEpsNestedInput;
    rutas?: Prisma.rutaUpdateManyWithoutEpsNestedInput;
    suministros?: Prisma.suministroUpdateManyWithoutEpsNestedInput;
    ordenTrabajos?: Prisma.orden_trabajoUpdateManyWithoutEpsNestedInput;
    indicadors?: Prisma.indicadorUpdateManyWithoutEpsNestedInput;
    usuarios?: Prisma.usuarioUpdateManyWithoutEpsNestedInput;
    fichas?: Prisma.fichaUpdateManyWithoutEpsNestedInput;
    tipoPredios?: Prisma.tipo_predioUpdateManyWithoutEpsNestedInput;
    actividadDelPredios?: Prisma.actividad_del_predioUpdateManyWithoutEpsNestedInput;
    georeferenciaPredios?: Prisma.georeferencia_predioUpdateManyWithoutEpsNestedInput;
    condicionDelPredios?: Prisma.condicion_del_predioUpdateManyWithoutEpsNestedInput;
    medidorPredios?: Prisma.medidor_predioUpdateManyWithoutEpsNestedInput;
    ubicacionConexions?: Prisma.ubicacion_conexionUpdateManyWithoutEpsNestedInput;
    georeferenciaConexions?: Prisma.georeferencia_conexionUpdateManyWithoutEpsNestedInput;
    situacionConexions?: Prisma.situacion_conexionUpdateManyWithoutEpsNestedInput;
    estadoCajas?: Prisma.estado_cajaUpdateManyWithoutEpsNestedInput;
    lugarConexions?: Prisma.lugar_conexionUpdateManyWithoutEpsNestedInput;
    datosConexionImpedimentos?: Prisma.datos_conexion_impedimentosUpdateManyWithoutEpsNestedInput;
    conexionAguaPredios?: Prisma.conexion_agua_predioUpdateManyWithoutEpsNestedInput;
    estadoCajaDesagues?: Prisma.estado_caja_desagueUpdateManyWithoutEpsNestedInput;
    ubicacionConexionDesagues?: Prisma.ubicacion_conexion_desagueUpdateManyWithoutEpsNestedInput;
    georreferenciaDesagues?: Prisma.georreferencia_desagueUpdateManyWithoutEpsNestedInput;
    usoDesagues?: Prisma.uso_desagueUpdateManyWithoutEpsNestedInput;
    inspeccionDesagues?: Prisma.inspeccion_desagueUpdateManyWithoutEpsNestedInput;
    verificados?: Prisma.verificadoUpdateManyWithoutEpsNestedInput;
};
export type epsUncheckedUpdateInput = {
    id_eps?: Prisma.IntFieldUpdateOperationsInput | number;
    id_pais?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_region?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    codigo_eps?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nombre_eps?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    regulador_local?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    esquema_tarifario?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ruc_equivalente?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    localidades?: Prisma.localidadUncheckedUpdateManyWithoutEpsNestedInput;
    rutas?: Prisma.rutaUncheckedUpdateManyWithoutEpsNestedInput;
    suministros?: Prisma.suministroUncheckedUpdateManyWithoutEpsNestedInput;
    ordenTrabajos?: Prisma.orden_trabajoUncheckedUpdateManyWithoutEpsNestedInput;
    indicadors?: Prisma.indicadorUncheckedUpdateManyWithoutEpsNestedInput;
    usuarios?: Prisma.usuarioUncheckedUpdateManyWithoutEpsNestedInput;
    fichas?: Prisma.fichaUncheckedUpdateManyWithoutEpsNestedInput;
    tipoPredios?: Prisma.tipo_predioUncheckedUpdateManyWithoutEpsNestedInput;
    actividadDelPredios?: Prisma.actividad_del_predioUncheckedUpdateManyWithoutEpsNestedInput;
    georeferenciaPredios?: Prisma.georeferencia_predioUncheckedUpdateManyWithoutEpsNestedInput;
    condicionDelPredios?: Prisma.condicion_del_predioUncheckedUpdateManyWithoutEpsNestedInput;
    medidorPredios?: Prisma.medidor_predioUncheckedUpdateManyWithoutEpsNestedInput;
    ubicacionConexions?: Prisma.ubicacion_conexionUncheckedUpdateManyWithoutEpsNestedInput;
    georeferenciaConexions?: Prisma.georeferencia_conexionUncheckedUpdateManyWithoutEpsNestedInput;
    situacionConexions?: Prisma.situacion_conexionUncheckedUpdateManyWithoutEpsNestedInput;
    estadoCajas?: Prisma.estado_cajaUncheckedUpdateManyWithoutEpsNestedInput;
    lugarConexions?: Prisma.lugar_conexionUncheckedUpdateManyWithoutEpsNestedInput;
    datosConexionImpedimentos?: Prisma.datos_conexion_impedimentosUncheckedUpdateManyWithoutEpsNestedInput;
    conexionAguaPredios?: Prisma.conexion_agua_predioUncheckedUpdateManyWithoutEpsNestedInput;
    estadoCajaDesagues?: Prisma.estado_caja_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    ubicacionConexionDesagues?: Prisma.ubicacion_conexion_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    georreferenciaDesagues?: Prisma.georreferencia_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    usoDesagues?: Prisma.uso_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    inspeccionDesagues?: Prisma.inspeccion_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    verificados?: Prisma.verificadoUncheckedUpdateManyWithoutEpsNestedInput;
};
export type epsCreateManyInput = {
    id_eps?: number;
    id_pais?: number | null;
    id_region?: number | null;
    codigo_eps?: string | null;
    nombre_eps?: string | null;
    regulador_local?: string | null;
    esquema_tarifario?: string | null;
    ruc_equivalente?: string | null;
    estado?: string | null;
};
export type epsUpdateManyMutationInput = {
    codigo_eps?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nombre_eps?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    regulador_local?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    esquema_tarifario?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ruc_equivalente?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type epsUncheckedUpdateManyInput = {
    id_eps?: Prisma.IntFieldUpdateOperationsInput | number;
    id_pais?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_region?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    codigo_eps?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nombre_eps?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    regulador_local?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    esquema_tarifario?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ruc_equivalente?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type EpsListRelationFilter = {
    every?: Prisma.epsWhereInput;
    some?: Prisma.epsWhereInput;
    none?: Prisma.epsWhereInput;
};
export type epsOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type epsCountOrderByAggregateInput = {
    id_eps?: Prisma.SortOrder;
    id_pais?: Prisma.SortOrder;
    id_region?: Prisma.SortOrder;
    codigo_eps?: Prisma.SortOrder;
    nombre_eps?: Prisma.SortOrder;
    regulador_local?: Prisma.SortOrder;
    esquema_tarifario?: Prisma.SortOrder;
    ruc_equivalente?: Prisma.SortOrder;
    estado?: Prisma.SortOrder;
};
export type epsAvgOrderByAggregateInput = {
    id_eps?: Prisma.SortOrder;
    id_pais?: Prisma.SortOrder;
    id_region?: Prisma.SortOrder;
};
export type epsMaxOrderByAggregateInput = {
    id_eps?: Prisma.SortOrder;
    id_pais?: Prisma.SortOrder;
    id_region?: Prisma.SortOrder;
    codigo_eps?: Prisma.SortOrder;
    nombre_eps?: Prisma.SortOrder;
    regulador_local?: Prisma.SortOrder;
    esquema_tarifario?: Prisma.SortOrder;
    ruc_equivalente?: Prisma.SortOrder;
    estado?: Prisma.SortOrder;
};
export type epsMinOrderByAggregateInput = {
    id_eps?: Prisma.SortOrder;
    id_pais?: Prisma.SortOrder;
    id_region?: Prisma.SortOrder;
    codigo_eps?: Prisma.SortOrder;
    nombre_eps?: Prisma.SortOrder;
    regulador_local?: Prisma.SortOrder;
    esquema_tarifario?: Prisma.SortOrder;
    ruc_equivalente?: Prisma.SortOrder;
    estado?: Prisma.SortOrder;
};
export type epsSumOrderByAggregateInput = {
    id_eps?: Prisma.SortOrder;
    id_pais?: Prisma.SortOrder;
    id_region?: Prisma.SortOrder;
};
export type EpsNullableScalarRelationFilter = {
    is?: Prisma.epsWhereInput | null;
    isNot?: Prisma.epsWhereInput | null;
};
export type epsCreateNestedManyWithoutPaisInput = {
    create?: Prisma.XOR<Prisma.epsCreateWithoutPaisInput, Prisma.epsUncheckedCreateWithoutPaisInput> | Prisma.epsCreateWithoutPaisInput[] | Prisma.epsUncheckedCreateWithoutPaisInput[];
    connectOrCreate?: Prisma.epsCreateOrConnectWithoutPaisInput | Prisma.epsCreateOrConnectWithoutPaisInput[];
    createMany?: Prisma.epsCreateManyPaisInputEnvelope;
    connect?: Prisma.epsWhereUniqueInput | Prisma.epsWhereUniqueInput[];
};
export type epsUncheckedCreateNestedManyWithoutPaisInput = {
    create?: Prisma.XOR<Prisma.epsCreateWithoutPaisInput, Prisma.epsUncheckedCreateWithoutPaisInput> | Prisma.epsCreateWithoutPaisInput[] | Prisma.epsUncheckedCreateWithoutPaisInput[];
    connectOrCreate?: Prisma.epsCreateOrConnectWithoutPaisInput | Prisma.epsCreateOrConnectWithoutPaisInput[];
    createMany?: Prisma.epsCreateManyPaisInputEnvelope;
    connect?: Prisma.epsWhereUniqueInput | Prisma.epsWhereUniqueInput[];
};
export type epsUpdateManyWithoutPaisNestedInput = {
    create?: Prisma.XOR<Prisma.epsCreateWithoutPaisInput, Prisma.epsUncheckedCreateWithoutPaisInput> | Prisma.epsCreateWithoutPaisInput[] | Prisma.epsUncheckedCreateWithoutPaisInput[];
    connectOrCreate?: Prisma.epsCreateOrConnectWithoutPaisInput | Prisma.epsCreateOrConnectWithoutPaisInput[];
    upsert?: Prisma.epsUpsertWithWhereUniqueWithoutPaisInput | Prisma.epsUpsertWithWhereUniqueWithoutPaisInput[];
    createMany?: Prisma.epsCreateManyPaisInputEnvelope;
    set?: Prisma.epsWhereUniqueInput | Prisma.epsWhereUniqueInput[];
    disconnect?: Prisma.epsWhereUniqueInput | Prisma.epsWhereUniqueInput[];
    delete?: Prisma.epsWhereUniqueInput | Prisma.epsWhereUniqueInput[];
    connect?: Prisma.epsWhereUniqueInput | Prisma.epsWhereUniqueInput[];
    update?: Prisma.epsUpdateWithWhereUniqueWithoutPaisInput | Prisma.epsUpdateWithWhereUniqueWithoutPaisInput[];
    updateMany?: Prisma.epsUpdateManyWithWhereWithoutPaisInput | Prisma.epsUpdateManyWithWhereWithoutPaisInput[];
    deleteMany?: Prisma.epsScalarWhereInput | Prisma.epsScalarWhereInput[];
};
export type epsUncheckedUpdateManyWithoutPaisNestedInput = {
    create?: Prisma.XOR<Prisma.epsCreateWithoutPaisInput, Prisma.epsUncheckedCreateWithoutPaisInput> | Prisma.epsCreateWithoutPaisInput[] | Prisma.epsUncheckedCreateWithoutPaisInput[];
    connectOrCreate?: Prisma.epsCreateOrConnectWithoutPaisInput | Prisma.epsCreateOrConnectWithoutPaisInput[];
    upsert?: Prisma.epsUpsertWithWhereUniqueWithoutPaisInput | Prisma.epsUpsertWithWhereUniqueWithoutPaisInput[];
    createMany?: Prisma.epsCreateManyPaisInputEnvelope;
    set?: Prisma.epsWhereUniqueInput | Prisma.epsWhereUniqueInput[];
    disconnect?: Prisma.epsWhereUniqueInput | Prisma.epsWhereUniqueInput[];
    delete?: Prisma.epsWhereUniqueInput | Prisma.epsWhereUniqueInput[];
    connect?: Prisma.epsWhereUniqueInput | Prisma.epsWhereUniqueInput[];
    update?: Prisma.epsUpdateWithWhereUniqueWithoutPaisInput | Prisma.epsUpdateWithWhereUniqueWithoutPaisInput[];
    updateMany?: Prisma.epsUpdateManyWithWhereWithoutPaisInput | Prisma.epsUpdateManyWithWhereWithoutPaisInput[];
    deleteMany?: Prisma.epsScalarWhereInput | Prisma.epsScalarWhereInput[];
};
export type epsCreateNestedManyWithoutRegionInput = {
    create?: Prisma.XOR<Prisma.epsCreateWithoutRegionInput, Prisma.epsUncheckedCreateWithoutRegionInput> | Prisma.epsCreateWithoutRegionInput[] | Prisma.epsUncheckedCreateWithoutRegionInput[];
    connectOrCreate?: Prisma.epsCreateOrConnectWithoutRegionInput | Prisma.epsCreateOrConnectWithoutRegionInput[];
    createMany?: Prisma.epsCreateManyRegionInputEnvelope;
    connect?: Prisma.epsWhereUniqueInput | Prisma.epsWhereUniqueInput[];
};
export type epsUncheckedCreateNestedManyWithoutRegionInput = {
    create?: Prisma.XOR<Prisma.epsCreateWithoutRegionInput, Prisma.epsUncheckedCreateWithoutRegionInput> | Prisma.epsCreateWithoutRegionInput[] | Prisma.epsUncheckedCreateWithoutRegionInput[];
    connectOrCreate?: Prisma.epsCreateOrConnectWithoutRegionInput | Prisma.epsCreateOrConnectWithoutRegionInput[];
    createMany?: Prisma.epsCreateManyRegionInputEnvelope;
    connect?: Prisma.epsWhereUniqueInput | Prisma.epsWhereUniqueInput[];
};
export type epsUpdateManyWithoutRegionNestedInput = {
    create?: Prisma.XOR<Prisma.epsCreateWithoutRegionInput, Prisma.epsUncheckedCreateWithoutRegionInput> | Prisma.epsCreateWithoutRegionInput[] | Prisma.epsUncheckedCreateWithoutRegionInput[];
    connectOrCreate?: Prisma.epsCreateOrConnectWithoutRegionInput | Prisma.epsCreateOrConnectWithoutRegionInput[];
    upsert?: Prisma.epsUpsertWithWhereUniqueWithoutRegionInput | Prisma.epsUpsertWithWhereUniqueWithoutRegionInput[];
    createMany?: Prisma.epsCreateManyRegionInputEnvelope;
    set?: Prisma.epsWhereUniqueInput | Prisma.epsWhereUniqueInput[];
    disconnect?: Prisma.epsWhereUniqueInput | Prisma.epsWhereUniqueInput[];
    delete?: Prisma.epsWhereUniqueInput | Prisma.epsWhereUniqueInput[];
    connect?: Prisma.epsWhereUniqueInput | Prisma.epsWhereUniqueInput[];
    update?: Prisma.epsUpdateWithWhereUniqueWithoutRegionInput | Prisma.epsUpdateWithWhereUniqueWithoutRegionInput[];
    updateMany?: Prisma.epsUpdateManyWithWhereWithoutRegionInput | Prisma.epsUpdateManyWithWhereWithoutRegionInput[];
    deleteMany?: Prisma.epsScalarWhereInput | Prisma.epsScalarWhereInput[];
};
export type epsUncheckedUpdateManyWithoutRegionNestedInput = {
    create?: Prisma.XOR<Prisma.epsCreateWithoutRegionInput, Prisma.epsUncheckedCreateWithoutRegionInput> | Prisma.epsCreateWithoutRegionInput[] | Prisma.epsUncheckedCreateWithoutRegionInput[];
    connectOrCreate?: Prisma.epsCreateOrConnectWithoutRegionInput | Prisma.epsCreateOrConnectWithoutRegionInput[];
    upsert?: Prisma.epsUpsertWithWhereUniqueWithoutRegionInput | Prisma.epsUpsertWithWhereUniqueWithoutRegionInput[];
    createMany?: Prisma.epsCreateManyRegionInputEnvelope;
    set?: Prisma.epsWhereUniqueInput | Prisma.epsWhereUniqueInput[];
    disconnect?: Prisma.epsWhereUniqueInput | Prisma.epsWhereUniqueInput[];
    delete?: Prisma.epsWhereUniqueInput | Prisma.epsWhereUniqueInput[];
    connect?: Prisma.epsWhereUniqueInput | Prisma.epsWhereUniqueInput[];
    update?: Prisma.epsUpdateWithWhereUniqueWithoutRegionInput | Prisma.epsUpdateWithWhereUniqueWithoutRegionInput[];
    updateMany?: Prisma.epsUpdateManyWithWhereWithoutRegionInput | Prisma.epsUpdateManyWithWhereWithoutRegionInput[];
    deleteMany?: Prisma.epsScalarWhereInput | Prisma.epsScalarWhereInput[];
};
export type epsCreateNestedOneWithoutLocalidadesInput = {
    create?: Prisma.XOR<Prisma.epsCreateWithoutLocalidadesInput, Prisma.epsUncheckedCreateWithoutLocalidadesInput>;
    connectOrCreate?: Prisma.epsCreateOrConnectWithoutLocalidadesInput;
    connect?: Prisma.epsWhereUniqueInput;
};
export type epsUpdateOneWithoutLocalidadesNestedInput = {
    create?: Prisma.XOR<Prisma.epsCreateWithoutLocalidadesInput, Prisma.epsUncheckedCreateWithoutLocalidadesInput>;
    connectOrCreate?: Prisma.epsCreateOrConnectWithoutLocalidadesInput;
    upsert?: Prisma.epsUpsertWithoutLocalidadesInput;
    disconnect?: Prisma.epsWhereInput | boolean;
    delete?: Prisma.epsWhereInput | boolean;
    connect?: Prisma.epsWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.epsUpdateToOneWithWhereWithoutLocalidadesInput, Prisma.epsUpdateWithoutLocalidadesInput>, Prisma.epsUncheckedUpdateWithoutLocalidadesInput>;
};
export type epsCreateNestedOneWithoutRutasInput = {
    create?: Prisma.XOR<Prisma.epsCreateWithoutRutasInput, Prisma.epsUncheckedCreateWithoutRutasInput>;
    connectOrCreate?: Prisma.epsCreateOrConnectWithoutRutasInput;
    connect?: Prisma.epsWhereUniqueInput;
};
export type epsUpdateOneWithoutRutasNestedInput = {
    create?: Prisma.XOR<Prisma.epsCreateWithoutRutasInput, Prisma.epsUncheckedCreateWithoutRutasInput>;
    connectOrCreate?: Prisma.epsCreateOrConnectWithoutRutasInput;
    upsert?: Prisma.epsUpsertWithoutRutasInput;
    disconnect?: Prisma.epsWhereInput | boolean;
    delete?: Prisma.epsWhereInput | boolean;
    connect?: Prisma.epsWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.epsUpdateToOneWithWhereWithoutRutasInput, Prisma.epsUpdateWithoutRutasInput>, Prisma.epsUncheckedUpdateWithoutRutasInput>;
};
export type epsCreateNestedOneWithoutSuministrosInput = {
    create?: Prisma.XOR<Prisma.epsCreateWithoutSuministrosInput, Prisma.epsUncheckedCreateWithoutSuministrosInput>;
    connectOrCreate?: Prisma.epsCreateOrConnectWithoutSuministrosInput;
    connect?: Prisma.epsWhereUniqueInput;
};
export type epsUpdateOneWithoutSuministrosNestedInput = {
    create?: Prisma.XOR<Prisma.epsCreateWithoutSuministrosInput, Prisma.epsUncheckedCreateWithoutSuministrosInput>;
    connectOrCreate?: Prisma.epsCreateOrConnectWithoutSuministrosInput;
    upsert?: Prisma.epsUpsertWithoutSuministrosInput;
    disconnect?: Prisma.epsWhereInput | boolean;
    delete?: Prisma.epsWhereInput | boolean;
    connect?: Prisma.epsWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.epsUpdateToOneWithWhereWithoutSuministrosInput, Prisma.epsUpdateWithoutSuministrosInput>, Prisma.epsUncheckedUpdateWithoutSuministrosInput>;
};
export type epsCreateNestedOneWithoutOrdenTrabajosInput = {
    create?: Prisma.XOR<Prisma.epsCreateWithoutOrdenTrabajosInput, Prisma.epsUncheckedCreateWithoutOrdenTrabajosInput>;
    connectOrCreate?: Prisma.epsCreateOrConnectWithoutOrdenTrabajosInput;
    connect?: Prisma.epsWhereUniqueInput;
};
export type epsUpdateOneWithoutOrdenTrabajosNestedInput = {
    create?: Prisma.XOR<Prisma.epsCreateWithoutOrdenTrabajosInput, Prisma.epsUncheckedCreateWithoutOrdenTrabajosInput>;
    connectOrCreate?: Prisma.epsCreateOrConnectWithoutOrdenTrabajosInput;
    upsert?: Prisma.epsUpsertWithoutOrdenTrabajosInput;
    disconnect?: Prisma.epsWhereInput | boolean;
    delete?: Prisma.epsWhereInput | boolean;
    connect?: Prisma.epsWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.epsUpdateToOneWithWhereWithoutOrdenTrabajosInput, Prisma.epsUpdateWithoutOrdenTrabajosInput>, Prisma.epsUncheckedUpdateWithoutOrdenTrabajosInput>;
};
export type epsCreateNestedOneWithoutIndicadorsInput = {
    create?: Prisma.XOR<Prisma.epsCreateWithoutIndicadorsInput, Prisma.epsUncheckedCreateWithoutIndicadorsInput>;
    connectOrCreate?: Prisma.epsCreateOrConnectWithoutIndicadorsInput;
    connect?: Prisma.epsWhereUniqueInput;
};
export type epsUpdateOneWithoutIndicadorsNestedInput = {
    create?: Prisma.XOR<Prisma.epsCreateWithoutIndicadorsInput, Prisma.epsUncheckedCreateWithoutIndicadorsInput>;
    connectOrCreate?: Prisma.epsCreateOrConnectWithoutIndicadorsInput;
    upsert?: Prisma.epsUpsertWithoutIndicadorsInput;
    disconnect?: Prisma.epsWhereInput | boolean;
    delete?: Prisma.epsWhereInput | boolean;
    connect?: Prisma.epsWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.epsUpdateToOneWithWhereWithoutIndicadorsInput, Prisma.epsUpdateWithoutIndicadorsInput>, Prisma.epsUncheckedUpdateWithoutIndicadorsInput>;
};
export type epsCreateNestedOneWithoutUsuariosInput = {
    create?: Prisma.XOR<Prisma.epsCreateWithoutUsuariosInput, Prisma.epsUncheckedCreateWithoutUsuariosInput>;
    connectOrCreate?: Prisma.epsCreateOrConnectWithoutUsuariosInput;
    connect?: Prisma.epsWhereUniqueInput;
};
export type epsUpdateOneWithoutUsuariosNestedInput = {
    create?: Prisma.XOR<Prisma.epsCreateWithoutUsuariosInput, Prisma.epsUncheckedCreateWithoutUsuariosInput>;
    connectOrCreate?: Prisma.epsCreateOrConnectWithoutUsuariosInput;
    upsert?: Prisma.epsUpsertWithoutUsuariosInput;
    disconnect?: Prisma.epsWhereInput | boolean;
    delete?: Prisma.epsWhereInput | boolean;
    connect?: Prisma.epsWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.epsUpdateToOneWithWhereWithoutUsuariosInput, Prisma.epsUpdateWithoutUsuariosInput>, Prisma.epsUncheckedUpdateWithoutUsuariosInput>;
};
export type epsCreateNestedOneWithoutFichasInput = {
    create?: Prisma.XOR<Prisma.epsCreateWithoutFichasInput, Prisma.epsUncheckedCreateWithoutFichasInput>;
    connectOrCreate?: Prisma.epsCreateOrConnectWithoutFichasInput;
    connect?: Prisma.epsWhereUniqueInput;
};
export type epsUpdateOneWithoutFichasNestedInput = {
    create?: Prisma.XOR<Prisma.epsCreateWithoutFichasInput, Prisma.epsUncheckedCreateWithoutFichasInput>;
    connectOrCreate?: Prisma.epsCreateOrConnectWithoutFichasInput;
    upsert?: Prisma.epsUpsertWithoutFichasInput;
    disconnect?: Prisma.epsWhereInput | boolean;
    delete?: Prisma.epsWhereInput | boolean;
    connect?: Prisma.epsWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.epsUpdateToOneWithWhereWithoutFichasInput, Prisma.epsUpdateWithoutFichasInput>, Prisma.epsUncheckedUpdateWithoutFichasInput>;
};
export type epsCreateNestedOneWithoutTipoPrediosInput = {
    create?: Prisma.XOR<Prisma.epsCreateWithoutTipoPrediosInput, Prisma.epsUncheckedCreateWithoutTipoPrediosInput>;
    connectOrCreate?: Prisma.epsCreateOrConnectWithoutTipoPrediosInput;
    connect?: Prisma.epsWhereUniqueInput;
};
export type epsUpdateOneWithoutTipoPrediosNestedInput = {
    create?: Prisma.XOR<Prisma.epsCreateWithoutTipoPrediosInput, Prisma.epsUncheckedCreateWithoutTipoPrediosInput>;
    connectOrCreate?: Prisma.epsCreateOrConnectWithoutTipoPrediosInput;
    upsert?: Prisma.epsUpsertWithoutTipoPrediosInput;
    disconnect?: Prisma.epsWhereInput | boolean;
    delete?: Prisma.epsWhereInput | boolean;
    connect?: Prisma.epsWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.epsUpdateToOneWithWhereWithoutTipoPrediosInput, Prisma.epsUpdateWithoutTipoPrediosInput>, Prisma.epsUncheckedUpdateWithoutTipoPrediosInput>;
};
export type epsCreateNestedOneWithoutActividadDelPrediosInput = {
    create?: Prisma.XOR<Prisma.epsCreateWithoutActividadDelPrediosInput, Prisma.epsUncheckedCreateWithoutActividadDelPrediosInput>;
    connectOrCreate?: Prisma.epsCreateOrConnectWithoutActividadDelPrediosInput;
    connect?: Prisma.epsWhereUniqueInput;
};
export type epsUpdateOneWithoutActividadDelPrediosNestedInput = {
    create?: Prisma.XOR<Prisma.epsCreateWithoutActividadDelPrediosInput, Prisma.epsUncheckedCreateWithoutActividadDelPrediosInput>;
    connectOrCreate?: Prisma.epsCreateOrConnectWithoutActividadDelPrediosInput;
    upsert?: Prisma.epsUpsertWithoutActividadDelPrediosInput;
    disconnect?: Prisma.epsWhereInput | boolean;
    delete?: Prisma.epsWhereInput | boolean;
    connect?: Prisma.epsWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.epsUpdateToOneWithWhereWithoutActividadDelPrediosInput, Prisma.epsUpdateWithoutActividadDelPrediosInput>, Prisma.epsUncheckedUpdateWithoutActividadDelPrediosInput>;
};
export type epsCreateNestedOneWithoutGeoreferenciaPrediosInput = {
    create?: Prisma.XOR<Prisma.epsCreateWithoutGeoreferenciaPrediosInput, Prisma.epsUncheckedCreateWithoutGeoreferenciaPrediosInput>;
    connectOrCreate?: Prisma.epsCreateOrConnectWithoutGeoreferenciaPrediosInput;
    connect?: Prisma.epsWhereUniqueInput;
};
export type epsUpdateOneWithoutGeoreferenciaPrediosNestedInput = {
    create?: Prisma.XOR<Prisma.epsCreateWithoutGeoreferenciaPrediosInput, Prisma.epsUncheckedCreateWithoutGeoreferenciaPrediosInput>;
    connectOrCreate?: Prisma.epsCreateOrConnectWithoutGeoreferenciaPrediosInput;
    upsert?: Prisma.epsUpsertWithoutGeoreferenciaPrediosInput;
    disconnect?: Prisma.epsWhereInput | boolean;
    delete?: Prisma.epsWhereInput | boolean;
    connect?: Prisma.epsWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.epsUpdateToOneWithWhereWithoutGeoreferenciaPrediosInput, Prisma.epsUpdateWithoutGeoreferenciaPrediosInput>, Prisma.epsUncheckedUpdateWithoutGeoreferenciaPrediosInput>;
};
export type epsCreateNestedOneWithoutCondicionDelPrediosInput = {
    create?: Prisma.XOR<Prisma.epsCreateWithoutCondicionDelPrediosInput, Prisma.epsUncheckedCreateWithoutCondicionDelPrediosInput>;
    connectOrCreate?: Prisma.epsCreateOrConnectWithoutCondicionDelPrediosInput;
    connect?: Prisma.epsWhereUniqueInput;
};
export type epsUpdateOneWithoutCondicionDelPrediosNestedInput = {
    create?: Prisma.XOR<Prisma.epsCreateWithoutCondicionDelPrediosInput, Prisma.epsUncheckedCreateWithoutCondicionDelPrediosInput>;
    connectOrCreate?: Prisma.epsCreateOrConnectWithoutCondicionDelPrediosInput;
    upsert?: Prisma.epsUpsertWithoutCondicionDelPrediosInput;
    disconnect?: Prisma.epsWhereInput | boolean;
    delete?: Prisma.epsWhereInput | boolean;
    connect?: Prisma.epsWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.epsUpdateToOneWithWhereWithoutCondicionDelPrediosInput, Prisma.epsUpdateWithoutCondicionDelPrediosInput>, Prisma.epsUncheckedUpdateWithoutCondicionDelPrediosInput>;
};
export type epsCreateNestedOneWithoutMedidorPrediosInput = {
    create?: Prisma.XOR<Prisma.epsCreateWithoutMedidorPrediosInput, Prisma.epsUncheckedCreateWithoutMedidorPrediosInput>;
    connectOrCreate?: Prisma.epsCreateOrConnectWithoutMedidorPrediosInput;
    connect?: Prisma.epsWhereUniqueInput;
};
export type epsUpdateOneWithoutMedidorPrediosNestedInput = {
    create?: Prisma.XOR<Prisma.epsCreateWithoutMedidorPrediosInput, Prisma.epsUncheckedCreateWithoutMedidorPrediosInput>;
    connectOrCreate?: Prisma.epsCreateOrConnectWithoutMedidorPrediosInput;
    upsert?: Prisma.epsUpsertWithoutMedidorPrediosInput;
    disconnect?: Prisma.epsWhereInput | boolean;
    delete?: Prisma.epsWhereInput | boolean;
    connect?: Prisma.epsWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.epsUpdateToOneWithWhereWithoutMedidorPrediosInput, Prisma.epsUpdateWithoutMedidorPrediosInput>, Prisma.epsUncheckedUpdateWithoutMedidorPrediosInput>;
};
export type epsCreateNestedOneWithoutUbicacionConexionsInput = {
    create?: Prisma.XOR<Prisma.epsCreateWithoutUbicacionConexionsInput, Prisma.epsUncheckedCreateWithoutUbicacionConexionsInput>;
    connectOrCreate?: Prisma.epsCreateOrConnectWithoutUbicacionConexionsInput;
    connect?: Prisma.epsWhereUniqueInput;
};
export type epsUpdateOneWithoutUbicacionConexionsNestedInput = {
    create?: Prisma.XOR<Prisma.epsCreateWithoutUbicacionConexionsInput, Prisma.epsUncheckedCreateWithoutUbicacionConexionsInput>;
    connectOrCreate?: Prisma.epsCreateOrConnectWithoutUbicacionConexionsInput;
    upsert?: Prisma.epsUpsertWithoutUbicacionConexionsInput;
    disconnect?: Prisma.epsWhereInput | boolean;
    delete?: Prisma.epsWhereInput | boolean;
    connect?: Prisma.epsWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.epsUpdateToOneWithWhereWithoutUbicacionConexionsInput, Prisma.epsUpdateWithoutUbicacionConexionsInput>, Prisma.epsUncheckedUpdateWithoutUbicacionConexionsInput>;
};
export type epsCreateNestedOneWithoutGeoreferenciaConexionsInput = {
    create?: Prisma.XOR<Prisma.epsCreateWithoutGeoreferenciaConexionsInput, Prisma.epsUncheckedCreateWithoutGeoreferenciaConexionsInput>;
    connectOrCreate?: Prisma.epsCreateOrConnectWithoutGeoreferenciaConexionsInput;
    connect?: Prisma.epsWhereUniqueInput;
};
export type epsUpdateOneWithoutGeoreferenciaConexionsNestedInput = {
    create?: Prisma.XOR<Prisma.epsCreateWithoutGeoreferenciaConexionsInput, Prisma.epsUncheckedCreateWithoutGeoreferenciaConexionsInput>;
    connectOrCreate?: Prisma.epsCreateOrConnectWithoutGeoreferenciaConexionsInput;
    upsert?: Prisma.epsUpsertWithoutGeoreferenciaConexionsInput;
    disconnect?: Prisma.epsWhereInput | boolean;
    delete?: Prisma.epsWhereInput | boolean;
    connect?: Prisma.epsWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.epsUpdateToOneWithWhereWithoutGeoreferenciaConexionsInput, Prisma.epsUpdateWithoutGeoreferenciaConexionsInput>, Prisma.epsUncheckedUpdateWithoutGeoreferenciaConexionsInput>;
};
export type epsCreateNestedOneWithoutSituacionConexionsInput = {
    create?: Prisma.XOR<Prisma.epsCreateWithoutSituacionConexionsInput, Prisma.epsUncheckedCreateWithoutSituacionConexionsInput>;
    connectOrCreate?: Prisma.epsCreateOrConnectWithoutSituacionConexionsInput;
    connect?: Prisma.epsWhereUniqueInput;
};
export type epsUpdateOneWithoutSituacionConexionsNestedInput = {
    create?: Prisma.XOR<Prisma.epsCreateWithoutSituacionConexionsInput, Prisma.epsUncheckedCreateWithoutSituacionConexionsInput>;
    connectOrCreate?: Prisma.epsCreateOrConnectWithoutSituacionConexionsInput;
    upsert?: Prisma.epsUpsertWithoutSituacionConexionsInput;
    disconnect?: Prisma.epsWhereInput | boolean;
    delete?: Prisma.epsWhereInput | boolean;
    connect?: Prisma.epsWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.epsUpdateToOneWithWhereWithoutSituacionConexionsInput, Prisma.epsUpdateWithoutSituacionConexionsInput>, Prisma.epsUncheckedUpdateWithoutSituacionConexionsInput>;
};
export type epsCreateNestedOneWithoutEstadoCajasInput = {
    create?: Prisma.XOR<Prisma.epsCreateWithoutEstadoCajasInput, Prisma.epsUncheckedCreateWithoutEstadoCajasInput>;
    connectOrCreate?: Prisma.epsCreateOrConnectWithoutEstadoCajasInput;
    connect?: Prisma.epsWhereUniqueInput;
};
export type epsUpdateOneWithoutEstadoCajasNestedInput = {
    create?: Prisma.XOR<Prisma.epsCreateWithoutEstadoCajasInput, Prisma.epsUncheckedCreateWithoutEstadoCajasInput>;
    connectOrCreate?: Prisma.epsCreateOrConnectWithoutEstadoCajasInput;
    upsert?: Prisma.epsUpsertWithoutEstadoCajasInput;
    disconnect?: Prisma.epsWhereInput | boolean;
    delete?: Prisma.epsWhereInput | boolean;
    connect?: Prisma.epsWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.epsUpdateToOneWithWhereWithoutEstadoCajasInput, Prisma.epsUpdateWithoutEstadoCajasInput>, Prisma.epsUncheckedUpdateWithoutEstadoCajasInput>;
};
export type epsCreateNestedOneWithoutLugarConexionsInput = {
    create?: Prisma.XOR<Prisma.epsCreateWithoutLugarConexionsInput, Prisma.epsUncheckedCreateWithoutLugarConexionsInput>;
    connectOrCreate?: Prisma.epsCreateOrConnectWithoutLugarConexionsInput;
    connect?: Prisma.epsWhereUniqueInput;
};
export type epsUpdateOneWithoutLugarConexionsNestedInput = {
    create?: Prisma.XOR<Prisma.epsCreateWithoutLugarConexionsInput, Prisma.epsUncheckedCreateWithoutLugarConexionsInput>;
    connectOrCreate?: Prisma.epsCreateOrConnectWithoutLugarConexionsInput;
    upsert?: Prisma.epsUpsertWithoutLugarConexionsInput;
    disconnect?: Prisma.epsWhereInput | boolean;
    delete?: Prisma.epsWhereInput | boolean;
    connect?: Prisma.epsWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.epsUpdateToOneWithWhereWithoutLugarConexionsInput, Prisma.epsUpdateWithoutLugarConexionsInput>, Prisma.epsUncheckedUpdateWithoutLugarConexionsInput>;
};
export type epsCreateNestedOneWithoutDatosConexionImpedimentosInput = {
    create?: Prisma.XOR<Prisma.epsCreateWithoutDatosConexionImpedimentosInput, Prisma.epsUncheckedCreateWithoutDatosConexionImpedimentosInput>;
    connectOrCreate?: Prisma.epsCreateOrConnectWithoutDatosConexionImpedimentosInput;
    connect?: Prisma.epsWhereUniqueInput;
};
export type epsUpdateOneWithoutDatosConexionImpedimentosNestedInput = {
    create?: Prisma.XOR<Prisma.epsCreateWithoutDatosConexionImpedimentosInput, Prisma.epsUncheckedCreateWithoutDatosConexionImpedimentosInput>;
    connectOrCreate?: Prisma.epsCreateOrConnectWithoutDatosConexionImpedimentosInput;
    upsert?: Prisma.epsUpsertWithoutDatosConexionImpedimentosInput;
    disconnect?: Prisma.epsWhereInput | boolean;
    delete?: Prisma.epsWhereInput | boolean;
    connect?: Prisma.epsWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.epsUpdateToOneWithWhereWithoutDatosConexionImpedimentosInput, Prisma.epsUpdateWithoutDatosConexionImpedimentosInput>, Prisma.epsUncheckedUpdateWithoutDatosConexionImpedimentosInput>;
};
export type epsCreateNestedOneWithoutConexionAguaPrediosInput = {
    create?: Prisma.XOR<Prisma.epsCreateWithoutConexionAguaPrediosInput, Prisma.epsUncheckedCreateWithoutConexionAguaPrediosInput>;
    connectOrCreate?: Prisma.epsCreateOrConnectWithoutConexionAguaPrediosInput;
    connect?: Prisma.epsWhereUniqueInput;
};
export type epsUpdateOneWithoutConexionAguaPrediosNestedInput = {
    create?: Prisma.XOR<Prisma.epsCreateWithoutConexionAguaPrediosInput, Prisma.epsUncheckedCreateWithoutConexionAguaPrediosInput>;
    connectOrCreate?: Prisma.epsCreateOrConnectWithoutConexionAguaPrediosInput;
    upsert?: Prisma.epsUpsertWithoutConexionAguaPrediosInput;
    disconnect?: Prisma.epsWhereInput | boolean;
    delete?: Prisma.epsWhereInput | boolean;
    connect?: Prisma.epsWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.epsUpdateToOneWithWhereWithoutConexionAguaPrediosInput, Prisma.epsUpdateWithoutConexionAguaPrediosInput>, Prisma.epsUncheckedUpdateWithoutConexionAguaPrediosInput>;
};
export type epsCreateNestedOneWithoutEstadoCajaDesaguesInput = {
    create?: Prisma.XOR<Prisma.epsCreateWithoutEstadoCajaDesaguesInput, Prisma.epsUncheckedCreateWithoutEstadoCajaDesaguesInput>;
    connectOrCreate?: Prisma.epsCreateOrConnectWithoutEstadoCajaDesaguesInput;
    connect?: Prisma.epsWhereUniqueInput;
};
export type epsUpdateOneWithoutEstadoCajaDesaguesNestedInput = {
    create?: Prisma.XOR<Prisma.epsCreateWithoutEstadoCajaDesaguesInput, Prisma.epsUncheckedCreateWithoutEstadoCajaDesaguesInput>;
    connectOrCreate?: Prisma.epsCreateOrConnectWithoutEstadoCajaDesaguesInput;
    upsert?: Prisma.epsUpsertWithoutEstadoCajaDesaguesInput;
    disconnect?: Prisma.epsWhereInput | boolean;
    delete?: Prisma.epsWhereInput | boolean;
    connect?: Prisma.epsWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.epsUpdateToOneWithWhereWithoutEstadoCajaDesaguesInput, Prisma.epsUpdateWithoutEstadoCajaDesaguesInput>, Prisma.epsUncheckedUpdateWithoutEstadoCajaDesaguesInput>;
};
export type epsCreateNestedOneWithoutUbicacionConexionDesaguesInput = {
    create?: Prisma.XOR<Prisma.epsCreateWithoutUbicacionConexionDesaguesInput, Prisma.epsUncheckedCreateWithoutUbicacionConexionDesaguesInput>;
    connectOrCreate?: Prisma.epsCreateOrConnectWithoutUbicacionConexionDesaguesInput;
    connect?: Prisma.epsWhereUniqueInput;
};
export type epsUpdateOneWithoutUbicacionConexionDesaguesNestedInput = {
    create?: Prisma.XOR<Prisma.epsCreateWithoutUbicacionConexionDesaguesInput, Prisma.epsUncheckedCreateWithoutUbicacionConexionDesaguesInput>;
    connectOrCreate?: Prisma.epsCreateOrConnectWithoutUbicacionConexionDesaguesInput;
    upsert?: Prisma.epsUpsertWithoutUbicacionConexionDesaguesInput;
    disconnect?: Prisma.epsWhereInput | boolean;
    delete?: Prisma.epsWhereInput | boolean;
    connect?: Prisma.epsWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.epsUpdateToOneWithWhereWithoutUbicacionConexionDesaguesInput, Prisma.epsUpdateWithoutUbicacionConexionDesaguesInput>, Prisma.epsUncheckedUpdateWithoutUbicacionConexionDesaguesInput>;
};
export type epsCreateNestedOneWithoutGeorreferenciaDesaguesInput = {
    create?: Prisma.XOR<Prisma.epsCreateWithoutGeorreferenciaDesaguesInput, Prisma.epsUncheckedCreateWithoutGeorreferenciaDesaguesInput>;
    connectOrCreate?: Prisma.epsCreateOrConnectWithoutGeorreferenciaDesaguesInput;
    connect?: Prisma.epsWhereUniqueInput;
};
export type epsUpdateOneWithoutGeorreferenciaDesaguesNestedInput = {
    create?: Prisma.XOR<Prisma.epsCreateWithoutGeorreferenciaDesaguesInput, Prisma.epsUncheckedCreateWithoutGeorreferenciaDesaguesInput>;
    connectOrCreate?: Prisma.epsCreateOrConnectWithoutGeorreferenciaDesaguesInput;
    upsert?: Prisma.epsUpsertWithoutGeorreferenciaDesaguesInput;
    disconnect?: Prisma.epsWhereInput | boolean;
    delete?: Prisma.epsWhereInput | boolean;
    connect?: Prisma.epsWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.epsUpdateToOneWithWhereWithoutGeorreferenciaDesaguesInput, Prisma.epsUpdateWithoutGeorreferenciaDesaguesInput>, Prisma.epsUncheckedUpdateWithoutGeorreferenciaDesaguesInput>;
};
export type epsCreateNestedOneWithoutUsoDesaguesInput = {
    create?: Prisma.XOR<Prisma.epsCreateWithoutUsoDesaguesInput, Prisma.epsUncheckedCreateWithoutUsoDesaguesInput>;
    connectOrCreate?: Prisma.epsCreateOrConnectWithoutUsoDesaguesInput;
    connect?: Prisma.epsWhereUniqueInput;
};
export type epsUpdateOneWithoutUsoDesaguesNestedInput = {
    create?: Prisma.XOR<Prisma.epsCreateWithoutUsoDesaguesInput, Prisma.epsUncheckedCreateWithoutUsoDesaguesInput>;
    connectOrCreate?: Prisma.epsCreateOrConnectWithoutUsoDesaguesInput;
    upsert?: Prisma.epsUpsertWithoutUsoDesaguesInput;
    disconnect?: Prisma.epsWhereInput | boolean;
    delete?: Prisma.epsWhereInput | boolean;
    connect?: Prisma.epsWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.epsUpdateToOneWithWhereWithoutUsoDesaguesInput, Prisma.epsUpdateWithoutUsoDesaguesInput>, Prisma.epsUncheckedUpdateWithoutUsoDesaguesInput>;
};
export type epsCreateNestedOneWithoutInspeccionDesaguesInput = {
    create?: Prisma.XOR<Prisma.epsCreateWithoutInspeccionDesaguesInput, Prisma.epsUncheckedCreateWithoutInspeccionDesaguesInput>;
    connectOrCreate?: Prisma.epsCreateOrConnectWithoutInspeccionDesaguesInput;
    connect?: Prisma.epsWhereUniqueInput;
};
export type epsUpdateOneWithoutInspeccionDesaguesNestedInput = {
    create?: Prisma.XOR<Prisma.epsCreateWithoutInspeccionDesaguesInput, Prisma.epsUncheckedCreateWithoutInspeccionDesaguesInput>;
    connectOrCreate?: Prisma.epsCreateOrConnectWithoutInspeccionDesaguesInput;
    upsert?: Prisma.epsUpsertWithoutInspeccionDesaguesInput;
    disconnect?: Prisma.epsWhereInput | boolean;
    delete?: Prisma.epsWhereInput | boolean;
    connect?: Prisma.epsWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.epsUpdateToOneWithWhereWithoutInspeccionDesaguesInput, Prisma.epsUpdateWithoutInspeccionDesaguesInput>, Prisma.epsUncheckedUpdateWithoutInspeccionDesaguesInput>;
};
export type epsCreateNestedOneWithoutVerificadosInput = {
    create?: Prisma.XOR<Prisma.epsCreateWithoutVerificadosInput, Prisma.epsUncheckedCreateWithoutVerificadosInput>;
    connectOrCreate?: Prisma.epsCreateOrConnectWithoutVerificadosInput;
    connect?: Prisma.epsWhereUniqueInput;
};
export type epsUpdateOneWithoutVerificadosNestedInput = {
    create?: Prisma.XOR<Prisma.epsCreateWithoutVerificadosInput, Prisma.epsUncheckedCreateWithoutVerificadosInput>;
    connectOrCreate?: Prisma.epsCreateOrConnectWithoutVerificadosInput;
    upsert?: Prisma.epsUpsertWithoutVerificadosInput;
    disconnect?: Prisma.epsWhereInput | boolean;
    delete?: Prisma.epsWhereInput | boolean;
    connect?: Prisma.epsWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.epsUpdateToOneWithWhereWithoutVerificadosInput, Prisma.epsUpdateWithoutVerificadosInput>, Prisma.epsUncheckedUpdateWithoutVerificadosInput>;
};
export type epsCreateWithoutPaisInput = {
    codigo_eps?: string | null;
    nombre_eps?: string | null;
    regulador_local?: string | null;
    esquema_tarifario?: string | null;
    ruc_equivalente?: string | null;
    estado?: string | null;
    region?: Prisma.regionCreateNestedOneWithoutEpsInput;
    localidades?: Prisma.localidadCreateNestedManyWithoutEpsInput;
    rutas?: Prisma.rutaCreateNestedManyWithoutEpsInput;
    suministros?: Prisma.suministroCreateNestedManyWithoutEpsInput;
    ordenTrabajos?: Prisma.orden_trabajoCreateNestedManyWithoutEpsInput;
    indicadors?: Prisma.indicadorCreateNestedManyWithoutEpsInput;
    usuarios?: Prisma.usuarioCreateNestedManyWithoutEpsInput;
    fichas?: Prisma.fichaCreateNestedManyWithoutEpsInput;
    tipoPredios?: Prisma.tipo_predioCreateNestedManyWithoutEpsInput;
    actividadDelPredios?: Prisma.actividad_del_predioCreateNestedManyWithoutEpsInput;
    georeferenciaPredios?: Prisma.georeferencia_predioCreateNestedManyWithoutEpsInput;
    condicionDelPredios?: Prisma.condicion_del_predioCreateNestedManyWithoutEpsInput;
    medidorPredios?: Prisma.medidor_predioCreateNestedManyWithoutEpsInput;
    ubicacionConexions?: Prisma.ubicacion_conexionCreateNestedManyWithoutEpsInput;
    georeferenciaConexions?: Prisma.georeferencia_conexionCreateNestedManyWithoutEpsInput;
    situacionConexions?: Prisma.situacion_conexionCreateNestedManyWithoutEpsInput;
    estadoCajas?: Prisma.estado_cajaCreateNestedManyWithoutEpsInput;
    lugarConexions?: Prisma.lugar_conexionCreateNestedManyWithoutEpsInput;
    datosConexionImpedimentos?: Prisma.datos_conexion_impedimentosCreateNestedManyWithoutEpsInput;
    conexionAguaPredios?: Prisma.conexion_agua_predioCreateNestedManyWithoutEpsInput;
    estadoCajaDesagues?: Prisma.estado_caja_desagueCreateNestedManyWithoutEpsInput;
    ubicacionConexionDesagues?: Prisma.ubicacion_conexion_desagueCreateNestedManyWithoutEpsInput;
    georreferenciaDesagues?: Prisma.georreferencia_desagueCreateNestedManyWithoutEpsInput;
    usoDesagues?: Prisma.uso_desagueCreateNestedManyWithoutEpsInput;
    inspeccionDesagues?: Prisma.inspeccion_desagueCreateNestedManyWithoutEpsInput;
    verificados?: Prisma.verificadoCreateNestedManyWithoutEpsInput;
};
export type epsUncheckedCreateWithoutPaisInput = {
    id_eps?: number;
    id_region?: number | null;
    codigo_eps?: string | null;
    nombre_eps?: string | null;
    regulador_local?: string | null;
    esquema_tarifario?: string | null;
    ruc_equivalente?: string | null;
    estado?: string | null;
    localidades?: Prisma.localidadUncheckedCreateNestedManyWithoutEpsInput;
    rutas?: Prisma.rutaUncheckedCreateNestedManyWithoutEpsInput;
    suministros?: Prisma.suministroUncheckedCreateNestedManyWithoutEpsInput;
    ordenTrabajos?: Prisma.orden_trabajoUncheckedCreateNestedManyWithoutEpsInput;
    indicadors?: Prisma.indicadorUncheckedCreateNestedManyWithoutEpsInput;
    usuarios?: Prisma.usuarioUncheckedCreateNestedManyWithoutEpsInput;
    fichas?: Prisma.fichaUncheckedCreateNestedManyWithoutEpsInput;
    tipoPredios?: Prisma.tipo_predioUncheckedCreateNestedManyWithoutEpsInput;
    actividadDelPredios?: Prisma.actividad_del_predioUncheckedCreateNestedManyWithoutEpsInput;
    georeferenciaPredios?: Prisma.georeferencia_predioUncheckedCreateNestedManyWithoutEpsInput;
    condicionDelPredios?: Prisma.condicion_del_predioUncheckedCreateNestedManyWithoutEpsInput;
    medidorPredios?: Prisma.medidor_predioUncheckedCreateNestedManyWithoutEpsInput;
    ubicacionConexions?: Prisma.ubicacion_conexionUncheckedCreateNestedManyWithoutEpsInput;
    georeferenciaConexions?: Prisma.georeferencia_conexionUncheckedCreateNestedManyWithoutEpsInput;
    situacionConexions?: Prisma.situacion_conexionUncheckedCreateNestedManyWithoutEpsInput;
    estadoCajas?: Prisma.estado_cajaUncheckedCreateNestedManyWithoutEpsInput;
    lugarConexions?: Prisma.lugar_conexionUncheckedCreateNestedManyWithoutEpsInput;
    datosConexionImpedimentos?: Prisma.datos_conexion_impedimentosUncheckedCreateNestedManyWithoutEpsInput;
    conexionAguaPredios?: Prisma.conexion_agua_predioUncheckedCreateNestedManyWithoutEpsInput;
    estadoCajaDesagues?: Prisma.estado_caja_desagueUncheckedCreateNestedManyWithoutEpsInput;
    ubicacionConexionDesagues?: Prisma.ubicacion_conexion_desagueUncheckedCreateNestedManyWithoutEpsInput;
    georreferenciaDesagues?: Prisma.georreferencia_desagueUncheckedCreateNestedManyWithoutEpsInput;
    usoDesagues?: Prisma.uso_desagueUncheckedCreateNestedManyWithoutEpsInput;
    inspeccionDesagues?: Prisma.inspeccion_desagueUncheckedCreateNestedManyWithoutEpsInput;
    verificados?: Prisma.verificadoUncheckedCreateNestedManyWithoutEpsInput;
};
export type epsCreateOrConnectWithoutPaisInput = {
    where: Prisma.epsWhereUniqueInput;
    create: Prisma.XOR<Prisma.epsCreateWithoutPaisInput, Prisma.epsUncheckedCreateWithoutPaisInput>;
};
export type epsCreateManyPaisInputEnvelope = {
    data: Prisma.epsCreateManyPaisInput | Prisma.epsCreateManyPaisInput[];
    skipDuplicates?: boolean;
};
export type epsUpsertWithWhereUniqueWithoutPaisInput = {
    where: Prisma.epsWhereUniqueInput;
    update: Prisma.XOR<Prisma.epsUpdateWithoutPaisInput, Prisma.epsUncheckedUpdateWithoutPaisInput>;
    create: Prisma.XOR<Prisma.epsCreateWithoutPaisInput, Prisma.epsUncheckedCreateWithoutPaisInput>;
};
export type epsUpdateWithWhereUniqueWithoutPaisInput = {
    where: Prisma.epsWhereUniqueInput;
    data: Prisma.XOR<Prisma.epsUpdateWithoutPaisInput, Prisma.epsUncheckedUpdateWithoutPaisInput>;
};
export type epsUpdateManyWithWhereWithoutPaisInput = {
    where: Prisma.epsScalarWhereInput;
    data: Prisma.XOR<Prisma.epsUpdateManyMutationInput, Prisma.epsUncheckedUpdateManyWithoutPaisInput>;
};
export type epsScalarWhereInput = {
    AND?: Prisma.epsScalarWhereInput | Prisma.epsScalarWhereInput[];
    OR?: Prisma.epsScalarWhereInput[];
    NOT?: Prisma.epsScalarWhereInput | Prisma.epsScalarWhereInput[];
    id_eps?: Prisma.IntFilter<"eps"> | number;
    id_pais?: Prisma.IntNullableFilter<"eps"> | number | null;
    id_region?: Prisma.IntNullableFilter<"eps"> | number | null;
    codigo_eps?: Prisma.StringNullableFilter<"eps"> | string | null;
    nombre_eps?: Prisma.StringNullableFilter<"eps"> | string | null;
    regulador_local?: Prisma.StringNullableFilter<"eps"> | string | null;
    esquema_tarifario?: Prisma.StringNullableFilter<"eps"> | string | null;
    ruc_equivalente?: Prisma.StringNullableFilter<"eps"> | string | null;
    estado?: Prisma.StringNullableFilter<"eps"> | string | null;
};
export type epsCreateWithoutRegionInput = {
    codigo_eps?: string | null;
    nombre_eps?: string | null;
    regulador_local?: string | null;
    esquema_tarifario?: string | null;
    ruc_equivalente?: string | null;
    estado?: string | null;
    pais?: Prisma.paisCreateNestedOneWithoutEpsInput;
    localidades?: Prisma.localidadCreateNestedManyWithoutEpsInput;
    rutas?: Prisma.rutaCreateNestedManyWithoutEpsInput;
    suministros?: Prisma.suministroCreateNestedManyWithoutEpsInput;
    ordenTrabajos?: Prisma.orden_trabajoCreateNestedManyWithoutEpsInput;
    indicadors?: Prisma.indicadorCreateNestedManyWithoutEpsInput;
    usuarios?: Prisma.usuarioCreateNestedManyWithoutEpsInput;
    fichas?: Prisma.fichaCreateNestedManyWithoutEpsInput;
    tipoPredios?: Prisma.tipo_predioCreateNestedManyWithoutEpsInput;
    actividadDelPredios?: Prisma.actividad_del_predioCreateNestedManyWithoutEpsInput;
    georeferenciaPredios?: Prisma.georeferencia_predioCreateNestedManyWithoutEpsInput;
    condicionDelPredios?: Prisma.condicion_del_predioCreateNestedManyWithoutEpsInput;
    medidorPredios?: Prisma.medidor_predioCreateNestedManyWithoutEpsInput;
    ubicacionConexions?: Prisma.ubicacion_conexionCreateNestedManyWithoutEpsInput;
    georeferenciaConexions?: Prisma.georeferencia_conexionCreateNestedManyWithoutEpsInput;
    situacionConexions?: Prisma.situacion_conexionCreateNestedManyWithoutEpsInput;
    estadoCajas?: Prisma.estado_cajaCreateNestedManyWithoutEpsInput;
    lugarConexions?: Prisma.lugar_conexionCreateNestedManyWithoutEpsInput;
    datosConexionImpedimentos?: Prisma.datos_conexion_impedimentosCreateNestedManyWithoutEpsInput;
    conexionAguaPredios?: Prisma.conexion_agua_predioCreateNestedManyWithoutEpsInput;
    estadoCajaDesagues?: Prisma.estado_caja_desagueCreateNestedManyWithoutEpsInput;
    ubicacionConexionDesagues?: Prisma.ubicacion_conexion_desagueCreateNestedManyWithoutEpsInput;
    georreferenciaDesagues?: Prisma.georreferencia_desagueCreateNestedManyWithoutEpsInput;
    usoDesagues?: Prisma.uso_desagueCreateNestedManyWithoutEpsInput;
    inspeccionDesagues?: Prisma.inspeccion_desagueCreateNestedManyWithoutEpsInput;
    verificados?: Prisma.verificadoCreateNestedManyWithoutEpsInput;
};
export type epsUncheckedCreateWithoutRegionInput = {
    id_eps?: number;
    id_pais?: number | null;
    codigo_eps?: string | null;
    nombre_eps?: string | null;
    regulador_local?: string | null;
    esquema_tarifario?: string | null;
    ruc_equivalente?: string | null;
    estado?: string | null;
    localidades?: Prisma.localidadUncheckedCreateNestedManyWithoutEpsInput;
    rutas?: Prisma.rutaUncheckedCreateNestedManyWithoutEpsInput;
    suministros?: Prisma.suministroUncheckedCreateNestedManyWithoutEpsInput;
    ordenTrabajos?: Prisma.orden_trabajoUncheckedCreateNestedManyWithoutEpsInput;
    indicadors?: Prisma.indicadorUncheckedCreateNestedManyWithoutEpsInput;
    usuarios?: Prisma.usuarioUncheckedCreateNestedManyWithoutEpsInput;
    fichas?: Prisma.fichaUncheckedCreateNestedManyWithoutEpsInput;
    tipoPredios?: Prisma.tipo_predioUncheckedCreateNestedManyWithoutEpsInput;
    actividadDelPredios?: Prisma.actividad_del_predioUncheckedCreateNestedManyWithoutEpsInput;
    georeferenciaPredios?: Prisma.georeferencia_predioUncheckedCreateNestedManyWithoutEpsInput;
    condicionDelPredios?: Prisma.condicion_del_predioUncheckedCreateNestedManyWithoutEpsInput;
    medidorPredios?: Prisma.medidor_predioUncheckedCreateNestedManyWithoutEpsInput;
    ubicacionConexions?: Prisma.ubicacion_conexionUncheckedCreateNestedManyWithoutEpsInput;
    georeferenciaConexions?: Prisma.georeferencia_conexionUncheckedCreateNestedManyWithoutEpsInput;
    situacionConexions?: Prisma.situacion_conexionUncheckedCreateNestedManyWithoutEpsInput;
    estadoCajas?: Prisma.estado_cajaUncheckedCreateNestedManyWithoutEpsInput;
    lugarConexions?: Prisma.lugar_conexionUncheckedCreateNestedManyWithoutEpsInput;
    datosConexionImpedimentos?: Prisma.datos_conexion_impedimentosUncheckedCreateNestedManyWithoutEpsInput;
    conexionAguaPredios?: Prisma.conexion_agua_predioUncheckedCreateNestedManyWithoutEpsInput;
    estadoCajaDesagues?: Prisma.estado_caja_desagueUncheckedCreateNestedManyWithoutEpsInput;
    ubicacionConexionDesagues?: Prisma.ubicacion_conexion_desagueUncheckedCreateNestedManyWithoutEpsInput;
    georreferenciaDesagues?: Prisma.georreferencia_desagueUncheckedCreateNestedManyWithoutEpsInput;
    usoDesagues?: Prisma.uso_desagueUncheckedCreateNestedManyWithoutEpsInput;
    inspeccionDesagues?: Prisma.inspeccion_desagueUncheckedCreateNestedManyWithoutEpsInput;
    verificados?: Prisma.verificadoUncheckedCreateNestedManyWithoutEpsInput;
};
export type epsCreateOrConnectWithoutRegionInput = {
    where: Prisma.epsWhereUniqueInput;
    create: Prisma.XOR<Prisma.epsCreateWithoutRegionInput, Prisma.epsUncheckedCreateWithoutRegionInput>;
};
export type epsCreateManyRegionInputEnvelope = {
    data: Prisma.epsCreateManyRegionInput | Prisma.epsCreateManyRegionInput[];
    skipDuplicates?: boolean;
};
export type epsUpsertWithWhereUniqueWithoutRegionInput = {
    where: Prisma.epsWhereUniqueInput;
    update: Prisma.XOR<Prisma.epsUpdateWithoutRegionInput, Prisma.epsUncheckedUpdateWithoutRegionInput>;
    create: Prisma.XOR<Prisma.epsCreateWithoutRegionInput, Prisma.epsUncheckedCreateWithoutRegionInput>;
};
export type epsUpdateWithWhereUniqueWithoutRegionInput = {
    where: Prisma.epsWhereUniqueInput;
    data: Prisma.XOR<Prisma.epsUpdateWithoutRegionInput, Prisma.epsUncheckedUpdateWithoutRegionInput>;
};
export type epsUpdateManyWithWhereWithoutRegionInput = {
    where: Prisma.epsScalarWhereInput;
    data: Prisma.XOR<Prisma.epsUpdateManyMutationInput, Prisma.epsUncheckedUpdateManyWithoutRegionInput>;
};
export type epsCreateWithoutLocalidadesInput = {
    codigo_eps?: string | null;
    nombre_eps?: string | null;
    regulador_local?: string | null;
    esquema_tarifario?: string | null;
    ruc_equivalente?: string | null;
    estado?: string | null;
    pais?: Prisma.paisCreateNestedOneWithoutEpsInput;
    region?: Prisma.regionCreateNestedOneWithoutEpsInput;
    rutas?: Prisma.rutaCreateNestedManyWithoutEpsInput;
    suministros?: Prisma.suministroCreateNestedManyWithoutEpsInput;
    ordenTrabajos?: Prisma.orden_trabajoCreateNestedManyWithoutEpsInput;
    indicadors?: Prisma.indicadorCreateNestedManyWithoutEpsInput;
    usuarios?: Prisma.usuarioCreateNestedManyWithoutEpsInput;
    fichas?: Prisma.fichaCreateNestedManyWithoutEpsInput;
    tipoPredios?: Prisma.tipo_predioCreateNestedManyWithoutEpsInput;
    actividadDelPredios?: Prisma.actividad_del_predioCreateNestedManyWithoutEpsInput;
    georeferenciaPredios?: Prisma.georeferencia_predioCreateNestedManyWithoutEpsInput;
    condicionDelPredios?: Prisma.condicion_del_predioCreateNestedManyWithoutEpsInput;
    medidorPredios?: Prisma.medidor_predioCreateNestedManyWithoutEpsInput;
    ubicacionConexions?: Prisma.ubicacion_conexionCreateNestedManyWithoutEpsInput;
    georeferenciaConexions?: Prisma.georeferencia_conexionCreateNestedManyWithoutEpsInput;
    situacionConexions?: Prisma.situacion_conexionCreateNestedManyWithoutEpsInput;
    estadoCajas?: Prisma.estado_cajaCreateNestedManyWithoutEpsInput;
    lugarConexions?: Prisma.lugar_conexionCreateNestedManyWithoutEpsInput;
    datosConexionImpedimentos?: Prisma.datos_conexion_impedimentosCreateNestedManyWithoutEpsInput;
    conexionAguaPredios?: Prisma.conexion_agua_predioCreateNestedManyWithoutEpsInput;
    estadoCajaDesagues?: Prisma.estado_caja_desagueCreateNestedManyWithoutEpsInput;
    ubicacionConexionDesagues?: Prisma.ubicacion_conexion_desagueCreateNestedManyWithoutEpsInput;
    georreferenciaDesagues?: Prisma.georreferencia_desagueCreateNestedManyWithoutEpsInput;
    usoDesagues?: Prisma.uso_desagueCreateNestedManyWithoutEpsInput;
    inspeccionDesagues?: Prisma.inspeccion_desagueCreateNestedManyWithoutEpsInput;
    verificados?: Prisma.verificadoCreateNestedManyWithoutEpsInput;
};
export type epsUncheckedCreateWithoutLocalidadesInput = {
    id_eps?: number;
    id_pais?: number | null;
    id_region?: number | null;
    codigo_eps?: string | null;
    nombre_eps?: string | null;
    regulador_local?: string | null;
    esquema_tarifario?: string | null;
    ruc_equivalente?: string | null;
    estado?: string | null;
    rutas?: Prisma.rutaUncheckedCreateNestedManyWithoutEpsInput;
    suministros?: Prisma.suministroUncheckedCreateNestedManyWithoutEpsInput;
    ordenTrabajos?: Prisma.orden_trabajoUncheckedCreateNestedManyWithoutEpsInput;
    indicadors?: Prisma.indicadorUncheckedCreateNestedManyWithoutEpsInput;
    usuarios?: Prisma.usuarioUncheckedCreateNestedManyWithoutEpsInput;
    fichas?: Prisma.fichaUncheckedCreateNestedManyWithoutEpsInput;
    tipoPredios?: Prisma.tipo_predioUncheckedCreateNestedManyWithoutEpsInput;
    actividadDelPredios?: Prisma.actividad_del_predioUncheckedCreateNestedManyWithoutEpsInput;
    georeferenciaPredios?: Prisma.georeferencia_predioUncheckedCreateNestedManyWithoutEpsInput;
    condicionDelPredios?: Prisma.condicion_del_predioUncheckedCreateNestedManyWithoutEpsInput;
    medidorPredios?: Prisma.medidor_predioUncheckedCreateNestedManyWithoutEpsInput;
    ubicacionConexions?: Prisma.ubicacion_conexionUncheckedCreateNestedManyWithoutEpsInput;
    georeferenciaConexions?: Prisma.georeferencia_conexionUncheckedCreateNestedManyWithoutEpsInput;
    situacionConexions?: Prisma.situacion_conexionUncheckedCreateNestedManyWithoutEpsInput;
    estadoCajas?: Prisma.estado_cajaUncheckedCreateNestedManyWithoutEpsInput;
    lugarConexions?: Prisma.lugar_conexionUncheckedCreateNestedManyWithoutEpsInput;
    datosConexionImpedimentos?: Prisma.datos_conexion_impedimentosUncheckedCreateNestedManyWithoutEpsInput;
    conexionAguaPredios?: Prisma.conexion_agua_predioUncheckedCreateNestedManyWithoutEpsInput;
    estadoCajaDesagues?: Prisma.estado_caja_desagueUncheckedCreateNestedManyWithoutEpsInput;
    ubicacionConexionDesagues?: Prisma.ubicacion_conexion_desagueUncheckedCreateNestedManyWithoutEpsInput;
    georreferenciaDesagues?: Prisma.georreferencia_desagueUncheckedCreateNestedManyWithoutEpsInput;
    usoDesagues?: Prisma.uso_desagueUncheckedCreateNestedManyWithoutEpsInput;
    inspeccionDesagues?: Prisma.inspeccion_desagueUncheckedCreateNestedManyWithoutEpsInput;
    verificados?: Prisma.verificadoUncheckedCreateNestedManyWithoutEpsInput;
};
export type epsCreateOrConnectWithoutLocalidadesInput = {
    where: Prisma.epsWhereUniqueInput;
    create: Prisma.XOR<Prisma.epsCreateWithoutLocalidadesInput, Prisma.epsUncheckedCreateWithoutLocalidadesInput>;
};
export type epsUpsertWithoutLocalidadesInput = {
    update: Prisma.XOR<Prisma.epsUpdateWithoutLocalidadesInput, Prisma.epsUncheckedUpdateWithoutLocalidadesInput>;
    create: Prisma.XOR<Prisma.epsCreateWithoutLocalidadesInput, Prisma.epsUncheckedCreateWithoutLocalidadesInput>;
    where?: Prisma.epsWhereInput;
};
export type epsUpdateToOneWithWhereWithoutLocalidadesInput = {
    where?: Prisma.epsWhereInput;
    data: Prisma.XOR<Prisma.epsUpdateWithoutLocalidadesInput, Prisma.epsUncheckedUpdateWithoutLocalidadesInput>;
};
export type epsUpdateWithoutLocalidadesInput = {
    codigo_eps?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nombre_eps?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    regulador_local?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    esquema_tarifario?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ruc_equivalente?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pais?: Prisma.paisUpdateOneWithoutEpsNestedInput;
    region?: Prisma.regionUpdateOneWithoutEpsNestedInput;
    rutas?: Prisma.rutaUpdateManyWithoutEpsNestedInput;
    suministros?: Prisma.suministroUpdateManyWithoutEpsNestedInput;
    ordenTrabajos?: Prisma.orden_trabajoUpdateManyWithoutEpsNestedInput;
    indicadors?: Prisma.indicadorUpdateManyWithoutEpsNestedInput;
    usuarios?: Prisma.usuarioUpdateManyWithoutEpsNestedInput;
    fichas?: Prisma.fichaUpdateManyWithoutEpsNestedInput;
    tipoPredios?: Prisma.tipo_predioUpdateManyWithoutEpsNestedInput;
    actividadDelPredios?: Prisma.actividad_del_predioUpdateManyWithoutEpsNestedInput;
    georeferenciaPredios?: Prisma.georeferencia_predioUpdateManyWithoutEpsNestedInput;
    condicionDelPredios?: Prisma.condicion_del_predioUpdateManyWithoutEpsNestedInput;
    medidorPredios?: Prisma.medidor_predioUpdateManyWithoutEpsNestedInput;
    ubicacionConexions?: Prisma.ubicacion_conexionUpdateManyWithoutEpsNestedInput;
    georeferenciaConexions?: Prisma.georeferencia_conexionUpdateManyWithoutEpsNestedInput;
    situacionConexions?: Prisma.situacion_conexionUpdateManyWithoutEpsNestedInput;
    estadoCajas?: Prisma.estado_cajaUpdateManyWithoutEpsNestedInput;
    lugarConexions?: Prisma.lugar_conexionUpdateManyWithoutEpsNestedInput;
    datosConexionImpedimentos?: Prisma.datos_conexion_impedimentosUpdateManyWithoutEpsNestedInput;
    conexionAguaPredios?: Prisma.conexion_agua_predioUpdateManyWithoutEpsNestedInput;
    estadoCajaDesagues?: Prisma.estado_caja_desagueUpdateManyWithoutEpsNestedInput;
    ubicacionConexionDesagues?: Prisma.ubicacion_conexion_desagueUpdateManyWithoutEpsNestedInput;
    georreferenciaDesagues?: Prisma.georreferencia_desagueUpdateManyWithoutEpsNestedInput;
    usoDesagues?: Prisma.uso_desagueUpdateManyWithoutEpsNestedInput;
    inspeccionDesagues?: Prisma.inspeccion_desagueUpdateManyWithoutEpsNestedInput;
    verificados?: Prisma.verificadoUpdateManyWithoutEpsNestedInput;
};
export type epsUncheckedUpdateWithoutLocalidadesInput = {
    id_eps?: Prisma.IntFieldUpdateOperationsInput | number;
    id_pais?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_region?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    codigo_eps?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nombre_eps?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    regulador_local?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    esquema_tarifario?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ruc_equivalente?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    rutas?: Prisma.rutaUncheckedUpdateManyWithoutEpsNestedInput;
    suministros?: Prisma.suministroUncheckedUpdateManyWithoutEpsNestedInput;
    ordenTrabajos?: Prisma.orden_trabajoUncheckedUpdateManyWithoutEpsNestedInput;
    indicadors?: Prisma.indicadorUncheckedUpdateManyWithoutEpsNestedInput;
    usuarios?: Prisma.usuarioUncheckedUpdateManyWithoutEpsNestedInput;
    fichas?: Prisma.fichaUncheckedUpdateManyWithoutEpsNestedInput;
    tipoPredios?: Prisma.tipo_predioUncheckedUpdateManyWithoutEpsNestedInput;
    actividadDelPredios?: Prisma.actividad_del_predioUncheckedUpdateManyWithoutEpsNestedInput;
    georeferenciaPredios?: Prisma.georeferencia_predioUncheckedUpdateManyWithoutEpsNestedInput;
    condicionDelPredios?: Prisma.condicion_del_predioUncheckedUpdateManyWithoutEpsNestedInput;
    medidorPredios?: Prisma.medidor_predioUncheckedUpdateManyWithoutEpsNestedInput;
    ubicacionConexions?: Prisma.ubicacion_conexionUncheckedUpdateManyWithoutEpsNestedInput;
    georeferenciaConexions?: Prisma.georeferencia_conexionUncheckedUpdateManyWithoutEpsNestedInput;
    situacionConexions?: Prisma.situacion_conexionUncheckedUpdateManyWithoutEpsNestedInput;
    estadoCajas?: Prisma.estado_cajaUncheckedUpdateManyWithoutEpsNestedInput;
    lugarConexions?: Prisma.lugar_conexionUncheckedUpdateManyWithoutEpsNestedInput;
    datosConexionImpedimentos?: Prisma.datos_conexion_impedimentosUncheckedUpdateManyWithoutEpsNestedInput;
    conexionAguaPredios?: Prisma.conexion_agua_predioUncheckedUpdateManyWithoutEpsNestedInput;
    estadoCajaDesagues?: Prisma.estado_caja_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    ubicacionConexionDesagues?: Prisma.ubicacion_conexion_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    georreferenciaDesagues?: Prisma.georreferencia_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    usoDesagues?: Prisma.uso_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    inspeccionDesagues?: Prisma.inspeccion_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    verificados?: Prisma.verificadoUncheckedUpdateManyWithoutEpsNestedInput;
};
export type epsCreateWithoutRutasInput = {
    codigo_eps?: string | null;
    nombre_eps?: string | null;
    regulador_local?: string | null;
    esquema_tarifario?: string | null;
    ruc_equivalente?: string | null;
    estado?: string | null;
    pais?: Prisma.paisCreateNestedOneWithoutEpsInput;
    region?: Prisma.regionCreateNestedOneWithoutEpsInput;
    localidades?: Prisma.localidadCreateNestedManyWithoutEpsInput;
    suministros?: Prisma.suministroCreateNestedManyWithoutEpsInput;
    ordenTrabajos?: Prisma.orden_trabajoCreateNestedManyWithoutEpsInput;
    indicadors?: Prisma.indicadorCreateNestedManyWithoutEpsInput;
    usuarios?: Prisma.usuarioCreateNestedManyWithoutEpsInput;
    fichas?: Prisma.fichaCreateNestedManyWithoutEpsInput;
    tipoPredios?: Prisma.tipo_predioCreateNestedManyWithoutEpsInput;
    actividadDelPredios?: Prisma.actividad_del_predioCreateNestedManyWithoutEpsInput;
    georeferenciaPredios?: Prisma.georeferencia_predioCreateNestedManyWithoutEpsInput;
    condicionDelPredios?: Prisma.condicion_del_predioCreateNestedManyWithoutEpsInput;
    medidorPredios?: Prisma.medidor_predioCreateNestedManyWithoutEpsInput;
    ubicacionConexions?: Prisma.ubicacion_conexionCreateNestedManyWithoutEpsInput;
    georeferenciaConexions?: Prisma.georeferencia_conexionCreateNestedManyWithoutEpsInput;
    situacionConexions?: Prisma.situacion_conexionCreateNestedManyWithoutEpsInput;
    estadoCajas?: Prisma.estado_cajaCreateNestedManyWithoutEpsInput;
    lugarConexions?: Prisma.lugar_conexionCreateNestedManyWithoutEpsInput;
    datosConexionImpedimentos?: Prisma.datos_conexion_impedimentosCreateNestedManyWithoutEpsInput;
    conexionAguaPredios?: Prisma.conexion_agua_predioCreateNestedManyWithoutEpsInput;
    estadoCajaDesagues?: Prisma.estado_caja_desagueCreateNestedManyWithoutEpsInput;
    ubicacionConexionDesagues?: Prisma.ubicacion_conexion_desagueCreateNestedManyWithoutEpsInput;
    georreferenciaDesagues?: Prisma.georreferencia_desagueCreateNestedManyWithoutEpsInput;
    usoDesagues?: Prisma.uso_desagueCreateNestedManyWithoutEpsInput;
    inspeccionDesagues?: Prisma.inspeccion_desagueCreateNestedManyWithoutEpsInput;
    verificados?: Prisma.verificadoCreateNestedManyWithoutEpsInput;
};
export type epsUncheckedCreateWithoutRutasInput = {
    id_eps?: number;
    id_pais?: number | null;
    id_region?: number | null;
    codigo_eps?: string | null;
    nombre_eps?: string | null;
    regulador_local?: string | null;
    esquema_tarifario?: string | null;
    ruc_equivalente?: string | null;
    estado?: string | null;
    localidades?: Prisma.localidadUncheckedCreateNestedManyWithoutEpsInput;
    suministros?: Prisma.suministroUncheckedCreateNestedManyWithoutEpsInput;
    ordenTrabajos?: Prisma.orden_trabajoUncheckedCreateNestedManyWithoutEpsInput;
    indicadors?: Prisma.indicadorUncheckedCreateNestedManyWithoutEpsInput;
    usuarios?: Prisma.usuarioUncheckedCreateNestedManyWithoutEpsInput;
    fichas?: Prisma.fichaUncheckedCreateNestedManyWithoutEpsInput;
    tipoPredios?: Prisma.tipo_predioUncheckedCreateNestedManyWithoutEpsInput;
    actividadDelPredios?: Prisma.actividad_del_predioUncheckedCreateNestedManyWithoutEpsInput;
    georeferenciaPredios?: Prisma.georeferencia_predioUncheckedCreateNestedManyWithoutEpsInput;
    condicionDelPredios?: Prisma.condicion_del_predioUncheckedCreateNestedManyWithoutEpsInput;
    medidorPredios?: Prisma.medidor_predioUncheckedCreateNestedManyWithoutEpsInput;
    ubicacionConexions?: Prisma.ubicacion_conexionUncheckedCreateNestedManyWithoutEpsInput;
    georeferenciaConexions?: Prisma.georeferencia_conexionUncheckedCreateNestedManyWithoutEpsInput;
    situacionConexions?: Prisma.situacion_conexionUncheckedCreateNestedManyWithoutEpsInput;
    estadoCajas?: Prisma.estado_cajaUncheckedCreateNestedManyWithoutEpsInput;
    lugarConexions?: Prisma.lugar_conexionUncheckedCreateNestedManyWithoutEpsInput;
    datosConexionImpedimentos?: Prisma.datos_conexion_impedimentosUncheckedCreateNestedManyWithoutEpsInput;
    conexionAguaPredios?: Prisma.conexion_agua_predioUncheckedCreateNestedManyWithoutEpsInput;
    estadoCajaDesagues?: Prisma.estado_caja_desagueUncheckedCreateNestedManyWithoutEpsInput;
    ubicacionConexionDesagues?: Prisma.ubicacion_conexion_desagueUncheckedCreateNestedManyWithoutEpsInput;
    georreferenciaDesagues?: Prisma.georreferencia_desagueUncheckedCreateNestedManyWithoutEpsInput;
    usoDesagues?: Prisma.uso_desagueUncheckedCreateNestedManyWithoutEpsInput;
    inspeccionDesagues?: Prisma.inspeccion_desagueUncheckedCreateNestedManyWithoutEpsInput;
    verificados?: Prisma.verificadoUncheckedCreateNestedManyWithoutEpsInput;
};
export type epsCreateOrConnectWithoutRutasInput = {
    where: Prisma.epsWhereUniqueInput;
    create: Prisma.XOR<Prisma.epsCreateWithoutRutasInput, Prisma.epsUncheckedCreateWithoutRutasInput>;
};
export type epsUpsertWithoutRutasInput = {
    update: Prisma.XOR<Prisma.epsUpdateWithoutRutasInput, Prisma.epsUncheckedUpdateWithoutRutasInput>;
    create: Prisma.XOR<Prisma.epsCreateWithoutRutasInput, Prisma.epsUncheckedCreateWithoutRutasInput>;
    where?: Prisma.epsWhereInput;
};
export type epsUpdateToOneWithWhereWithoutRutasInput = {
    where?: Prisma.epsWhereInput;
    data: Prisma.XOR<Prisma.epsUpdateWithoutRutasInput, Prisma.epsUncheckedUpdateWithoutRutasInput>;
};
export type epsUpdateWithoutRutasInput = {
    codigo_eps?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nombre_eps?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    regulador_local?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    esquema_tarifario?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ruc_equivalente?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pais?: Prisma.paisUpdateOneWithoutEpsNestedInput;
    region?: Prisma.regionUpdateOneWithoutEpsNestedInput;
    localidades?: Prisma.localidadUpdateManyWithoutEpsNestedInput;
    suministros?: Prisma.suministroUpdateManyWithoutEpsNestedInput;
    ordenTrabajos?: Prisma.orden_trabajoUpdateManyWithoutEpsNestedInput;
    indicadors?: Prisma.indicadorUpdateManyWithoutEpsNestedInput;
    usuarios?: Prisma.usuarioUpdateManyWithoutEpsNestedInput;
    fichas?: Prisma.fichaUpdateManyWithoutEpsNestedInput;
    tipoPredios?: Prisma.tipo_predioUpdateManyWithoutEpsNestedInput;
    actividadDelPredios?: Prisma.actividad_del_predioUpdateManyWithoutEpsNestedInput;
    georeferenciaPredios?: Prisma.georeferencia_predioUpdateManyWithoutEpsNestedInput;
    condicionDelPredios?: Prisma.condicion_del_predioUpdateManyWithoutEpsNestedInput;
    medidorPredios?: Prisma.medidor_predioUpdateManyWithoutEpsNestedInput;
    ubicacionConexions?: Prisma.ubicacion_conexionUpdateManyWithoutEpsNestedInput;
    georeferenciaConexions?: Prisma.georeferencia_conexionUpdateManyWithoutEpsNestedInput;
    situacionConexions?: Prisma.situacion_conexionUpdateManyWithoutEpsNestedInput;
    estadoCajas?: Prisma.estado_cajaUpdateManyWithoutEpsNestedInput;
    lugarConexions?: Prisma.lugar_conexionUpdateManyWithoutEpsNestedInput;
    datosConexionImpedimentos?: Prisma.datos_conexion_impedimentosUpdateManyWithoutEpsNestedInput;
    conexionAguaPredios?: Prisma.conexion_agua_predioUpdateManyWithoutEpsNestedInput;
    estadoCajaDesagues?: Prisma.estado_caja_desagueUpdateManyWithoutEpsNestedInput;
    ubicacionConexionDesagues?: Prisma.ubicacion_conexion_desagueUpdateManyWithoutEpsNestedInput;
    georreferenciaDesagues?: Prisma.georreferencia_desagueUpdateManyWithoutEpsNestedInput;
    usoDesagues?: Prisma.uso_desagueUpdateManyWithoutEpsNestedInput;
    inspeccionDesagues?: Prisma.inspeccion_desagueUpdateManyWithoutEpsNestedInput;
    verificados?: Prisma.verificadoUpdateManyWithoutEpsNestedInput;
};
export type epsUncheckedUpdateWithoutRutasInput = {
    id_eps?: Prisma.IntFieldUpdateOperationsInput | number;
    id_pais?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_region?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    codigo_eps?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nombre_eps?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    regulador_local?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    esquema_tarifario?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ruc_equivalente?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    localidades?: Prisma.localidadUncheckedUpdateManyWithoutEpsNestedInput;
    suministros?: Prisma.suministroUncheckedUpdateManyWithoutEpsNestedInput;
    ordenTrabajos?: Prisma.orden_trabajoUncheckedUpdateManyWithoutEpsNestedInput;
    indicadors?: Prisma.indicadorUncheckedUpdateManyWithoutEpsNestedInput;
    usuarios?: Prisma.usuarioUncheckedUpdateManyWithoutEpsNestedInput;
    fichas?: Prisma.fichaUncheckedUpdateManyWithoutEpsNestedInput;
    tipoPredios?: Prisma.tipo_predioUncheckedUpdateManyWithoutEpsNestedInput;
    actividadDelPredios?: Prisma.actividad_del_predioUncheckedUpdateManyWithoutEpsNestedInput;
    georeferenciaPredios?: Prisma.georeferencia_predioUncheckedUpdateManyWithoutEpsNestedInput;
    condicionDelPredios?: Prisma.condicion_del_predioUncheckedUpdateManyWithoutEpsNestedInput;
    medidorPredios?: Prisma.medidor_predioUncheckedUpdateManyWithoutEpsNestedInput;
    ubicacionConexions?: Prisma.ubicacion_conexionUncheckedUpdateManyWithoutEpsNestedInput;
    georeferenciaConexions?: Prisma.georeferencia_conexionUncheckedUpdateManyWithoutEpsNestedInput;
    situacionConexions?: Prisma.situacion_conexionUncheckedUpdateManyWithoutEpsNestedInput;
    estadoCajas?: Prisma.estado_cajaUncheckedUpdateManyWithoutEpsNestedInput;
    lugarConexions?: Prisma.lugar_conexionUncheckedUpdateManyWithoutEpsNestedInput;
    datosConexionImpedimentos?: Prisma.datos_conexion_impedimentosUncheckedUpdateManyWithoutEpsNestedInput;
    conexionAguaPredios?: Prisma.conexion_agua_predioUncheckedUpdateManyWithoutEpsNestedInput;
    estadoCajaDesagues?: Prisma.estado_caja_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    ubicacionConexionDesagues?: Prisma.ubicacion_conexion_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    georreferenciaDesagues?: Prisma.georreferencia_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    usoDesagues?: Prisma.uso_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    inspeccionDesagues?: Prisma.inspeccion_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    verificados?: Prisma.verificadoUncheckedUpdateManyWithoutEpsNestedInput;
};
export type epsCreateWithoutSuministrosInput = {
    codigo_eps?: string | null;
    nombre_eps?: string | null;
    regulador_local?: string | null;
    esquema_tarifario?: string | null;
    ruc_equivalente?: string | null;
    estado?: string | null;
    pais?: Prisma.paisCreateNestedOneWithoutEpsInput;
    region?: Prisma.regionCreateNestedOneWithoutEpsInput;
    localidades?: Prisma.localidadCreateNestedManyWithoutEpsInput;
    rutas?: Prisma.rutaCreateNestedManyWithoutEpsInput;
    ordenTrabajos?: Prisma.orden_trabajoCreateNestedManyWithoutEpsInput;
    indicadors?: Prisma.indicadorCreateNestedManyWithoutEpsInput;
    usuarios?: Prisma.usuarioCreateNestedManyWithoutEpsInput;
    fichas?: Prisma.fichaCreateNestedManyWithoutEpsInput;
    tipoPredios?: Prisma.tipo_predioCreateNestedManyWithoutEpsInput;
    actividadDelPredios?: Prisma.actividad_del_predioCreateNestedManyWithoutEpsInput;
    georeferenciaPredios?: Prisma.georeferencia_predioCreateNestedManyWithoutEpsInput;
    condicionDelPredios?: Prisma.condicion_del_predioCreateNestedManyWithoutEpsInput;
    medidorPredios?: Prisma.medidor_predioCreateNestedManyWithoutEpsInput;
    ubicacionConexions?: Prisma.ubicacion_conexionCreateNestedManyWithoutEpsInput;
    georeferenciaConexions?: Prisma.georeferencia_conexionCreateNestedManyWithoutEpsInput;
    situacionConexions?: Prisma.situacion_conexionCreateNestedManyWithoutEpsInput;
    estadoCajas?: Prisma.estado_cajaCreateNestedManyWithoutEpsInput;
    lugarConexions?: Prisma.lugar_conexionCreateNestedManyWithoutEpsInput;
    datosConexionImpedimentos?: Prisma.datos_conexion_impedimentosCreateNestedManyWithoutEpsInput;
    conexionAguaPredios?: Prisma.conexion_agua_predioCreateNestedManyWithoutEpsInput;
    estadoCajaDesagues?: Prisma.estado_caja_desagueCreateNestedManyWithoutEpsInput;
    ubicacionConexionDesagues?: Prisma.ubicacion_conexion_desagueCreateNestedManyWithoutEpsInput;
    georreferenciaDesagues?: Prisma.georreferencia_desagueCreateNestedManyWithoutEpsInput;
    usoDesagues?: Prisma.uso_desagueCreateNestedManyWithoutEpsInput;
    inspeccionDesagues?: Prisma.inspeccion_desagueCreateNestedManyWithoutEpsInput;
    verificados?: Prisma.verificadoCreateNestedManyWithoutEpsInput;
};
export type epsUncheckedCreateWithoutSuministrosInput = {
    id_eps?: number;
    id_pais?: number | null;
    id_region?: number | null;
    codigo_eps?: string | null;
    nombre_eps?: string | null;
    regulador_local?: string | null;
    esquema_tarifario?: string | null;
    ruc_equivalente?: string | null;
    estado?: string | null;
    localidades?: Prisma.localidadUncheckedCreateNestedManyWithoutEpsInput;
    rutas?: Prisma.rutaUncheckedCreateNestedManyWithoutEpsInput;
    ordenTrabajos?: Prisma.orden_trabajoUncheckedCreateNestedManyWithoutEpsInput;
    indicadors?: Prisma.indicadorUncheckedCreateNestedManyWithoutEpsInput;
    usuarios?: Prisma.usuarioUncheckedCreateNestedManyWithoutEpsInput;
    fichas?: Prisma.fichaUncheckedCreateNestedManyWithoutEpsInput;
    tipoPredios?: Prisma.tipo_predioUncheckedCreateNestedManyWithoutEpsInput;
    actividadDelPredios?: Prisma.actividad_del_predioUncheckedCreateNestedManyWithoutEpsInput;
    georeferenciaPredios?: Prisma.georeferencia_predioUncheckedCreateNestedManyWithoutEpsInput;
    condicionDelPredios?: Prisma.condicion_del_predioUncheckedCreateNestedManyWithoutEpsInput;
    medidorPredios?: Prisma.medidor_predioUncheckedCreateNestedManyWithoutEpsInput;
    ubicacionConexions?: Prisma.ubicacion_conexionUncheckedCreateNestedManyWithoutEpsInput;
    georeferenciaConexions?: Prisma.georeferencia_conexionUncheckedCreateNestedManyWithoutEpsInput;
    situacionConexions?: Prisma.situacion_conexionUncheckedCreateNestedManyWithoutEpsInput;
    estadoCajas?: Prisma.estado_cajaUncheckedCreateNestedManyWithoutEpsInput;
    lugarConexions?: Prisma.lugar_conexionUncheckedCreateNestedManyWithoutEpsInput;
    datosConexionImpedimentos?: Prisma.datos_conexion_impedimentosUncheckedCreateNestedManyWithoutEpsInput;
    conexionAguaPredios?: Prisma.conexion_agua_predioUncheckedCreateNestedManyWithoutEpsInput;
    estadoCajaDesagues?: Prisma.estado_caja_desagueUncheckedCreateNestedManyWithoutEpsInput;
    ubicacionConexionDesagues?: Prisma.ubicacion_conexion_desagueUncheckedCreateNestedManyWithoutEpsInput;
    georreferenciaDesagues?: Prisma.georreferencia_desagueUncheckedCreateNestedManyWithoutEpsInput;
    usoDesagues?: Prisma.uso_desagueUncheckedCreateNestedManyWithoutEpsInput;
    inspeccionDesagues?: Prisma.inspeccion_desagueUncheckedCreateNestedManyWithoutEpsInput;
    verificados?: Prisma.verificadoUncheckedCreateNestedManyWithoutEpsInput;
};
export type epsCreateOrConnectWithoutSuministrosInput = {
    where: Prisma.epsWhereUniqueInput;
    create: Prisma.XOR<Prisma.epsCreateWithoutSuministrosInput, Prisma.epsUncheckedCreateWithoutSuministrosInput>;
};
export type epsUpsertWithoutSuministrosInput = {
    update: Prisma.XOR<Prisma.epsUpdateWithoutSuministrosInput, Prisma.epsUncheckedUpdateWithoutSuministrosInput>;
    create: Prisma.XOR<Prisma.epsCreateWithoutSuministrosInput, Prisma.epsUncheckedCreateWithoutSuministrosInput>;
    where?: Prisma.epsWhereInput;
};
export type epsUpdateToOneWithWhereWithoutSuministrosInput = {
    where?: Prisma.epsWhereInput;
    data: Prisma.XOR<Prisma.epsUpdateWithoutSuministrosInput, Prisma.epsUncheckedUpdateWithoutSuministrosInput>;
};
export type epsUpdateWithoutSuministrosInput = {
    codigo_eps?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nombre_eps?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    regulador_local?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    esquema_tarifario?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ruc_equivalente?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pais?: Prisma.paisUpdateOneWithoutEpsNestedInput;
    region?: Prisma.regionUpdateOneWithoutEpsNestedInput;
    localidades?: Prisma.localidadUpdateManyWithoutEpsNestedInput;
    rutas?: Prisma.rutaUpdateManyWithoutEpsNestedInput;
    ordenTrabajos?: Prisma.orden_trabajoUpdateManyWithoutEpsNestedInput;
    indicadors?: Prisma.indicadorUpdateManyWithoutEpsNestedInput;
    usuarios?: Prisma.usuarioUpdateManyWithoutEpsNestedInput;
    fichas?: Prisma.fichaUpdateManyWithoutEpsNestedInput;
    tipoPredios?: Prisma.tipo_predioUpdateManyWithoutEpsNestedInput;
    actividadDelPredios?: Prisma.actividad_del_predioUpdateManyWithoutEpsNestedInput;
    georeferenciaPredios?: Prisma.georeferencia_predioUpdateManyWithoutEpsNestedInput;
    condicionDelPredios?: Prisma.condicion_del_predioUpdateManyWithoutEpsNestedInput;
    medidorPredios?: Prisma.medidor_predioUpdateManyWithoutEpsNestedInput;
    ubicacionConexions?: Prisma.ubicacion_conexionUpdateManyWithoutEpsNestedInput;
    georeferenciaConexions?: Prisma.georeferencia_conexionUpdateManyWithoutEpsNestedInput;
    situacionConexions?: Prisma.situacion_conexionUpdateManyWithoutEpsNestedInput;
    estadoCajas?: Prisma.estado_cajaUpdateManyWithoutEpsNestedInput;
    lugarConexions?: Prisma.lugar_conexionUpdateManyWithoutEpsNestedInput;
    datosConexionImpedimentos?: Prisma.datos_conexion_impedimentosUpdateManyWithoutEpsNestedInput;
    conexionAguaPredios?: Prisma.conexion_agua_predioUpdateManyWithoutEpsNestedInput;
    estadoCajaDesagues?: Prisma.estado_caja_desagueUpdateManyWithoutEpsNestedInput;
    ubicacionConexionDesagues?: Prisma.ubicacion_conexion_desagueUpdateManyWithoutEpsNestedInput;
    georreferenciaDesagues?: Prisma.georreferencia_desagueUpdateManyWithoutEpsNestedInput;
    usoDesagues?: Prisma.uso_desagueUpdateManyWithoutEpsNestedInput;
    inspeccionDesagues?: Prisma.inspeccion_desagueUpdateManyWithoutEpsNestedInput;
    verificados?: Prisma.verificadoUpdateManyWithoutEpsNestedInput;
};
export type epsUncheckedUpdateWithoutSuministrosInput = {
    id_eps?: Prisma.IntFieldUpdateOperationsInput | number;
    id_pais?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_region?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    codigo_eps?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nombre_eps?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    regulador_local?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    esquema_tarifario?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ruc_equivalente?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    localidades?: Prisma.localidadUncheckedUpdateManyWithoutEpsNestedInput;
    rutas?: Prisma.rutaUncheckedUpdateManyWithoutEpsNestedInput;
    ordenTrabajos?: Prisma.orden_trabajoUncheckedUpdateManyWithoutEpsNestedInput;
    indicadors?: Prisma.indicadorUncheckedUpdateManyWithoutEpsNestedInput;
    usuarios?: Prisma.usuarioUncheckedUpdateManyWithoutEpsNestedInput;
    fichas?: Prisma.fichaUncheckedUpdateManyWithoutEpsNestedInput;
    tipoPredios?: Prisma.tipo_predioUncheckedUpdateManyWithoutEpsNestedInput;
    actividadDelPredios?: Prisma.actividad_del_predioUncheckedUpdateManyWithoutEpsNestedInput;
    georeferenciaPredios?: Prisma.georeferencia_predioUncheckedUpdateManyWithoutEpsNestedInput;
    condicionDelPredios?: Prisma.condicion_del_predioUncheckedUpdateManyWithoutEpsNestedInput;
    medidorPredios?: Prisma.medidor_predioUncheckedUpdateManyWithoutEpsNestedInput;
    ubicacionConexions?: Prisma.ubicacion_conexionUncheckedUpdateManyWithoutEpsNestedInput;
    georeferenciaConexions?: Prisma.georeferencia_conexionUncheckedUpdateManyWithoutEpsNestedInput;
    situacionConexions?: Prisma.situacion_conexionUncheckedUpdateManyWithoutEpsNestedInput;
    estadoCajas?: Prisma.estado_cajaUncheckedUpdateManyWithoutEpsNestedInput;
    lugarConexions?: Prisma.lugar_conexionUncheckedUpdateManyWithoutEpsNestedInput;
    datosConexionImpedimentos?: Prisma.datos_conexion_impedimentosUncheckedUpdateManyWithoutEpsNestedInput;
    conexionAguaPredios?: Prisma.conexion_agua_predioUncheckedUpdateManyWithoutEpsNestedInput;
    estadoCajaDesagues?: Prisma.estado_caja_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    ubicacionConexionDesagues?: Prisma.ubicacion_conexion_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    georreferenciaDesagues?: Prisma.georreferencia_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    usoDesagues?: Prisma.uso_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    inspeccionDesagues?: Prisma.inspeccion_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    verificados?: Prisma.verificadoUncheckedUpdateManyWithoutEpsNestedInput;
};
export type epsCreateWithoutOrdenTrabajosInput = {
    codigo_eps?: string | null;
    nombre_eps?: string | null;
    regulador_local?: string | null;
    esquema_tarifario?: string | null;
    ruc_equivalente?: string | null;
    estado?: string | null;
    pais?: Prisma.paisCreateNestedOneWithoutEpsInput;
    region?: Prisma.regionCreateNestedOneWithoutEpsInput;
    localidades?: Prisma.localidadCreateNestedManyWithoutEpsInput;
    rutas?: Prisma.rutaCreateNestedManyWithoutEpsInput;
    suministros?: Prisma.suministroCreateNestedManyWithoutEpsInput;
    indicadors?: Prisma.indicadorCreateNestedManyWithoutEpsInput;
    usuarios?: Prisma.usuarioCreateNestedManyWithoutEpsInput;
    fichas?: Prisma.fichaCreateNestedManyWithoutEpsInput;
    tipoPredios?: Prisma.tipo_predioCreateNestedManyWithoutEpsInput;
    actividadDelPredios?: Prisma.actividad_del_predioCreateNestedManyWithoutEpsInput;
    georeferenciaPredios?: Prisma.georeferencia_predioCreateNestedManyWithoutEpsInput;
    condicionDelPredios?: Prisma.condicion_del_predioCreateNestedManyWithoutEpsInput;
    medidorPredios?: Prisma.medidor_predioCreateNestedManyWithoutEpsInput;
    ubicacionConexions?: Prisma.ubicacion_conexionCreateNestedManyWithoutEpsInput;
    georeferenciaConexions?: Prisma.georeferencia_conexionCreateNestedManyWithoutEpsInput;
    situacionConexions?: Prisma.situacion_conexionCreateNestedManyWithoutEpsInput;
    estadoCajas?: Prisma.estado_cajaCreateNestedManyWithoutEpsInput;
    lugarConexions?: Prisma.lugar_conexionCreateNestedManyWithoutEpsInput;
    datosConexionImpedimentos?: Prisma.datos_conexion_impedimentosCreateNestedManyWithoutEpsInput;
    conexionAguaPredios?: Prisma.conexion_agua_predioCreateNestedManyWithoutEpsInput;
    estadoCajaDesagues?: Prisma.estado_caja_desagueCreateNestedManyWithoutEpsInput;
    ubicacionConexionDesagues?: Prisma.ubicacion_conexion_desagueCreateNestedManyWithoutEpsInput;
    georreferenciaDesagues?: Prisma.georreferencia_desagueCreateNestedManyWithoutEpsInput;
    usoDesagues?: Prisma.uso_desagueCreateNestedManyWithoutEpsInput;
    inspeccionDesagues?: Prisma.inspeccion_desagueCreateNestedManyWithoutEpsInput;
    verificados?: Prisma.verificadoCreateNestedManyWithoutEpsInput;
};
export type epsUncheckedCreateWithoutOrdenTrabajosInput = {
    id_eps?: number;
    id_pais?: number | null;
    id_region?: number | null;
    codigo_eps?: string | null;
    nombre_eps?: string | null;
    regulador_local?: string | null;
    esquema_tarifario?: string | null;
    ruc_equivalente?: string | null;
    estado?: string | null;
    localidades?: Prisma.localidadUncheckedCreateNestedManyWithoutEpsInput;
    rutas?: Prisma.rutaUncheckedCreateNestedManyWithoutEpsInput;
    suministros?: Prisma.suministroUncheckedCreateNestedManyWithoutEpsInput;
    indicadors?: Prisma.indicadorUncheckedCreateNestedManyWithoutEpsInput;
    usuarios?: Prisma.usuarioUncheckedCreateNestedManyWithoutEpsInput;
    fichas?: Prisma.fichaUncheckedCreateNestedManyWithoutEpsInput;
    tipoPredios?: Prisma.tipo_predioUncheckedCreateNestedManyWithoutEpsInput;
    actividadDelPredios?: Prisma.actividad_del_predioUncheckedCreateNestedManyWithoutEpsInput;
    georeferenciaPredios?: Prisma.georeferencia_predioUncheckedCreateNestedManyWithoutEpsInput;
    condicionDelPredios?: Prisma.condicion_del_predioUncheckedCreateNestedManyWithoutEpsInput;
    medidorPredios?: Prisma.medidor_predioUncheckedCreateNestedManyWithoutEpsInput;
    ubicacionConexions?: Prisma.ubicacion_conexionUncheckedCreateNestedManyWithoutEpsInput;
    georeferenciaConexions?: Prisma.georeferencia_conexionUncheckedCreateNestedManyWithoutEpsInput;
    situacionConexions?: Prisma.situacion_conexionUncheckedCreateNestedManyWithoutEpsInput;
    estadoCajas?: Prisma.estado_cajaUncheckedCreateNestedManyWithoutEpsInput;
    lugarConexions?: Prisma.lugar_conexionUncheckedCreateNestedManyWithoutEpsInput;
    datosConexionImpedimentos?: Prisma.datos_conexion_impedimentosUncheckedCreateNestedManyWithoutEpsInput;
    conexionAguaPredios?: Prisma.conexion_agua_predioUncheckedCreateNestedManyWithoutEpsInput;
    estadoCajaDesagues?: Prisma.estado_caja_desagueUncheckedCreateNestedManyWithoutEpsInput;
    ubicacionConexionDesagues?: Prisma.ubicacion_conexion_desagueUncheckedCreateNestedManyWithoutEpsInput;
    georreferenciaDesagues?: Prisma.georreferencia_desagueUncheckedCreateNestedManyWithoutEpsInput;
    usoDesagues?: Prisma.uso_desagueUncheckedCreateNestedManyWithoutEpsInput;
    inspeccionDesagues?: Prisma.inspeccion_desagueUncheckedCreateNestedManyWithoutEpsInput;
    verificados?: Prisma.verificadoUncheckedCreateNestedManyWithoutEpsInput;
};
export type epsCreateOrConnectWithoutOrdenTrabajosInput = {
    where: Prisma.epsWhereUniqueInput;
    create: Prisma.XOR<Prisma.epsCreateWithoutOrdenTrabajosInput, Prisma.epsUncheckedCreateWithoutOrdenTrabajosInput>;
};
export type epsUpsertWithoutOrdenTrabajosInput = {
    update: Prisma.XOR<Prisma.epsUpdateWithoutOrdenTrabajosInput, Prisma.epsUncheckedUpdateWithoutOrdenTrabajosInput>;
    create: Prisma.XOR<Prisma.epsCreateWithoutOrdenTrabajosInput, Prisma.epsUncheckedCreateWithoutOrdenTrabajosInput>;
    where?: Prisma.epsWhereInput;
};
export type epsUpdateToOneWithWhereWithoutOrdenTrabajosInput = {
    where?: Prisma.epsWhereInput;
    data: Prisma.XOR<Prisma.epsUpdateWithoutOrdenTrabajosInput, Prisma.epsUncheckedUpdateWithoutOrdenTrabajosInput>;
};
export type epsUpdateWithoutOrdenTrabajosInput = {
    codigo_eps?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nombre_eps?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    regulador_local?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    esquema_tarifario?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ruc_equivalente?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pais?: Prisma.paisUpdateOneWithoutEpsNestedInput;
    region?: Prisma.regionUpdateOneWithoutEpsNestedInput;
    localidades?: Prisma.localidadUpdateManyWithoutEpsNestedInput;
    rutas?: Prisma.rutaUpdateManyWithoutEpsNestedInput;
    suministros?: Prisma.suministroUpdateManyWithoutEpsNestedInput;
    indicadors?: Prisma.indicadorUpdateManyWithoutEpsNestedInput;
    usuarios?: Prisma.usuarioUpdateManyWithoutEpsNestedInput;
    fichas?: Prisma.fichaUpdateManyWithoutEpsNestedInput;
    tipoPredios?: Prisma.tipo_predioUpdateManyWithoutEpsNestedInput;
    actividadDelPredios?: Prisma.actividad_del_predioUpdateManyWithoutEpsNestedInput;
    georeferenciaPredios?: Prisma.georeferencia_predioUpdateManyWithoutEpsNestedInput;
    condicionDelPredios?: Prisma.condicion_del_predioUpdateManyWithoutEpsNestedInput;
    medidorPredios?: Prisma.medidor_predioUpdateManyWithoutEpsNestedInput;
    ubicacionConexions?: Prisma.ubicacion_conexionUpdateManyWithoutEpsNestedInput;
    georeferenciaConexions?: Prisma.georeferencia_conexionUpdateManyWithoutEpsNestedInput;
    situacionConexions?: Prisma.situacion_conexionUpdateManyWithoutEpsNestedInput;
    estadoCajas?: Prisma.estado_cajaUpdateManyWithoutEpsNestedInput;
    lugarConexions?: Prisma.lugar_conexionUpdateManyWithoutEpsNestedInput;
    datosConexionImpedimentos?: Prisma.datos_conexion_impedimentosUpdateManyWithoutEpsNestedInput;
    conexionAguaPredios?: Prisma.conexion_agua_predioUpdateManyWithoutEpsNestedInput;
    estadoCajaDesagues?: Prisma.estado_caja_desagueUpdateManyWithoutEpsNestedInput;
    ubicacionConexionDesagues?: Prisma.ubicacion_conexion_desagueUpdateManyWithoutEpsNestedInput;
    georreferenciaDesagues?: Prisma.georreferencia_desagueUpdateManyWithoutEpsNestedInput;
    usoDesagues?: Prisma.uso_desagueUpdateManyWithoutEpsNestedInput;
    inspeccionDesagues?: Prisma.inspeccion_desagueUpdateManyWithoutEpsNestedInput;
    verificados?: Prisma.verificadoUpdateManyWithoutEpsNestedInput;
};
export type epsUncheckedUpdateWithoutOrdenTrabajosInput = {
    id_eps?: Prisma.IntFieldUpdateOperationsInput | number;
    id_pais?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_region?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    codigo_eps?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nombre_eps?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    regulador_local?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    esquema_tarifario?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ruc_equivalente?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    localidades?: Prisma.localidadUncheckedUpdateManyWithoutEpsNestedInput;
    rutas?: Prisma.rutaUncheckedUpdateManyWithoutEpsNestedInput;
    suministros?: Prisma.suministroUncheckedUpdateManyWithoutEpsNestedInput;
    indicadors?: Prisma.indicadorUncheckedUpdateManyWithoutEpsNestedInput;
    usuarios?: Prisma.usuarioUncheckedUpdateManyWithoutEpsNestedInput;
    fichas?: Prisma.fichaUncheckedUpdateManyWithoutEpsNestedInput;
    tipoPredios?: Prisma.tipo_predioUncheckedUpdateManyWithoutEpsNestedInput;
    actividadDelPredios?: Prisma.actividad_del_predioUncheckedUpdateManyWithoutEpsNestedInput;
    georeferenciaPredios?: Prisma.georeferencia_predioUncheckedUpdateManyWithoutEpsNestedInput;
    condicionDelPredios?: Prisma.condicion_del_predioUncheckedUpdateManyWithoutEpsNestedInput;
    medidorPredios?: Prisma.medidor_predioUncheckedUpdateManyWithoutEpsNestedInput;
    ubicacionConexions?: Prisma.ubicacion_conexionUncheckedUpdateManyWithoutEpsNestedInput;
    georeferenciaConexions?: Prisma.georeferencia_conexionUncheckedUpdateManyWithoutEpsNestedInput;
    situacionConexions?: Prisma.situacion_conexionUncheckedUpdateManyWithoutEpsNestedInput;
    estadoCajas?: Prisma.estado_cajaUncheckedUpdateManyWithoutEpsNestedInput;
    lugarConexions?: Prisma.lugar_conexionUncheckedUpdateManyWithoutEpsNestedInput;
    datosConexionImpedimentos?: Prisma.datos_conexion_impedimentosUncheckedUpdateManyWithoutEpsNestedInput;
    conexionAguaPredios?: Prisma.conexion_agua_predioUncheckedUpdateManyWithoutEpsNestedInput;
    estadoCajaDesagues?: Prisma.estado_caja_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    ubicacionConexionDesagues?: Prisma.ubicacion_conexion_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    georreferenciaDesagues?: Prisma.georreferencia_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    usoDesagues?: Prisma.uso_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    inspeccionDesagues?: Prisma.inspeccion_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    verificados?: Prisma.verificadoUncheckedUpdateManyWithoutEpsNestedInput;
};
export type epsCreateWithoutIndicadorsInput = {
    codigo_eps?: string | null;
    nombre_eps?: string | null;
    regulador_local?: string | null;
    esquema_tarifario?: string | null;
    ruc_equivalente?: string | null;
    estado?: string | null;
    pais?: Prisma.paisCreateNestedOneWithoutEpsInput;
    region?: Prisma.regionCreateNestedOneWithoutEpsInput;
    localidades?: Prisma.localidadCreateNestedManyWithoutEpsInput;
    rutas?: Prisma.rutaCreateNestedManyWithoutEpsInput;
    suministros?: Prisma.suministroCreateNestedManyWithoutEpsInput;
    ordenTrabajos?: Prisma.orden_trabajoCreateNestedManyWithoutEpsInput;
    usuarios?: Prisma.usuarioCreateNestedManyWithoutEpsInput;
    fichas?: Prisma.fichaCreateNestedManyWithoutEpsInput;
    tipoPredios?: Prisma.tipo_predioCreateNestedManyWithoutEpsInput;
    actividadDelPredios?: Prisma.actividad_del_predioCreateNestedManyWithoutEpsInput;
    georeferenciaPredios?: Prisma.georeferencia_predioCreateNestedManyWithoutEpsInput;
    condicionDelPredios?: Prisma.condicion_del_predioCreateNestedManyWithoutEpsInput;
    medidorPredios?: Prisma.medidor_predioCreateNestedManyWithoutEpsInput;
    ubicacionConexions?: Prisma.ubicacion_conexionCreateNestedManyWithoutEpsInput;
    georeferenciaConexions?: Prisma.georeferencia_conexionCreateNestedManyWithoutEpsInput;
    situacionConexions?: Prisma.situacion_conexionCreateNestedManyWithoutEpsInput;
    estadoCajas?: Prisma.estado_cajaCreateNestedManyWithoutEpsInput;
    lugarConexions?: Prisma.lugar_conexionCreateNestedManyWithoutEpsInput;
    datosConexionImpedimentos?: Prisma.datos_conexion_impedimentosCreateNestedManyWithoutEpsInput;
    conexionAguaPredios?: Prisma.conexion_agua_predioCreateNestedManyWithoutEpsInput;
    estadoCajaDesagues?: Prisma.estado_caja_desagueCreateNestedManyWithoutEpsInput;
    ubicacionConexionDesagues?: Prisma.ubicacion_conexion_desagueCreateNestedManyWithoutEpsInput;
    georreferenciaDesagues?: Prisma.georreferencia_desagueCreateNestedManyWithoutEpsInput;
    usoDesagues?: Prisma.uso_desagueCreateNestedManyWithoutEpsInput;
    inspeccionDesagues?: Prisma.inspeccion_desagueCreateNestedManyWithoutEpsInput;
    verificados?: Prisma.verificadoCreateNestedManyWithoutEpsInput;
};
export type epsUncheckedCreateWithoutIndicadorsInput = {
    id_eps?: number;
    id_pais?: number | null;
    id_region?: number | null;
    codigo_eps?: string | null;
    nombre_eps?: string | null;
    regulador_local?: string | null;
    esquema_tarifario?: string | null;
    ruc_equivalente?: string | null;
    estado?: string | null;
    localidades?: Prisma.localidadUncheckedCreateNestedManyWithoutEpsInput;
    rutas?: Prisma.rutaUncheckedCreateNestedManyWithoutEpsInput;
    suministros?: Prisma.suministroUncheckedCreateNestedManyWithoutEpsInput;
    ordenTrabajos?: Prisma.orden_trabajoUncheckedCreateNestedManyWithoutEpsInput;
    usuarios?: Prisma.usuarioUncheckedCreateNestedManyWithoutEpsInput;
    fichas?: Prisma.fichaUncheckedCreateNestedManyWithoutEpsInput;
    tipoPredios?: Prisma.tipo_predioUncheckedCreateNestedManyWithoutEpsInput;
    actividadDelPredios?: Prisma.actividad_del_predioUncheckedCreateNestedManyWithoutEpsInput;
    georeferenciaPredios?: Prisma.georeferencia_predioUncheckedCreateNestedManyWithoutEpsInput;
    condicionDelPredios?: Prisma.condicion_del_predioUncheckedCreateNestedManyWithoutEpsInput;
    medidorPredios?: Prisma.medidor_predioUncheckedCreateNestedManyWithoutEpsInput;
    ubicacionConexions?: Prisma.ubicacion_conexionUncheckedCreateNestedManyWithoutEpsInput;
    georeferenciaConexions?: Prisma.georeferencia_conexionUncheckedCreateNestedManyWithoutEpsInput;
    situacionConexions?: Prisma.situacion_conexionUncheckedCreateNestedManyWithoutEpsInput;
    estadoCajas?: Prisma.estado_cajaUncheckedCreateNestedManyWithoutEpsInput;
    lugarConexions?: Prisma.lugar_conexionUncheckedCreateNestedManyWithoutEpsInput;
    datosConexionImpedimentos?: Prisma.datos_conexion_impedimentosUncheckedCreateNestedManyWithoutEpsInput;
    conexionAguaPredios?: Prisma.conexion_agua_predioUncheckedCreateNestedManyWithoutEpsInput;
    estadoCajaDesagues?: Prisma.estado_caja_desagueUncheckedCreateNestedManyWithoutEpsInput;
    ubicacionConexionDesagues?: Prisma.ubicacion_conexion_desagueUncheckedCreateNestedManyWithoutEpsInput;
    georreferenciaDesagues?: Prisma.georreferencia_desagueUncheckedCreateNestedManyWithoutEpsInput;
    usoDesagues?: Prisma.uso_desagueUncheckedCreateNestedManyWithoutEpsInput;
    inspeccionDesagues?: Prisma.inspeccion_desagueUncheckedCreateNestedManyWithoutEpsInput;
    verificados?: Prisma.verificadoUncheckedCreateNestedManyWithoutEpsInput;
};
export type epsCreateOrConnectWithoutIndicadorsInput = {
    where: Prisma.epsWhereUniqueInput;
    create: Prisma.XOR<Prisma.epsCreateWithoutIndicadorsInput, Prisma.epsUncheckedCreateWithoutIndicadorsInput>;
};
export type epsUpsertWithoutIndicadorsInput = {
    update: Prisma.XOR<Prisma.epsUpdateWithoutIndicadorsInput, Prisma.epsUncheckedUpdateWithoutIndicadorsInput>;
    create: Prisma.XOR<Prisma.epsCreateWithoutIndicadorsInput, Prisma.epsUncheckedCreateWithoutIndicadorsInput>;
    where?: Prisma.epsWhereInput;
};
export type epsUpdateToOneWithWhereWithoutIndicadorsInput = {
    where?: Prisma.epsWhereInput;
    data: Prisma.XOR<Prisma.epsUpdateWithoutIndicadorsInput, Prisma.epsUncheckedUpdateWithoutIndicadorsInput>;
};
export type epsUpdateWithoutIndicadorsInput = {
    codigo_eps?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nombre_eps?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    regulador_local?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    esquema_tarifario?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ruc_equivalente?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pais?: Prisma.paisUpdateOneWithoutEpsNestedInput;
    region?: Prisma.regionUpdateOneWithoutEpsNestedInput;
    localidades?: Prisma.localidadUpdateManyWithoutEpsNestedInput;
    rutas?: Prisma.rutaUpdateManyWithoutEpsNestedInput;
    suministros?: Prisma.suministroUpdateManyWithoutEpsNestedInput;
    ordenTrabajos?: Prisma.orden_trabajoUpdateManyWithoutEpsNestedInput;
    usuarios?: Prisma.usuarioUpdateManyWithoutEpsNestedInput;
    fichas?: Prisma.fichaUpdateManyWithoutEpsNestedInput;
    tipoPredios?: Prisma.tipo_predioUpdateManyWithoutEpsNestedInput;
    actividadDelPredios?: Prisma.actividad_del_predioUpdateManyWithoutEpsNestedInput;
    georeferenciaPredios?: Prisma.georeferencia_predioUpdateManyWithoutEpsNestedInput;
    condicionDelPredios?: Prisma.condicion_del_predioUpdateManyWithoutEpsNestedInput;
    medidorPredios?: Prisma.medidor_predioUpdateManyWithoutEpsNestedInput;
    ubicacionConexions?: Prisma.ubicacion_conexionUpdateManyWithoutEpsNestedInput;
    georeferenciaConexions?: Prisma.georeferencia_conexionUpdateManyWithoutEpsNestedInput;
    situacionConexions?: Prisma.situacion_conexionUpdateManyWithoutEpsNestedInput;
    estadoCajas?: Prisma.estado_cajaUpdateManyWithoutEpsNestedInput;
    lugarConexions?: Prisma.lugar_conexionUpdateManyWithoutEpsNestedInput;
    datosConexionImpedimentos?: Prisma.datos_conexion_impedimentosUpdateManyWithoutEpsNestedInput;
    conexionAguaPredios?: Prisma.conexion_agua_predioUpdateManyWithoutEpsNestedInput;
    estadoCajaDesagues?: Prisma.estado_caja_desagueUpdateManyWithoutEpsNestedInput;
    ubicacionConexionDesagues?: Prisma.ubicacion_conexion_desagueUpdateManyWithoutEpsNestedInput;
    georreferenciaDesagues?: Prisma.georreferencia_desagueUpdateManyWithoutEpsNestedInput;
    usoDesagues?: Prisma.uso_desagueUpdateManyWithoutEpsNestedInput;
    inspeccionDesagues?: Prisma.inspeccion_desagueUpdateManyWithoutEpsNestedInput;
    verificados?: Prisma.verificadoUpdateManyWithoutEpsNestedInput;
};
export type epsUncheckedUpdateWithoutIndicadorsInput = {
    id_eps?: Prisma.IntFieldUpdateOperationsInput | number;
    id_pais?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_region?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    codigo_eps?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nombre_eps?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    regulador_local?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    esquema_tarifario?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ruc_equivalente?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    localidades?: Prisma.localidadUncheckedUpdateManyWithoutEpsNestedInput;
    rutas?: Prisma.rutaUncheckedUpdateManyWithoutEpsNestedInput;
    suministros?: Prisma.suministroUncheckedUpdateManyWithoutEpsNestedInput;
    ordenTrabajos?: Prisma.orden_trabajoUncheckedUpdateManyWithoutEpsNestedInput;
    usuarios?: Prisma.usuarioUncheckedUpdateManyWithoutEpsNestedInput;
    fichas?: Prisma.fichaUncheckedUpdateManyWithoutEpsNestedInput;
    tipoPredios?: Prisma.tipo_predioUncheckedUpdateManyWithoutEpsNestedInput;
    actividadDelPredios?: Prisma.actividad_del_predioUncheckedUpdateManyWithoutEpsNestedInput;
    georeferenciaPredios?: Prisma.georeferencia_predioUncheckedUpdateManyWithoutEpsNestedInput;
    condicionDelPredios?: Prisma.condicion_del_predioUncheckedUpdateManyWithoutEpsNestedInput;
    medidorPredios?: Prisma.medidor_predioUncheckedUpdateManyWithoutEpsNestedInput;
    ubicacionConexions?: Prisma.ubicacion_conexionUncheckedUpdateManyWithoutEpsNestedInput;
    georeferenciaConexions?: Prisma.georeferencia_conexionUncheckedUpdateManyWithoutEpsNestedInput;
    situacionConexions?: Prisma.situacion_conexionUncheckedUpdateManyWithoutEpsNestedInput;
    estadoCajas?: Prisma.estado_cajaUncheckedUpdateManyWithoutEpsNestedInput;
    lugarConexions?: Prisma.lugar_conexionUncheckedUpdateManyWithoutEpsNestedInput;
    datosConexionImpedimentos?: Prisma.datos_conexion_impedimentosUncheckedUpdateManyWithoutEpsNestedInput;
    conexionAguaPredios?: Prisma.conexion_agua_predioUncheckedUpdateManyWithoutEpsNestedInput;
    estadoCajaDesagues?: Prisma.estado_caja_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    ubicacionConexionDesagues?: Prisma.ubicacion_conexion_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    georreferenciaDesagues?: Prisma.georreferencia_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    usoDesagues?: Prisma.uso_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    inspeccionDesagues?: Prisma.inspeccion_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    verificados?: Prisma.verificadoUncheckedUpdateManyWithoutEpsNestedInput;
};
export type epsCreateWithoutUsuariosInput = {
    codigo_eps?: string | null;
    nombre_eps?: string | null;
    regulador_local?: string | null;
    esquema_tarifario?: string | null;
    ruc_equivalente?: string | null;
    estado?: string | null;
    pais?: Prisma.paisCreateNestedOneWithoutEpsInput;
    region?: Prisma.regionCreateNestedOneWithoutEpsInput;
    localidades?: Prisma.localidadCreateNestedManyWithoutEpsInput;
    rutas?: Prisma.rutaCreateNestedManyWithoutEpsInput;
    suministros?: Prisma.suministroCreateNestedManyWithoutEpsInput;
    ordenTrabajos?: Prisma.orden_trabajoCreateNestedManyWithoutEpsInput;
    indicadors?: Prisma.indicadorCreateNestedManyWithoutEpsInput;
    fichas?: Prisma.fichaCreateNestedManyWithoutEpsInput;
    tipoPredios?: Prisma.tipo_predioCreateNestedManyWithoutEpsInput;
    actividadDelPredios?: Prisma.actividad_del_predioCreateNestedManyWithoutEpsInput;
    georeferenciaPredios?: Prisma.georeferencia_predioCreateNestedManyWithoutEpsInput;
    condicionDelPredios?: Prisma.condicion_del_predioCreateNestedManyWithoutEpsInput;
    medidorPredios?: Prisma.medidor_predioCreateNestedManyWithoutEpsInput;
    ubicacionConexions?: Prisma.ubicacion_conexionCreateNestedManyWithoutEpsInput;
    georeferenciaConexions?: Prisma.georeferencia_conexionCreateNestedManyWithoutEpsInput;
    situacionConexions?: Prisma.situacion_conexionCreateNestedManyWithoutEpsInput;
    estadoCajas?: Prisma.estado_cajaCreateNestedManyWithoutEpsInput;
    lugarConexions?: Prisma.lugar_conexionCreateNestedManyWithoutEpsInput;
    datosConexionImpedimentos?: Prisma.datos_conexion_impedimentosCreateNestedManyWithoutEpsInput;
    conexionAguaPredios?: Prisma.conexion_agua_predioCreateNestedManyWithoutEpsInput;
    estadoCajaDesagues?: Prisma.estado_caja_desagueCreateNestedManyWithoutEpsInput;
    ubicacionConexionDesagues?: Prisma.ubicacion_conexion_desagueCreateNestedManyWithoutEpsInput;
    georreferenciaDesagues?: Prisma.georreferencia_desagueCreateNestedManyWithoutEpsInput;
    usoDesagues?: Prisma.uso_desagueCreateNestedManyWithoutEpsInput;
    inspeccionDesagues?: Prisma.inspeccion_desagueCreateNestedManyWithoutEpsInput;
    verificados?: Prisma.verificadoCreateNestedManyWithoutEpsInput;
};
export type epsUncheckedCreateWithoutUsuariosInput = {
    id_eps?: number;
    id_pais?: number | null;
    id_region?: number | null;
    codigo_eps?: string | null;
    nombre_eps?: string | null;
    regulador_local?: string | null;
    esquema_tarifario?: string | null;
    ruc_equivalente?: string | null;
    estado?: string | null;
    localidades?: Prisma.localidadUncheckedCreateNestedManyWithoutEpsInput;
    rutas?: Prisma.rutaUncheckedCreateNestedManyWithoutEpsInput;
    suministros?: Prisma.suministroUncheckedCreateNestedManyWithoutEpsInput;
    ordenTrabajos?: Prisma.orden_trabajoUncheckedCreateNestedManyWithoutEpsInput;
    indicadors?: Prisma.indicadorUncheckedCreateNestedManyWithoutEpsInput;
    fichas?: Prisma.fichaUncheckedCreateNestedManyWithoutEpsInput;
    tipoPredios?: Prisma.tipo_predioUncheckedCreateNestedManyWithoutEpsInput;
    actividadDelPredios?: Prisma.actividad_del_predioUncheckedCreateNestedManyWithoutEpsInput;
    georeferenciaPredios?: Prisma.georeferencia_predioUncheckedCreateNestedManyWithoutEpsInput;
    condicionDelPredios?: Prisma.condicion_del_predioUncheckedCreateNestedManyWithoutEpsInput;
    medidorPredios?: Prisma.medidor_predioUncheckedCreateNestedManyWithoutEpsInput;
    ubicacionConexions?: Prisma.ubicacion_conexionUncheckedCreateNestedManyWithoutEpsInput;
    georeferenciaConexions?: Prisma.georeferencia_conexionUncheckedCreateNestedManyWithoutEpsInput;
    situacionConexions?: Prisma.situacion_conexionUncheckedCreateNestedManyWithoutEpsInput;
    estadoCajas?: Prisma.estado_cajaUncheckedCreateNestedManyWithoutEpsInput;
    lugarConexions?: Prisma.lugar_conexionUncheckedCreateNestedManyWithoutEpsInput;
    datosConexionImpedimentos?: Prisma.datos_conexion_impedimentosUncheckedCreateNestedManyWithoutEpsInput;
    conexionAguaPredios?: Prisma.conexion_agua_predioUncheckedCreateNestedManyWithoutEpsInput;
    estadoCajaDesagues?: Prisma.estado_caja_desagueUncheckedCreateNestedManyWithoutEpsInput;
    ubicacionConexionDesagues?: Prisma.ubicacion_conexion_desagueUncheckedCreateNestedManyWithoutEpsInput;
    georreferenciaDesagues?: Prisma.georreferencia_desagueUncheckedCreateNestedManyWithoutEpsInput;
    usoDesagues?: Prisma.uso_desagueUncheckedCreateNestedManyWithoutEpsInput;
    inspeccionDesagues?: Prisma.inspeccion_desagueUncheckedCreateNestedManyWithoutEpsInput;
    verificados?: Prisma.verificadoUncheckedCreateNestedManyWithoutEpsInput;
};
export type epsCreateOrConnectWithoutUsuariosInput = {
    where: Prisma.epsWhereUniqueInput;
    create: Prisma.XOR<Prisma.epsCreateWithoutUsuariosInput, Prisma.epsUncheckedCreateWithoutUsuariosInput>;
};
export type epsUpsertWithoutUsuariosInput = {
    update: Prisma.XOR<Prisma.epsUpdateWithoutUsuariosInput, Prisma.epsUncheckedUpdateWithoutUsuariosInput>;
    create: Prisma.XOR<Prisma.epsCreateWithoutUsuariosInput, Prisma.epsUncheckedCreateWithoutUsuariosInput>;
    where?: Prisma.epsWhereInput;
};
export type epsUpdateToOneWithWhereWithoutUsuariosInput = {
    where?: Prisma.epsWhereInput;
    data: Prisma.XOR<Prisma.epsUpdateWithoutUsuariosInput, Prisma.epsUncheckedUpdateWithoutUsuariosInput>;
};
export type epsUpdateWithoutUsuariosInput = {
    codigo_eps?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nombre_eps?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    regulador_local?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    esquema_tarifario?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ruc_equivalente?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pais?: Prisma.paisUpdateOneWithoutEpsNestedInput;
    region?: Prisma.regionUpdateOneWithoutEpsNestedInput;
    localidades?: Prisma.localidadUpdateManyWithoutEpsNestedInput;
    rutas?: Prisma.rutaUpdateManyWithoutEpsNestedInput;
    suministros?: Prisma.suministroUpdateManyWithoutEpsNestedInput;
    ordenTrabajos?: Prisma.orden_trabajoUpdateManyWithoutEpsNestedInput;
    indicadors?: Prisma.indicadorUpdateManyWithoutEpsNestedInput;
    fichas?: Prisma.fichaUpdateManyWithoutEpsNestedInput;
    tipoPredios?: Prisma.tipo_predioUpdateManyWithoutEpsNestedInput;
    actividadDelPredios?: Prisma.actividad_del_predioUpdateManyWithoutEpsNestedInput;
    georeferenciaPredios?: Prisma.georeferencia_predioUpdateManyWithoutEpsNestedInput;
    condicionDelPredios?: Prisma.condicion_del_predioUpdateManyWithoutEpsNestedInput;
    medidorPredios?: Prisma.medidor_predioUpdateManyWithoutEpsNestedInput;
    ubicacionConexions?: Prisma.ubicacion_conexionUpdateManyWithoutEpsNestedInput;
    georeferenciaConexions?: Prisma.georeferencia_conexionUpdateManyWithoutEpsNestedInput;
    situacionConexions?: Prisma.situacion_conexionUpdateManyWithoutEpsNestedInput;
    estadoCajas?: Prisma.estado_cajaUpdateManyWithoutEpsNestedInput;
    lugarConexions?: Prisma.lugar_conexionUpdateManyWithoutEpsNestedInput;
    datosConexionImpedimentos?: Prisma.datos_conexion_impedimentosUpdateManyWithoutEpsNestedInput;
    conexionAguaPredios?: Prisma.conexion_agua_predioUpdateManyWithoutEpsNestedInput;
    estadoCajaDesagues?: Prisma.estado_caja_desagueUpdateManyWithoutEpsNestedInput;
    ubicacionConexionDesagues?: Prisma.ubicacion_conexion_desagueUpdateManyWithoutEpsNestedInput;
    georreferenciaDesagues?: Prisma.georreferencia_desagueUpdateManyWithoutEpsNestedInput;
    usoDesagues?: Prisma.uso_desagueUpdateManyWithoutEpsNestedInput;
    inspeccionDesagues?: Prisma.inspeccion_desagueUpdateManyWithoutEpsNestedInput;
    verificados?: Prisma.verificadoUpdateManyWithoutEpsNestedInput;
};
export type epsUncheckedUpdateWithoutUsuariosInput = {
    id_eps?: Prisma.IntFieldUpdateOperationsInput | number;
    id_pais?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_region?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    codigo_eps?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nombre_eps?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    regulador_local?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    esquema_tarifario?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ruc_equivalente?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    localidades?: Prisma.localidadUncheckedUpdateManyWithoutEpsNestedInput;
    rutas?: Prisma.rutaUncheckedUpdateManyWithoutEpsNestedInput;
    suministros?: Prisma.suministroUncheckedUpdateManyWithoutEpsNestedInput;
    ordenTrabajos?: Prisma.orden_trabajoUncheckedUpdateManyWithoutEpsNestedInput;
    indicadors?: Prisma.indicadorUncheckedUpdateManyWithoutEpsNestedInput;
    fichas?: Prisma.fichaUncheckedUpdateManyWithoutEpsNestedInput;
    tipoPredios?: Prisma.tipo_predioUncheckedUpdateManyWithoutEpsNestedInput;
    actividadDelPredios?: Prisma.actividad_del_predioUncheckedUpdateManyWithoutEpsNestedInput;
    georeferenciaPredios?: Prisma.georeferencia_predioUncheckedUpdateManyWithoutEpsNestedInput;
    condicionDelPredios?: Prisma.condicion_del_predioUncheckedUpdateManyWithoutEpsNestedInput;
    medidorPredios?: Prisma.medidor_predioUncheckedUpdateManyWithoutEpsNestedInput;
    ubicacionConexions?: Prisma.ubicacion_conexionUncheckedUpdateManyWithoutEpsNestedInput;
    georeferenciaConexions?: Prisma.georeferencia_conexionUncheckedUpdateManyWithoutEpsNestedInput;
    situacionConexions?: Prisma.situacion_conexionUncheckedUpdateManyWithoutEpsNestedInput;
    estadoCajas?: Prisma.estado_cajaUncheckedUpdateManyWithoutEpsNestedInput;
    lugarConexions?: Prisma.lugar_conexionUncheckedUpdateManyWithoutEpsNestedInput;
    datosConexionImpedimentos?: Prisma.datos_conexion_impedimentosUncheckedUpdateManyWithoutEpsNestedInput;
    conexionAguaPredios?: Prisma.conexion_agua_predioUncheckedUpdateManyWithoutEpsNestedInput;
    estadoCajaDesagues?: Prisma.estado_caja_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    ubicacionConexionDesagues?: Prisma.ubicacion_conexion_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    georreferenciaDesagues?: Prisma.georreferencia_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    usoDesagues?: Prisma.uso_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    inspeccionDesagues?: Prisma.inspeccion_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    verificados?: Prisma.verificadoUncheckedUpdateManyWithoutEpsNestedInput;
};
export type epsCreateWithoutFichasInput = {
    codigo_eps?: string | null;
    nombre_eps?: string | null;
    regulador_local?: string | null;
    esquema_tarifario?: string | null;
    ruc_equivalente?: string | null;
    estado?: string | null;
    pais?: Prisma.paisCreateNestedOneWithoutEpsInput;
    region?: Prisma.regionCreateNestedOneWithoutEpsInput;
    localidades?: Prisma.localidadCreateNestedManyWithoutEpsInput;
    rutas?: Prisma.rutaCreateNestedManyWithoutEpsInput;
    suministros?: Prisma.suministroCreateNestedManyWithoutEpsInput;
    ordenTrabajos?: Prisma.orden_trabajoCreateNestedManyWithoutEpsInput;
    indicadors?: Prisma.indicadorCreateNestedManyWithoutEpsInput;
    usuarios?: Prisma.usuarioCreateNestedManyWithoutEpsInput;
    tipoPredios?: Prisma.tipo_predioCreateNestedManyWithoutEpsInput;
    actividadDelPredios?: Prisma.actividad_del_predioCreateNestedManyWithoutEpsInput;
    georeferenciaPredios?: Prisma.georeferencia_predioCreateNestedManyWithoutEpsInput;
    condicionDelPredios?: Prisma.condicion_del_predioCreateNestedManyWithoutEpsInput;
    medidorPredios?: Prisma.medidor_predioCreateNestedManyWithoutEpsInput;
    ubicacionConexions?: Prisma.ubicacion_conexionCreateNestedManyWithoutEpsInput;
    georeferenciaConexions?: Prisma.georeferencia_conexionCreateNestedManyWithoutEpsInput;
    situacionConexions?: Prisma.situacion_conexionCreateNestedManyWithoutEpsInput;
    estadoCajas?: Prisma.estado_cajaCreateNestedManyWithoutEpsInput;
    lugarConexions?: Prisma.lugar_conexionCreateNestedManyWithoutEpsInput;
    datosConexionImpedimentos?: Prisma.datos_conexion_impedimentosCreateNestedManyWithoutEpsInput;
    conexionAguaPredios?: Prisma.conexion_agua_predioCreateNestedManyWithoutEpsInput;
    estadoCajaDesagues?: Prisma.estado_caja_desagueCreateNestedManyWithoutEpsInput;
    ubicacionConexionDesagues?: Prisma.ubicacion_conexion_desagueCreateNestedManyWithoutEpsInput;
    georreferenciaDesagues?: Prisma.georreferencia_desagueCreateNestedManyWithoutEpsInput;
    usoDesagues?: Prisma.uso_desagueCreateNestedManyWithoutEpsInput;
    inspeccionDesagues?: Prisma.inspeccion_desagueCreateNestedManyWithoutEpsInput;
    verificados?: Prisma.verificadoCreateNestedManyWithoutEpsInput;
};
export type epsUncheckedCreateWithoutFichasInput = {
    id_eps?: number;
    id_pais?: number | null;
    id_region?: number | null;
    codigo_eps?: string | null;
    nombre_eps?: string | null;
    regulador_local?: string | null;
    esquema_tarifario?: string | null;
    ruc_equivalente?: string | null;
    estado?: string | null;
    localidades?: Prisma.localidadUncheckedCreateNestedManyWithoutEpsInput;
    rutas?: Prisma.rutaUncheckedCreateNestedManyWithoutEpsInput;
    suministros?: Prisma.suministroUncheckedCreateNestedManyWithoutEpsInput;
    ordenTrabajos?: Prisma.orden_trabajoUncheckedCreateNestedManyWithoutEpsInput;
    indicadors?: Prisma.indicadorUncheckedCreateNestedManyWithoutEpsInput;
    usuarios?: Prisma.usuarioUncheckedCreateNestedManyWithoutEpsInput;
    tipoPredios?: Prisma.tipo_predioUncheckedCreateNestedManyWithoutEpsInput;
    actividadDelPredios?: Prisma.actividad_del_predioUncheckedCreateNestedManyWithoutEpsInput;
    georeferenciaPredios?: Prisma.georeferencia_predioUncheckedCreateNestedManyWithoutEpsInput;
    condicionDelPredios?: Prisma.condicion_del_predioUncheckedCreateNestedManyWithoutEpsInput;
    medidorPredios?: Prisma.medidor_predioUncheckedCreateNestedManyWithoutEpsInput;
    ubicacionConexions?: Prisma.ubicacion_conexionUncheckedCreateNestedManyWithoutEpsInput;
    georeferenciaConexions?: Prisma.georeferencia_conexionUncheckedCreateNestedManyWithoutEpsInput;
    situacionConexions?: Prisma.situacion_conexionUncheckedCreateNestedManyWithoutEpsInput;
    estadoCajas?: Prisma.estado_cajaUncheckedCreateNestedManyWithoutEpsInput;
    lugarConexions?: Prisma.lugar_conexionUncheckedCreateNestedManyWithoutEpsInput;
    datosConexionImpedimentos?: Prisma.datos_conexion_impedimentosUncheckedCreateNestedManyWithoutEpsInput;
    conexionAguaPredios?: Prisma.conexion_agua_predioUncheckedCreateNestedManyWithoutEpsInput;
    estadoCajaDesagues?: Prisma.estado_caja_desagueUncheckedCreateNestedManyWithoutEpsInput;
    ubicacionConexionDesagues?: Prisma.ubicacion_conexion_desagueUncheckedCreateNestedManyWithoutEpsInput;
    georreferenciaDesagues?: Prisma.georreferencia_desagueUncheckedCreateNestedManyWithoutEpsInput;
    usoDesagues?: Prisma.uso_desagueUncheckedCreateNestedManyWithoutEpsInput;
    inspeccionDesagues?: Prisma.inspeccion_desagueUncheckedCreateNestedManyWithoutEpsInput;
    verificados?: Prisma.verificadoUncheckedCreateNestedManyWithoutEpsInput;
};
export type epsCreateOrConnectWithoutFichasInput = {
    where: Prisma.epsWhereUniqueInput;
    create: Prisma.XOR<Prisma.epsCreateWithoutFichasInput, Prisma.epsUncheckedCreateWithoutFichasInput>;
};
export type epsUpsertWithoutFichasInput = {
    update: Prisma.XOR<Prisma.epsUpdateWithoutFichasInput, Prisma.epsUncheckedUpdateWithoutFichasInput>;
    create: Prisma.XOR<Prisma.epsCreateWithoutFichasInput, Prisma.epsUncheckedCreateWithoutFichasInput>;
    where?: Prisma.epsWhereInput;
};
export type epsUpdateToOneWithWhereWithoutFichasInput = {
    where?: Prisma.epsWhereInput;
    data: Prisma.XOR<Prisma.epsUpdateWithoutFichasInput, Prisma.epsUncheckedUpdateWithoutFichasInput>;
};
export type epsUpdateWithoutFichasInput = {
    codigo_eps?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nombre_eps?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    regulador_local?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    esquema_tarifario?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ruc_equivalente?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pais?: Prisma.paisUpdateOneWithoutEpsNestedInput;
    region?: Prisma.regionUpdateOneWithoutEpsNestedInput;
    localidades?: Prisma.localidadUpdateManyWithoutEpsNestedInput;
    rutas?: Prisma.rutaUpdateManyWithoutEpsNestedInput;
    suministros?: Prisma.suministroUpdateManyWithoutEpsNestedInput;
    ordenTrabajos?: Prisma.orden_trabajoUpdateManyWithoutEpsNestedInput;
    indicadors?: Prisma.indicadorUpdateManyWithoutEpsNestedInput;
    usuarios?: Prisma.usuarioUpdateManyWithoutEpsNestedInput;
    tipoPredios?: Prisma.tipo_predioUpdateManyWithoutEpsNestedInput;
    actividadDelPredios?: Prisma.actividad_del_predioUpdateManyWithoutEpsNestedInput;
    georeferenciaPredios?: Prisma.georeferencia_predioUpdateManyWithoutEpsNestedInput;
    condicionDelPredios?: Prisma.condicion_del_predioUpdateManyWithoutEpsNestedInput;
    medidorPredios?: Prisma.medidor_predioUpdateManyWithoutEpsNestedInput;
    ubicacionConexions?: Prisma.ubicacion_conexionUpdateManyWithoutEpsNestedInput;
    georeferenciaConexions?: Prisma.georeferencia_conexionUpdateManyWithoutEpsNestedInput;
    situacionConexions?: Prisma.situacion_conexionUpdateManyWithoutEpsNestedInput;
    estadoCajas?: Prisma.estado_cajaUpdateManyWithoutEpsNestedInput;
    lugarConexions?: Prisma.lugar_conexionUpdateManyWithoutEpsNestedInput;
    datosConexionImpedimentos?: Prisma.datos_conexion_impedimentosUpdateManyWithoutEpsNestedInput;
    conexionAguaPredios?: Prisma.conexion_agua_predioUpdateManyWithoutEpsNestedInput;
    estadoCajaDesagues?: Prisma.estado_caja_desagueUpdateManyWithoutEpsNestedInput;
    ubicacionConexionDesagues?: Prisma.ubicacion_conexion_desagueUpdateManyWithoutEpsNestedInput;
    georreferenciaDesagues?: Prisma.georreferencia_desagueUpdateManyWithoutEpsNestedInput;
    usoDesagues?: Prisma.uso_desagueUpdateManyWithoutEpsNestedInput;
    inspeccionDesagues?: Prisma.inspeccion_desagueUpdateManyWithoutEpsNestedInput;
    verificados?: Prisma.verificadoUpdateManyWithoutEpsNestedInput;
};
export type epsUncheckedUpdateWithoutFichasInput = {
    id_eps?: Prisma.IntFieldUpdateOperationsInput | number;
    id_pais?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_region?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    codigo_eps?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nombre_eps?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    regulador_local?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    esquema_tarifario?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ruc_equivalente?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    localidades?: Prisma.localidadUncheckedUpdateManyWithoutEpsNestedInput;
    rutas?: Prisma.rutaUncheckedUpdateManyWithoutEpsNestedInput;
    suministros?: Prisma.suministroUncheckedUpdateManyWithoutEpsNestedInput;
    ordenTrabajos?: Prisma.orden_trabajoUncheckedUpdateManyWithoutEpsNestedInput;
    indicadors?: Prisma.indicadorUncheckedUpdateManyWithoutEpsNestedInput;
    usuarios?: Prisma.usuarioUncheckedUpdateManyWithoutEpsNestedInput;
    tipoPredios?: Prisma.tipo_predioUncheckedUpdateManyWithoutEpsNestedInput;
    actividadDelPredios?: Prisma.actividad_del_predioUncheckedUpdateManyWithoutEpsNestedInput;
    georeferenciaPredios?: Prisma.georeferencia_predioUncheckedUpdateManyWithoutEpsNestedInput;
    condicionDelPredios?: Prisma.condicion_del_predioUncheckedUpdateManyWithoutEpsNestedInput;
    medidorPredios?: Prisma.medidor_predioUncheckedUpdateManyWithoutEpsNestedInput;
    ubicacionConexions?: Prisma.ubicacion_conexionUncheckedUpdateManyWithoutEpsNestedInput;
    georeferenciaConexions?: Prisma.georeferencia_conexionUncheckedUpdateManyWithoutEpsNestedInput;
    situacionConexions?: Prisma.situacion_conexionUncheckedUpdateManyWithoutEpsNestedInput;
    estadoCajas?: Prisma.estado_cajaUncheckedUpdateManyWithoutEpsNestedInput;
    lugarConexions?: Prisma.lugar_conexionUncheckedUpdateManyWithoutEpsNestedInput;
    datosConexionImpedimentos?: Prisma.datos_conexion_impedimentosUncheckedUpdateManyWithoutEpsNestedInput;
    conexionAguaPredios?: Prisma.conexion_agua_predioUncheckedUpdateManyWithoutEpsNestedInput;
    estadoCajaDesagues?: Prisma.estado_caja_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    ubicacionConexionDesagues?: Prisma.ubicacion_conexion_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    georreferenciaDesagues?: Prisma.georreferencia_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    usoDesagues?: Prisma.uso_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    inspeccionDesagues?: Prisma.inspeccion_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    verificados?: Prisma.verificadoUncheckedUpdateManyWithoutEpsNestedInput;
};
export type epsCreateWithoutTipoPrediosInput = {
    codigo_eps?: string | null;
    nombre_eps?: string | null;
    regulador_local?: string | null;
    esquema_tarifario?: string | null;
    ruc_equivalente?: string | null;
    estado?: string | null;
    pais?: Prisma.paisCreateNestedOneWithoutEpsInput;
    region?: Prisma.regionCreateNestedOneWithoutEpsInput;
    localidades?: Prisma.localidadCreateNestedManyWithoutEpsInput;
    rutas?: Prisma.rutaCreateNestedManyWithoutEpsInput;
    suministros?: Prisma.suministroCreateNestedManyWithoutEpsInput;
    ordenTrabajos?: Prisma.orden_trabajoCreateNestedManyWithoutEpsInput;
    indicadors?: Prisma.indicadorCreateNestedManyWithoutEpsInput;
    usuarios?: Prisma.usuarioCreateNestedManyWithoutEpsInput;
    fichas?: Prisma.fichaCreateNestedManyWithoutEpsInput;
    actividadDelPredios?: Prisma.actividad_del_predioCreateNestedManyWithoutEpsInput;
    georeferenciaPredios?: Prisma.georeferencia_predioCreateNestedManyWithoutEpsInput;
    condicionDelPredios?: Prisma.condicion_del_predioCreateNestedManyWithoutEpsInput;
    medidorPredios?: Prisma.medidor_predioCreateNestedManyWithoutEpsInput;
    ubicacionConexions?: Prisma.ubicacion_conexionCreateNestedManyWithoutEpsInput;
    georeferenciaConexions?: Prisma.georeferencia_conexionCreateNestedManyWithoutEpsInput;
    situacionConexions?: Prisma.situacion_conexionCreateNestedManyWithoutEpsInput;
    estadoCajas?: Prisma.estado_cajaCreateNestedManyWithoutEpsInput;
    lugarConexions?: Prisma.lugar_conexionCreateNestedManyWithoutEpsInput;
    datosConexionImpedimentos?: Prisma.datos_conexion_impedimentosCreateNestedManyWithoutEpsInput;
    conexionAguaPredios?: Prisma.conexion_agua_predioCreateNestedManyWithoutEpsInput;
    estadoCajaDesagues?: Prisma.estado_caja_desagueCreateNestedManyWithoutEpsInput;
    ubicacionConexionDesagues?: Prisma.ubicacion_conexion_desagueCreateNestedManyWithoutEpsInput;
    georreferenciaDesagues?: Prisma.georreferencia_desagueCreateNestedManyWithoutEpsInput;
    usoDesagues?: Prisma.uso_desagueCreateNestedManyWithoutEpsInput;
    inspeccionDesagues?: Prisma.inspeccion_desagueCreateNestedManyWithoutEpsInput;
    verificados?: Prisma.verificadoCreateNestedManyWithoutEpsInput;
};
export type epsUncheckedCreateWithoutTipoPrediosInput = {
    id_eps?: number;
    id_pais?: number | null;
    id_region?: number | null;
    codigo_eps?: string | null;
    nombre_eps?: string | null;
    regulador_local?: string | null;
    esquema_tarifario?: string | null;
    ruc_equivalente?: string | null;
    estado?: string | null;
    localidades?: Prisma.localidadUncheckedCreateNestedManyWithoutEpsInput;
    rutas?: Prisma.rutaUncheckedCreateNestedManyWithoutEpsInput;
    suministros?: Prisma.suministroUncheckedCreateNestedManyWithoutEpsInput;
    ordenTrabajos?: Prisma.orden_trabajoUncheckedCreateNestedManyWithoutEpsInput;
    indicadors?: Prisma.indicadorUncheckedCreateNestedManyWithoutEpsInput;
    usuarios?: Prisma.usuarioUncheckedCreateNestedManyWithoutEpsInput;
    fichas?: Prisma.fichaUncheckedCreateNestedManyWithoutEpsInput;
    actividadDelPredios?: Prisma.actividad_del_predioUncheckedCreateNestedManyWithoutEpsInput;
    georeferenciaPredios?: Prisma.georeferencia_predioUncheckedCreateNestedManyWithoutEpsInput;
    condicionDelPredios?: Prisma.condicion_del_predioUncheckedCreateNestedManyWithoutEpsInput;
    medidorPredios?: Prisma.medidor_predioUncheckedCreateNestedManyWithoutEpsInput;
    ubicacionConexions?: Prisma.ubicacion_conexionUncheckedCreateNestedManyWithoutEpsInput;
    georeferenciaConexions?: Prisma.georeferencia_conexionUncheckedCreateNestedManyWithoutEpsInput;
    situacionConexions?: Prisma.situacion_conexionUncheckedCreateNestedManyWithoutEpsInput;
    estadoCajas?: Prisma.estado_cajaUncheckedCreateNestedManyWithoutEpsInput;
    lugarConexions?: Prisma.lugar_conexionUncheckedCreateNestedManyWithoutEpsInput;
    datosConexionImpedimentos?: Prisma.datos_conexion_impedimentosUncheckedCreateNestedManyWithoutEpsInput;
    conexionAguaPredios?: Prisma.conexion_agua_predioUncheckedCreateNestedManyWithoutEpsInput;
    estadoCajaDesagues?: Prisma.estado_caja_desagueUncheckedCreateNestedManyWithoutEpsInput;
    ubicacionConexionDesagues?: Prisma.ubicacion_conexion_desagueUncheckedCreateNestedManyWithoutEpsInput;
    georreferenciaDesagues?: Prisma.georreferencia_desagueUncheckedCreateNestedManyWithoutEpsInput;
    usoDesagues?: Prisma.uso_desagueUncheckedCreateNestedManyWithoutEpsInput;
    inspeccionDesagues?: Prisma.inspeccion_desagueUncheckedCreateNestedManyWithoutEpsInput;
    verificados?: Prisma.verificadoUncheckedCreateNestedManyWithoutEpsInput;
};
export type epsCreateOrConnectWithoutTipoPrediosInput = {
    where: Prisma.epsWhereUniqueInput;
    create: Prisma.XOR<Prisma.epsCreateWithoutTipoPrediosInput, Prisma.epsUncheckedCreateWithoutTipoPrediosInput>;
};
export type epsUpsertWithoutTipoPrediosInput = {
    update: Prisma.XOR<Prisma.epsUpdateWithoutTipoPrediosInput, Prisma.epsUncheckedUpdateWithoutTipoPrediosInput>;
    create: Prisma.XOR<Prisma.epsCreateWithoutTipoPrediosInput, Prisma.epsUncheckedCreateWithoutTipoPrediosInput>;
    where?: Prisma.epsWhereInput;
};
export type epsUpdateToOneWithWhereWithoutTipoPrediosInput = {
    where?: Prisma.epsWhereInput;
    data: Prisma.XOR<Prisma.epsUpdateWithoutTipoPrediosInput, Prisma.epsUncheckedUpdateWithoutTipoPrediosInput>;
};
export type epsUpdateWithoutTipoPrediosInput = {
    codigo_eps?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nombre_eps?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    regulador_local?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    esquema_tarifario?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ruc_equivalente?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pais?: Prisma.paisUpdateOneWithoutEpsNestedInput;
    region?: Prisma.regionUpdateOneWithoutEpsNestedInput;
    localidades?: Prisma.localidadUpdateManyWithoutEpsNestedInput;
    rutas?: Prisma.rutaUpdateManyWithoutEpsNestedInput;
    suministros?: Prisma.suministroUpdateManyWithoutEpsNestedInput;
    ordenTrabajos?: Prisma.orden_trabajoUpdateManyWithoutEpsNestedInput;
    indicadors?: Prisma.indicadorUpdateManyWithoutEpsNestedInput;
    usuarios?: Prisma.usuarioUpdateManyWithoutEpsNestedInput;
    fichas?: Prisma.fichaUpdateManyWithoutEpsNestedInput;
    actividadDelPredios?: Prisma.actividad_del_predioUpdateManyWithoutEpsNestedInput;
    georeferenciaPredios?: Prisma.georeferencia_predioUpdateManyWithoutEpsNestedInput;
    condicionDelPredios?: Prisma.condicion_del_predioUpdateManyWithoutEpsNestedInput;
    medidorPredios?: Prisma.medidor_predioUpdateManyWithoutEpsNestedInput;
    ubicacionConexions?: Prisma.ubicacion_conexionUpdateManyWithoutEpsNestedInput;
    georeferenciaConexions?: Prisma.georeferencia_conexionUpdateManyWithoutEpsNestedInput;
    situacionConexions?: Prisma.situacion_conexionUpdateManyWithoutEpsNestedInput;
    estadoCajas?: Prisma.estado_cajaUpdateManyWithoutEpsNestedInput;
    lugarConexions?: Prisma.lugar_conexionUpdateManyWithoutEpsNestedInput;
    datosConexionImpedimentos?: Prisma.datos_conexion_impedimentosUpdateManyWithoutEpsNestedInput;
    conexionAguaPredios?: Prisma.conexion_agua_predioUpdateManyWithoutEpsNestedInput;
    estadoCajaDesagues?: Prisma.estado_caja_desagueUpdateManyWithoutEpsNestedInput;
    ubicacionConexionDesagues?: Prisma.ubicacion_conexion_desagueUpdateManyWithoutEpsNestedInput;
    georreferenciaDesagues?: Prisma.georreferencia_desagueUpdateManyWithoutEpsNestedInput;
    usoDesagues?: Prisma.uso_desagueUpdateManyWithoutEpsNestedInput;
    inspeccionDesagues?: Prisma.inspeccion_desagueUpdateManyWithoutEpsNestedInput;
    verificados?: Prisma.verificadoUpdateManyWithoutEpsNestedInput;
};
export type epsUncheckedUpdateWithoutTipoPrediosInput = {
    id_eps?: Prisma.IntFieldUpdateOperationsInput | number;
    id_pais?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_region?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    codigo_eps?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nombre_eps?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    regulador_local?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    esquema_tarifario?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ruc_equivalente?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    localidades?: Prisma.localidadUncheckedUpdateManyWithoutEpsNestedInput;
    rutas?: Prisma.rutaUncheckedUpdateManyWithoutEpsNestedInput;
    suministros?: Prisma.suministroUncheckedUpdateManyWithoutEpsNestedInput;
    ordenTrabajos?: Prisma.orden_trabajoUncheckedUpdateManyWithoutEpsNestedInput;
    indicadors?: Prisma.indicadorUncheckedUpdateManyWithoutEpsNestedInput;
    usuarios?: Prisma.usuarioUncheckedUpdateManyWithoutEpsNestedInput;
    fichas?: Prisma.fichaUncheckedUpdateManyWithoutEpsNestedInput;
    actividadDelPredios?: Prisma.actividad_del_predioUncheckedUpdateManyWithoutEpsNestedInput;
    georeferenciaPredios?: Prisma.georeferencia_predioUncheckedUpdateManyWithoutEpsNestedInput;
    condicionDelPredios?: Prisma.condicion_del_predioUncheckedUpdateManyWithoutEpsNestedInput;
    medidorPredios?: Prisma.medidor_predioUncheckedUpdateManyWithoutEpsNestedInput;
    ubicacionConexions?: Prisma.ubicacion_conexionUncheckedUpdateManyWithoutEpsNestedInput;
    georeferenciaConexions?: Prisma.georeferencia_conexionUncheckedUpdateManyWithoutEpsNestedInput;
    situacionConexions?: Prisma.situacion_conexionUncheckedUpdateManyWithoutEpsNestedInput;
    estadoCajas?: Prisma.estado_cajaUncheckedUpdateManyWithoutEpsNestedInput;
    lugarConexions?: Prisma.lugar_conexionUncheckedUpdateManyWithoutEpsNestedInput;
    datosConexionImpedimentos?: Prisma.datos_conexion_impedimentosUncheckedUpdateManyWithoutEpsNestedInput;
    conexionAguaPredios?: Prisma.conexion_agua_predioUncheckedUpdateManyWithoutEpsNestedInput;
    estadoCajaDesagues?: Prisma.estado_caja_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    ubicacionConexionDesagues?: Prisma.ubicacion_conexion_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    georreferenciaDesagues?: Prisma.georreferencia_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    usoDesagues?: Prisma.uso_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    inspeccionDesagues?: Prisma.inspeccion_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    verificados?: Prisma.verificadoUncheckedUpdateManyWithoutEpsNestedInput;
};
export type epsCreateWithoutActividadDelPrediosInput = {
    codigo_eps?: string | null;
    nombre_eps?: string | null;
    regulador_local?: string | null;
    esquema_tarifario?: string | null;
    ruc_equivalente?: string | null;
    estado?: string | null;
    pais?: Prisma.paisCreateNestedOneWithoutEpsInput;
    region?: Prisma.regionCreateNestedOneWithoutEpsInput;
    localidades?: Prisma.localidadCreateNestedManyWithoutEpsInput;
    rutas?: Prisma.rutaCreateNestedManyWithoutEpsInput;
    suministros?: Prisma.suministroCreateNestedManyWithoutEpsInput;
    ordenTrabajos?: Prisma.orden_trabajoCreateNestedManyWithoutEpsInput;
    indicadors?: Prisma.indicadorCreateNestedManyWithoutEpsInput;
    usuarios?: Prisma.usuarioCreateNestedManyWithoutEpsInput;
    fichas?: Prisma.fichaCreateNestedManyWithoutEpsInput;
    tipoPredios?: Prisma.tipo_predioCreateNestedManyWithoutEpsInput;
    georeferenciaPredios?: Prisma.georeferencia_predioCreateNestedManyWithoutEpsInput;
    condicionDelPredios?: Prisma.condicion_del_predioCreateNestedManyWithoutEpsInput;
    medidorPredios?: Prisma.medidor_predioCreateNestedManyWithoutEpsInput;
    ubicacionConexions?: Prisma.ubicacion_conexionCreateNestedManyWithoutEpsInput;
    georeferenciaConexions?: Prisma.georeferencia_conexionCreateNestedManyWithoutEpsInput;
    situacionConexions?: Prisma.situacion_conexionCreateNestedManyWithoutEpsInput;
    estadoCajas?: Prisma.estado_cajaCreateNestedManyWithoutEpsInput;
    lugarConexions?: Prisma.lugar_conexionCreateNestedManyWithoutEpsInput;
    datosConexionImpedimentos?: Prisma.datos_conexion_impedimentosCreateNestedManyWithoutEpsInput;
    conexionAguaPredios?: Prisma.conexion_agua_predioCreateNestedManyWithoutEpsInput;
    estadoCajaDesagues?: Prisma.estado_caja_desagueCreateNestedManyWithoutEpsInput;
    ubicacionConexionDesagues?: Prisma.ubicacion_conexion_desagueCreateNestedManyWithoutEpsInput;
    georreferenciaDesagues?: Prisma.georreferencia_desagueCreateNestedManyWithoutEpsInput;
    usoDesagues?: Prisma.uso_desagueCreateNestedManyWithoutEpsInput;
    inspeccionDesagues?: Prisma.inspeccion_desagueCreateNestedManyWithoutEpsInput;
    verificados?: Prisma.verificadoCreateNestedManyWithoutEpsInput;
};
export type epsUncheckedCreateWithoutActividadDelPrediosInput = {
    id_eps?: number;
    id_pais?: number | null;
    id_region?: number | null;
    codigo_eps?: string | null;
    nombre_eps?: string | null;
    regulador_local?: string | null;
    esquema_tarifario?: string | null;
    ruc_equivalente?: string | null;
    estado?: string | null;
    localidades?: Prisma.localidadUncheckedCreateNestedManyWithoutEpsInput;
    rutas?: Prisma.rutaUncheckedCreateNestedManyWithoutEpsInput;
    suministros?: Prisma.suministroUncheckedCreateNestedManyWithoutEpsInput;
    ordenTrabajos?: Prisma.orden_trabajoUncheckedCreateNestedManyWithoutEpsInput;
    indicadors?: Prisma.indicadorUncheckedCreateNestedManyWithoutEpsInput;
    usuarios?: Prisma.usuarioUncheckedCreateNestedManyWithoutEpsInput;
    fichas?: Prisma.fichaUncheckedCreateNestedManyWithoutEpsInput;
    tipoPredios?: Prisma.tipo_predioUncheckedCreateNestedManyWithoutEpsInput;
    georeferenciaPredios?: Prisma.georeferencia_predioUncheckedCreateNestedManyWithoutEpsInput;
    condicionDelPredios?: Prisma.condicion_del_predioUncheckedCreateNestedManyWithoutEpsInput;
    medidorPredios?: Prisma.medidor_predioUncheckedCreateNestedManyWithoutEpsInput;
    ubicacionConexions?: Prisma.ubicacion_conexionUncheckedCreateNestedManyWithoutEpsInput;
    georeferenciaConexions?: Prisma.georeferencia_conexionUncheckedCreateNestedManyWithoutEpsInput;
    situacionConexions?: Prisma.situacion_conexionUncheckedCreateNestedManyWithoutEpsInput;
    estadoCajas?: Prisma.estado_cajaUncheckedCreateNestedManyWithoutEpsInput;
    lugarConexions?: Prisma.lugar_conexionUncheckedCreateNestedManyWithoutEpsInput;
    datosConexionImpedimentos?: Prisma.datos_conexion_impedimentosUncheckedCreateNestedManyWithoutEpsInput;
    conexionAguaPredios?: Prisma.conexion_agua_predioUncheckedCreateNestedManyWithoutEpsInput;
    estadoCajaDesagues?: Prisma.estado_caja_desagueUncheckedCreateNestedManyWithoutEpsInput;
    ubicacionConexionDesagues?: Prisma.ubicacion_conexion_desagueUncheckedCreateNestedManyWithoutEpsInput;
    georreferenciaDesagues?: Prisma.georreferencia_desagueUncheckedCreateNestedManyWithoutEpsInput;
    usoDesagues?: Prisma.uso_desagueUncheckedCreateNestedManyWithoutEpsInput;
    inspeccionDesagues?: Prisma.inspeccion_desagueUncheckedCreateNestedManyWithoutEpsInput;
    verificados?: Prisma.verificadoUncheckedCreateNestedManyWithoutEpsInput;
};
export type epsCreateOrConnectWithoutActividadDelPrediosInput = {
    where: Prisma.epsWhereUniqueInput;
    create: Prisma.XOR<Prisma.epsCreateWithoutActividadDelPrediosInput, Prisma.epsUncheckedCreateWithoutActividadDelPrediosInput>;
};
export type epsUpsertWithoutActividadDelPrediosInput = {
    update: Prisma.XOR<Prisma.epsUpdateWithoutActividadDelPrediosInput, Prisma.epsUncheckedUpdateWithoutActividadDelPrediosInput>;
    create: Prisma.XOR<Prisma.epsCreateWithoutActividadDelPrediosInput, Prisma.epsUncheckedCreateWithoutActividadDelPrediosInput>;
    where?: Prisma.epsWhereInput;
};
export type epsUpdateToOneWithWhereWithoutActividadDelPrediosInput = {
    where?: Prisma.epsWhereInput;
    data: Prisma.XOR<Prisma.epsUpdateWithoutActividadDelPrediosInput, Prisma.epsUncheckedUpdateWithoutActividadDelPrediosInput>;
};
export type epsUpdateWithoutActividadDelPrediosInput = {
    codigo_eps?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nombre_eps?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    regulador_local?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    esquema_tarifario?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ruc_equivalente?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pais?: Prisma.paisUpdateOneWithoutEpsNestedInput;
    region?: Prisma.regionUpdateOneWithoutEpsNestedInput;
    localidades?: Prisma.localidadUpdateManyWithoutEpsNestedInput;
    rutas?: Prisma.rutaUpdateManyWithoutEpsNestedInput;
    suministros?: Prisma.suministroUpdateManyWithoutEpsNestedInput;
    ordenTrabajos?: Prisma.orden_trabajoUpdateManyWithoutEpsNestedInput;
    indicadors?: Prisma.indicadorUpdateManyWithoutEpsNestedInput;
    usuarios?: Prisma.usuarioUpdateManyWithoutEpsNestedInput;
    fichas?: Prisma.fichaUpdateManyWithoutEpsNestedInput;
    tipoPredios?: Prisma.tipo_predioUpdateManyWithoutEpsNestedInput;
    georeferenciaPredios?: Prisma.georeferencia_predioUpdateManyWithoutEpsNestedInput;
    condicionDelPredios?: Prisma.condicion_del_predioUpdateManyWithoutEpsNestedInput;
    medidorPredios?: Prisma.medidor_predioUpdateManyWithoutEpsNestedInput;
    ubicacionConexions?: Prisma.ubicacion_conexionUpdateManyWithoutEpsNestedInput;
    georeferenciaConexions?: Prisma.georeferencia_conexionUpdateManyWithoutEpsNestedInput;
    situacionConexions?: Prisma.situacion_conexionUpdateManyWithoutEpsNestedInput;
    estadoCajas?: Prisma.estado_cajaUpdateManyWithoutEpsNestedInput;
    lugarConexions?: Prisma.lugar_conexionUpdateManyWithoutEpsNestedInput;
    datosConexionImpedimentos?: Prisma.datos_conexion_impedimentosUpdateManyWithoutEpsNestedInput;
    conexionAguaPredios?: Prisma.conexion_agua_predioUpdateManyWithoutEpsNestedInput;
    estadoCajaDesagues?: Prisma.estado_caja_desagueUpdateManyWithoutEpsNestedInput;
    ubicacionConexionDesagues?: Prisma.ubicacion_conexion_desagueUpdateManyWithoutEpsNestedInput;
    georreferenciaDesagues?: Prisma.georreferencia_desagueUpdateManyWithoutEpsNestedInput;
    usoDesagues?: Prisma.uso_desagueUpdateManyWithoutEpsNestedInput;
    inspeccionDesagues?: Prisma.inspeccion_desagueUpdateManyWithoutEpsNestedInput;
    verificados?: Prisma.verificadoUpdateManyWithoutEpsNestedInput;
};
export type epsUncheckedUpdateWithoutActividadDelPrediosInput = {
    id_eps?: Prisma.IntFieldUpdateOperationsInput | number;
    id_pais?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_region?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    codigo_eps?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nombre_eps?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    regulador_local?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    esquema_tarifario?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ruc_equivalente?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    localidades?: Prisma.localidadUncheckedUpdateManyWithoutEpsNestedInput;
    rutas?: Prisma.rutaUncheckedUpdateManyWithoutEpsNestedInput;
    suministros?: Prisma.suministroUncheckedUpdateManyWithoutEpsNestedInput;
    ordenTrabajos?: Prisma.orden_trabajoUncheckedUpdateManyWithoutEpsNestedInput;
    indicadors?: Prisma.indicadorUncheckedUpdateManyWithoutEpsNestedInput;
    usuarios?: Prisma.usuarioUncheckedUpdateManyWithoutEpsNestedInput;
    fichas?: Prisma.fichaUncheckedUpdateManyWithoutEpsNestedInput;
    tipoPredios?: Prisma.tipo_predioUncheckedUpdateManyWithoutEpsNestedInput;
    georeferenciaPredios?: Prisma.georeferencia_predioUncheckedUpdateManyWithoutEpsNestedInput;
    condicionDelPredios?: Prisma.condicion_del_predioUncheckedUpdateManyWithoutEpsNestedInput;
    medidorPredios?: Prisma.medidor_predioUncheckedUpdateManyWithoutEpsNestedInput;
    ubicacionConexions?: Prisma.ubicacion_conexionUncheckedUpdateManyWithoutEpsNestedInput;
    georeferenciaConexions?: Prisma.georeferencia_conexionUncheckedUpdateManyWithoutEpsNestedInput;
    situacionConexions?: Prisma.situacion_conexionUncheckedUpdateManyWithoutEpsNestedInput;
    estadoCajas?: Prisma.estado_cajaUncheckedUpdateManyWithoutEpsNestedInput;
    lugarConexions?: Prisma.lugar_conexionUncheckedUpdateManyWithoutEpsNestedInput;
    datosConexionImpedimentos?: Prisma.datos_conexion_impedimentosUncheckedUpdateManyWithoutEpsNestedInput;
    conexionAguaPredios?: Prisma.conexion_agua_predioUncheckedUpdateManyWithoutEpsNestedInput;
    estadoCajaDesagues?: Prisma.estado_caja_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    ubicacionConexionDesagues?: Prisma.ubicacion_conexion_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    georreferenciaDesagues?: Prisma.georreferencia_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    usoDesagues?: Prisma.uso_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    inspeccionDesagues?: Prisma.inspeccion_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    verificados?: Prisma.verificadoUncheckedUpdateManyWithoutEpsNestedInput;
};
export type epsCreateWithoutGeoreferenciaPrediosInput = {
    codigo_eps?: string | null;
    nombre_eps?: string | null;
    regulador_local?: string | null;
    esquema_tarifario?: string | null;
    ruc_equivalente?: string | null;
    estado?: string | null;
    pais?: Prisma.paisCreateNestedOneWithoutEpsInput;
    region?: Prisma.regionCreateNestedOneWithoutEpsInput;
    localidades?: Prisma.localidadCreateNestedManyWithoutEpsInput;
    rutas?: Prisma.rutaCreateNestedManyWithoutEpsInput;
    suministros?: Prisma.suministroCreateNestedManyWithoutEpsInput;
    ordenTrabajos?: Prisma.orden_trabajoCreateNestedManyWithoutEpsInput;
    indicadors?: Prisma.indicadorCreateNestedManyWithoutEpsInput;
    usuarios?: Prisma.usuarioCreateNestedManyWithoutEpsInput;
    fichas?: Prisma.fichaCreateNestedManyWithoutEpsInput;
    tipoPredios?: Prisma.tipo_predioCreateNestedManyWithoutEpsInput;
    actividadDelPredios?: Prisma.actividad_del_predioCreateNestedManyWithoutEpsInput;
    condicionDelPredios?: Prisma.condicion_del_predioCreateNestedManyWithoutEpsInput;
    medidorPredios?: Prisma.medidor_predioCreateNestedManyWithoutEpsInput;
    ubicacionConexions?: Prisma.ubicacion_conexionCreateNestedManyWithoutEpsInput;
    georeferenciaConexions?: Prisma.georeferencia_conexionCreateNestedManyWithoutEpsInput;
    situacionConexions?: Prisma.situacion_conexionCreateNestedManyWithoutEpsInput;
    estadoCajas?: Prisma.estado_cajaCreateNestedManyWithoutEpsInput;
    lugarConexions?: Prisma.lugar_conexionCreateNestedManyWithoutEpsInput;
    datosConexionImpedimentos?: Prisma.datos_conexion_impedimentosCreateNestedManyWithoutEpsInput;
    conexionAguaPredios?: Prisma.conexion_agua_predioCreateNestedManyWithoutEpsInput;
    estadoCajaDesagues?: Prisma.estado_caja_desagueCreateNestedManyWithoutEpsInput;
    ubicacionConexionDesagues?: Prisma.ubicacion_conexion_desagueCreateNestedManyWithoutEpsInput;
    georreferenciaDesagues?: Prisma.georreferencia_desagueCreateNestedManyWithoutEpsInput;
    usoDesagues?: Prisma.uso_desagueCreateNestedManyWithoutEpsInput;
    inspeccionDesagues?: Prisma.inspeccion_desagueCreateNestedManyWithoutEpsInput;
    verificados?: Prisma.verificadoCreateNestedManyWithoutEpsInput;
};
export type epsUncheckedCreateWithoutGeoreferenciaPrediosInput = {
    id_eps?: number;
    id_pais?: number | null;
    id_region?: number | null;
    codigo_eps?: string | null;
    nombre_eps?: string | null;
    regulador_local?: string | null;
    esquema_tarifario?: string | null;
    ruc_equivalente?: string | null;
    estado?: string | null;
    localidades?: Prisma.localidadUncheckedCreateNestedManyWithoutEpsInput;
    rutas?: Prisma.rutaUncheckedCreateNestedManyWithoutEpsInput;
    suministros?: Prisma.suministroUncheckedCreateNestedManyWithoutEpsInput;
    ordenTrabajos?: Prisma.orden_trabajoUncheckedCreateNestedManyWithoutEpsInput;
    indicadors?: Prisma.indicadorUncheckedCreateNestedManyWithoutEpsInput;
    usuarios?: Prisma.usuarioUncheckedCreateNestedManyWithoutEpsInput;
    fichas?: Prisma.fichaUncheckedCreateNestedManyWithoutEpsInput;
    tipoPredios?: Prisma.tipo_predioUncheckedCreateNestedManyWithoutEpsInput;
    actividadDelPredios?: Prisma.actividad_del_predioUncheckedCreateNestedManyWithoutEpsInput;
    condicionDelPredios?: Prisma.condicion_del_predioUncheckedCreateNestedManyWithoutEpsInput;
    medidorPredios?: Prisma.medidor_predioUncheckedCreateNestedManyWithoutEpsInput;
    ubicacionConexions?: Prisma.ubicacion_conexionUncheckedCreateNestedManyWithoutEpsInput;
    georeferenciaConexions?: Prisma.georeferencia_conexionUncheckedCreateNestedManyWithoutEpsInput;
    situacionConexions?: Prisma.situacion_conexionUncheckedCreateNestedManyWithoutEpsInput;
    estadoCajas?: Prisma.estado_cajaUncheckedCreateNestedManyWithoutEpsInput;
    lugarConexions?: Prisma.lugar_conexionUncheckedCreateNestedManyWithoutEpsInput;
    datosConexionImpedimentos?: Prisma.datos_conexion_impedimentosUncheckedCreateNestedManyWithoutEpsInput;
    conexionAguaPredios?: Prisma.conexion_agua_predioUncheckedCreateNestedManyWithoutEpsInput;
    estadoCajaDesagues?: Prisma.estado_caja_desagueUncheckedCreateNestedManyWithoutEpsInput;
    ubicacionConexionDesagues?: Prisma.ubicacion_conexion_desagueUncheckedCreateNestedManyWithoutEpsInput;
    georreferenciaDesagues?: Prisma.georreferencia_desagueUncheckedCreateNestedManyWithoutEpsInput;
    usoDesagues?: Prisma.uso_desagueUncheckedCreateNestedManyWithoutEpsInput;
    inspeccionDesagues?: Prisma.inspeccion_desagueUncheckedCreateNestedManyWithoutEpsInput;
    verificados?: Prisma.verificadoUncheckedCreateNestedManyWithoutEpsInput;
};
export type epsCreateOrConnectWithoutGeoreferenciaPrediosInput = {
    where: Prisma.epsWhereUniqueInput;
    create: Prisma.XOR<Prisma.epsCreateWithoutGeoreferenciaPrediosInput, Prisma.epsUncheckedCreateWithoutGeoreferenciaPrediosInput>;
};
export type epsUpsertWithoutGeoreferenciaPrediosInput = {
    update: Prisma.XOR<Prisma.epsUpdateWithoutGeoreferenciaPrediosInput, Prisma.epsUncheckedUpdateWithoutGeoreferenciaPrediosInput>;
    create: Prisma.XOR<Prisma.epsCreateWithoutGeoreferenciaPrediosInput, Prisma.epsUncheckedCreateWithoutGeoreferenciaPrediosInput>;
    where?: Prisma.epsWhereInput;
};
export type epsUpdateToOneWithWhereWithoutGeoreferenciaPrediosInput = {
    where?: Prisma.epsWhereInput;
    data: Prisma.XOR<Prisma.epsUpdateWithoutGeoreferenciaPrediosInput, Prisma.epsUncheckedUpdateWithoutGeoreferenciaPrediosInput>;
};
export type epsUpdateWithoutGeoreferenciaPrediosInput = {
    codigo_eps?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nombre_eps?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    regulador_local?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    esquema_tarifario?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ruc_equivalente?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pais?: Prisma.paisUpdateOneWithoutEpsNestedInput;
    region?: Prisma.regionUpdateOneWithoutEpsNestedInput;
    localidades?: Prisma.localidadUpdateManyWithoutEpsNestedInput;
    rutas?: Prisma.rutaUpdateManyWithoutEpsNestedInput;
    suministros?: Prisma.suministroUpdateManyWithoutEpsNestedInput;
    ordenTrabajos?: Prisma.orden_trabajoUpdateManyWithoutEpsNestedInput;
    indicadors?: Prisma.indicadorUpdateManyWithoutEpsNestedInput;
    usuarios?: Prisma.usuarioUpdateManyWithoutEpsNestedInput;
    fichas?: Prisma.fichaUpdateManyWithoutEpsNestedInput;
    tipoPredios?: Prisma.tipo_predioUpdateManyWithoutEpsNestedInput;
    actividadDelPredios?: Prisma.actividad_del_predioUpdateManyWithoutEpsNestedInput;
    condicionDelPredios?: Prisma.condicion_del_predioUpdateManyWithoutEpsNestedInput;
    medidorPredios?: Prisma.medidor_predioUpdateManyWithoutEpsNestedInput;
    ubicacionConexions?: Prisma.ubicacion_conexionUpdateManyWithoutEpsNestedInput;
    georeferenciaConexions?: Prisma.georeferencia_conexionUpdateManyWithoutEpsNestedInput;
    situacionConexions?: Prisma.situacion_conexionUpdateManyWithoutEpsNestedInput;
    estadoCajas?: Prisma.estado_cajaUpdateManyWithoutEpsNestedInput;
    lugarConexions?: Prisma.lugar_conexionUpdateManyWithoutEpsNestedInput;
    datosConexionImpedimentos?: Prisma.datos_conexion_impedimentosUpdateManyWithoutEpsNestedInput;
    conexionAguaPredios?: Prisma.conexion_agua_predioUpdateManyWithoutEpsNestedInput;
    estadoCajaDesagues?: Prisma.estado_caja_desagueUpdateManyWithoutEpsNestedInput;
    ubicacionConexionDesagues?: Prisma.ubicacion_conexion_desagueUpdateManyWithoutEpsNestedInput;
    georreferenciaDesagues?: Prisma.georreferencia_desagueUpdateManyWithoutEpsNestedInput;
    usoDesagues?: Prisma.uso_desagueUpdateManyWithoutEpsNestedInput;
    inspeccionDesagues?: Prisma.inspeccion_desagueUpdateManyWithoutEpsNestedInput;
    verificados?: Prisma.verificadoUpdateManyWithoutEpsNestedInput;
};
export type epsUncheckedUpdateWithoutGeoreferenciaPrediosInput = {
    id_eps?: Prisma.IntFieldUpdateOperationsInput | number;
    id_pais?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_region?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    codigo_eps?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nombre_eps?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    regulador_local?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    esquema_tarifario?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ruc_equivalente?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    localidades?: Prisma.localidadUncheckedUpdateManyWithoutEpsNestedInput;
    rutas?: Prisma.rutaUncheckedUpdateManyWithoutEpsNestedInput;
    suministros?: Prisma.suministroUncheckedUpdateManyWithoutEpsNestedInput;
    ordenTrabajos?: Prisma.orden_trabajoUncheckedUpdateManyWithoutEpsNestedInput;
    indicadors?: Prisma.indicadorUncheckedUpdateManyWithoutEpsNestedInput;
    usuarios?: Prisma.usuarioUncheckedUpdateManyWithoutEpsNestedInput;
    fichas?: Prisma.fichaUncheckedUpdateManyWithoutEpsNestedInput;
    tipoPredios?: Prisma.tipo_predioUncheckedUpdateManyWithoutEpsNestedInput;
    actividadDelPredios?: Prisma.actividad_del_predioUncheckedUpdateManyWithoutEpsNestedInput;
    condicionDelPredios?: Prisma.condicion_del_predioUncheckedUpdateManyWithoutEpsNestedInput;
    medidorPredios?: Prisma.medidor_predioUncheckedUpdateManyWithoutEpsNestedInput;
    ubicacionConexions?: Prisma.ubicacion_conexionUncheckedUpdateManyWithoutEpsNestedInput;
    georeferenciaConexions?: Prisma.georeferencia_conexionUncheckedUpdateManyWithoutEpsNestedInput;
    situacionConexions?: Prisma.situacion_conexionUncheckedUpdateManyWithoutEpsNestedInput;
    estadoCajas?: Prisma.estado_cajaUncheckedUpdateManyWithoutEpsNestedInput;
    lugarConexions?: Prisma.lugar_conexionUncheckedUpdateManyWithoutEpsNestedInput;
    datosConexionImpedimentos?: Prisma.datos_conexion_impedimentosUncheckedUpdateManyWithoutEpsNestedInput;
    conexionAguaPredios?: Prisma.conexion_agua_predioUncheckedUpdateManyWithoutEpsNestedInput;
    estadoCajaDesagues?: Prisma.estado_caja_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    ubicacionConexionDesagues?: Prisma.ubicacion_conexion_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    georreferenciaDesagues?: Prisma.georreferencia_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    usoDesagues?: Prisma.uso_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    inspeccionDesagues?: Prisma.inspeccion_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    verificados?: Prisma.verificadoUncheckedUpdateManyWithoutEpsNestedInput;
};
export type epsCreateWithoutCondicionDelPrediosInput = {
    codigo_eps?: string | null;
    nombre_eps?: string | null;
    regulador_local?: string | null;
    esquema_tarifario?: string | null;
    ruc_equivalente?: string | null;
    estado?: string | null;
    pais?: Prisma.paisCreateNestedOneWithoutEpsInput;
    region?: Prisma.regionCreateNestedOneWithoutEpsInput;
    localidades?: Prisma.localidadCreateNestedManyWithoutEpsInput;
    rutas?: Prisma.rutaCreateNestedManyWithoutEpsInput;
    suministros?: Prisma.suministroCreateNestedManyWithoutEpsInput;
    ordenTrabajos?: Prisma.orden_trabajoCreateNestedManyWithoutEpsInput;
    indicadors?: Prisma.indicadorCreateNestedManyWithoutEpsInput;
    usuarios?: Prisma.usuarioCreateNestedManyWithoutEpsInput;
    fichas?: Prisma.fichaCreateNestedManyWithoutEpsInput;
    tipoPredios?: Prisma.tipo_predioCreateNestedManyWithoutEpsInput;
    actividadDelPredios?: Prisma.actividad_del_predioCreateNestedManyWithoutEpsInput;
    georeferenciaPredios?: Prisma.georeferencia_predioCreateNestedManyWithoutEpsInput;
    medidorPredios?: Prisma.medidor_predioCreateNestedManyWithoutEpsInput;
    ubicacionConexions?: Prisma.ubicacion_conexionCreateNestedManyWithoutEpsInput;
    georeferenciaConexions?: Prisma.georeferencia_conexionCreateNestedManyWithoutEpsInput;
    situacionConexions?: Prisma.situacion_conexionCreateNestedManyWithoutEpsInput;
    estadoCajas?: Prisma.estado_cajaCreateNestedManyWithoutEpsInput;
    lugarConexions?: Prisma.lugar_conexionCreateNestedManyWithoutEpsInput;
    datosConexionImpedimentos?: Prisma.datos_conexion_impedimentosCreateNestedManyWithoutEpsInput;
    conexionAguaPredios?: Prisma.conexion_agua_predioCreateNestedManyWithoutEpsInput;
    estadoCajaDesagues?: Prisma.estado_caja_desagueCreateNestedManyWithoutEpsInput;
    ubicacionConexionDesagues?: Prisma.ubicacion_conexion_desagueCreateNestedManyWithoutEpsInput;
    georreferenciaDesagues?: Prisma.georreferencia_desagueCreateNestedManyWithoutEpsInput;
    usoDesagues?: Prisma.uso_desagueCreateNestedManyWithoutEpsInput;
    inspeccionDesagues?: Prisma.inspeccion_desagueCreateNestedManyWithoutEpsInput;
    verificados?: Prisma.verificadoCreateNestedManyWithoutEpsInput;
};
export type epsUncheckedCreateWithoutCondicionDelPrediosInput = {
    id_eps?: number;
    id_pais?: number | null;
    id_region?: number | null;
    codigo_eps?: string | null;
    nombre_eps?: string | null;
    regulador_local?: string | null;
    esquema_tarifario?: string | null;
    ruc_equivalente?: string | null;
    estado?: string | null;
    localidades?: Prisma.localidadUncheckedCreateNestedManyWithoutEpsInput;
    rutas?: Prisma.rutaUncheckedCreateNestedManyWithoutEpsInput;
    suministros?: Prisma.suministroUncheckedCreateNestedManyWithoutEpsInput;
    ordenTrabajos?: Prisma.orden_trabajoUncheckedCreateNestedManyWithoutEpsInput;
    indicadors?: Prisma.indicadorUncheckedCreateNestedManyWithoutEpsInput;
    usuarios?: Prisma.usuarioUncheckedCreateNestedManyWithoutEpsInput;
    fichas?: Prisma.fichaUncheckedCreateNestedManyWithoutEpsInput;
    tipoPredios?: Prisma.tipo_predioUncheckedCreateNestedManyWithoutEpsInput;
    actividadDelPredios?: Prisma.actividad_del_predioUncheckedCreateNestedManyWithoutEpsInput;
    georeferenciaPredios?: Prisma.georeferencia_predioUncheckedCreateNestedManyWithoutEpsInput;
    medidorPredios?: Prisma.medidor_predioUncheckedCreateNestedManyWithoutEpsInput;
    ubicacionConexions?: Prisma.ubicacion_conexionUncheckedCreateNestedManyWithoutEpsInput;
    georeferenciaConexions?: Prisma.georeferencia_conexionUncheckedCreateNestedManyWithoutEpsInput;
    situacionConexions?: Prisma.situacion_conexionUncheckedCreateNestedManyWithoutEpsInput;
    estadoCajas?: Prisma.estado_cajaUncheckedCreateNestedManyWithoutEpsInput;
    lugarConexions?: Prisma.lugar_conexionUncheckedCreateNestedManyWithoutEpsInput;
    datosConexionImpedimentos?: Prisma.datos_conexion_impedimentosUncheckedCreateNestedManyWithoutEpsInput;
    conexionAguaPredios?: Prisma.conexion_agua_predioUncheckedCreateNestedManyWithoutEpsInput;
    estadoCajaDesagues?: Prisma.estado_caja_desagueUncheckedCreateNestedManyWithoutEpsInput;
    ubicacionConexionDesagues?: Prisma.ubicacion_conexion_desagueUncheckedCreateNestedManyWithoutEpsInput;
    georreferenciaDesagues?: Prisma.georreferencia_desagueUncheckedCreateNestedManyWithoutEpsInput;
    usoDesagues?: Prisma.uso_desagueUncheckedCreateNestedManyWithoutEpsInput;
    inspeccionDesagues?: Prisma.inspeccion_desagueUncheckedCreateNestedManyWithoutEpsInput;
    verificados?: Prisma.verificadoUncheckedCreateNestedManyWithoutEpsInput;
};
export type epsCreateOrConnectWithoutCondicionDelPrediosInput = {
    where: Prisma.epsWhereUniqueInput;
    create: Prisma.XOR<Prisma.epsCreateWithoutCondicionDelPrediosInput, Prisma.epsUncheckedCreateWithoutCondicionDelPrediosInput>;
};
export type epsUpsertWithoutCondicionDelPrediosInput = {
    update: Prisma.XOR<Prisma.epsUpdateWithoutCondicionDelPrediosInput, Prisma.epsUncheckedUpdateWithoutCondicionDelPrediosInput>;
    create: Prisma.XOR<Prisma.epsCreateWithoutCondicionDelPrediosInput, Prisma.epsUncheckedCreateWithoutCondicionDelPrediosInput>;
    where?: Prisma.epsWhereInput;
};
export type epsUpdateToOneWithWhereWithoutCondicionDelPrediosInput = {
    where?: Prisma.epsWhereInput;
    data: Prisma.XOR<Prisma.epsUpdateWithoutCondicionDelPrediosInput, Prisma.epsUncheckedUpdateWithoutCondicionDelPrediosInput>;
};
export type epsUpdateWithoutCondicionDelPrediosInput = {
    codigo_eps?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nombre_eps?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    regulador_local?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    esquema_tarifario?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ruc_equivalente?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pais?: Prisma.paisUpdateOneWithoutEpsNestedInput;
    region?: Prisma.regionUpdateOneWithoutEpsNestedInput;
    localidades?: Prisma.localidadUpdateManyWithoutEpsNestedInput;
    rutas?: Prisma.rutaUpdateManyWithoutEpsNestedInput;
    suministros?: Prisma.suministroUpdateManyWithoutEpsNestedInput;
    ordenTrabajos?: Prisma.orden_trabajoUpdateManyWithoutEpsNestedInput;
    indicadors?: Prisma.indicadorUpdateManyWithoutEpsNestedInput;
    usuarios?: Prisma.usuarioUpdateManyWithoutEpsNestedInput;
    fichas?: Prisma.fichaUpdateManyWithoutEpsNestedInput;
    tipoPredios?: Prisma.tipo_predioUpdateManyWithoutEpsNestedInput;
    actividadDelPredios?: Prisma.actividad_del_predioUpdateManyWithoutEpsNestedInput;
    georeferenciaPredios?: Prisma.georeferencia_predioUpdateManyWithoutEpsNestedInput;
    medidorPredios?: Prisma.medidor_predioUpdateManyWithoutEpsNestedInput;
    ubicacionConexions?: Prisma.ubicacion_conexionUpdateManyWithoutEpsNestedInput;
    georeferenciaConexions?: Prisma.georeferencia_conexionUpdateManyWithoutEpsNestedInput;
    situacionConexions?: Prisma.situacion_conexionUpdateManyWithoutEpsNestedInput;
    estadoCajas?: Prisma.estado_cajaUpdateManyWithoutEpsNestedInput;
    lugarConexions?: Prisma.lugar_conexionUpdateManyWithoutEpsNestedInput;
    datosConexionImpedimentos?: Prisma.datos_conexion_impedimentosUpdateManyWithoutEpsNestedInput;
    conexionAguaPredios?: Prisma.conexion_agua_predioUpdateManyWithoutEpsNestedInput;
    estadoCajaDesagues?: Prisma.estado_caja_desagueUpdateManyWithoutEpsNestedInput;
    ubicacionConexionDesagues?: Prisma.ubicacion_conexion_desagueUpdateManyWithoutEpsNestedInput;
    georreferenciaDesagues?: Prisma.georreferencia_desagueUpdateManyWithoutEpsNestedInput;
    usoDesagues?: Prisma.uso_desagueUpdateManyWithoutEpsNestedInput;
    inspeccionDesagues?: Prisma.inspeccion_desagueUpdateManyWithoutEpsNestedInput;
    verificados?: Prisma.verificadoUpdateManyWithoutEpsNestedInput;
};
export type epsUncheckedUpdateWithoutCondicionDelPrediosInput = {
    id_eps?: Prisma.IntFieldUpdateOperationsInput | number;
    id_pais?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_region?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    codigo_eps?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nombre_eps?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    regulador_local?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    esquema_tarifario?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ruc_equivalente?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    localidades?: Prisma.localidadUncheckedUpdateManyWithoutEpsNestedInput;
    rutas?: Prisma.rutaUncheckedUpdateManyWithoutEpsNestedInput;
    suministros?: Prisma.suministroUncheckedUpdateManyWithoutEpsNestedInput;
    ordenTrabajos?: Prisma.orden_trabajoUncheckedUpdateManyWithoutEpsNestedInput;
    indicadors?: Prisma.indicadorUncheckedUpdateManyWithoutEpsNestedInput;
    usuarios?: Prisma.usuarioUncheckedUpdateManyWithoutEpsNestedInput;
    fichas?: Prisma.fichaUncheckedUpdateManyWithoutEpsNestedInput;
    tipoPredios?: Prisma.tipo_predioUncheckedUpdateManyWithoutEpsNestedInput;
    actividadDelPredios?: Prisma.actividad_del_predioUncheckedUpdateManyWithoutEpsNestedInput;
    georeferenciaPredios?: Prisma.georeferencia_predioUncheckedUpdateManyWithoutEpsNestedInput;
    medidorPredios?: Prisma.medidor_predioUncheckedUpdateManyWithoutEpsNestedInput;
    ubicacionConexions?: Prisma.ubicacion_conexionUncheckedUpdateManyWithoutEpsNestedInput;
    georeferenciaConexions?: Prisma.georeferencia_conexionUncheckedUpdateManyWithoutEpsNestedInput;
    situacionConexions?: Prisma.situacion_conexionUncheckedUpdateManyWithoutEpsNestedInput;
    estadoCajas?: Prisma.estado_cajaUncheckedUpdateManyWithoutEpsNestedInput;
    lugarConexions?: Prisma.lugar_conexionUncheckedUpdateManyWithoutEpsNestedInput;
    datosConexionImpedimentos?: Prisma.datos_conexion_impedimentosUncheckedUpdateManyWithoutEpsNestedInput;
    conexionAguaPredios?: Prisma.conexion_agua_predioUncheckedUpdateManyWithoutEpsNestedInput;
    estadoCajaDesagues?: Prisma.estado_caja_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    ubicacionConexionDesagues?: Prisma.ubicacion_conexion_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    georreferenciaDesagues?: Prisma.georreferencia_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    usoDesagues?: Prisma.uso_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    inspeccionDesagues?: Prisma.inspeccion_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    verificados?: Prisma.verificadoUncheckedUpdateManyWithoutEpsNestedInput;
};
export type epsCreateWithoutMedidorPrediosInput = {
    codigo_eps?: string | null;
    nombre_eps?: string | null;
    regulador_local?: string | null;
    esquema_tarifario?: string | null;
    ruc_equivalente?: string | null;
    estado?: string | null;
    pais?: Prisma.paisCreateNestedOneWithoutEpsInput;
    region?: Prisma.regionCreateNestedOneWithoutEpsInput;
    localidades?: Prisma.localidadCreateNestedManyWithoutEpsInput;
    rutas?: Prisma.rutaCreateNestedManyWithoutEpsInput;
    suministros?: Prisma.suministroCreateNestedManyWithoutEpsInput;
    ordenTrabajos?: Prisma.orden_trabajoCreateNestedManyWithoutEpsInput;
    indicadors?: Prisma.indicadorCreateNestedManyWithoutEpsInput;
    usuarios?: Prisma.usuarioCreateNestedManyWithoutEpsInput;
    fichas?: Prisma.fichaCreateNestedManyWithoutEpsInput;
    tipoPredios?: Prisma.tipo_predioCreateNestedManyWithoutEpsInput;
    actividadDelPredios?: Prisma.actividad_del_predioCreateNestedManyWithoutEpsInput;
    georeferenciaPredios?: Prisma.georeferencia_predioCreateNestedManyWithoutEpsInput;
    condicionDelPredios?: Prisma.condicion_del_predioCreateNestedManyWithoutEpsInput;
    ubicacionConexions?: Prisma.ubicacion_conexionCreateNestedManyWithoutEpsInput;
    georeferenciaConexions?: Prisma.georeferencia_conexionCreateNestedManyWithoutEpsInput;
    situacionConexions?: Prisma.situacion_conexionCreateNestedManyWithoutEpsInput;
    estadoCajas?: Prisma.estado_cajaCreateNestedManyWithoutEpsInput;
    lugarConexions?: Prisma.lugar_conexionCreateNestedManyWithoutEpsInput;
    datosConexionImpedimentos?: Prisma.datos_conexion_impedimentosCreateNestedManyWithoutEpsInput;
    conexionAguaPredios?: Prisma.conexion_agua_predioCreateNestedManyWithoutEpsInput;
    estadoCajaDesagues?: Prisma.estado_caja_desagueCreateNestedManyWithoutEpsInput;
    ubicacionConexionDesagues?: Prisma.ubicacion_conexion_desagueCreateNestedManyWithoutEpsInput;
    georreferenciaDesagues?: Prisma.georreferencia_desagueCreateNestedManyWithoutEpsInput;
    usoDesagues?: Prisma.uso_desagueCreateNestedManyWithoutEpsInput;
    inspeccionDesagues?: Prisma.inspeccion_desagueCreateNestedManyWithoutEpsInput;
    verificados?: Prisma.verificadoCreateNestedManyWithoutEpsInput;
};
export type epsUncheckedCreateWithoutMedidorPrediosInput = {
    id_eps?: number;
    id_pais?: number | null;
    id_region?: number | null;
    codigo_eps?: string | null;
    nombre_eps?: string | null;
    regulador_local?: string | null;
    esquema_tarifario?: string | null;
    ruc_equivalente?: string | null;
    estado?: string | null;
    localidades?: Prisma.localidadUncheckedCreateNestedManyWithoutEpsInput;
    rutas?: Prisma.rutaUncheckedCreateNestedManyWithoutEpsInput;
    suministros?: Prisma.suministroUncheckedCreateNestedManyWithoutEpsInput;
    ordenTrabajos?: Prisma.orden_trabajoUncheckedCreateNestedManyWithoutEpsInput;
    indicadors?: Prisma.indicadorUncheckedCreateNestedManyWithoutEpsInput;
    usuarios?: Prisma.usuarioUncheckedCreateNestedManyWithoutEpsInput;
    fichas?: Prisma.fichaUncheckedCreateNestedManyWithoutEpsInput;
    tipoPredios?: Prisma.tipo_predioUncheckedCreateNestedManyWithoutEpsInput;
    actividadDelPredios?: Prisma.actividad_del_predioUncheckedCreateNestedManyWithoutEpsInput;
    georeferenciaPredios?: Prisma.georeferencia_predioUncheckedCreateNestedManyWithoutEpsInput;
    condicionDelPredios?: Prisma.condicion_del_predioUncheckedCreateNestedManyWithoutEpsInput;
    ubicacionConexions?: Prisma.ubicacion_conexionUncheckedCreateNestedManyWithoutEpsInput;
    georeferenciaConexions?: Prisma.georeferencia_conexionUncheckedCreateNestedManyWithoutEpsInput;
    situacionConexions?: Prisma.situacion_conexionUncheckedCreateNestedManyWithoutEpsInput;
    estadoCajas?: Prisma.estado_cajaUncheckedCreateNestedManyWithoutEpsInput;
    lugarConexions?: Prisma.lugar_conexionUncheckedCreateNestedManyWithoutEpsInput;
    datosConexionImpedimentos?: Prisma.datos_conexion_impedimentosUncheckedCreateNestedManyWithoutEpsInput;
    conexionAguaPredios?: Prisma.conexion_agua_predioUncheckedCreateNestedManyWithoutEpsInput;
    estadoCajaDesagues?: Prisma.estado_caja_desagueUncheckedCreateNestedManyWithoutEpsInput;
    ubicacionConexionDesagues?: Prisma.ubicacion_conexion_desagueUncheckedCreateNestedManyWithoutEpsInput;
    georreferenciaDesagues?: Prisma.georreferencia_desagueUncheckedCreateNestedManyWithoutEpsInput;
    usoDesagues?: Prisma.uso_desagueUncheckedCreateNestedManyWithoutEpsInput;
    inspeccionDesagues?: Prisma.inspeccion_desagueUncheckedCreateNestedManyWithoutEpsInput;
    verificados?: Prisma.verificadoUncheckedCreateNestedManyWithoutEpsInput;
};
export type epsCreateOrConnectWithoutMedidorPrediosInput = {
    where: Prisma.epsWhereUniqueInput;
    create: Prisma.XOR<Prisma.epsCreateWithoutMedidorPrediosInput, Prisma.epsUncheckedCreateWithoutMedidorPrediosInput>;
};
export type epsUpsertWithoutMedidorPrediosInput = {
    update: Prisma.XOR<Prisma.epsUpdateWithoutMedidorPrediosInput, Prisma.epsUncheckedUpdateWithoutMedidorPrediosInput>;
    create: Prisma.XOR<Prisma.epsCreateWithoutMedidorPrediosInput, Prisma.epsUncheckedCreateWithoutMedidorPrediosInput>;
    where?: Prisma.epsWhereInput;
};
export type epsUpdateToOneWithWhereWithoutMedidorPrediosInput = {
    where?: Prisma.epsWhereInput;
    data: Prisma.XOR<Prisma.epsUpdateWithoutMedidorPrediosInput, Prisma.epsUncheckedUpdateWithoutMedidorPrediosInput>;
};
export type epsUpdateWithoutMedidorPrediosInput = {
    codigo_eps?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nombre_eps?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    regulador_local?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    esquema_tarifario?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ruc_equivalente?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pais?: Prisma.paisUpdateOneWithoutEpsNestedInput;
    region?: Prisma.regionUpdateOneWithoutEpsNestedInput;
    localidades?: Prisma.localidadUpdateManyWithoutEpsNestedInput;
    rutas?: Prisma.rutaUpdateManyWithoutEpsNestedInput;
    suministros?: Prisma.suministroUpdateManyWithoutEpsNestedInput;
    ordenTrabajos?: Prisma.orden_trabajoUpdateManyWithoutEpsNestedInput;
    indicadors?: Prisma.indicadorUpdateManyWithoutEpsNestedInput;
    usuarios?: Prisma.usuarioUpdateManyWithoutEpsNestedInput;
    fichas?: Prisma.fichaUpdateManyWithoutEpsNestedInput;
    tipoPredios?: Prisma.tipo_predioUpdateManyWithoutEpsNestedInput;
    actividadDelPredios?: Prisma.actividad_del_predioUpdateManyWithoutEpsNestedInput;
    georeferenciaPredios?: Prisma.georeferencia_predioUpdateManyWithoutEpsNestedInput;
    condicionDelPredios?: Prisma.condicion_del_predioUpdateManyWithoutEpsNestedInput;
    ubicacionConexions?: Prisma.ubicacion_conexionUpdateManyWithoutEpsNestedInput;
    georeferenciaConexions?: Prisma.georeferencia_conexionUpdateManyWithoutEpsNestedInput;
    situacionConexions?: Prisma.situacion_conexionUpdateManyWithoutEpsNestedInput;
    estadoCajas?: Prisma.estado_cajaUpdateManyWithoutEpsNestedInput;
    lugarConexions?: Prisma.lugar_conexionUpdateManyWithoutEpsNestedInput;
    datosConexionImpedimentos?: Prisma.datos_conexion_impedimentosUpdateManyWithoutEpsNestedInput;
    conexionAguaPredios?: Prisma.conexion_agua_predioUpdateManyWithoutEpsNestedInput;
    estadoCajaDesagues?: Prisma.estado_caja_desagueUpdateManyWithoutEpsNestedInput;
    ubicacionConexionDesagues?: Prisma.ubicacion_conexion_desagueUpdateManyWithoutEpsNestedInput;
    georreferenciaDesagues?: Prisma.georreferencia_desagueUpdateManyWithoutEpsNestedInput;
    usoDesagues?: Prisma.uso_desagueUpdateManyWithoutEpsNestedInput;
    inspeccionDesagues?: Prisma.inspeccion_desagueUpdateManyWithoutEpsNestedInput;
    verificados?: Prisma.verificadoUpdateManyWithoutEpsNestedInput;
};
export type epsUncheckedUpdateWithoutMedidorPrediosInput = {
    id_eps?: Prisma.IntFieldUpdateOperationsInput | number;
    id_pais?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_region?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    codigo_eps?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nombre_eps?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    regulador_local?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    esquema_tarifario?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ruc_equivalente?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    localidades?: Prisma.localidadUncheckedUpdateManyWithoutEpsNestedInput;
    rutas?: Prisma.rutaUncheckedUpdateManyWithoutEpsNestedInput;
    suministros?: Prisma.suministroUncheckedUpdateManyWithoutEpsNestedInput;
    ordenTrabajos?: Prisma.orden_trabajoUncheckedUpdateManyWithoutEpsNestedInput;
    indicadors?: Prisma.indicadorUncheckedUpdateManyWithoutEpsNestedInput;
    usuarios?: Prisma.usuarioUncheckedUpdateManyWithoutEpsNestedInput;
    fichas?: Prisma.fichaUncheckedUpdateManyWithoutEpsNestedInput;
    tipoPredios?: Prisma.tipo_predioUncheckedUpdateManyWithoutEpsNestedInput;
    actividadDelPredios?: Prisma.actividad_del_predioUncheckedUpdateManyWithoutEpsNestedInput;
    georeferenciaPredios?: Prisma.georeferencia_predioUncheckedUpdateManyWithoutEpsNestedInput;
    condicionDelPredios?: Prisma.condicion_del_predioUncheckedUpdateManyWithoutEpsNestedInput;
    ubicacionConexions?: Prisma.ubicacion_conexionUncheckedUpdateManyWithoutEpsNestedInput;
    georeferenciaConexions?: Prisma.georeferencia_conexionUncheckedUpdateManyWithoutEpsNestedInput;
    situacionConexions?: Prisma.situacion_conexionUncheckedUpdateManyWithoutEpsNestedInput;
    estadoCajas?: Prisma.estado_cajaUncheckedUpdateManyWithoutEpsNestedInput;
    lugarConexions?: Prisma.lugar_conexionUncheckedUpdateManyWithoutEpsNestedInput;
    datosConexionImpedimentos?: Prisma.datos_conexion_impedimentosUncheckedUpdateManyWithoutEpsNestedInput;
    conexionAguaPredios?: Prisma.conexion_agua_predioUncheckedUpdateManyWithoutEpsNestedInput;
    estadoCajaDesagues?: Prisma.estado_caja_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    ubicacionConexionDesagues?: Prisma.ubicacion_conexion_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    georreferenciaDesagues?: Prisma.georreferencia_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    usoDesagues?: Prisma.uso_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    inspeccionDesagues?: Prisma.inspeccion_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    verificados?: Prisma.verificadoUncheckedUpdateManyWithoutEpsNestedInput;
};
export type epsCreateWithoutUbicacionConexionsInput = {
    codigo_eps?: string | null;
    nombre_eps?: string | null;
    regulador_local?: string | null;
    esquema_tarifario?: string | null;
    ruc_equivalente?: string | null;
    estado?: string | null;
    pais?: Prisma.paisCreateNestedOneWithoutEpsInput;
    region?: Prisma.regionCreateNestedOneWithoutEpsInput;
    localidades?: Prisma.localidadCreateNestedManyWithoutEpsInput;
    rutas?: Prisma.rutaCreateNestedManyWithoutEpsInput;
    suministros?: Prisma.suministroCreateNestedManyWithoutEpsInput;
    ordenTrabajos?: Prisma.orden_trabajoCreateNestedManyWithoutEpsInput;
    indicadors?: Prisma.indicadorCreateNestedManyWithoutEpsInput;
    usuarios?: Prisma.usuarioCreateNestedManyWithoutEpsInput;
    fichas?: Prisma.fichaCreateNestedManyWithoutEpsInput;
    tipoPredios?: Prisma.tipo_predioCreateNestedManyWithoutEpsInput;
    actividadDelPredios?: Prisma.actividad_del_predioCreateNestedManyWithoutEpsInput;
    georeferenciaPredios?: Prisma.georeferencia_predioCreateNestedManyWithoutEpsInput;
    condicionDelPredios?: Prisma.condicion_del_predioCreateNestedManyWithoutEpsInput;
    medidorPredios?: Prisma.medidor_predioCreateNestedManyWithoutEpsInput;
    georeferenciaConexions?: Prisma.georeferencia_conexionCreateNestedManyWithoutEpsInput;
    situacionConexions?: Prisma.situacion_conexionCreateNestedManyWithoutEpsInput;
    estadoCajas?: Prisma.estado_cajaCreateNestedManyWithoutEpsInput;
    lugarConexions?: Prisma.lugar_conexionCreateNestedManyWithoutEpsInput;
    datosConexionImpedimentos?: Prisma.datos_conexion_impedimentosCreateNestedManyWithoutEpsInput;
    conexionAguaPredios?: Prisma.conexion_agua_predioCreateNestedManyWithoutEpsInput;
    estadoCajaDesagues?: Prisma.estado_caja_desagueCreateNestedManyWithoutEpsInput;
    ubicacionConexionDesagues?: Prisma.ubicacion_conexion_desagueCreateNestedManyWithoutEpsInput;
    georreferenciaDesagues?: Prisma.georreferencia_desagueCreateNestedManyWithoutEpsInput;
    usoDesagues?: Prisma.uso_desagueCreateNestedManyWithoutEpsInput;
    inspeccionDesagues?: Prisma.inspeccion_desagueCreateNestedManyWithoutEpsInput;
    verificados?: Prisma.verificadoCreateNestedManyWithoutEpsInput;
};
export type epsUncheckedCreateWithoutUbicacionConexionsInput = {
    id_eps?: number;
    id_pais?: number | null;
    id_region?: number | null;
    codigo_eps?: string | null;
    nombre_eps?: string | null;
    regulador_local?: string | null;
    esquema_tarifario?: string | null;
    ruc_equivalente?: string | null;
    estado?: string | null;
    localidades?: Prisma.localidadUncheckedCreateNestedManyWithoutEpsInput;
    rutas?: Prisma.rutaUncheckedCreateNestedManyWithoutEpsInput;
    suministros?: Prisma.suministroUncheckedCreateNestedManyWithoutEpsInput;
    ordenTrabajos?: Prisma.orden_trabajoUncheckedCreateNestedManyWithoutEpsInput;
    indicadors?: Prisma.indicadorUncheckedCreateNestedManyWithoutEpsInput;
    usuarios?: Prisma.usuarioUncheckedCreateNestedManyWithoutEpsInput;
    fichas?: Prisma.fichaUncheckedCreateNestedManyWithoutEpsInput;
    tipoPredios?: Prisma.tipo_predioUncheckedCreateNestedManyWithoutEpsInput;
    actividadDelPredios?: Prisma.actividad_del_predioUncheckedCreateNestedManyWithoutEpsInput;
    georeferenciaPredios?: Prisma.georeferencia_predioUncheckedCreateNestedManyWithoutEpsInput;
    condicionDelPredios?: Prisma.condicion_del_predioUncheckedCreateNestedManyWithoutEpsInput;
    medidorPredios?: Prisma.medidor_predioUncheckedCreateNestedManyWithoutEpsInput;
    georeferenciaConexions?: Prisma.georeferencia_conexionUncheckedCreateNestedManyWithoutEpsInput;
    situacionConexions?: Prisma.situacion_conexionUncheckedCreateNestedManyWithoutEpsInput;
    estadoCajas?: Prisma.estado_cajaUncheckedCreateNestedManyWithoutEpsInput;
    lugarConexions?: Prisma.lugar_conexionUncheckedCreateNestedManyWithoutEpsInput;
    datosConexionImpedimentos?: Prisma.datos_conexion_impedimentosUncheckedCreateNestedManyWithoutEpsInput;
    conexionAguaPredios?: Prisma.conexion_agua_predioUncheckedCreateNestedManyWithoutEpsInput;
    estadoCajaDesagues?: Prisma.estado_caja_desagueUncheckedCreateNestedManyWithoutEpsInput;
    ubicacionConexionDesagues?: Prisma.ubicacion_conexion_desagueUncheckedCreateNestedManyWithoutEpsInput;
    georreferenciaDesagues?: Prisma.georreferencia_desagueUncheckedCreateNestedManyWithoutEpsInput;
    usoDesagues?: Prisma.uso_desagueUncheckedCreateNestedManyWithoutEpsInput;
    inspeccionDesagues?: Prisma.inspeccion_desagueUncheckedCreateNestedManyWithoutEpsInput;
    verificados?: Prisma.verificadoUncheckedCreateNestedManyWithoutEpsInput;
};
export type epsCreateOrConnectWithoutUbicacionConexionsInput = {
    where: Prisma.epsWhereUniqueInput;
    create: Prisma.XOR<Prisma.epsCreateWithoutUbicacionConexionsInput, Prisma.epsUncheckedCreateWithoutUbicacionConexionsInput>;
};
export type epsUpsertWithoutUbicacionConexionsInput = {
    update: Prisma.XOR<Prisma.epsUpdateWithoutUbicacionConexionsInput, Prisma.epsUncheckedUpdateWithoutUbicacionConexionsInput>;
    create: Prisma.XOR<Prisma.epsCreateWithoutUbicacionConexionsInput, Prisma.epsUncheckedCreateWithoutUbicacionConexionsInput>;
    where?: Prisma.epsWhereInput;
};
export type epsUpdateToOneWithWhereWithoutUbicacionConexionsInput = {
    where?: Prisma.epsWhereInput;
    data: Prisma.XOR<Prisma.epsUpdateWithoutUbicacionConexionsInput, Prisma.epsUncheckedUpdateWithoutUbicacionConexionsInput>;
};
export type epsUpdateWithoutUbicacionConexionsInput = {
    codigo_eps?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nombre_eps?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    regulador_local?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    esquema_tarifario?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ruc_equivalente?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pais?: Prisma.paisUpdateOneWithoutEpsNestedInput;
    region?: Prisma.regionUpdateOneWithoutEpsNestedInput;
    localidades?: Prisma.localidadUpdateManyWithoutEpsNestedInput;
    rutas?: Prisma.rutaUpdateManyWithoutEpsNestedInput;
    suministros?: Prisma.suministroUpdateManyWithoutEpsNestedInput;
    ordenTrabajos?: Prisma.orden_trabajoUpdateManyWithoutEpsNestedInput;
    indicadors?: Prisma.indicadorUpdateManyWithoutEpsNestedInput;
    usuarios?: Prisma.usuarioUpdateManyWithoutEpsNestedInput;
    fichas?: Prisma.fichaUpdateManyWithoutEpsNestedInput;
    tipoPredios?: Prisma.tipo_predioUpdateManyWithoutEpsNestedInput;
    actividadDelPredios?: Prisma.actividad_del_predioUpdateManyWithoutEpsNestedInput;
    georeferenciaPredios?: Prisma.georeferencia_predioUpdateManyWithoutEpsNestedInput;
    condicionDelPredios?: Prisma.condicion_del_predioUpdateManyWithoutEpsNestedInput;
    medidorPredios?: Prisma.medidor_predioUpdateManyWithoutEpsNestedInput;
    georeferenciaConexions?: Prisma.georeferencia_conexionUpdateManyWithoutEpsNestedInput;
    situacionConexions?: Prisma.situacion_conexionUpdateManyWithoutEpsNestedInput;
    estadoCajas?: Prisma.estado_cajaUpdateManyWithoutEpsNestedInput;
    lugarConexions?: Prisma.lugar_conexionUpdateManyWithoutEpsNestedInput;
    datosConexionImpedimentos?: Prisma.datos_conexion_impedimentosUpdateManyWithoutEpsNestedInput;
    conexionAguaPredios?: Prisma.conexion_agua_predioUpdateManyWithoutEpsNestedInput;
    estadoCajaDesagues?: Prisma.estado_caja_desagueUpdateManyWithoutEpsNestedInput;
    ubicacionConexionDesagues?: Prisma.ubicacion_conexion_desagueUpdateManyWithoutEpsNestedInput;
    georreferenciaDesagues?: Prisma.georreferencia_desagueUpdateManyWithoutEpsNestedInput;
    usoDesagues?: Prisma.uso_desagueUpdateManyWithoutEpsNestedInput;
    inspeccionDesagues?: Prisma.inspeccion_desagueUpdateManyWithoutEpsNestedInput;
    verificados?: Prisma.verificadoUpdateManyWithoutEpsNestedInput;
};
export type epsUncheckedUpdateWithoutUbicacionConexionsInput = {
    id_eps?: Prisma.IntFieldUpdateOperationsInput | number;
    id_pais?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_region?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    codigo_eps?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nombre_eps?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    regulador_local?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    esquema_tarifario?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ruc_equivalente?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    localidades?: Prisma.localidadUncheckedUpdateManyWithoutEpsNestedInput;
    rutas?: Prisma.rutaUncheckedUpdateManyWithoutEpsNestedInput;
    suministros?: Prisma.suministroUncheckedUpdateManyWithoutEpsNestedInput;
    ordenTrabajos?: Prisma.orden_trabajoUncheckedUpdateManyWithoutEpsNestedInput;
    indicadors?: Prisma.indicadorUncheckedUpdateManyWithoutEpsNestedInput;
    usuarios?: Prisma.usuarioUncheckedUpdateManyWithoutEpsNestedInput;
    fichas?: Prisma.fichaUncheckedUpdateManyWithoutEpsNestedInput;
    tipoPredios?: Prisma.tipo_predioUncheckedUpdateManyWithoutEpsNestedInput;
    actividadDelPredios?: Prisma.actividad_del_predioUncheckedUpdateManyWithoutEpsNestedInput;
    georeferenciaPredios?: Prisma.georeferencia_predioUncheckedUpdateManyWithoutEpsNestedInput;
    condicionDelPredios?: Prisma.condicion_del_predioUncheckedUpdateManyWithoutEpsNestedInput;
    medidorPredios?: Prisma.medidor_predioUncheckedUpdateManyWithoutEpsNestedInput;
    georeferenciaConexions?: Prisma.georeferencia_conexionUncheckedUpdateManyWithoutEpsNestedInput;
    situacionConexions?: Prisma.situacion_conexionUncheckedUpdateManyWithoutEpsNestedInput;
    estadoCajas?: Prisma.estado_cajaUncheckedUpdateManyWithoutEpsNestedInput;
    lugarConexions?: Prisma.lugar_conexionUncheckedUpdateManyWithoutEpsNestedInput;
    datosConexionImpedimentos?: Prisma.datos_conexion_impedimentosUncheckedUpdateManyWithoutEpsNestedInput;
    conexionAguaPredios?: Prisma.conexion_agua_predioUncheckedUpdateManyWithoutEpsNestedInput;
    estadoCajaDesagues?: Prisma.estado_caja_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    ubicacionConexionDesagues?: Prisma.ubicacion_conexion_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    georreferenciaDesagues?: Prisma.georreferencia_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    usoDesagues?: Prisma.uso_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    inspeccionDesagues?: Prisma.inspeccion_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    verificados?: Prisma.verificadoUncheckedUpdateManyWithoutEpsNestedInput;
};
export type epsCreateWithoutGeoreferenciaConexionsInput = {
    codigo_eps?: string | null;
    nombre_eps?: string | null;
    regulador_local?: string | null;
    esquema_tarifario?: string | null;
    ruc_equivalente?: string | null;
    estado?: string | null;
    pais?: Prisma.paisCreateNestedOneWithoutEpsInput;
    region?: Prisma.regionCreateNestedOneWithoutEpsInput;
    localidades?: Prisma.localidadCreateNestedManyWithoutEpsInput;
    rutas?: Prisma.rutaCreateNestedManyWithoutEpsInput;
    suministros?: Prisma.suministroCreateNestedManyWithoutEpsInput;
    ordenTrabajos?: Prisma.orden_trabajoCreateNestedManyWithoutEpsInput;
    indicadors?: Prisma.indicadorCreateNestedManyWithoutEpsInput;
    usuarios?: Prisma.usuarioCreateNestedManyWithoutEpsInput;
    fichas?: Prisma.fichaCreateNestedManyWithoutEpsInput;
    tipoPredios?: Prisma.tipo_predioCreateNestedManyWithoutEpsInput;
    actividadDelPredios?: Prisma.actividad_del_predioCreateNestedManyWithoutEpsInput;
    georeferenciaPredios?: Prisma.georeferencia_predioCreateNestedManyWithoutEpsInput;
    condicionDelPredios?: Prisma.condicion_del_predioCreateNestedManyWithoutEpsInput;
    medidorPredios?: Prisma.medidor_predioCreateNestedManyWithoutEpsInput;
    ubicacionConexions?: Prisma.ubicacion_conexionCreateNestedManyWithoutEpsInput;
    situacionConexions?: Prisma.situacion_conexionCreateNestedManyWithoutEpsInput;
    estadoCajas?: Prisma.estado_cajaCreateNestedManyWithoutEpsInput;
    lugarConexions?: Prisma.lugar_conexionCreateNestedManyWithoutEpsInput;
    datosConexionImpedimentos?: Prisma.datos_conexion_impedimentosCreateNestedManyWithoutEpsInput;
    conexionAguaPredios?: Prisma.conexion_agua_predioCreateNestedManyWithoutEpsInput;
    estadoCajaDesagues?: Prisma.estado_caja_desagueCreateNestedManyWithoutEpsInput;
    ubicacionConexionDesagues?: Prisma.ubicacion_conexion_desagueCreateNestedManyWithoutEpsInput;
    georreferenciaDesagues?: Prisma.georreferencia_desagueCreateNestedManyWithoutEpsInput;
    usoDesagues?: Prisma.uso_desagueCreateNestedManyWithoutEpsInput;
    inspeccionDesagues?: Prisma.inspeccion_desagueCreateNestedManyWithoutEpsInput;
    verificados?: Prisma.verificadoCreateNestedManyWithoutEpsInput;
};
export type epsUncheckedCreateWithoutGeoreferenciaConexionsInput = {
    id_eps?: number;
    id_pais?: number | null;
    id_region?: number | null;
    codigo_eps?: string | null;
    nombre_eps?: string | null;
    regulador_local?: string | null;
    esquema_tarifario?: string | null;
    ruc_equivalente?: string | null;
    estado?: string | null;
    localidades?: Prisma.localidadUncheckedCreateNestedManyWithoutEpsInput;
    rutas?: Prisma.rutaUncheckedCreateNestedManyWithoutEpsInput;
    suministros?: Prisma.suministroUncheckedCreateNestedManyWithoutEpsInput;
    ordenTrabajos?: Prisma.orden_trabajoUncheckedCreateNestedManyWithoutEpsInput;
    indicadors?: Prisma.indicadorUncheckedCreateNestedManyWithoutEpsInput;
    usuarios?: Prisma.usuarioUncheckedCreateNestedManyWithoutEpsInput;
    fichas?: Prisma.fichaUncheckedCreateNestedManyWithoutEpsInput;
    tipoPredios?: Prisma.tipo_predioUncheckedCreateNestedManyWithoutEpsInput;
    actividadDelPredios?: Prisma.actividad_del_predioUncheckedCreateNestedManyWithoutEpsInput;
    georeferenciaPredios?: Prisma.georeferencia_predioUncheckedCreateNestedManyWithoutEpsInput;
    condicionDelPredios?: Prisma.condicion_del_predioUncheckedCreateNestedManyWithoutEpsInput;
    medidorPredios?: Prisma.medidor_predioUncheckedCreateNestedManyWithoutEpsInput;
    ubicacionConexions?: Prisma.ubicacion_conexionUncheckedCreateNestedManyWithoutEpsInput;
    situacionConexions?: Prisma.situacion_conexionUncheckedCreateNestedManyWithoutEpsInput;
    estadoCajas?: Prisma.estado_cajaUncheckedCreateNestedManyWithoutEpsInput;
    lugarConexions?: Prisma.lugar_conexionUncheckedCreateNestedManyWithoutEpsInput;
    datosConexionImpedimentos?: Prisma.datos_conexion_impedimentosUncheckedCreateNestedManyWithoutEpsInput;
    conexionAguaPredios?: Prisma.conexion_agua_predioUncheckedCreateNestedManyWithoutEpsInput;
    estadoCajaDesagues?: Prisma.estado_caja_desagueUncheckedCreateNestedManyWithoutEpsInput;
    ubicacionConexionDesagues?: Prisma.ubicacion_conexion_desagueUncheckedCreateNestedManyWithoutEpsInput;
    georreferenciaDesagues?: Prisma.georreferencia_desagueUncheckedCreateNestedManyWithoutEpsInput;
    usoDesagues?: Prisma.uso_desagueUncheckedCreateNestedManyWithoutEpsInput;
    inspeccionDesagues?: Prisma.inspeccion_desagueUncheckedCreateNestedManyWithoutEpsInput;
    verificados?: Prisma.verificadoUncheckedCreateNestedManyWithoutEpsInput;
};
export type epsCreateOrConnectWithoutGeoreferenciaConexionsInput = {
    where: Prisma.epsWhereUniqueInput;
    create: Prisma.XOR<Prisma.epsCreateWithoutGeoreferenciaConexionsInput, Prisma.epsUncheckedCreateWithoutGeoreferenciaConexionsInput>;
};
export type epsUpsertWithoutGeoreferenciaConexionsInput = {
    update: Prisma.XOR<Prisma.epsUpdateWithoutGeoreferenciaConexionsInput, Prisma.epsUncheckedUpdateWithoutGeoreferenciaConexionsInput>;
    create: Prisma.XOR<Prisma.epsCreateWithoutGeoreferenciaConexionsInput, Prisma.epsUncheckedCreateWithoutGeoreferenciaConexionsInput>;
    where?: Prisma.epsWhereInput;
};
export type epsUpdateToOneWithWhereWithoutGeoreferenciaConexionsInput = {
    where?: Prisma.epsWhereInput;
    data: Prisma.XOR<Prisma.epsUpdateWithoutGeoreferenciaConexionsInput, Prisma.epsUncheckedUpdateWithoutGeoreferenciaConexionsInput>;
};
export type epsUpdateWithoutGeoreferenciaConexionsInput = {
    codigo_eps?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nombre_eps?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    regulador_local?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    esquema_tarifario?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ruc_equivalente?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pais?: Prisma.paisUpdateOneWithoutEpsNestedInput;
    region?: Prisma.regionUpdateOneWithoutEpsNestedInput;
    localidades?: Prisma.localidadUpdateManyWithoutEpsNestedInput;
    rutas?: Prisma.rutaUpdateManyWithoutEpsNestedInput;
    suministros?: Prisma.suministroUpdateManyWithoutEpsNestedInput;
    ordenTrabajos?: Prisma.orden_trabajoUpdateManyWithoutEpsNestedInput;
    indicadors?: Prisma.indicadorUpdateManyWithoutEpsNestedInput;
    usuarios?: Prisma.usuarioUpdateManyWithoutEpsNestedInput;
    fichas?: Prisma.fichaUpdateManyWithoutEpsNestedInput;
    tipoPredios?: Prisma.tipo_predioUpdateManyWithoutEpsNestedInput;
    actividadDelPredios?: Prisma.actividad_del_predioUpdateManyWithoutEpsNestedInput;
    georeferenciaPredios?: Prisma.georeferencia_predioUpdateManyWithoutEpsNestedInput;
    condicionDelPredios?: Prisma.condicion_del_predioUpdateManyWithoutEpsNestedInput;
    medidorPredios?: Prisma.medidor_predioUpdateManyWithoutEpsNestedInput;
    ubicacionConexions?: Prisma.ubicacion_conexionUpdateManyWithoutEpsNestedInput;
    situacionConexions?: Prisma.situacion_conexionUpdateManyWithoutEpsNestedInput;
    estadoCajas?: Prisma.estado_cajaUpdateManyWithoutEpsNestedInput;
    lugarConexions?: Prisma.lugar_conexionUpdateManyWithoutEpsNestedInput;
    datosConexionImpedimentos?: Prisma.datos_conexion_impedimentosUpdateManyWithoutEpsNestedInput;
    conexionAguaPredios?: Prisma.conexion_agua_predioUpdateManyWithoutEpsNestedInput;
    estadoCajaDesagues?: Prisma.estado_caja_desagueUpdateManyWithoutEpsNestedInput;
    ubicacionConexionDesagues?: Prisma.ubicacion_conexion_desagueUpdateManyWithoutEpsNestedInput;
    georreferenciaDesagues?: Prisma.georreferencia_desagueUpdateManyWithoutEpsNestedInput;
    usoDesagues?: Prisma.uso_desagueUpdateManyWithoutEpsNestedInput;
    inspeccionDesagues?: Prisma.inspeccion_desagueUpdateManyWithoutEpsNestedInput;
    verificados?: Prisma.verificadoUpdateManyWithoutEpsNestedInput;
};
export type epsUncheckedUpdateWithoutGeoreferenciaConexionsInput = {
    id_eps?: Prisma.IntFieldUpdateOperationsInput | number;
    id_pais?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_region?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    codigo_eps?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nombre_eps?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    regulador_local?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    esquema_tarifario?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ruc_equivalente?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    localidades?: Prisma.localidadUncheckedUpdateManyWithoutEpsNestedInput;
    rutas?: Prisma.rutaUncheckedUpdateManyWithoutEpsNestedInput;
    suministros?: Prisma.suministroUncheckedUpdateManyWithoutEpsNestedInput;
    ordenTrabajos?: Prisma.orden_trabajoUncheckedUpdateManyWithoutEpsNestedInput;
    indicadors?: Prisma.indicadorUncheckedUpdateManyWithoutEpsNestedInput;
    usuarios?: Prisma.usuarioUncheckedUpdateManyWithoutEpsNestedInput;
    fichas?: Prisma.fichaUncheckedUpdateManyWithoutEpsNestedInput;
    tipoPredios?: Prisma.tipo_predioUncheckedUpdateManyWithoutEpsNestedInput;
    actividadDelPredios?: Prisma.actividad_del_predioUncheckedUpdateManyWithoutEpsNestedInput;
    georeferenciaPredios?: Prisma.georeferencia_predioUncheckedUpdateManyWithoutEpsNestedInput;
    condicionDelPredios?: Prisma.condicion_del_predioUncheckedUpdateManyWithoutEpsNestedInput;
    medidorPredios?: Prisma.medidor_predioUncheckedUpdateManyWithoutEpsNestedInput;
    ubicacionConexions?: Prisma.ubicacion_conexionUncheckedUpdateManyWithoutEpsNestedInput;
    situacionConexions?: Prisma.situacion_conexionUncheckedUpdateManyWithoutEpsNestedInput;
    estadoCajas?: Prisma.estado_cajaUncheckedUpdateManyWithoutEpsNestedInput;
    lugarConexions?: Prisma.lugar_conexionUncheckedUpdateManyWithoutEpsNestedInput;
    datosConexionImpedimentos?: Prisma.datos_conexion_impedimentosUncheckedUpdateManyWithoutEpsNestedInput;
    conexionAguaPredios?: Prisma.conexion_agua_predioUncheckedUpdateManyWithoutEpsNestedInput;
    estadoCajaDesagues?: Prisma.estado_caja_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    ubicacionConexionDesagues?: Prisma.ubicacion_conexion_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    georreferenciaDesagues?: Prisma.georreferencia_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    usoDesagues?: Prisma.uso_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    inspeccionDesagues?: Prisma.inspeccion_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    verificados?: Prisma.verificadoUncheckedUpdateManyWithoutEpsNestedInput;
};
export type epsCreateWithoutSituacionConexionsInput = {
    codigo_eps?: string | null;
    nombre_eps?: string | null;
    regulador_local?: string | null;
    esquema_tarifario?: string | null;
    ruc_equivalente?: string | null;
    estado?: string | null;
    pais?: Prisma.paisCreateNestedOneWithoutEpsInput;
    region?: Prisma.regionCreateNestedOneWithoutEpsInput;
    localidades?: Prisma.localidadCreateNestedManyWithoutEpsInput;
    rutas?: Prisma.rutaCreateNestedManyWithoutEpsInput;
    suministros?: Prisma.suministroCreateNestedManyWithoutEpsInput;
    ordenTrabajos?: Prisma.orden_trabajoCreateNestedManyWithoutEpsInput;
    indicadors?: Prisma.indicadorCreateNestedManyWithoutEpsInput;
    usuarios?: Prisma.usuarioCreateNestedManyWithoutEpsInput;
    fichas?: Prisma.fichaCreateNestedManyWithoutEpsInput;
    tipoPredios?: Prisma.tipo_predioCreateNestedManyWithoutEpsInput;
    actividadDelPredios?: Prisma.actividad_del_predioCreateNestedManyWithoutEpsInput;
    georeferenciaPredios?: Prisma.georeferencia_predioCreateNestedManyWithoutEpsInput;
    condicionDelPredios?: Prisma.condicion_del_predioCreateNestedManyWithoutEpsInput;
    medidorPredios?: Prisma.medidor_predioCreateNestedManyWithoutEpsInput;
    ubicacionConexions?: Prisma.ubicacion_conexionCreateNestedManyWithoutEpsInput;
    georeferenciaConexions?: Prisma.georeferencia_conexionCreateNestedManyWithoutEpsInput;
    estadoCajas?: Prisma.estado_cajaCreateNestedManyWithoutEpsInput;
    lugarConexions?: Prisma.lugar_conexionCreateNestedManyWithoutEpsInput;
    datosConexionImpedimentos?: Prisma.datos_conexion_impedimentosCreateNestedManyWithoutEpsInput;
    conexionAguaPredios?: Prisma.conexion_agua_predioCreateNestedManyWithoutEpsInput;
    estadoCajaDesagues?: Prisma.estado_caja_desagueCreateNestedManyWithoutEpsInput;
    ubicacionConexionDesagues?: Prisma.ubicacion_conexion_desagueCreateNestedManyWithoutEpsInput;
    georreferenciaDesagues?: Prisma.georreferencia_desagueCreateNestedManyWithoutEpsInput;
    usoDesagues?: Prisma.uso_desagueCreateNestedManyWithoutEpsInput;
    inspeccionDesagues?: Prisma.inspeccion_desagueCreateNestedManyWithoutEpsInput;
    verificados?: Prisma.verificadoCreateNestedManyWithoutEpsInput;
};
export type epsUncheckedCreateWithoutSituacionConexionsInput = {
    id_eps?: number;
    id_pais?: number | null;
    id_region?: number | null;
    codigo_eps?: string | null;
    nombre_eps?: string | null;
    regulador_local?: string | null;
    esquema_tarifario?: string | null;
    ruc_equivalente?: string | null;
    estado?: string | null;
    localidades?: Prisma.localidadUncheckedCreateNestedManyWithoutEpsInput;
    rutas?: Prisma.rutaUncheckedCreateNestedManyWithoutEpsInput;
    suministros?: Prisma.suministroUncheckedCreateNestedManyWithoutEpsInput;
    ordenTrabajos?: Prisma.orden_trabajoUncheckedCreateNestedManyWithoutEpsInput;
    indicadors?: Prisma.indicadorUncheckedCreateNestedManyWithoutEpsInput;
    usuarios?: Prisma.usuarioUncheckedCreateNestedManyWithoutEpsInput;
    fichas?: Prisma.fichaUncheckedCreateNestedManyWithoutEpsInput;
    tipoPredios?: Prisma.tipo_predioUncheckedCreateNestedManyWithoutEpsInput;
    actividadDelPredios?: Prisma.actividad_del_predioUncheckedCreateNestedManyWithoutEpsInput;
    georeferenciaPredios?: Prisma.georeferencia_predioUncheckedCreateNestedManyWithoutEpsInput;
    condicionDelPredios?: Prisma.condicion_del_predioUncheckedCreateNestedManyWithoutEpsInput;
    medidorPredios?: Prisma.medidor_predioUncheckedCreateNestedManyWithoutEpsInput;
    ubicacionConexions?: Prisma.ubicacion_conexionUncheckedCreateNestedManyWithoutEpsInput;
    georeferenciaConexions?: Prisma.georeferencia_conexionUncheckedCreateNestedManyWithoutEpsInput;
    estadoCajas?: Prisma.estado_cajaUncheckedCreateNestedManyWithoutEpsInput;
    lugarConexions?: Prisma.lugar_conexionUncheckedCreateNestedManyWithoutEpsInput;
    datosConexionImpedimentos?: Prisma.datos_conexion_impedimentosUncheckedCreateNestedManyWithoutEpsInput;
    conexionAguaPredios?: Prisma.conexion_agua_predioUncheckedCreateNestedManyWithoutEpsInput;
    estadoCajaDesagues?: Prisma.estado_caja_desagueUncheckedCreateNestedManyWithoutEpsInput;
    ubicacionConexionDesagues?: Prisma.ubicacion_conexion_desagueUncheckedCreateNestedManyWithoutEpsInput;
    georreferenciaDesagues?: Prisma.georreferencia_desagueUncheckedCreateNestedManyWithoutEpsInput;
    usoDesagues?: Prisma.uso_desagueUncheckedCreateNestedManyWithoutEpsInput;
    inspeccionDesagues?: Prisma.inspeccion_desagueUncheckedCreateNestedManyWithoutEpsInput;
    verificados?: Prisma.verificadoUncheckedCreateNestedManyWithoutEpsInput;
};
export type epsCreateOrConnectWithoutSituacionConexionsInput = {
    where: Prisma.epsWhereUniqueInput;
    create: Prisma.XOR<Prisma.epsCreateWithoutSituacionConexionsInput, Prisma.epsUncheckedCreateWithoutSituacionConexionsInput>;
};
export type epsUpsertWithoutSituacionConexionsInput = {
    update: Prisma.XOR<Prisma.epsUpdateWithoutSituacionConexionsInput, Prisma.epsUncheckedUpdateWithoutSituacionConexionsInput>;
    create: Prisma.XOR<Prisma.epsCreateWithoutSituacionConexionsInput, Prisma.epsUncheckedCreateWithoutSituacionConexionsInput>;
    where?: Prisma.epsWhereInput;
};
export type epsUpdateToOneWithWhereWithoutSituacionConexionsInput = {
    where?: Prisma.epsWhereInput;
    data: Prisma.XOR<Prisma.epsUpdateWithoutSituacionConexionsInput, Prisma.epsUncheckedUpdateWithoutSituacionConexionsInput>;
};
export type epsUpdateWithoutSituacionConexionsInput = {
    codigo_eps?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nombre_eps?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    regulador_local?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    esquema_tarifario?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ruc_equivalente?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pais?: Prisma.paisUpdateOneWithoutEpsNestedInput;
    region?: Prisma.regionUpdateOneWithoutEpsNestedInput;
    localidades?: Prisma.localidadUpdateManyWithoutEpsNestedInput;
    rutas?: Prisma.rutaUpdateManyWithoutEpsNestedInput;
    suministros?: Prisma.suministroUpdateManyWithoutEpsNestedInput;
    ordenTrabajos?: Prisma.orden_trabajoUpdateManyWithoutEpsNestedInput;
    indicadors?: Prisma.indicadorUpdateManyWithoutEpsNestedInput;
    usuarios?: Prisma.usuarioUpdateManyWithoutEpsNestedInput;
    fichas?: Prisma.fichaUpdateManyWithoutEpsNestedInput;
    tipoPredios?: Prisma.tipo_predioUpdateManyWithoutEpsNestedInput;
    actividadDelPredios?: Prisma.actividad_del_predioUpdateManyWithoutEpsNestedInput;
    georeferenciaPredios?: Prisma.georeferencia_predioUpdateManyWithoutEpsNestedInput;
    condicionDelPredios?: Prisma.condicion_del_predioUpdateManyWithoutEpsNestedInput;
    medidorPredios?: Prisma.medidor_predioUpdateManyWithoutEpsNestedInput;
    ubicacionConexions?: Prisma.ubicacion_conexionUpdateManyWithoutEpsNestedInput;
    georeferenciaConexions?: Prisma.georeferencia_conexionUpdateManyWithoutEpsNestedInput;
    estadoCajas?: Prisma.estado_cajaUpdateManyWithoutEpsNestedInput;
    lugarConexions?: Prisma.lugar_conexionUpdateManyWithoutEpsNestedInput;
    datosConexionImpedimentos?: Prisma.datos_conexion_impedimentosUpdateManyWithoutEpsNestedInput;
    conexionAguaPredios?: Prisma.conexion_agua_predioUpdateManyWithoutEpsNestedInput;
    estadoCajaDesagues?: Prisma.estado_caja_desagueUpdateManyWithoutEpsNestedInput;
    ubicacionConexionDesagues?: Prisma.ubicacion_conexion_desagueUpdateManyWithoutEpsNestedInput;
    georreferenciaDesagues?: Prisma.georreferencia_desagueUpdateManyWithoutEpsNestedInput;
    usoDesagues?: Prisma.uso_desagueUpdateManyWithoutEpsNestedInput;
    inspeccionDesagues?: Prisma.inspeccion_desagueUpdateManyWithoutEpsNestedInput;
    verificados?: Prisma.verificadoUpdateManyWithoutEpsNestedInput;
};
export type epsUncheckedUpdateWithoutSituacionConexionsInput = {
    id_eps?: Prisma.IntFieldUpdateOperationsInput | number;
    id_pais?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_region?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    codigo_eps?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nombre_eps?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    regulador_local?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    esquema_tarifario?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ruc_equivalente?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    localidades?: Prisma.localidadUncheckedUpdateManyWithoutEpsNestedInput;
    rutas?: Prisma.rutaUncheckedUpdateManyWithoutEpsNestedInput;
    suministros?: Prisma.suministroUncheckedUpdateManyWithoutEpsNestedInput;
    ordenTrabajos?: Prisma.orden_trabajoUncheckedUpdateManyWithoutEpsNestedInput;
    indicadors?: Prisma.indicadorUncheckedUpdateManyWithoutEpsNestedInput;
    usuarios?: Prisma.usuarioUncheckedUpdateManyWithoutEpsNestedInput;
    fichas?: Prisma.fichaUncheckedUpdateManyWithoutEpsNestedInput;
    tipoPredios?: Prisma.tipo_predioUncheckedUpdateManyWithoutEpsNestedInput;
    actividadDelPredios?: Prisma.actividad_del_predioUncheckedUpdateManyWithoutEpsNestedInput;
    georeferenciaPredios?: Prisma.georeferencia_predioUncheckedUpdateManyWithoutEpsNestedInput;
    condicionDelPredios?: Prisma.condicion_del_predioUncheckedUpdateManyWithoutEpsNestedInput;
    medidorPredios?: Prisma.medidor_predioUncheckedUpdateManyWithoutEpsNestedInput;
    ubicacionConexions?: Prisma.ubicacion_conexionUncheckedUpdateManyWithoutEpsNestedInput;
    georeferenciaConexions?: Prisma.georeferencia_conexionUncheckedUpdateManyWithoutEpsNestedInput;
    estadoCajas?: Prisma.estado_cajaUncheckedUpdateManyWithoutEpsNestedInput;
    lugarConexions?: Prisma.lugar_conexionUncheckedUpdateManyWithoutEpsNestedInput;
    datosConexionImpedimentos?: Prisma.datos_conexion_impedimentosUncheckedUpdateManyWithoutEpsNestedInput;
    conexionAguaPredios?: Prisma.conexion_agua_predioUncheckedUpdateManyWithoutEpsNestedInput;
    estadoCajaDesagues?: Prisma.estado_caja_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    ubicacionConexionDesagues?: Prisma.ubicacion_conexion_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    georreferenciaDesagues?: Prisma.georreferencia_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    usoDesagues?: Prisma.uso_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    inspeccionDesagues?: Prisma.inspeccion_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    verificados?: Prisma.verificadoUncheckedUpdateManyWithoutEpsNestedInput;
};
export type epsCreateWithoutEstadoCajasInput = {
    codigo_eps?: string | null;
    nombre_eps?: string | null;
    regulador_local?: string | null;
    esquema_tarifario?: string | null;
    ruc_equivalente?: string | null;
    estado?: string | null;
    pais?: Prisma.paisCreateNestedOneWithoutEpsInput;
    region?: Prisma.regionCreateNestedOneWithoutEpsInput;
    localidades?: Prisma.localidadCreateNestedManyWithoutEpsInput;
    rutas?: Prisma.rutaCreateNestedManyWithoutEpsInput;
    suministros?: Prisma.suministroCreateNestedManyWithoutEpsInput;
    ordenTrabajos?: Prisma.orden_trabajoCreateNestedManyWithoutEpsInput;
    indicadors?: Prisma.indicadorCreateNestedManyWithoutEpsInput;
    usuarios?: Prisma.usuarioCreateNestedManyWithoutEpsInput;
    fichas?: Prisma.fichaCreateNestedManyWithoutEpsInput;
    tipoPredios?: Prisma.tipo_predioCreateNestedManyWithoutEpsInput;
    actividadDelPredios?: Prisma.actividad_del_predioCreateNestedManyWithoutEpsInput;
    georeferenciaPredios?: Prisma.georeferencia_predioCreateNestedManyWithoutEpsInput;
    condicionDelPredios?: Prisma.condicion_del_predioCreateNestedManyWithoutEpsInput;
    medidorPredios?: Prisma.medidor_predioCreateNestedManyWithoutEpsInput;
    ubicacionConexions?: Prisma.ubicacion_conexionCreateNestedManyWithoutEpsInput;
    georeferenciaConexions?: Prisma.georeferencia_conexionCreateNestedManyWithoutEpsInput;
    situacionConexions?: Prisma.situacion_conexionCreateNestedManyWithoutEpsInput;
    lugarConexions?: Prisma.lugar_conexionCreateNestedManyWithoutEpsInput;
    datosConexionImpedimentos?: Prisma.datos_conexion_impedimentosCreateNestedManyWithoutEpsInput;
    conexionAguaPredios?: Prisma.conexion_agua_predioCreateNestedManyWithoutEpsInput;
    estadoCajaDesagues?: Prisma.estado_caja_desagueCreateNestedManyWithoutEpsInput;
    ubicacionConexionDesagues?: Prisma.ubicacion_conexion_desagueCreateNestedManyWithoutEpsInput;
    georreferenciaDesagues?: Prisma.georreferencia_desagueCreateNestedManyWithoutEpsInput;
    usoDesagues?: Prisma.uso_desagueCreateNestedManyWithoutEpsInput;
    inspeccionDesagues?: Prisma.inspeccion_desagueCreateNestedManyWithoutEpsInput;
    verificados?: Prisma.verificadoCreateNestedManyWithoutEpsInput;
};
export type epsUncheckedCreateWithoutEstadoCajasInput = {
    id_eps?: number;
    id_pais?: number | null;
    id_region?: number | null;
    codigo_eps?: string | null;
    nombre_eps?: string | null;
    regulador_local?: string | null;
    esquema_tarifario?: string | null;
    ruc_equivalente?: string | null;
    estado?: string | null;
    localidades?: Prisma.localidadUncheckedCreateNestedManyWithoutEpsInput;
    rutas?: Prisma.rutaUncheckedCreateNestedManyWithoutEpsInput;
    suministros?: Prisma.suministroUncheckedCreateNestedManyWithoutEpsInput;
    ordenTrabajos?: Prisma.orden_trabajoUncheckedCreateNestedManyWithoutEpsInput;
    indicadors?: Prisma.indicadorUncheckedCreateNestedManyWithoutEpsInput;
    usuarios?: Prisma.usuarioUncheckedCreateNestedManyWithoutEpsInput;
    fichas?: Prisma.fichaUncheckedCreateNestedManyWithoutEpsInput;
    tipoPredios?: Prisma.tipo_predioUncheckedCreateNestedManyWithoutEpsInput;
    actividadDelPredios?: Prisma.actividad_del_predioUncheckedCreateNestedManyWithoutEpsInput;
    georeferenciaPredios?: Prisma.georeferencia_predioUncheckedCreateNestedManyWithoutEpsInput;
    condicionDelPredios?: Prisma.condicion_del_predioUncheckedCreateNestedManyWithoutEpsInput;
    medidorPredios?: Prisma.medidor_predioUncheckedCreateNestedManyWithoutEpsInput;
    ubicacionConexions?: Prisma.ubicacion_conexionUncheckedCreateNestedManyWithoutEpsInput;
    georeferenciaConexions?: Prisma.georeferencia_conexionUncheckedCreateNestedManyWithoutEpsInput;
    situacionConexions?: Prisma.situacion_conexionUncheckedCreateNestedManyWithoutEpsInput;
    lugarConexions?: Prisma.lugar_conexionUncheckedCreateNestedManyWithoutEpsInput;
    datosConexionImpedimentos?: Prisma.datos_conexion_impedimentosUncheckedCreateNestedManyWithoutEpsInput;
    conexionAguaPredios?: Prisma.conexion_agua_predioUncheckedCreateNestedManyWithoutEpsInput;
    estadoCajaDesagues?: Prisma.estado_caja_desagueUncheckedCreateNestedManyWithoutEpsInput;
    ubicacionConexionDesagues?: Prisma.ubicacion_conexion_desagueUncheckedCreateNestedManyWithoutEpsInput;
    georreferenciaDesagues?: Prisma.georreferencia_desagueUncheckedCreateNestedManyWithoutEpsInput;
    usoDesagues?: Prisma.uso_desagueUncheckedCreateNestedManyWithoutEpsInput;
    inspeccionDesagues?: Prisma.inspeccion_desagueUncheckedCreateNestedManyWithoutEpsInput;
    verificados?: Prisma.verificadoUncheckedCreateNestedManyWithoutEpsInput;
};
export type epsCreateOrConnectWithoutEstadoCajasInput = {
    where: Prisma.epsWhereUniqueInput;
    create: Prisma.XOR<Prisma.epsCreateWithoutEstadoCajasInput, Prisma.epsUncheckedCreateWithoutEstadoCajasInput>;
};
export type epsUpsertWithoutEstadoCajasInput = {
    update: Prisma.XOR<Prisma.epsUpdateWithoutEstadoCajasInput, Prisma.epsUncheckedUpdateWithoutEstadoCajasInput>;
    create: Prisma.XOR<Prisma.epsCreateWithoutEstadoCajasInput, Prisma.epsUncheckedCreateWithoutEstadoCajasInput>;
    where?: Prisma.epsWhereInput;
};
export type epsUpdateToOneWithWhereWithoutEstadoCajasInput = {
    where?: Prisma.epsWhereInput;
    data: Prisma.XOR<Prisma.epsUpdateWithoutEstadoCajasInput, Prisma.epsUncheckedUpdateWithoutEstadoCajasInput>;
};
export type epsUpdateWithoutEstadoCajasInput = {
    codigo_eps?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nombre_eps?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    regulador_local?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    esquema_tarifario?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ruc_equivalente?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pais?: Prisma.paisUpdateOneWithoutEpsNestedInput;
    region?: Prisma.regionUpdateOneWithoutEpsNestedInput;
    localidades?: Prisma.localidadUpdateManyWithoutEpsNestedInput;
    rutas?: Prisma.rutaUpdateManyWithoutEpsNestedInput;
    suministros?: Prisma.suministroUpdateManyWithoutEpsNestedInput;
    ordenTrabajos?: Prisma.orden_trabajoUpdateManyWithoutEpsNestedInput;
    indicadors?: Prisma.indicadorUpdateManyWithoutEpsNestedInput;
    usuarios?: Prisma.usuarioUpdateManyWithoutEpsNestedInput;
    fichas?: Prisma.fichaUpdateManyWithoutEpsNestedInput;
    tipoPredios?: Prisma.tipo_predioUpdateManyWithoutEpsNestedInput;
    actividadDelPredios?: Prisma.actividad_del_predioUpdateManyWithoutEpsNestedInput;
    georeferenciaPredios?: Prisma.georeferencia_predioUpdateManyWithoutEpsNestedInput;
    condicionDelPredios?: Prisma.condicion_del_predioUpdateManyWithoutEpsNestedInput;
    medidorPredios?: Prisma.medidor_predioUpdateManyWithoutEpsNestedInput;
    ubicacionConexions?: Prisma.ubicacion_conexionUpdateManyWithoutEpsNestedInput;
    georeferenciaConexions?: Prisma.georeferencia_conexionUpdateManyWithoutEpsNestedInput;
    situacionConexions?: Prisma.situacion_conexionUpdateManyWithoutEpsNestedInput;
    lugarConexions?: Prisma.lugar_conexionUpdateManyWithoutEpsNestedInput;
    datosConexionImpedimentos?: Prisma.datos_conexion_impedimentosUpdateManyWithoutEpsNestedInput;
    conexionAguaPredios?: Prisma.conexion_agua_predioUpdateManyWithoutEpsNestedInput;
    estadoCajaDesagues?: Prisma.estado_caja_desagueUpdateManyWithoutEpsNestedInput;
    ubicacionConexionDesagues?: Prisma.ubicacion_conexion_desagueUpdateManyWithoutEpsNestedInput;
    georreferenciaDesagues?: Prisma.georreferencia_desagueUpdateManyWithoutEpsNestedInput;
    usoDesagues?: Prisma.uso_desagueUpdateManyWithoutEpsNestedInput;
    inspeccionDesagues?: Prisma.inspeccion_desagueUpdateManyWithoutEpsNestedInput;
    verificados?: Prisma.verificadoUpdateManyWithoutEpsNestedInput;
};
export type epsUncheckedUpdateWithoutEstadoCajasInput = {
    id_eps?: Prisma.IntFieldUpdateOperationsInput | number;
    id_pais?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_region?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    codigo_eps?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nombre_eps?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    regulador_local?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    esquema_tarifario?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ruc_equivalente?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    localidades?: Prisma.localidadUncheckedUpdateManyWithoutEpsNestedInput;
    rutas?: Prisma.rutaUncheckedUpdateManyWithoutEpsNestedInput;
    suministros?: Prisma.suministroUncheckedUpdateManyWithoutEpsNestedInput;
    ordenTrabajos?: Prisma.orden_trabajoUncheckedUpdateManyWithoutEpsNestedInput;
    indicadors?: Prisma.indicadorUncheckedUpdateManyWithoutEpsNestedInput;
    usuarios?: Prisma.usuarioUncheckedUpdateManyWithoutEpsNestedInput;
    fichas?: Prisma.fichaUncheckedUpdateManyWithoutEpsNestedInput;
    tipoPredios?: Prisma.tipo_predioUncheckedUpdateManyWithoutEpsNestedInput;
    actividadDelPredios?: Prisma.actividad_del_predioUncheckedUpdateManyWithoutEpsNestedInput;
    georeferenciaPredios?: Prisma.georeferencia_predioUncheckedUpdateManyWithoutEpsNestedInput;
    condicionDelPredios?: Prisma.condicion_del_predioUncheckedUpdateManyWithoutEpsNestedInput;
    medidorPredios?: Prisma.medidor_predioUncheckedUpdateManyWithoutEpsNestedInput;
    ubicacionConexions?: Prisma.ubicacion_conexionUncheckedUpdateManyWithoutEpsNestedInput;
    georeferenciaConexions?: Prisma.georeferencia_conexionUncheckedUpdateManyWithoutEpsNestedInput;
    situacionConexions?: Prisma.situacion_conexionUncheckedUpdateManyWithoutEpsNestedInput;
    lugarConexions?: Prisma.lugar_conexionUncheckedUpdateManyWithoutEpsNestedInput;
    datosConexionImpedimentos?: Prisma.datos_conexion_impedimentosUncheckedUpdateManyWithoutEpsNestedInput;
    conexionAguaPredios?: Prisma.conexion_agua_predioUncheckedUpdateManyWithoutEpsNestedInput;
    estadoCajaDesagues?: Prisma.estado_caja_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    ubicacionConexionDesagues?: Prisma.ubicacion_conexion_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    georreferenciaDesagues?: Prisma.georreferencia_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    usoDesagues?: Prisma.uso_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    inspeccionDesagues?: Prisma.inspeccion_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    verificados?: Prisma.verificadoUncheckedUpdateManyWithoutEpsNestedInput;
};
export type epsCreateWithoutLugarConexionsInput = {
    codigo_eps?: string | null;
    nombre_eps?: string | null;
    regulador_local?: string | null;
    esquema_tarifario?: string | null;
    ruc_equivalente?: string | null;
    estado?: string | null;
    pais?: Prisma.paisCreateNestedOneWithoutEpsInput;
    region?: Prisma.regionCreateNestedOneWithoutEpsInput;
    localidades?: Prisma.localidadCreateNestedManyWithoutEpsInput;
    rutas?: Prisma.rutaCreateNestedManyWithoutEpsInput;
    suministros?: Prisma.suministroCreateNestedManyWithoutEpsInput;
    ordenTrabajos?: Prisma.orden_trabajoCreateNestedManyWithoutEpsInput;
    indicadors?: Prisma.indicadorCreateNestedManyWithoutEpsInput;
    usuarios?: Prisma.usuarioCreateNestedManyWithoutEpsInput;
    fichas?: Prisma.fichaCreateNestedManyWithoutEpsInput;
    tipoPredios?: Prisma.tipo_predioCreateNestedManyWithoutEpsInput;
    actividadDelPredios?: Prisma.actividad_del_predioCreateNestedManyWithoutEpsInput;
    georeferenciaPredios?: Prisma.georeferencia_predioCreateNestedManyWithoutEpsInput;
    condicionDelPredios?: Prisma.condicion_del_predioCreateNestedManyWithoutEpsInput;
    medidorPredios?: Prisma.medidor_predioCreateNestedManyWithoutEpsInput;
    ubicacionConexions?: Prisma.ubicacion_conexionCreateNestedManyWithoutEpsInput;
    georeferenciaConexions?: Prisma.georeferencia_conexionCreateNestedManyWithoutEpsInput;
    situacionConexions?: Prisma.situacion_conexionCreateNestedManyWithoutEpsInput;
    estadoCajas?: Prisma.estado_cajaCreateNestedManyWithoutEpsInput;
    datosConexionImpedimentos?: Prisma.datos_conexion_impedimentosCreateNestedManyWithoutEpsInput;
    conexionAguaPredios?: Prisma.conexion_agua_predioCreateNestedManyWithoutEpsInput;
    estadoCajaDesagues?: Prisma.estado_caja_desagueCreateNestedManyWithoutEpsInput;
    ubicacionConexionDesagues?: Prisma.ubicacion_conexion_desagueCreateNestedManyWithoutEpsInput;
    georreferenciaDesagues?: Prisma.georreferencia_desagueCreateNestedManyWithoutEpsInput;
    usoDesagues?: Prisma.uso_desagueCreateNestedManyWithoutEpsInput;
    inspeccionDesagues?: Prisma.inspeccion_desagueCreateNestedManyWithoutEpsInput;
    verificados?: Prisma.verificadoCreateNestedManyWithoutEpsInput;
};
export type epsUncheckedCreateWithoutLugarConexionsInput = {
    id_eps?: number;
    id_pais?: number | null;
    id_region?: number | null;
    codigo_eps?: string | null;
    nombre_eps?: string | null;
    regulador_local?: string | null;
    esquema_tarifario?: string | null;
    ruc_equivalente?: string | null;
    estado?: string | null;
    localidades?: Prisma.localidadUncheckedCreateNestedManyWithoutEpsInput;
    rutas?: Prisma.rutaUncheckedCreateNestedManyWithoutEpsInput;
    suministros?: Prisma.suministroUncheckedCreateNestedManyWithoutEpsInput;
    ordenTrabajos?: Prisma.orden_trabajoUncheckedCreateNestedManyWithoutEpsInput;
    indicadors?: Prisma.indicadorUncheckedCreateNestedManyWithoutEpsInput;
    usuarios?: Prisma.usuarioUncheckedCreateNestedManyWithoutEpsInput;
    fichas?: Prisma.fichaUncheckedCreateNestedManyWithoutEpsInput;
    tipoPredios?: Prisma.tipo_predioUncheckedCreateNestedManyWithoutEpsInput;
    actividadDelPredios?: Prisma.actividad_del_predioUncheckedCreateNestedManyWithoutEpsInput;
    georeferenciaPredios?: Prisma.georeferencia_predioUncheckedCreateNestedManyWithoutEpsInput;
    condicionDelPredios?: Prisma.condicion_del_predioUncheckedCreateNestedManyWithoutEpsInput;
    medidorPredios?: Prisma.medidor_predioUncheckedCreateNestedManyWithoutEpsInput;
    ubicacionConexions?: Prisma.ubicacion_conexionUncheckedCreateNestedManyWithoutEpsInput;
    georeferenciaConexions?: Prisma.georeferencia_conexionUncheckedCreateNestedManyWithoutEpsInput;
    situacionConexions?: Prisma.situacion_conexionUncheckedCreateNestedManyWithoutEpsInput;
    estadoCajas?: Prisma.estado_cajaUncheckedCreateNestedManyWithoutEpsInput;
    datosConexionImpedimentos?: Prisma.datos_conexion_impedimentosUncheckedCreateNestedManyWithoutEpsInput;
    conexionAguaPredios?: Prisma.conexion_agua_predioUncheckedCreateNestedManyWithoutEpsInput;
    estadoCajaDesagues?: Prisma.estado_caja_desagueUncheckedCreateNestedManyWithoutEpsInput;
    ubicacionConexionDesagues?: Prisma.ubicacion_conexion_desagueUncheckedCreateNestedManyWithoutEpsInput;
    georreferenciaDesagues?: Prisma.georreferencia_desagueUncheckedCreateNestedManyWithoutEpsInput;
    usoDesagues?: Prisma.uso_desagueUncheckedCreateNestedManyWithoutEpsInput;
    inspeccionDesagues?: Prisma.inspeccion_desagueUncheckedCreateNestedManyWithoutEpsInput;
    verificados?: Prisma.verificadoUncheckedCreateNestedManyWithoutEpsInput;
};
export type epsCreateOrConnectWithoutLugarConexionsInput = {
    where: Prisma.epsWhereUniqueInput;
    create: Prisma.XOR<Prisma.epsCreateWithoutLugarConexionsInput, Prisma.epsUncheckedCreateWithoutLugarConexionsInput>;
};
export type epsUpsertWithoutLugarConexionsInput = {
    update: Prisma.XOR<Prisma.epsUpdateWithoutLugarConexionsInput, Prisma.epsUncheckedUpdateWithoutLugarConexionsInput>;
    create: Prisma.XOR<Prisma.epsCreateWithoutLugarConexionsInput, Prisma.epsUncheckedCreateWithoutLugarConexionsInput>;
    where?: Prisma.epsWhereInput;
};
export type epsUpdateToOneWithWhereWithoutLugarConexionsInput = {
    where?: Prisma.epsWhereInput;
    data: Prisma.XOR<Prisma.epsUpdateWithoutLugarConexionsInput, Prisma.epsUncheckedUpdateWithoutLugarConexionsInput>;
};
export type epsUpdateWithoutLugarConexionsInput = {
    codigo_eps?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nombre_eps?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    regulador_local?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    esquema_tarifario?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ruc_equivalente?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pais?: Prisma.paisUpdateOneWithoutEpsNestedInput;
    region?: Prisma.regionUpdateOneWithoutEpsNestedInput;
    localidades?: Prisma.localidadUpdateManyWithoutEpsNestedInput;
    rutas?: Prisma.rutaUpdateManyWithoutEpsNestedInput;
    suministros?: Prisma.suministroUpdateManyWithoutEpsNestedInput;
    ordenTrabajos?: Prisma.orden_trabajoUpdateManyWithoutEpsNestedInput;
    indicadors?: Prisma.indicadorUpdateManyWithoutEpsNestedInput;
    usuarios?: Prisma.usuarioUpdateManyWithoutEpsNestedInput;
    fichas?: Prisma.fichaUpdateManyWithoutEpsNestedInput;
    tipoPredios?: Prisma.tipo_predioUpdateManyWithoutEpsNestedInput;
    actividadDelPredios?: Prisma.actividad_del_predioUpdateManyWithoutEpsNestedInput;
    georeferenciaPredios?: Prisma.georeferencia_predioUpdateManyWithoutEpsNestedInput;
    condicionDelPredios?: Prisma.condicion_del_predioUpdateManyWithoutEpsNestedInput;
    medidorPredios?: Prisma.medidor_predioUpdateManyWithoutEpsNestedInput;
    ubicacionConexions?: Prisma.ubicacion_conexionUpdateManyWithoutEpsNestedInput;
    georeferenciaConexions?: Prisma.georeferencia_conexionUpdateManyWithoutEpsNestedInput;
    situacionConexions?: Prisma.situacion_conexionUpdateManyWithoutEpsNestedInput;
    estadoCajas?: Prisma.estado_cajaUpdateManyWithoutEpsNestedInput;
    datosConexionImpedimentos?: Prisma.datos_conexion_impedimentosUpdateManyWithoutEpsNestedInput;
    conexionAguaPredios?: Prisma.conexion_agua_predioUpdateManyWithoutEpsNestedInput;
    estadoCajaDesagues?: Prisma.estado_caja_desagueUpdateManyWithoutEpsNestedInput;
    ubicacionConexionDesagues?: Prisma.ubicacion_conexion_desagueUpdateManyWithoutEpsNestedInput;
    georreferenciaDesagues?: Prisma.georreferencia_desagueUpdateManyWithoutEpsNestedInput;
    usoDesagues?: Prisma.uso_desagueUpdateManyWithoutEpsNestedInput;
    inspeccionDesagues?: Prisma.inspeccion_desagueUpdateManyWithoutEpsNestedInput;
    verificados?: Prisma.verificadoUpdateManyWithoutEpsNestedInput;
};
export type epsUncheckedUpdateWithoutLugarConexionsInput = {
    id_eps?: Prisma.IntFieldUpdateOperationsInput | number;
    id_pais?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_region?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    codigo_eps?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nombre_eps?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    regulador_local?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    esquema_tarifario?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ruc_equivalente?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    localidades?: Prisma.localidadUncheckedUpdateManyWithoutEpsNestedInput;
    rutas?: Prisma.rutaUncheckedUpdateManyWithoutEpsNestedInput;
    suministros?: Prisma.suministroUncheckedUpdateManyWithoutEpsNestedInput;
    ordenTrabajos?: Prisma.orden_trabajoUncheckedUpdateManyWithoutEpsNestedInput;
    indicadors?: Prisma.indicadorUncheckedUpdateManyWithoutEpsNestedInput;
    usuarios?: Prisma.usuarioUncheckedUpdateManyWithoutEpsNestedInput;
    fichas?: Prisma.fichaUncheckedUpdateManyWithoutEpsNestedInput;
    tipoPredios?: Prisma.tipo_predioUncheckedUpdateManyWithoutEpsNestedInput;
    actividadDelPredios?: Prisma.actividad_del_predioUncheckedUpdateManyWithoutEpsNestedInput;
    georeferenciaPredios?: Prisma.georeferencia_predioUncheckedUpdateManyWithoutEpsNestedInput;
    condicionDelPredios?: Prisma.condicion_del_predioUncheckedUpdateManyWithoutEpsNestedInput;
    medidorPredios?: Prisma.medidor_predioUncheckedUpdateManyWithoutEpsNestedInput;
    ubicacionConexions?: Prisma.ubicacion_conexionUncheckedUpdateManyWithoutEpsNestedInput;
    georeferenciaConexions?: Prisma.georeferencia_conexionUncheckedUpdateManyWithoutEpsNestedInput;
    situacionConexions?: Prisma.situacion_conexionUncheckedUpdateManyWithoutEpsNestedInput;
    estadoCajas?: Prisma.estado_cajaUncheckedUpdateManyWithoutEpsNestedInput;
    datosConexionImpedimentos?: Prisma.datos_conexion_impedimentosUncheckedUpdateManyWithoutEpsNestedInput;
    conexionAguaPredios?: Prisma.conexion_agua_predioUncheckedUpdateManyWithoutEpsNestedInput;
    estadoCajaDesagues?: Prisma.estado_caja_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    ubicacionConexionDesagues?: Prisma.ubicacion_conexion_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    georreferenciaDesagues?: Prisma.georreferencia_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    usoDesagues?: Prisma.uso_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    inspeccionDesagues?: Prisma.inspeccion_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    verificados?: Prisma.verificadoUncheckedUpdateManyWithoutEpsNestedInput;
};
export type epsCreateWithoutDatosConexionImpedimentosInput = {
    codigo_eps?: string | null;
    nombre_eps?: string | null;
    regulador_local?: string | null;
    esquema_tarifario?: string | null;
    ruc_equivalente?: string | null;
    estado?: string | null;
    pais?: Prisma.paisCreateNestedOneWithoutEpsInput;
    region?: Prisma.regionCreateNestedOneWithoutEpsInput;
    localidades?: Prisma.localidadCreateNestedManyWithoutEpsInput;
    rutas?: Prisma.rutaCreateNestedManyWithoutEpsInput;
    suministros?: Prisma.suministroCreateNestedManyWithoutEpsInput;
    ordenTrabajos?: Prisma.orden_trabajoCreateNestedManyWithoutEpsInput;
    indicadors?: Prisma.indicadorCreateNestedManyWithoutEpsInput;
    usuarios?: Prisma.usuarioCreateNestedManyWithoutEpsInput;
    fichas?: Prisma.fichaCreateNestedManyWithoutEpsInput;
    tipoPredios?: Prisma.tipo_predioCreateNestedManyWithoutEpsInput;
    actividadDelPredios?: Prisma.actividad_del_predioCreateNestedManyWithoutEpsInput;
    georeferenciaPredios?: Prisma.georeferencia_predioCreateNestedManyWithoutEpsInput;
    condicionDelPredios?: Prisma.condicion_del_predioCreateNestedManyWithoutEpsInput;
    medidorPredios?: Prisma.medidor_predioCreateNestedManyWithoutEpsInput;
    ubicacionConexions?: Prisma.ubicacion_conexionCreateNestedManyWithoutEpsInput;
    georeferenciaConexions?: Prisma.georeferencia_conexionCreateNestedManyWithoutEpsInput;
    situacionConexions?: Prisma.situacion_conexionCreateNestedManyWithoutEpsInput;
    estadoCajas?: Prisma.estado_cajaCreateNestedManyWithoutEpsInput;
    lugarConexions?: Prisma.lugar_conexionCreateNestedManyWithoutEpsInput;
    conexionAguaPredios?: Prisma.conexion_agua_predioCreateNestedManyWithoutEpsInput;
    estadoCajaDesagues?: Prisma.estado_caja_desagueCreateNestedManyWithoutEpsInput;
    ubicacionConexionDesagues?: Prisma.ubicacion_conexion_desagueCreateNestedManyWithoutEpsInput;
    georreferenciaDesagues?: Prisma.georreferencia_desagueCreateNestedManyWithoutEpsInput;
    usoDesagues?: Prisma.uso_desagueCreateNestedManyWithoutEpsInput;
    inspeccionDesagues?: Prisma.inspeccion_desagueCreateNestedManyWithoutEpsInput;
    verificados?: Prisma.verificadoCreateNestedManyWithoutEpsInput;
};
export type epsUncheckedCreateWithoutDatosConexionImpedimentosInput = {
    id_eps?: number;
    id_pais?: number | null;
    id_region?: number | null;
    codigo_eps?: string | null;
    nombre_eps?: string | null;
    regulador_local?: string | null;
    esquema_tarifario?: string | null;
    ruc_equivalente?: string | null;
    estado?: string | null;
    localidades?: Prisma.localidadUncheckedCreateNestedManyWithoutEpsInput;
    rutas?: Prisma.rutaUncheckedCreateNestedManyWithoutEpsInput;
    suministros?: Prisma.suministroUncheckedCreateNestedManyWithoutEpsInput;
    ordenTrabajos?: Prisma.orden_trabajoUncheckedCreateNestedManyWithoutEpsInput;
    indicadors?: Prisma.indicadorUncheckedCreateNestedManyWithoutEpsInput;
    usuarios?: Prisma.usuarioUncheckedCreateNestedManyWithoutEpsInput;
    fichas?: Prisma.fichaUncheckedCreateNestedManyWithoutEpsInput;
    tipoPredios?: Prisma.tipo_predioUncheckedCreateNestedManyWithoutEpsInput;
    actividadDelPredios?: Prisma.actividad_del_predioUncheckedCreateNestedManyWithoutEpsInput;
    georeferenciaPredios?: Prisma.georeferencia_predioUncheckedCreateNestedManyWithoutEpsInput;
    condicionDelPredios?: Prisma.condicion_del_predioUncheckedCreateNestedManyWithoutEpsInput;
    medidorPredios?: Prisma.medidor_predioUncheckedCreateNestedManyWithoutEpsInput;
    ubicacionConexions?: Prisma.ubicacion_conexionUncheckedCreateNestedManyWithoutEpsInput;
    georeferenciaConexions?: Prisma.georeferencia_conexionUncheckedCreateNestedManyWithoutEpsInput;
    situacionConexions?: Prisma.situacion_conexionUncheckedCreateNestedManyWithoutEpsInput;
    estadoCajas?: Prisma.estado_cajaUncheckedCreateNestedManyWithoutEpsInput;
    lugarConexions?: Prisma.lugar_conexionUncheckedCreateNestedManyWithoutEpsInput;
    conexionAguaPredios?: Prisma.conexion_agua_predioUncheckedCreateNestedManyWithoutEpsInput;
    estadoCajaDesagues?: Prisma.estado_caja_desagueUncheckedCreateNestedManyWithoutEpsInput;
    ubicacionConexionDesagues?: Prisma.ubicacion_conexion_desagueUncheckedCreateNestedManyWithoutEpsInput;
    georreferenciaDesagues?: Prisma.georreferencia_desagueUncheckedCreateNestedManyWithoutEpsInput;
    usoDesagues?: Prisma.uso_desagueUncheckedCreateNestedManyWithoutEpsInput;
    inspeccionDesagues?: Prisma.inspeccion_desagueUncheckedCreateNestedManyWithoutEpsInput;
    verificados?: Prisma.verificadoUncheckedCreateNestedManyWithoutEpsInput;
};
export type epsCreateOrConnectWithoutDatosConexionImpedimentosInput = {
    where: Prisma.epsWhereUniqueInput;
    create: Prisma.XOR<Prisma.epsCreateWithoutDatosConexionImpedimentosInput, Prisma.epsUncheckedCreateWithoutDatosConexionImpedimentosInput>;
};
export type epsUpsertWithoutDatosConexionImpedimentosInput = {
    update: Prisma.XOR<Prisma.epsUpdateWithoutDatosConexionImpedimentosInput, Prisma.epsUncheckedUpdateWithoutDatosConexionImpedimentosInput>;
    create: Prisma.XOR<Prisma.epsCreateWithoutDatosConexionImpedimentosInput, Prisma.epsUncheckedCreateWithoutDatosConexionImpedimentosInput>;
    where?: Prisma.epsWhereInput;
};
export type epsUpdateToOneWithWhereWithoutDatosConexionImpedimentosInput = {
    where?: Prisma.epsWhereInput;
    data: Prisma.XOR<Prisma.epsUpdateWithoutDatosConexionImpedimentosInput, Prisma.epsUncheckedUpdateWithoutDatosConexionImpedimentosInput>;
};
export type epsUpdateWithoutDatosConexionImpedimentosInput = {
    codigo_eps?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nombre_eps?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    regulador_local?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    esquema_tarifario?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ruc_equivalente?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pais?: Prisma.paisUpdateOneWithoutEpsNestedInput;
    region?: Prisma.regionUpdateOneWithoutEpsNestedInput;
    localidades?: Prisma.localidadUpdateManyWithoutEpsNestedInput;
    rutas?: Prisma.rutaUpdateManyWithoutEpsNestedInput;
    suministros?: Prisma.suministroUpdateManyWithoutEpsNestedInput;
    ordenTrabajos?: Prisma.orden_trabajoUpdateManyWithoutEpsNestedInput;
    indicadors?: Prisma.indicadorUpdateManyWithoutEpsNestedInput;
    usuarios?: Prisma.usuarioUpdateManyWithoutEpsNestedInput;
    fichas?: Prisma.fichaUpdateManyWithoutEpsNestedInput;
    tipoPredios?: Prisma.tipo_predioUpdateManyWithoutEpsNestedInput;
    actividadDelPredios?: Prisma.actividad_del_predioUpdateManyWithoutEpsNestedInput;
    georeferenciaPredios?: Prisma.georeferencia_predioUpdateManyWithoutEpsNestedInput;
    condicionDelPredios?: Prisma.condicion_del_predioUpdateManyWithoutEpsNestedInput;
    medidorPredios?: Prisma.medidor_predioUpdateManyWithoutEpsNestedInput;
    ubicacionConexions?: Prisma.ubicacion_conexionUpdateManyWithoutEpsNestedInput;
    georeferenciaConexions?: Prisma.georeferencia_conexionUpdateManyWithoutEpsNestedInput;
    situacionConexions?: Prisma.situacion_conexionUpdateManyWithoutEpsNestedInput;
    estadoCajas?: Prisma.estado_cajaUpdateManyWithoutEpsNestedInput;
    lugarConexions?: Prisma.lugar_conexionUpdateManyWithoutEpsNestedInput;
    conexionAguaPredios?: Prisma.conexion_agua_predioUpdateManyWithoutEpsNestedInput;
    estadoCajaDesagues?: Prisma.estado_caja_desagueUpdateManyWithoutEpsNestedInput;
    ubicacionConexionDesagues?: Prisma.ubicacion_conexion_desagueUpdateManyWithoutEpsNestedInput;
    georreferenciaDesagues?: Prisma.georreferencia_desagueUpdateManyWithoutEpsNestedInput;
    usoDesagues?: Prisma.uso_desagueUpdateManyWithoutEpsNestedInput;
    inspeccionDesagues?: Prisma.inspeccion_desagueUpdateManyWithoutEpsNestedInput;
    verificados?: Prisma.verificadoUpdateManyWithoutEpsNestedInput;
};
export type epsUncheckedUpdateWithoutDatosConexionImpedimentosInput = {
    id_eps?: Prisma.IntFieldUpdateOperationsInput | number;
    id_pais?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_region?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    codigo_eps?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nombre_eps?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    regulador_local?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    esquema_tarifario?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ruc_equivalente?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    localidades?: Prisma.localidadUncheckedUpdateManyWithoutEpsNestedInput;
    rutas?: Prisma.rutaUncheckedUpdateManyWithoutEpsNestedInput;
    suministros?: Prisma.suministroUncheckedUpdateManyWithoutEpsNestedInput;
    ordenTrabajos?: Prisma.orden_trabajoUncheckedUpdateManyWithoutEpsNestedInput;
    indicadors?: Prisma.indicadorUncheckedUpdateManyWithoutEpsNestedInput;
    usuarios?: Prisma.usuarioUncheckedUpdateManyWithoutEpsNestedInput;
    fichas?: Prisma.fichaUncheckedUpdateManyWithoutEpsNestedInput;
    tipoPredios?: Prisma.tipo_predioUncheckedUpdateManyWithoutEpsNestedInput;
    actividadDelPredios?: Prisma.actividad_del_predioUncheckedUpdateManyWithoutEpsNestedInput;
    georeferenciaPredios?: Prisma.georeferencia_predioUncheckedUpdateManyWithoutEpsNestedInput;
    condicionDelPredios?: Prisma.condicion_del_predioUncheckedUpdateManyWithoutEpsNestedInput;
    medidorPredios?: Prisma.medidor_predioUncheckedUpdateManyWithoutEpsNestedInput;
    ubicacionConexions?: Prisma.ubicacion_conexionUncheckedUpdateManyWithoutEpsNestedInput;
    georeferenciaConexions?: Prisma.georeferencia_conexionUncheckedUpdateManyWithoutEpsNestedInput;
    situacionConexions?: Prisma.situacion_conexionUncheckedUpdateManyWithoutEpsNestedInput;
    estadoCajas?: Prisma.estado_cajaUncheckedUpdateManyWithoutEpsNestedInput;
    lugarConexions?: Prisma.lugar_conexionUncheckedUpdateManyWithoutEpsNestedInput;
    conexionAguaPredios?: Prisma.conexion_agua_predioUncheckedUpdateManyWithoutEpsNestedInput;
    estadoCajaDesagues?: Prisma.estado_caja_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    ubicacionConexionDesagues?: Prisma.ubicacion_conexion_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    georreferenciaDesagues?: Prisma.georreferencia_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    usoDesagues?: Prisma.uso_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    inspeccionDesagues?: Prisma.inspeccion_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    verificados?: Prisma.verificadoUncheckedUpdateManyWithoutEpsNestedInput;
};
export type epsCreateWithoutConexionAguaPrediosInput = {
    codigo_eps?: string | null;
    nombre_eps?: string | null;
    regulador_local?: string | null;
    esquema_tarifario?: string | null;
    ruc_equivalente?: string | null;
    estado?: string | null;
    pais?: Prisma.paisCreateNestedOneWithoutEpsInput;
    region?: Prisma.regionCreateNestedOneWithoutEpsInput;
    localidades?: Prisma.localidadCreateNestedManyWithoutEpsInput;
    rutas?: Prisma.rutaCreateNestedManyWithoutEpsInput;
    suministros?: Prisma.suministroCreateNestedManyWithoutEpsInput;
    ordenTrabajos?: Prisma.orden_trabajoCreateNestedManyWithoutEpsInput;
    indicadors?: Prisma.indicadorCreateNestedManyWithoutEpsInput;
    usuarios?: Prisma.usuarioCreateNestedManyWithoutEpsInput;
    fichas?: Prisma.fichaCreateNestedManyWithoutEpsInput;
    tipoPredios?: Prisma.tipo_predioCreateNestedManyWithoutEpsInput;
    actividadDelPredios?: Prisma.actividad_del_predioCreateNestedManyWithoutEpsInput;
    georeferenciaPredios?: Prisma.georeferencia_predioCreateNestedManyWithoutEpsInput;
    condicionDelPredios?: Prisma.condicion_del_predioCreateNestedManyWithoutEpsInput;
    medidorPredios?: Prisma.medidor_predioCreateNestedManyWithoutEpsInput;
    ubicacionConexions?: Prisma.ubicacion_conexionCreateNestedManyWithoutEpsInput;
    georeferenciaConexions?: Prisma.georeferencia_conexionCreateNestedManyWithoutEpsInput;
    situacionConexions?: Prisma.situacion_conexionCreateNestedManyWithoutEpsInput;
    estadoCajas?: Prisma.estado_cajaCreateNestedManyWithoutEpsInput;
    lugarConexions?: Prisma.lugar_conexionCreateNestedManyWithoutEpsInput;
    datosConexionImpedimentos?: Prisma.datos_conexion_impedimentosCreateNestedManyWithoutEpsInput;
    estadoCajaDesagues?: Prisma.estado_caja_desagueCreateNestedManyWithoutEpsInput;
    ubicacionConexionDesagues?: Prisma.ubicacion_conexion_desagueCreateNestedManyWithoutEpsInput;
    georreferenciaDesagues?: Prisma.georreferencia_desagueCreateNestedManyWithoutEpsInput;
    usoDesagues?: Prisma.uso_desagueCreateNestedManyWithoutEpsInput;
    inspeccionDesagues?: Prisma.inspeccion_desagueCreateNestedManyWithoutEpsInput;
    verificados?: Prisma.verificadoCreateNestedManyWithoutEpsInput;
};
export type epsUncheckedCreateWithoutConexionAguaPrediosInput = {
    id_eps?: number;
    id_pais?: number | null;
    id_region?: number | null;
    codigo_eps?: string | null;
    nombre_eps?: string | null;
    regulador_local?: string | null;
    esquema_tarifario?: string | null;
    ruc_equivalente?: string | null;
    estado?: string | null;
    localidades?: Prisma.localidadUncheckedCreateNestedManyWithoutEpsInput;
    rutas?: Prisma.rutaUncheckedCreateNestedManyWithoutEpsInput;
    suministros?: Prisma.suministroUncheckedCreateNestedManyWithoutEpsInput;
    ordenTrabajos?: Prisma.orden_trabajoUncheckedCreateNestedManyWithoutEpsInput;
    indicadors?: Prisma.indicadorUncheckedCreateNestedManyWithoutEpsInput;
    usuarios?: Prisma.usuarioUncheckedCreateNestedManyWithoutEpsInput;
    fichas?: Prisma.fichaUncheckedCreateNestedManyWithoutEpsInput;
    tipoPredios?: Prisma.tipo_predioUncheckedCreateNestedManyWithoutEpsInput;
    actividadDelPredios?: Prisma.actividad_del_predioUncheckedCreateNestedManyWithoutEpsInput;
    georeferenciaPredios?: Prisma.georeferencia_predioUncheckedCreateNestedManyWithoutEpsInput;
    condicionDelPredios?: Prisma.condicion_del_predioUncheckedCreateNestedManyWithoutEpsInput;
    medidorPredios?: Prisma.medidor_predioUncheckedCreateNestedManyWithoutEpsInput;
    ubicacionConexions?: Prisma.ubicacion_conexionUncheckedCreateNestedManyWithoutEpsInput;
    georeferenciaConexions?: Prisma.georeferencia_conexionUncheckedCreateNestedManyWithoutEpsInput;
    situacionConexions?: Prisma.situacion_conexionUncheckedCreateNestedManyWithoutEpsInput;
    estadoCajas?: Prisma.estado_cajaUncheckedCreateNestedManyWithoutEpsInput;
    lugarConexions?: Prisma.lugar_conexionUncheckedCreateNestedManyWithoutEpsInput;
    datosConexionImpedimentos?: Prisma.datos_conexion_impedimentosUncheckedCreateNestedManyWithoutEpsInput;
    estadoCajaDesagues?: Prisma.estado_caja_desagueUncheckedCreateNestedManyWithoutEpsInput;
    ubicacionConexionDesagues?: Prisma.ubicacion_conexion_desagueUncheckedCreateNestedManyWithoutEpsInput;
    georreferenciaDesagues?: Prisma.georreferencia_desagueUncheckedCreateNestedManyWithoutEpsInput;
    usoDesagues?: Prisma.uso_desagueUncheckedCreateNestedManyWithoutEpsInput;
    inspeccionDesagues?: Prisma.inspeccion_desagueUncheckedCreateNestedManyWithoutEpsInput;
    verificados?: Prisma.verificadoUncheckedCreateNestedManyWithoutEpsInput;
};
export type epsCreateOrConnectWithoutConexionAguaPrediosInput = {
    where: Prisma.epsWhereUniqueInput;
    create: Prisma.XOR<Prisma.epsCreateWithoutConexionAguaPrediosInput, Prisma.epsUncheckedCreateWithoutConexionAguaPrediosInput>;
};
export type epsUpsertWithoutConexionAguaPrediosInput = {
    update: Prisma.XOR<Prisma.epsUpdateWithoutConexionAguaPrediosInput, Prisma.epsUncheckedUpdateWithoutConexionAguaPrediosInput>;
    create: Prisma.XOR<Prisma.epsCreateWithoutConexionAguaPrediosInput, Prisma.epsUncheckedCreateWithoutConexionAguaPrediosInput>;
    where?: Prisma.epsWhereInput;
};
export type epsUpdateToOneWithWhereWithoutConexionAguaPrediosInput = {
    where?: Prisma.epsWhereInput;
    data: Prisma.XOR<Prisma.epsUpdateWithoutConexionAguaPrediosInput, Prisma.epsUncheckedUpdateWithoutConexionAguaPrediosInput>;
};
export type epsUpdateWithoutConexionAguaPrediosInput = {
    codigo_eps?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nombre_eps?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    regulador_local?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    esquema_tarifario?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ruc_equivalente?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pais?: Prisma.paisUpdateOneWithoutEpsNestedInput;
    region?: Prisma.regionUpdateOneWithoutEpsNestedInput;
    localidades?: Prisma.localidadUpdateManyWithoutEpsNestedInput;
    rutas?: Prisma.rutaUpdateManyWithoutEpsNestedInput;
    suministros?: Prisma.suministroUpdateManyWithoutEpsNestedInput;
    ordenTrabajos?: Prisma.orden_trabajoUpdateManyWithoutEpsNestedInput;
    indicadors?: Prisma.indicadorUpdateManyWithoutEpsNestedInput;
    usuarios?: Prisma.usuarioUpdateManyWithoutEpsNestedInput;
    fichas?: Prisma.fichaUpdateManyWithoutEpsNestedInput;
    tipoPredios?: Prisma.tipo_predioUpdateManyWithoutEpsNestedInput;
    actividadDelPredios?: Prisma.actividad_del_predioUpdateManyWithoutEpsNestedInput;
    georeferenciaPredios?: Prisma.georeferencia_predioUpdateManyWithoutEpsNestedInput;
    condicionDelPredios?: Prisma.condicion_del_predioUpdateManyWithoutEpsNestedInput;
    medidorPredios?: Prisma.medidor_predioUpdateManyWithoutEpsNestedInput;
    ubicacionConexions?: Prisma.ubicacion_conexionUpdateManyWithoutEpsNestedInput;
    georeferenciaConexions?: Prisma.georeferencia_conexionUpdateManyWithoutEpsNestedInput;
    situacionConexions?: Prisma.situacion_conexionUpdateManyWithoutEpsNestedInput;
    estadoCajas?: Prisma.estado_cajaUpdateManyWithoutEpsNestedInput;
    lugarConexions?: Prisma.lugar_conexionUpdateManyWithoutEpsNestedInput;
    datosConexionImpedimentos?: Prisma.datos_conexion_impedimentosUpdateManyWithoutEpsNestedInput;
    estadoCajaDesagues?: Prisma.estado_caja_desagueUpdateManyWithoutEpsNestedInput;
    ubicacionConexionDesagues?: Prisma.ubicacion_conexion_desagueUpdateManyWithoutEpsNestedInput;
    georreferenciaDesagues?: Prisma.georreferencia_desagueUpdateManyWithoutEpsNestedInput;
    usoDesagues?: Prisma.uso_desagueUpdateManyWithoutEpsNestedInput;
    inspeccionDesagues?: Prisma.inspeccion_desagueUpdateManyWithoutEpsNestedInput;
    verificados?: Prisma.verificadoUpdateManyWithoutEpsNestedInput;
};
export type epsUncheckedUpdateWithoutConexionAguaPrediosInput = {
    id_eps?: Prisma.IntFieldUpdateOperationsInput | number;
    id_pais?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_region?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    codigo_eps?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nombre_eps?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    regulador_local?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    esquema_tarifario?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ruc_equivalente?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    localidades?: Prisma.localidadUncheckedUpdateManyWithoutEpsNestedInput;
    rutas?: Prisma.rutaUncheckedUpdateManyWithoutEpsNestedInput;
    suministros?: Prisma.suministroUncheckedUpdateManyWithoutEpsNestedInput;
    ordenTrabajos?: Prisma.orden_trabajoUncheckedUpdateManyWithoutEpsNestedInput;
    indicadors?: Prisma.indicadorUncheckedUpdateManyWithoutEpsNestedInput;
    usuarios?: Prisma.usuarioUncheckedUpdateManyWithoutEpsNestedInput;
    fichas?: Prisma.fichaUncheckedUpdateManyWithoutEpsNestedInput;
    tipoPredios?: Prisma.tipo_predioUncheckedUpdateManyWithoutEpsNestedInput;
    actividadDelPredios?: Prisma.actividad_del_predioUncheckedUpdateManyWithoutEpsNestedInput;
    georeferenciaPredios?: Prisma.georeferencia_predioUncheckedUpdateManyWithoutEpsNestedInput;
    condicionDelPredios?: Prisma.condicion_del_predioUncheckedUpdateManyWithoutEpsNestedInput;
    medidorPredios?: Prisma.medidor_predioUncheckedUpdateManyWithoutEpsNestedInput;
    ubicacionConexions?: Prisma.ubicacion_conexionUncheckedUpdateManyWithoutEpsNestedInput;
    georeferenciaConexions?: Prisma.georeferencia_conexionUncheckedUpdateManyWithoutEpsNestedInput;
    situacionConexions?: Prisma.situacion_conexionUncheckedUpdateManyWithoutEpsNestedInput;
    estadoCajas?: Prisma.estado_cajaUncheckedUpdateManyWithoutEpsNestedInput;
    lugarConexions?: Prisma.lugar_conexionUncheckedUpdateManyWithoutEpsNestedInput;
    datosConexionImpedimentos?: Prisma.datos_conexion_impedimentosUncheckedUpdateManyWithoutEpsNestedInput;
    estadoCajaDesagues?: Prisma.estado_caja_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    ubicacionConexionDesagues?: Prisma.ubicacion_conexion_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    georreferenciaDesagues?: Prisma.georreferencia_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    usoDesagues?: Prisma.uso_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    inspeccionDesagues?: Prisma.inspeccion_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    verificados?: Prisma.verificadoUncheckedUpdateManyWithoutEpsNestedInput;
};
export type epsCreateWithoutEstadoCajaDesaguesInput = {
    codigo_eps?: string | null;
    nombre_eps?: string | null;
    regulador_local?: string | null;
    esquema_tarifario?: string | null;
    ruc_equivalente?: string | null;
    estado?: string | null;
    pais?: Prisma.paisCreateNestedOneWithoutEpsInput;
    region?: Prisma.regionCreateNestedOneWithoutEpsInput;
    localidades?: Prisma.localidadCreateNestedManyWithoutEpsInput;
    rutas?: Prisma.rutaCreateNestedManyWithoutEpsInput;
    suministros?: Prisma.suministroCreateNestedManyWithoutEpsInput;
    ordenTrabajos?: Prisma.orden_trabajoCreateNestedManyWithoutEpsInput;
    indicadors?: Prisma.indicadorCreateNestedManyWithoutEpsInput;
    usuarios?: Prisma.usuarioCreateNestedManyWithoutEpsInput;
    fichas?: Prisma.fichaCreateNestedManyWithoutEpsInput;
    tipoPredios?: Prisma.tipo_predioCreateNestedManyWithoutEpsInput;
    actividadDelPredios?: Prisma.actividad_del_predioCreateNestedManyWithoutEpsInput;
    georeferenciaPredios?: Prisma.georeferencia_predioCreateNestedManyWithoutEpsInput;
    condicionDelPredios?: Prisma.condicion_del_predioCreateNestedManyWithoutEpsInput;
    medidorPredios?: Prisma.medidor_predioCreateNestedManyWithoutEpsInput;
    ubicacionConexions?: Prisma.ubicacion_conexionCreateNestedManyWithoutEpsInput;
    georeferenciaConexions?: Prisma.georeferencia_conexionCreateNestedManyWithoutEpsInput;
    situacionConexions?: Prisma.situacion_conexionCreateNestedManyWithoutEpsInput;
    estadoCajas?: Prisma.estado_cajaCreateNestedManyWithoutEpsInput;
    lugarConexions?: Prisma.lugar_conexionCreateNestedManyWithoutEpsInput;
    datosConexionImpedimentos?: Prisma.datos_conexion_impedimentosCreateNestedManyWithoutEpsInput;
    conexionAguaPredios?: Prisma.conexion_agua_predioCreateNestedManyWithoutEpsInput;
    ubicacionConexionDesagues?: Prisma.ubicacion_conexion_desagueCreateNestedManyWithoutEpsInput;
    georreferenciaDesagues?: Prisma.georreferencia_desagueCreateNestedManyWithoutEpsInput;
    usoDesagues?: Prisma.uso_desagueCreateNestedManyWithoutEpsInput;
    inspeccionDesagues?: Prisma.inspeccion_desagueCreateNestedManyWithoutEpsInput;
    verificados?: Prisma.verificadoCreateNestedManyWithoutEpsInput;
};
export type epsUncheckedCreateWithoutEstadoCajaDesaguesInput = {
    id_eps?: number;
    id_pais?: number | null;
    id_region?: number | null;
    codigo_eps?: string | null;
    nombre_eps?: string | null;
    regulador_local?: string | null;
    esquema_tarifario?: string | null;
    ruc_equivalente?: string | null;
    estado?: string | null;
    localidades?: Prisma.localidadUncheckedCreateNestedManyWithoutEpsInput;
    rutas?: Prisma.rutaUncheckedCreateNestedManyWithoutEpsInput;
    suministros?: Prisma.suministroUncheckedCreateNestedManyWithoutEpsInput;
    ordenTrabajos?: Prisma.orden_trabajoUncheckedCreateNestedManyWithoutEpsInput;
    indicadors?: Prisma.indicadorUncheckedCreateNestedManyWithoutEpsInput;
    usuarios?: Prisma.usuarioUncheckedCreateNestedManyWithoutEpsInput;
    fichas?: Prisma.fichaUncheckedCreateNestedManyWithoutEpsInput;
    tipoPredios?: Prisma.tipo_predioUncheckedCreateNestedManyWithoutEpsInput;
    actividadDelPredios?: Prisma.actividad_del_predioUncheckedCreateNestedManyWithoutEpsInput;
    georeferenciaPredios?: Prisma.georeferencia_predioUncheckedCreateNestedManyWithoutEpsInput;
    condicionDelPredios?: Prisma.condicion_del_predioUncheckedCreateNestedManyWithoutEpsInput;
    medidorPredios?: Prisma.medidor_predioUncheckedCreateNestedManyWithoutEpsInput;
    ubicacionConexions?: Prisma.ubicacion_conexionUncheckedCreateNestedManyWithoutEpsInput;
    georeferenciaConexions?: Prisma.georeferencia_conexionUncheckedCreateNestedManyWithoutEpsInput;
    situacionConexions?: Prisma.situacion_conexionUncheckedCreateNestedManyWithoutEpsInput;
    estadoCajas?: Prisma.estado_cajaUncheckedCreateNestedManyWithoutEpsInput;
    lugarConexions?: Prisma.lugar_conexionUncheckedCreateNestedManyWithoutEpsInput;
    datosConexionImpedimentos?: Prisma.datos_conexion_impedimentosUncheckedCreateNestedManyWithoutEpsInput;
    conexionAguaPredios?: Prisma.conexion_agua_predioUncheckedCreateNestedManyWithoutEpsInput;
    ubicacionConexionDesagues?: Prisma.ubicacion_conexion_desagueUncheckedCreateNestedManyWithoutEpsInput;
    georreferenciaDesagues?: Prisma.georreferencia_desagueUncheckedCreateNestedManyWithoutEpsInput;
    usoDesagues?: Prisma.uso_desagueUncheckedCreateNestedManyWithoutEpsInput;
    inspeccionDesagues?: Prisma.inspeccion_desagueUncheckedCreateNestedManyWithoutEpsInput;
    verificados?: Prisma.verificadoUncheckedCreateNestedManyWithoutEpsInput;
};
export type epsCreateOrConnectWithoutEstadoCajaDesaguesInput = {
    where: Prisma.epsWhereUniqueInput;
    create: Prisma.XOR<Prisma.epsCreateWithoutEstadoCajaDesaguesInput, Prisma.epsUncheckedCreateWithoutEstadoCajaDesaguesInput>;
};
export type epsUpsertWithoutEstadoCajaDesaguesInput = {
    update: Prisma.XOR<Prisma.epsUpdateWithoutEstadoCajaDesaguesInput, Prisma.epsUncheckedUpdateWithoutEstadoCajaDesaguesInput>;
    create: Prisma.XOR<Prisma.epsCreateWithoutEstadoCajaDesaguesInput, Prisma.epsUncheckedCreateWithoutEstadoCajaDesaguesInput>;
    where?: Prisma.epsWhereInput;
};
export type epsUpdateToOneWithWhereWithoutEstadoCajaDesaguesInput = {
    where?: Prisma.epsWhereInput;
    data: Prisma.XOR<Prisma.epsUpdateWithoutEstadoCajaDesaguesInput, Prisma.epsUncheckedUpdateWithoutEstadoCajaDesaguesInput>;
};
export type epsUpdateWithoutEstadoCajaDesaguesInput = {
    codigo_eps?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nombre_eps?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    regulador_local?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    esquema_tarifario?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ruc_equivalente?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pais?: Prisma.paisUpdateOneWithoutEpsNestedInput;
    region?: Prisma.regionUpdateOneWithoutEpsNestedInput;
    localidades?: Prisma.localidadUpdateManyWithoutEpsNestedInput;
    rutas?: Prisma.rutaUpdateManyWithoutEpsNestedInput;
    suministros?: Prisma.suministroUpdateManyWithoutEpsNestedInput;
    ordenTrabajos?: Prisma.orden_trabajoUpdateManyWithoutEpsNestedInput;
    indicadors?: Prisma.indicadorUpdateManyWithoutEpsNestedInput;
    usuarios?: Prisma.usuarioUpdateManyWithoutEpsNestedInput;
    fichas?: Prisma.fichaUpdateManyWithoutEpsNestedInput;
    tipoPredios?: Prisma.tipo_predioUpdateManyWithoutEpsNestedInput;
    actividadDelPredios?: Prisma.actividad_del_predioUpdateManyWithoutEpsNestedInput;
    georeferenciaPredios?: Prisma.georeferencia_predioUpdateManyWithoutEpsNestedInput;
    condicionDelPredios?: Prisma.condicion_del_predioUpdateManyWithoutEpsNestedInput;
    medidorPredios?: Prisma.medidor_predioUpdateManyWithoutEpsNestedInput;
    ubicacionConexions?: Prisma.ubicacion_conexionUpdateManyWithoutEpsNestedInput;
    georeferenciaConexions?: Prisma.georeferencia_conexionUpdateManyWithoutEpsNestedInput;
    situacionConexions?: Prisma.situacion_conexionUpdateManyWithoutEpsNestedInput;
    estadoCajas?: Prisma.estado_cajaUpdateManyWithoutEpsNestedInput;
    lugarConexions?: Prisma.lugar_conexionUpdateManyWithoutEpsNestedInput;
    datosConexionImpedimentos?: Prisma.datos_conexion_impedimentosUpdateManyWithoutEpsNestedInput;
    conexionAguaPredios?: Prisma.conexion_agua_predioUpdateManyWithoutEpsNestedInput;
    ubicacionConexionDesagues?: Prisma.ubicacion_conexion_desagueUpdateManyWithoutEpsNestedInput;
    georreferenciaDesagues?: Prisma.georreferencia_desagueUpdateManyWithoutEpsNestedInput;
    usoDesagues?: Prisma.uso_desagueUpdateManyWithoutEpsNestedInput;
    inspeccionDesagues?: Prisma.inspeccion_desagueUpdateManyWithoutEpsNestedInput;
    verificados?: Prisma.verificadoUpdateManyWithoutEpsNestedInput;
};
export type epsUncheckedUpdateWithoutEstadoCajaDesaguesInput = {
    id_eps?: Prisma.IntFieldUpdateOperationsInput | number;
    id_pais?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_region?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    codigo_eps?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nombre_eps?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    regulador_local?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    esquema_tarifario?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ruc_equivalente?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    localidades?: Prisma.localidadUncheckedUpdateManyWithoutEpsNestedInput;
    rutas?: Prisma.rutaUncheckedUpdateManyWithoutEpsNestedInput;
    suministros?: Prisma.suministroUncheckedUpdateManyWithoutEpsNestedInput;
    ordenTrabajos?: Prisma.orden_trabajoUncheckedUpdateManyWithoutEpsNestedInput;
    indicadors?: Prisma.indicadorUncheckedUpdateManyWithoutEpsNestedInput;
    usuarios?: Prisma.usuarioUncheckedUpdateManyWithoutEpsNestedInput;
    fichas?: Prisma.fichaUncheckedUpdateManyWithoutEpsNestedInput;
    tipoPredios?: Prisma.tipo_predioUncheckedUpdateManyWithoutEpsNestedInput;
    actividadDelPredios?: Prisma.actividad_del_predioUncheckedUpdateManyWithoutEpsNestedInput;
    georeferenciaPredios?: Prisma.georeferencia_predioUncheckedUpdateManyWithoutEpsNestedInput;
    condicionDelPredios?: Prisma.condicion_del_predioUncheckedUpdateManyWithoutEpsNestedInput;
    medidorPredios?: Prisma.medidor_predioUncheckedUpdateManyWithoutEpsNestedInput;
    ubicacionConexions?: Prisma.ubicacion_conexionUncheckedUpdateManyWithoutEpsNestedInput;
    georeferenciaConexions?: Prisma.georeferencia_conexionUncheckedUpdateManyWithoutEpsNestedInput;
    situacionConexions?: Prisma.situacion_conexionUncheckedUpdateManyWithoutEpsNestedInput;
    estadoCajas?: Prisma.estado_cajaUncheckedUpdateManyWithoutEpsNestedInput;
    lugarConexions?: Prisma.lugar_conexionUncheckedUpdateManyWithoutEpsNestedInput;
    datosConexionImpedimentos?: Prisma.datos_conexion_impedimentosUncheckedUpdateManyWithoutEpsNestedInput;
    conexionAguaPredios?: Prisma.conexion_agua_predioUncheckedUpdateManyWithoutEpsNestedInput;
    ubicacionConexionDesagues?: Prisma.ubicacion_conexion_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    georreferenciaDesagues?: Prisma.georreferencia_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    usoDesagues?: Prisma.uso_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    inspeccionDesagues?: Prisma.inspeccion_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    verificados?: Prisma.verificadoUncheckedUpdateManyWithoutEpsNestedInput;
};
export type epsCreateWithoutUbicacionConexionDesaguesInput = {
    codigo_eps?: string | null;
    nombre_eps?: string | null;
    regulador_local?: string | null;
    esquema_tarifario?: string | null;
    ruc_equivalente?: string | null;
    estado?: string | null;
    pais?: Prisma.paisCreateNestedOneWithoutEpsInput;
    region?: Prisma.regionCreateNestedOneWithoutEpsInput;
    localidades?: Prisma.localidadCreateNestedManyWithoutEpsInput;
    rutas?: Prisma.rutaCreateNestedManyWithoutEpsInput;
    suministros?: Prisma.suministroCreateNestedManyWithoutEpsInput;
    ordenTrabajos?: Prisma.orden_trabajoCreateNestedManyWithoutEpsInput;
    indicadors?: Prisma.indicadorCreateNestedManyWithoutEpsInput;
    usuarios?: Prisma.usuarioCreateNestedManyWithoutEpsInput;
    fichas?: Prisma.fichaCreateNestedManyWithoutEpsInput;
    tipoPredios?: Prisma.tipo_predioCreateNestedManyWithoutEpsInput;
    actividadDelPredios?: Prisma.actividad_del_predioCreateNestedManyWithoutEpsInput;
    georeferenciaPredios?: Prisma.georeferencia_predioCreateNestedManyWithoutEpsInput;
    condicionDelPredios?: Prisma.condicion_del_predioCreateNestedManyWithoutEpsInput;
    medidorPredios?: Prisma.medidor_predioCreateNestedManyWithoutEpsInput;
    ubicacionConexions?: Prisma.ubicacion_conexionCreateNestedManyWithoutEpsInput;
    georeferenciaConexions?: Prisma.georeferencia_conexionCreateNestedManyWithoutEpsInput;
    situacionConexions?: Prisma.situacion_conexionCreateNestedManyWithoutEpsInput;
    estadoCajas?: Prisma.estado_cajaCreateNestedManyWithoutEpsInput;
    lugarConexions?: Prisma.lugar_conexionCreateNestedManyWithoutEpsInput;
    datosConexionImpedimentos?: Prisma.datos_conexion_impedimentosCreateNestedManyWithoutEpsInput;
    conexionAguaPredios?: Prisma.conexion_agua_predioCreateNestedManyWithoutEpsInput;
    estadoCajaDesagues?: Prisma.estado_caja_desagueCreateNestedManyWithoutEpsInput;
    georreferenciaDesagues?: Prisma.georreferencia_desagueCreateNestedManyWithoutEpsInput;
    usoDesagues?: Prisma.uso_desagueCreateNestedManyWithoutEpsInput;
    inspeccionDesagues?: Prisma.inspeccion_desagueCreateNestedManyWithoutEpsInput;
    verificados?: Prisma.verificadoCreateNestedManyWithoutEpsInput;
};
export type epsUncheckedCreateWithoutUbicacionConexionDesaguesInput = {
    id_eps?: number;
    id_pais?: number | null;
    id_region?: number | null;
    codigo_eps?: string | null;
    nombre_eps?: string | null;
    regulador_local?: string | null;
    esquema_tarifario?: string | null;
    ruc_equivalente?: string | null;
    estado?: string | null;
    localidades?: Prisma.localidadUncheckedCreateNestedManyWithoutEpsInput;
    rutas?: Prisma.rutaUncheckedCreateNestedManyWithoutEpsInput;
    suministros?: Prisma.suministroUncheckedCreateNestedManyWithoutEpsInput;
    ordenTrabajos?: Prisma.orden_trabajoUncheckedCreateNestedManyWithoutEpsInput;
    indicadors?: Prisma.indicadorUncheckedCreateNestedManyWithoutEpsInput;
    usuarios?: Prisma.usuarioUncheckedCreateNestedManyWithoutEpsInput;
    fichas?: Prisma.fichaUncheckedCreateNestedManyWithoutEpsInput;
    tipoPredios?: Prisma.tipo_predioUncheckedCreateNestedManyWithoutEpsInput;
    actividadDelPredios?: Prisma.actividad_del_predioUncheckedCreateNestedManyWithoutEpsInput;
    georeferenciaPredios?: Prisma.georeferencia_predioUncheckedCreateNestedManyWithoutEpsInput;
    condicionDelPredios?: Prisma.condicion_del_predioUncheckedCreateNestedManyWithoutEpsInput;
    medidorPredios?: Prisma.medidor_predioUncheckedCreateNestedManyWithoutEpsInput;
    ubicacionConexions?: Prisma.ubicacion_conexionUncheckedCreateNestedManyWithoutEpsInput;
    georeferenciaConexions?: Prisma.georeferencia_conexionUncheckedCreateNestedManyWithoutEpsInput;
    situacionConexions?: Prisma.situacion_conexionUncheckedCreateNestedManyWithoutEpsInput;
    estadoCajas?: Prisma.estado_cajaUncheckedCreateNestedManyWithoutEpsInput;
    lugarConexions?: Prisma.lugar_conexionUncheckedCreateNestedManyWithoutEpsInput;
    datosConexionImpedimentos?: Prisma.datos_conexion_impedimentosUncheckedCreateNestedManyWithoutEpsInput;
    conexionAguaPredios?: Prisma.conexion_agua_predioUncheckedCreateNestedManyWithoutEpsInput;
    estadoCajaDesagues?: Prisma.estado_caja_desagueUncheckedCreateNestedManyWithoutEpsInput;
    georreferenciaDesagues?: Prisma.georreferencia_desagueUncheckedCreateNestedManyWithoutEpsInput;
    usoDesagues?: Prisma.uso_desagueUncheckedCreateNestedManyWithoutEpsInput;
    inspeccionDesagues?: Prisma.inspeccion_desagueUncheckedCreateNestedManyWithoutEpsInput;
    verificados?: Prisma.verificadoUncheckedCreateNestedManyWithoutEpsInput;
};
export type epsCreateOrConnectWithoutUbicacionConexionDesaguesInput = {
    where: Prisma.epsWhereUniqueInput;
    create: Prisma.XOR<Prisma.epsCreateWithoutUbicacionConexionDesaguesInput, Prisma.epsUncheckedCreateWithoutUbicacionConexionDesaguesInput>;
};
export type epsUpsertWithoutUbicacionConexionDesaguesInput = {
    update: Prisma.XOR<Prisma.epsUpdateWithoutUbicacionConexionDesaguesInput, Prisma.epsUncheckedUpdateWithoutUbicacionConexionDesaguesInput>;
    create: Prisma.XOR<Prisma.epsCreateWithoutUbicacionConexionDesaguesInput, Prisma.epsUncheckedCreateWithoutUbicacionConexionDesaguesInput>;
    where?: Prisma.epsWhereInput;
};
export type epsUpdateToOneWithWhereWithoutUbicacionConexionDesaguesInput = {
    where?: Prisma.epsWhereInput;
    data: Prisma.XOR<Prisma.epsUpdateWithoutUbicacionConexionDesaguesInput, Prisma.epsUncheckedUpdateWithoutUbicacionConexionDesaguesInput>;
};
export type epsUpdateWithoutUbicacionConexionDesaguesInput = {
    codigo_eps?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nombre_eps?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    regulador_local?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    esquema_tarifario?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ruc_equivalente?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pais?: Prisma.paisUpdateOneWithoutEpsNestedInput;
    region?: Prisma.regionUpdateOneWithoutEpsNestedInput;
    localidades?: Prisma.localidadUpdateManyWithoutEpsNestedInput;
    rutas?: Prisma.rutaUpdateManyWithoutEpsNestedInput;
    suministros?: Prisma.suministroUpdateManyWithoutEpsNestedInput;
    ordenTrabajos?: Prisma.orden_trabajoUpdateManyWithoutEpsNestedInput;
    indicadors?: Prisma.indicadorUpdateManyWithoutEpsNestedInput;
    usuarios?: Prisma.usuarioUpdateManyWithoutEpsNestedInput;
    fichas?: Prisma.fichaUpdateManyWithoutEpsNestedInput;
    tipoPredios?: Prisma.tipo_predioUpdateManyWithoutEpsNestedInput;
    actividadDelPredios?: Prisma.actividad_del_predioUpdateManyWithoutEpsNestedInput;
    georeferenciaPredios?: Prisma.georeferencia_predioUpdateManyWithoutEpsNestedInput;
    condicionDelPredios?: Prisma.condicion_del_predioUpdateManyWithoutEpsNestedInput;
    medidorPredios?: Prisma.medidor_predioUpdateManyWithoutEpsNestedInput;
    ubicacionConexions?: Prisma.ubicacion_conexionUpdateManyWithoutEpsNestedInput;
    georeferenciaConexions?: Prisma.georeferencia_conexionUpdateManyWithoutEpsNestedInput;
    situacionConexions?: Prisma.situacion_conexionUpdateManyWithoutEpsNestedInput;
    estadoCajas?: Prisma.estado_cajaUpdateManyWithoutEpsNestedInput;
    lugarConexions?: Prisma.lugar_conexionUpdateManyWithoutEpsNestedInput;
    datosConexionImpedimentos?: Prisma.datos_conexion_impedimentosUpdateManyWithoutEpsNestedInput;
    conexionAguaPredios?: Prisma.conexion_agua_predioUpdateManyWithoutEpsNestedInput;
    estadoCajaDesagues?: Prisma.estado_caja_desagueUpdateManyWithoutEpsNestedInput;
    georreferenciaDesagues?: Prisma.georreferencia_desagueUpdateManyWithoutEpsNestedInput;
    usoDesagues?: Prisma.uso_desagueUpdateManyWithoutEpsNestedInput;
    inspeccionDesagues?: Prisma.inspeccion_desagueUpdateManyWithoutEpsNestedInput;
    verificados?: Prisma.verificadoUpdateManyWithoutEpsNestedInput;
};
export type epsUncheckedUpdateWithoutUbicacionConexionDesaguesInput = {
    id_eps?: Prisma.IntFieldUpdateOperationsInput | number;
    id_pais?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_region?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    codigo_eps?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nombre_eps?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    regulador_local?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    esquema_tarifario?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ruc_equivalente?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    localidades?: Prisma.localidadUncheckedUpdateManyWithoutEpsNestedInput;
    rutas?: Prisma.rutaUncheckedUpdateManyWithoutEpsNestedInput;
    suministros?: Prisma.suministroUncheckedUpdateManyWithoutEpsNestedInput;
    ordenTrabajos?: Prisma.orden_trabajoUncheckedUpdateManyWithoutEpsNestedInput;
    indicadors?: Prisma.indicadorUncheckedUpdateManyWithoutEpsNestedInput;
    usuarios?: Prisma.usuarioUncheckedUpdateManyWithoutEpsNestedInput;
    fichas?: Prisma.fichaUncheckedUpdateManyWithoutEpsNestedInput;
    tipoPredios?: Prisma.tipo_predioUncheckedUpdateManyWithoutEpsNestedInput;
    actividadDelPredios?: Prisma.actividad_del_predioUncheckedUpdateManyWithoutEpsNestedInput;
    georeferenciaPredios?: Prisma.georeferencia_predioUncheckedUpdateManyWithoutEpsNestedInput;
    condicionDelPredios?: Prisma.condicion_del_predioUncheckedUpdateManyWithoutEpsNestedInput;
    medidorPredios?: Prisma.medidor_predioUncheckedUpdateManyWithoutEpsNestedInput;
    ubicacionConexions?: Prisma.ubicacion_conexionUncheckedUpdateManyWithoutEpsNestedInput;
    georeferenciaConexions?: Prisma.georeferencia_conexionUncheckedUpdateManyWithoutEpsNestedInput;
    situacionConexions?: Prisma.situacion_conexionUncheckedUpdateManyWithoutEpsNestedInput;
    estadoCajas?: Prisma.estado_cajaUncheckedUpdateManyWithoutEpsNestedInput;
    lugarConexions?: Prisma.lugar_conexionUncheckedUpdateManyWithoutEpsNestedInput;
    datosConexionImpedimentos?: Prisma.datos_conexion_impedimentosUncheckedUpdateManyWithoutEpsNestedInput;
    conexionAguaPredios?: Prisma.conexion_agua_predioUncheckedUpdateManyWithoutEpsNestedInput;
    estadoCajaDesagues?: Prisma.estado_caja_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    georreferenciaDesagues?: Prisma.georreferencia_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    usoDesagues?: Prisma.uso_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    inspeccionDesagues?: Prisma.inspeccion_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    verificados?: Prisma.verificadoUncheckedUpdateManyWithoutEpsNestedInput;
};
export type epsCreateWithoutGeorreferenciaDesaguesInput = {
    codigo_eps?: string | null;
    nombre_eps?: string | null;
    regulador_local?: string | null;
    esquema_tarifario?: string | null;
    ruc_equivalente?: string | null;
    estado?: string | null;
    pais?: Prisma.paisCreateNestedOneWithoutEpsInput;
    region?: Prisma.regionCreateNestedOneWithoutEpsInput;
    localidades?: Prisma.localidadCreateNestedManyWithoutEpsInput;
    rutas?: Prisma.rutaCreateNestedManyWithoutEpsInput;
    suministros?: Prisma.suministroCreateNestedManyWithoutEpsInput;
    ordenTrabajos?: Prisma.orden_trabajoCreateNestedManyWithoutEpsInput;
    indicadors?: Prisma.indicadorCreateNestedManyWithoutEpsInput;
    usuarios?: Prisma.usuarioCreateNestedManyWithoutEpsInput;
    fichas?: Prisma.fichaCreateNestedManyWithoutEpsInput;
    tipoPredios?: Prisma.tipo_predioCreateNestedManyWithoutEpsInput;
    actividadDelPredios?: Prisma.actividad_del_predioCreateNestedManyWithoutEpsInput;
    georeferenciaPredios?: Prisma.georeferencia_predioCreateNestedManyWithoutEpsInput;
    condicionDelPredios?: Prisma.condicion_del_predioCreateNestedManyWithoutEpsInput;
    medidorPredios?: Prisma.medidor_predioCreateNestedManyWithoutEpsInput;
    ubicacionConexions?: Prisma.ubicacion_conexionCreateNestedManyWithoutEpsInput;
    georeferenciaConexions?: Prisma.georeferencia_conexionCreateNestedManyWithoutEpsInput;
    situacionConexions?: Prisma.situacion_conexionCreateNestedManyWithoutEpsInput;
    estadoCajas?: Prisma.estado_cajaCreateNestedManyWithoutEpsInput;
    lugarConexions?: Prisma.lugar_conexionCreateNestedManyWithoutEpsInput;
    datosConexionImpedimentos?: Prisma.datos_conexion_impedimentosCreateNestedManyWithoutEpsInput;
    conexionAguaPredios?: Prisma.conexion_agua_predioCreateNestedManyWithoutEpsInput;
    estadoCajaDesagues?: Prisma.estado_caja_desagueCreateNestedManyWithoutEpsInput;
    ubicacionConexionDesagues?: Prisma.ubicacion_conexion_desagueCreateNestedManyWithoutEpsInput;
    usoDesagues?: Prisma.uso_desagueCreateNestedManyWithoutEpsInput;
    inspeccionDesagues?: Prisma.inspeccion_desagueCreateNestedManyWithoutEpsInput;
    verificados?: Prisma.verificadoCreateNestedManyWithoutEpsInput;
};
export type epsUncheckedCreateWithoutGeorreferenciaDesaguesInput = {
    id_eps?: number;
    id_pais?: number | null;
    id_region?: number | null;
    codigo_eps?: string | null;
    nombre_eps?: string | null;
    regulador_local?: string | null;
    esquema_tarifario?: string | null;
    ruc_equivalente?: string | null;
    estado?: string | null;
    localidades?: Prisma.localidadUncheckedCreateNestedManyWithoutEpsInput;
    rutas?: Prisma.rutaUncheckedCreateNestedManyWithoutEpsInput;
    suministros?: Prisma.suministroUncheckedCreateNestedManyWithoutEpsInput;
    ordenTrabajos?: Prisma.orden_trabajoUncheckedCreateNestedManyWithoutEpsInput;
    indicadors?: Prisma.indicadorUncheckedCreateNestedManyWithoutEpsInput;
    usuarios?: Prisma.usuarioUncheckedCreateNestedManyWithoutEpsInput;
    fichas?: Prisma.fichaUncheckedCreateNestedManyWithoutEpsInput;
    tipoPredios?: Prisma.tipo_predioUncheckedCreateNestedManyWithoutEpsInput;
    actividadDelPredios?: Prisma.actividad_del_predioUncheckedCreateNestedManyWithoutEpsInput;
    georeferenciaPredios?: Prisma.georeferencia_predioUncheckedCreateNestedManyWithoutEpsInput;
    condicionDelPredios?: Prisma.condicion_del_predioUncheckedCreateNestedManyWithoutEpsInput;
    medidorPredios?: Prisma.medidor_predioUncheckedCreateNestedManyWithoutEpsInput;
    ubicacionConexions?: Prisma.ubicacion_conexionUncheckedCreateNestedManyWithoutEpsInput;
    georeferenciaConexions?: Prisma.georeferencia_conexionUncheckedCreateNestedManyWithoutEpsInput;
    situacionConexions?: Prisma.situacion_conexionUncheckedCreateNestedManyWithoutEpsInput;
    estadoCajas?: Prisma.estado_cajaUncheckedCreateNestedManyWithoutEpsInput;
    lugarConexions?: Prisma.lugar_conexionUncheckedCreateNestedManyWithoutEpsInput;
    datosConexionImpedimentos?: Prisma.datos_conexion_impedimentosUncheckedCreateNestedManyWithoutEpsInput;
    conexionAguaPredios?: Prisma.conexion_agua_predioUncheckedCreateNestedManyWithoutEpsInput;
    estadoCajaDesagues?: Prisma.estado_caja_desagueUncheckedCreateNestedManyWithoutEpsInput;
    ubicacionConexionDesagues?: Prisma.ubicacion_conexion_desagueUncheckedCreateNestedManyWithoutEpsInput;
    usoDesagues?: Prisma.uso_desagueUncheckedCreateNestedManyWithoutEpsInput;
    inspeccionDesagues?: Prisma.inspeccion_desagueUncheckedCreateNestedManyWithoutEpsInput;
    verificados?: Prisma.verificadoUncheckedCreateNestedManyWithoutEpsInput;
};
export type epsCreateOrConnectWithoutGeorreferenciaDesaguesInput = {
    where: Prisma.epsWhereUniqueInput;
    create: Prisma.XOR<Prisma.epsCreateWithoutGeorreferenciaDesaguesInput, Prisma.epsUncheckedCreateWithoutGeorreferenciaDesaguesInput>;
};
export type epsUpsertWithoutGeorreferenciaDesaguesInput = {
    update: Prisma.XOR<Prisma.epsUpdateWithoutGeorreferenciaDesaguesInput, Prisma.epsUncheckedUpdateWithoutGeorreferenciaDesaguesInput>;
    create: Prisma.XOR<Prisma.epsCreateWithoutGeorreferenciaDesaguesInput, Prisma.epsUncheckedCreateWithoutGeorreferenciaDesaguesInput>;
    where?: Prisma.epsWhereInput;
};
export type epsUpdateToOneWithWhereWithoutGeorreferenciaDesaguesInput = {
    where?: Prisma.epsWhereInput;
    data: Prisma.XOR<Prisma.epsUpdateWithoutGeorreferenciaDesaguesInput, Prisma.epsUncheckedUpdateWithoutGeorreferenciaDesaguesInput>;
};
export type epsUpdateWithoutGeorreferenciaDesaguesInput = {
    codigo_eps?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nombre_eps?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    regulador_local?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    esquema_tarifario?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ruc_equivalente?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pais?: Prisma.paisUpdateOneWithoutEpsNestedInput;
    region?: Prisma.regionUpdateOneWithoutEpsNestedInput;
    localidades?: Prisma.localidadUpdateManyWithoutEpsNestedInput;
    rutas?: Prisma.rutaUpdateManyWithoutEpsNestedInput;
    suministros?: Prisma.suministroUpdateManyWithoutEpsNestedInput;
    ordenTrabajos?: Prisma.orden_trabajoUpdateManyWithoutEpsNestedInput;
    indicadors?: Prisma.indicadorUpdateManyWithoutEpsNestedInput;
    usuarios?: Prisma.usuarioUpdateManyWithoutEpsNestedInput;
    fichas?: Prisma.fichaUpdateManyWithoutEpsNestedInput;
    tipoPredios?: Prisma.tipo_predioUpdateManyWithoutEpsNestedInput;
    actividadDelPredios?: Prisma.actividad_del_predioUpdateManyWithoutEpsNestedInput;
    georeferenciaPredios?: Prisma.georeferencia_predioUpdateManyWithoutEpsNestedInput;
    condicionDelPredios?: Prisma.condicion_del_predioUpdateManyWithoutEpsNestedInput;
    medidorPredios?: Prisma.medidor_predioUpdateManyWithoutEpsNestedInput;
    ubicacionConexions?: Prisma.ubicacion_conexionUpdateManyWithoutEpsNestedInput;
    georeferenciaConexions?: Prisma.georeferencia_conexionUpdateManyWithoutEpsNestedInput;
    situacionConexions?: Prisma.situacion_conexionUpdateManyWithoutEpsNestedInput;
    estadoCajas?: Prisma.estado_cajaUpdateManyWithoutEpsNestedInput;
    lugarConexions?: Prisma.lugar_conexionUpdateManyWithoutEpsNestedInput;
    datosConexionImpedimentos?: Prisma.datos_conexion_impedimentosUpdateManyWithoutEpsNestedInput;
    conexionAguaPredios?: Prisma.conexion_agua_predioUpdateManyWithoutEpsNestedInput;
    estadoCajaDesagues?: Prisma.estado_caja_desagueUpdateManyWithoutEpsNestedInput;
    ubicacionConexionDesagues?: Prisma.ubicacion_conexion_desagueUpdateManyWithoutEpsNestedInput;
    usoDesagues?: Prisma.uso_desagueUpdateManyWithoutEpsNestedInput;
    inspeccionDesagues?: Prisma.inspeccion_desagueUpdateManyWithoutEpsNestedInput;
    verificados?: Prisma.verificadoUpdateManyWithoutEpsNestedInput;
};
export type epsUncheckedUpdateWithoutGeorreferenciaDesaguesInput = {
    id_eps?: Prisma.IntFieldUpdateOperationsInput | number;
    id_pais?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_region?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    codigo_eps?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nombre_eps?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    regulador_local?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    esquema_tarifario?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ruc_equivalente?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    localidades?: Prisma.localidadUncheckedUpdateManyWithoutEpsNestedInput;
    rutas?: Prisma.rutaUncheckedUpdateManyWithoutEpsNestedInput;
    suministros?: Prisma.suministroUncheckedUpdateManyWithoutEpsNestedInput;
    ordenTrabajos?: Prisma.orden_trabajoUncheckedUpdateManyWithoutEpsNestedInput;
    indicadors?: Prisma.indicadorUncheckedUpdateManyWithoutEpsNestedInput;
    usuarios?: Prisma.usuarioUncheckedUpdateManyWithoutEpsNestedInput;
    fichas?: Prisma.fichaUncheckedUpdateManyWithoutEpsNestedInput;
    tipoPredios?: Prisma.tipo_predioUncheckedUpdateManyWithoutEpsNestedInput;
    actividadDelPredios?: Prisma.actividad_del_predioUncheckedUpdateManyWithoutEpsNestedInput;
    georeferenciaPredios?: Prisma.georeferencia_predioUncheckedUpdateManyWithoutEpsNestedInput;
    condicionDelPredios?: Prisma.condicion_del_predioUncheckedUpdateManyWithoutEpsNestedInput;
    medidorPredios?: Prisma.medidor_predioUncheckedUpdateManyWithoutEpsNestedInput;
    ubicacionConexions?: Prisma.ubicacion_conexionUncheckedUpdateManyWithoutEpsNestedInput;
    georeferenciaConexions?: Prisma.georeferencia_conexionUncheckedUpdateManyWithoutEpsNestedInput;
    situacionConexions?: Prisma.situacion_conexionUncheckedUpdateManyWithoutEpsNestedInput;
    estadoCajas?: Prisma.estado_cajaUncheckedUpdateManyWithoutEpsNestedInput;
    lugarConexions?: Prisma.lugar_conexionUncheckedUpdateManyWithoutEpsNestedInput;
    datosConexionImpedimentos?: Prisma.datos_conexion_impedimentosUncheckedUpdateManyWithoutEpsNestedInput;
    conexionAguaPredios?: Prisma.conexion_agua_predioUncheckedUpdateManyWithoutEpsNestedInput;
    estadoCajaDesagues?: Prisma.estado_caja_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    ubicacionConexionDesagues?: Prisma.ubicacion_conexion_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    usoDesagues?: Prisma.uso_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    inspeccionDesagues?: Prisma.inspeccion_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    verificados?: Prisma.verificadoUncheckedUpdateManyWithoutEpsNestedInput;
};
export type epsCreateWithoutUsoDesaguesInput = {
    codigo_eps?: string | null;
    nombre_eps?: string | null;
    regulador_local?: string | null;
    esquema_tarifario?: string | null;
    ruc_equivalente?: string | null;
    estado?: string | null;
    pais?: Prisma.paisCreateNestedOneWithoutEpsInput;
    region?: Prisma.regionCreateNestedOneWithoutEpsInput;
    localidades?: Prisma.localidadCreateNestedManyWithoutEpsInput;
    rutas?: Prisma.rutaCreateNestedManyWithoutEpsInput;
    suministros?: Prisma.suministroCreateNestedManyWithoutEpsInput;
    ordenTrabajos?: Prisma.orden_trabajoCreateNestedManyWithoutEpsInput;
    indicadors?: Prisma.indicadorCreateNestedManyWithoutEpsInput;
    usuarios?: Prisma.usuarioCreateNestedManyWithoutEpsInput;
    fichas?: Prisma.fichaCreateNestedManyWithoutEpsInput;
    tipoPredios?: Prisma.tipo_predioCreateNestedManyWithoutEpsInput;
    actividadDelPredios?: Prisma.actividad_del_predioCreateNestedManyWithoutEpsInput;
    georeferenciaPredios?: Prisma.georeferencia_predioCreateNestedManyWithoutEpsInput;
    condicionDelPredios?: Prisma.condicion_del_predioCreateNestedManyWithoutEpsInput;
    medidorPredios?: Prisma.medidor_predioCreateNestedManyWithoutEpsInput;
    ubicacionConexions?: Prisma.ubicacion_conexionCreateNestedManyWithoutEpsInput;
    georeferenciaConexions?: Prisma.georeferencia_conexionCreateNestedManyWithoutEpsInput;
    situacionConexions?: Prisma.situacion_conexionCreateNestedManyWithoutEpsInput;
    estadoCajas?: Prisma.estado_cajaCreateNestedManyWithoutEpsInput;
    lugarConexions?: Prisma.lugar_conexionCreateNestedManyWithoutEpsInput;
    datosConexionImpedimentos?: Prisma.datos_conexion_impedimentosCreateNestedManyWithoutEpsInput;
    conexionAguaPredios?: Prisma.conexion_agua_predioCreateNestedManyWithoutEpsInput;
    estadoCajaDesagues?: Prisma.estado_caja_desagueCreateNestedManyWithoutEpsInput;
    ubicacionConexionDesagues?: Prisma.ubicacion_conexion_desagueCreateNestedManyWithoutEpsInput;
    georreferenciaDesagues?: Prisma.georreferencia_desagueCreateNestedManyWithoutEpsInput;
    inspeccionDesagues?: Prisma.inspeccion_desagueCreateNestedManyWithoutEpsInput;
    verificados?: Prisma.verificadoCreateNestedManyWithoutEpsInput;
};
export type epsUncheckedCreateWithoutUsoDesaguesInput = {
    id_eps?: number;
    id_pais?: number | null;
    id_region?: number | null;
    codigo_eps?: string | null;
    nombre_eps?: string | null;
    regulador_local?: string | null;
    esquema_tarifario?: string | null;
    ruc_equivalente?: string | null;
    estado?: string | null;
    localidades?: Prisma.localidadUncheckedCreateNestedManyWithoutEpsInput;
    rutas?: Prisma.rutaUncheckedCreateNestedManyWithoutEpsInput;
    suministros?: Prisma.suministroUncheckedCreateNestedManyWithoutEpsInput;
    ordenTrabajos?: Prisma.orden_trabajoUncheckedCreateNestedManyWithoutEpsInput;
    indicadors?: Prisma.indicadorUncheckedCreateNestedManyWithoutEpsInput;
    usuarios?: Prisma.usuarioUncheckedCreateNestedManyWithoutEpsInput;
    fichas?: Prisma.fichaUncheckedCreateNestedManyWithoutEpsInput;
    tipoPredios?: Prisma.tipo_predioUncheckedCreateNestedManyWithoutEpsInput;
    actividadDelPredios?: Prisma.actividad_del_predioUncheckedCreateNestedManyWithoutEpsInput;
    georeferenciaPredios?: Prisma.georeferencia_predioUncheckedCreateNestedManyWithoutEpsInput;
    condicionDelPredios?: Prisma.condicion_del_predioUncheckedCreateNestedManyWithoutEpsInput;
    medidorPredios?: Prisma.medidor_predioUncheckedCreateNestedManyWithoutEpsInput;
    ubicacionConexions?: Prisma.ubicacion_conexionUncheckedCreateNestedManyWithoutEpsInput;
    georeferenciaConexions?: Prisma.georeferencia_conexionUncheckedCreateNestedManyWithoutEpsInput;
    situacionConexions?: Prisma.situacion_conexionUncheckedCreateNestedManyWithoutEpsInput;
    estadoCajas?: Prisma.estado_cajaUncheckedCreateNestedManyWithoutEpsInput;
    lugarConexions?: Prisma.lugar_conexionUncheckedCreateNestedManyWithoutEpsInput;
    datosConexionImpedimentos?: Prisma.datos_conexion_impedimentosUncheckedCreateNestedManyWithoutEpsInput;
    conexionAguaPredios?: Prisma.conexion_agua_predioUncheckedCreateNestedManyWithoutEpsInput;
    estadoCajaDesagues?: Prisma.estado_caja_desagueUncheckedCreateNestedManyWithoutEpsInput;
    ubicacionConexionDesagues?: Prisma.ubicacion_conexion_desagueUncheckedCreateNestedManyWithoutEpsInput;
    georreferenciaDesagues?: Prisma.georreferencia_desagueUncheckedCreateNestedManyWithoutEpsInput;
    inspeccionDesagues?: Prisma.inspeccion_desagueUncheckedCreateNestedManyWithoutEpsInput;
    verificados?: Prisma.verificadoUncheckedCreateNestedManyWithoutEpsInput;
};
export type epsCreateOrConnectWithoutUsoDesaguesInput = {
    where: Prisma.epsWhereUniqueInput;
    create: Prisma.XOR<Prisma.epsCreateWithoutUsoDesaguesInput, Prisma.epsUncheckedCreateWithoutUsoDesaguesInput>;
};
export type epsUpsertWithoutUsoDesaguesInput = {
    update: Prisma.XOR<Prisma.epsUpdateWithoutUsoDesaguesInput, Prisma.epsUncheckedUpdateWithoutUsoDesaguesInput>;
    create: Prisma.XOR<Prisma.epsCreateWithoutUsoDesaguesInput, Prisma.epsUncheckedCreateWithoutUsoDesaguesInput>;
    where?: Prisma.epsWhereInput;
};
export type epsUpdateToOneWithWhereWithoutUsoDesaguesInput = {
    where?: Prisma.epsWhereInput;
    data: Prisma.XOR<Prisma.epsUpdateWithoutUsoDesaguesInput, Prisma.epsUncheckedUpdateWithoutUsoDesaguesInput>;
};
export type epsUpdateWithoutUsoDesaguesInput = {
    codigo_eps?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nombre_eps?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    regulador_local?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    esquema_tarifario?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ruc_equivalente?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pais?: Prisma.paisUpdateOneWithoutEpsNestedInput;
    region?: Prisma.regionUpdateOneWithoutEpsNestedInput;
    localidades?: Prisma.localidadUpdateManyWithoutEpsNestedInput;
    rutas?: Prisma.rutaUpdateManyWithoutEpsNestedInput;
    suministros?: Prisma.suministroUpdateManyWithoutEpsNestedInput;
    ordenTrabajos?: Prisma.orden_trabajoUpdateManyWithoutEpsNestedInput;
    indicadors?: Prisma.indicadorUpdateManyWithoutEpsNestedInput;
    usuarios?: Prisma.usuarioUpdateManyWithoutEpsNestedInput;
    fichas?: Prisma.fichaUpdateManyWithoutEpsNestedInput;
    tipoPredios?: Prisma.tipo_predioUpdateManyWithoutEpsNestedInput;
    actividadDelPredios?: Prisma.actividad_del_predioUpdateManyWithoutEpsNestedInput;
    georeferenciaPredios?: Prisma.georeferencia_predioUpdateManyWithoutEpsNestedInput;
    condicionDelPredios?: Prisma.condicion_del_predioUpdateManyWithoutEpsNestedInput;
    medidorPredios?: Prisma.medidor_predioUpdateManyWithoutEpsNestedInput;
    ubicacionConexions?: Prisma.ubicacion_conexionUpdateManyWithoutEpsNestedInput;
    georeferenciaConexions?: Prisma.georeferencia_conexionUpdateManyWithoutEpsNestedInput;
    situacionConexions?: Prisma.situacion_conexionUpdateManyWithoutEpsNestedInput;
    estadoCajas?: Prisma.estado_cajaUpdateManyWithoutEpsNestedInput;
    lugarConexions?: Prisma.lugar_conexionUpdateManyWithoutEpsNestedInput;
    datosConexionImpedimentos?: Prisma.datos_conexion_impedimentosUpdateManyWithoutEpsNestedInput;
    conexionAguaPredios?: Prisma.conexion_agua_predioUpdateManyWithoutEpsNestedInput;
    estadoCajaDesagues?: Prisma.estado_caja_desagueUpdateManyWithoutEpsNestedInput;
    ubicacionConexionDesagues?: Prisma.ubicacion_conexion_desagueUpdateManyWithoutEpsNestedInput;
    georreferenciaDesagues?: Prisma.georreferencia_desagueUpdateManyWithoutEpsNestedInput;
    inspeccionDesagues?: Prisma.inspeccion_desagueUpdateManyWithoutEpsNestedInput;
    verificados?: Prisma.verificadoUpdateManyWithoutEpsNestedInput;
};
export type epsUncheckedUpdateWithoutUsoDesaguesInput = {
    id_eps?: Prisma.IntFieldUpdateOperationsInput | number;
    id_pais?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_region?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    codigo_eps?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nombre_eps?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    regulador_local?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    esquema_tarifario?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ruc_equivalente?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    localidades?: Prisma.localidadUncheckedUpdateManyWithoutEpsNestedInput;
    rutas?: Prisma.rutaUncheckedUpdateManyWithoutEpsNestedInput;
    suministros?: Prisma.suministroUncheckedUpdateManyWithoutEpsNestedInput;
    ordenTrabajos?: Prisma.orden_trabajoUncheckedUpdateManyWithoutEpsNestedInput;
    indicadors?: Prisma.indicadorUncheckedUpdateManyWithoutEpsNestedInput;
    usuarios?: Prisma.usuarioUncheckedUpdateManyWithoutEpsNestedInput;
    fichas?: Prisma.fichaUncheckedUpdateManyWithoutEpsNestedInput;
    tipoPredios?: Prisma.tipo_predioUncheckedUpdateManyWithoutEpsNestedInput;
    actividadDelPredios?: Prisma.actividad_del_predioUncheckedUpdateManyWithoutEpsNestedInput;
    georeferenciaPredios?: Prisma.georeferencia_predioUncheckedUpdateManyWithoutEpsNestedInput;
    condicionDelPredios?: Prisma.condicion_del_predioUncheckedUpdateManyWithoutEpsNestedInput;
    medidorPredios?: Prisma.medidor_predioUncheckedUpdateManyWithoutEpsNestedInput;
    ubicacionConexions?: Prisma.ubicacion_conexionUncheckedUpdateManyWithoutEpsNestedInput;
    georeferenciaConexions?: Prisma.georeferencia_conexionUncheckedUpdateManyWithoutEpsNestedInput;
    situacionConexions?: Prisma.situacion_conexionUncheckedUpdateManyWithoutEpsNestedInput;
    estadoCajas?: Prisma.estado_cajaUncheckedUpdateManyWithoutEpsNestedInput;
    lugarConexions?: Prisma.lugar_conexionUncheckedUpdateManyWithoutEpsNestedInput;
    datosConexionImpedimentos?: Prisma.datos_conexion_impedimentosUncheckedUpdateManyWithoutEpsNestedInput;
    conexionAguaPredios?: Prisma.conexion_agua_predioUncheckedUpdateManyWithoutEpsNestedInput;
    estadoCajaDesagues?: Prisma.estado_caja_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    ubicacionConexionDesagues?: Prisma.ubicacion_conexion_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    georreferenciaDesagues?: Prisma.georreferencia_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    inspeccionDesagues?: Prisma.inspeccion_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    verificados?: Prisma.verificadoUncheckedUpdateManyWithoutEpsNestedInput;
};
export type epsCreateWithoutInspeccionDesaguesInput = {
    codigo_eps?: string | null;
    nombre_eps?: string | null;
    regulador_local?: string | null;
    esquema_tarifario?: string | null;
    ruc_equivalente?: string | null;
    estado?: string | null;
    pais?: Prisma.paisCreateNestedOneWithoutEpsInput;
    region?: Prisma.regionCreateNestedOneWithoutEpsInput;
    localidades?: Prisma.localidadCreateNestedManyWithoutEpsInput;
    rutas?: Prisma.rutaCreateNestedManyWithoutEpsInput;
    suministros?: Prisma.suministroCreateNestedManyWithoutEpsInput;
    ordenTrabajos?: Prisma.orden_trabajoCreateNestedManyWithoutEpsInput;
    indicadors?: Prisma.indicadorCreateNestedManyWithoutEpsInput;
    usuarios?: Prisma.usuarioCreateNestedManyWithoutEpsInput;
    fichas?: Prisma.fichaCreateNestedManyWithoutEpsInput;
    tipoPredios?: Prisma.tipo_predioCreateNestedManyWithoutEpsInput;
    actividadDelPredios?: Prisma.actividad_del_predioCreateNestedManyWithoutEpsInput;
    georeferenciaPredios?: Prisma.georeferencia_predioCreateNestedManyWithoutEpsInput;
    condicionDelPredios?: Prisma.condicion_del_predioCreateNestedManyWithoutEpsInput;
    medidorPredios?: Prisma.medidor_predioCreateNestedManyWithoutEpsInput;
    ubicacionConexions?: Prisma.ubicacion_conexionCreateNestedManyWithoutEpsInput;
    georeferenciaConexions?: Prisma.georeferencia_conexionCreateNestedManyWithoutEpsInput;
    situacionConexions?: Prisma.situacion_conexionCreateNestedManyWithoutEpsInput;
    estadoCajas?: Prisma.estado_cajaCreateNestedManyWithoutEpsInput;
    lugarConexions?: Prisma.lugar_conexionCreateNestedManyWithoutEpsInput;
    datosConexionImpedimentos?: Prisma.datos_conexion_impedimentosCreateNestedManyWithoutEpsInput;
    conexionAguaPredios?: Prisma.conexion_agua_predioCreateNestedManyWithoutEpsInput;
    estadoCajaDesagues?: Prisma.estado_caja_desagueCreateNestedManyWithoutEpsInput;
    ubicacionConexionDesagues?: Prisma.ubicacion_conexion_desagueCreateNestedManyWithoutEpsInput;
    georreferenciaDesagues?: Prisma.georreferencia_desagueCreateNestedManyWithoutEpsInput;
    usoDesagues?: Prisma.uso_desagueCreateNestedManyWithoutEpsInput;
    verificados?: Prisma.verificadoCreateNestedManyWithoutEpsInput;
};
export type epsUncheckedCreateWithoutInspeccionDesaguesInput = {
    id_eps?: number;
    id_pais?: number | null;
    id_region?: number | null;
    codigo_eps?: string | null;
    nombre_eps?: string | null;
    regulador_local?: string | null;
    esquema_tarifario?: string | null;
    ruc_equivalente?: string | null;
    estado?: string | null;
    localidades?: Prisma.localidadUncheckedCreateNestedManyWithoutEpsInput;
    rutas?: Prisma.rutaUncheckedCreateNestedManyWithoutEpsInput;
    suministros?: Prisma.suministroUncheckedCreateNestedManyWithoutEpsInput;
    ordenTrabajos?: Prisma.orden_trabajoUncheckedCreateNestedManyWithoutEpsInput;
    indicadors?: Prisma.indicadorUncheckedCreateNestedManyWithoutEpsInput;
    usuarios?: Prisma.usuarioUncheckedCreateNestedManyWithoutEpsInput;
    fichas?: Prisma.fichaUncheckedCreateNestedManyWithoutEpsInput;
    tipoPredios?: Prisma.tipo_predioUncheckedCreateNestedManyWithoutEpsInput;
    actividadDelPredios?: Prisma.actividad_del_predioUncheckedCreateNestedManyWithoutEpsInput;
    georeferenciaPredios?: Prisma.georeferencia_predioUncheckedCreateNestedManyWithoutEpsInput;
    condicionDelPredios?: Prisma.condicion_del_predioUncheckedCreateNestedManyWithoutEpsInput;
    medidorPredios?: Prisma.medidor_predioUncheckedCreateNestedManyWithoutEpsInput;
    ubicacionConexions?: Prisma.ubicacion_conexionUncheckedCreateNestedManyWithoutEpsInput;
    georeferenciaConexions?: Prisma.georeferencia_conexionUncheckedCreateNestedManyWithoutEpsInput;
    situacionConexions?: Prisma.situacion_conexionUncheckedCreateNestedManyWithoutEpsInput;
    estadoCajas?: Prisma.estado_cajaUncheckedCreateNestedManyWithoutEpsInput;
    lugarConexions?: Prisma.lugar_conexionUncheckedCreateNestedManyWithoutEpsInput;
    datosConexionImpedimentos?: Prisma.datos_conexion_impedimentosUncheckedCreateNestedManyWithoutEpsInput;
    conexionAguaPredios?: Prisma.conexion_agua_predioUncheckedCreateNestedManyWithoutEpsInput;
    estadoCajaDesagues?: Prisma.estado_caja_desagueUncheckedCreateNestedManyWithoutEpsInput;
    ubicacionConexionDesagues?: Prisma.ubicacion_conexion_desagueUncheckedCreateNestedManyWithoutEpsInput;
    georreferenciaDesagues?: Prisma.georreferencia_desagueUncheckedCreateNestedManyWithoutEpsInput;
    usoDesagues?: Prisma.uso_desagueUncheckedCreateNestedManyWithoutEpsInput;
    verificados?: Prisma.verificadoUncheckedCreateNestedManyWithoutEpsInput;
};
export type epsCreateOrConnectWithoutInspeccionDesaguesInput = {
    where: Prisma.epsWhereUniqueInput;
    create: Prisma.XOR<Prisma.epsCreateWithoutInspeccionDesaguesInput, Prisma.epsUncheckedCreateWithoutInspeccionDesaguesInput>;
};
export type epsUpsertWithoutInspeccionDesaguesInput = {
    update: Prisma.XOR<Prisma.epsUpdateWithoutInspeccionDesaguesInput, Prisma.epsUncheckedUpdateWithoutInspeccionDesaguesInput>;
    create: Prisma.XOR<Prisma.epsCreateWithoutInspeccionDesaguesInput, Prisma.epsUncheckedCreateWithoutInspeccionDesaguesInput>;
    where?: Prisma.epsWhereInput;
};
export type epsUpdateToOneWithWhereWithoutInspeccionDesaguesInput = {
    where?: Prisma.epsWhereInput;
    data: Prisma.XOR<Prisma.epsUpdateWithoutInspeccionDesaguesInput, Prisma.epsUncheckedUpdateWithoutInspeccionDesaguesInput>;
};
export type epsUpdateWithoutInspeccionDesaguesInput = {
    codigo_eps?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nombre_eps?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    regulador_local?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    esquema_tarifario?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ruc_equivalente?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pais?: Prisma.paisUpdateOneWithoutEpsNestedInput;
    region?: Prisma.regionUpdateOneWithoutEpsNestedInput;
    localidades?: Prisma.localidadUpdateManyWithoutEpsNestedInput;
    rutas?: Prisma.rutaUpdateManyWithoutEpsNestedInput;
    suministros?: Prisma.suministroUpdateManyWithoutEpsNestedInput;
    ordenTrabajos?: Prisma.orden_trabajoUpdateManyWithoutEpsNestedInput;
    indicadors?: Prisma.indicadorUpdateManyWithoutEpsNestedInput;
    usuarios?: Prisma.usuarioUpdateManyWithoutEpsNestedInput;
    fichas?: Prisma.fichaUpdateManyWithoutEpsNestedInput;
    tipoPredios?: Prisma.tipo_predioUpdateManyWithoutEpsNestedInput;
    actividadDelPredios?: Prisma.actividad_del_predioUpdateManyWithoutEpsNestedInput;
    georeferenciaPredios?: Prisma.georeferencia_predioUpdateManyWithoutEpsNestedInput;
    condicionDelPredios?: Prisma.condicion_del_predioUpdateManyWithoutEpsNestedInput;
    medidorPredios?: Prisma.medidor_predioUpdateManyWithoutEpsNestedInput;
    ubicacionConexions?: Prisma.ubicacion_conexionUpdateManyWithoutEpsNestedInput;
    georeferenciaConexions?: Prisma.georeferencia_conexionUpdateManyWithoutEpsNestedInput;
    situacionConexions?: Prisma.situacion_conexionUpdateManyWithoutEpsNestedInput;
    estadoCajas?: Prisma.estado_cajaUpdateManyWithoutEpsNestedInput;
    lugarConexions?: Prisma.lugar_conexionUpdateManyWithoutEpsNestedInput;
    datosConexionImpedimentos?: Prisma.datos_conexion_impedimentosUpdateManyWithoutEpsNestedInput;
    conexionAguaPredios?: Prisma.conexion_agua_predioUpdateManyWithoutEpsNestedInput;
    estadoCajaDesagues?: Prisma.estado_caja_desagueUpdateManyWithoutEpsNestedInput;
    ubicacionConexionDesagues?: Prisma.ubicacion_conexion_desagueUpdateManyWithoutEpsNestedInput;
    georreferenciaDesagues?: Prisma.georreferencia_desagueUpdateManyWithoutEpsNestedInput;
    usoDesagues?: Prisma.uso_desagueUpdateManyWithoutEpsNestedInput;
    verificados?: Prisma.verificadoUpdateManyWithoutEpsNestedInput;
};
export type epsUncheckedUpdateWithoutInspeccionDesaguesInput = {
    id_eps?: Prisma.IntFieldUpdateOperationsInput | number;
    id_pais?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_region?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    codigo_eps?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nombre_eps?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    regulador_local?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    esquema_tarifario?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ruc_equivalente?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    localidades?: Prisma.localidadUncheckedUpdateManyWithoutEpsNestedInput;
    rutas?: Prisma.rutaUncheckedUpdateManyWithoutEpsNestedInput;
    suministros?: Prisma.suministroUncheckedUpdateManyWithoutEpsNestedInput;
    ordenTrabajos?: Prisma.orden_trabajoUncheckedUpdateManyWithoutEpsNestedInput;
    indicadors?: Prisma.indicadorUncheckedUpdateManyWithoutEpsNestedInput;
    usuarios?: Prisma.usuarioUncheckedUpdateManyWithoutEpsNestedInput;
    fichas?: Prisma.fichaUncheckedUpdateManyWithoutEpsNestedInput;
    tipoPredios?: Prisma.tipo_predioUncheckedUpdateManyWithoutEpsNestedInput;
    actividadDelPredios?: Prisma.actividad_del_predioUncheckedUpdateManyWithoutEpsNestedInput;
    georeferenciaPredios?: Prisma.georeferencia_predioUncheckedUpdateManyWithoutEpsNestedInput;
    condicionDelPredios?: Prisma.condicion_del_predioUncheckedUpdateManyWithoutEpsNestedInput;
    medidorPredios?: Prisma.medidor_predioUncheckedUpdateManyWithoutEpsNestedInput;
    ubicacionConexions?: Prisma.ubicacion_conexionUncheckedUpdateManyWithoutEpsNestedInput;
    georeferenciaConexions?: Prisma.georeferencia_conexionUncheckedUpdateManyWithoutEpsNestedInput;
    situacionConexions?: Prisma.situacion_conexionUncheckedUpdateManyWithoutEpsNestedInput;
    estadoCajas?: Prisma.estado_cajaUncheckedUpdateManyWithoutEpsNestedInput;
    lugarConexions?: Prisma.lugar_conexionUncheckedUpdateManyWithoutEpsNestedInput;
    datosConexionImpedimentos?: Prisma.datos_conexion_impedimentosUncheckedUpdateManyWithoutEpsNestedInput;
    conexionAguaPredios?: Prisma.conexion_agua_predioUncheckedUpdateManyWithoutEpsNestedInput;
    estadoCajaDesagues?: Prisma.estado_caja_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    ubicacionConexionDesagues?: Prisma.ubicacion_conexion_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    georreferenciaDesagues?: Prisma.georreferencia_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    usoDesagues?: Prisma.uso_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    verificados?: Prisma.verificadoUncheckedUpdateManyWithoutEpsNestedInput;
};
export type epsCreateWithoutVerificadosInput = {
    codigo_eps?: string | null;
    nombre_eps?: string | null;
    regulador_local?: string | null;
    esquema_tarifario?: string | null;
    ruc_equivalente?: string | null;
    estado?: string | null;
    pais?: Prisma.paisCreateNestedOneWithoutEpsInput;
    region?: Prisma.regionCreateNestedOneWithoutEpsInput;
    localidades?: Prisma.localidadCreateNestedManyWithoutEpsInput;
    rutas?: Prisma.rutaCreateNestedManyWithoutEpsInput;
    suministros?: Prisma.suministroCreateNestedManyWithoutEpsInput;
    ordenTrabajos?: Prisma.orden_trabajoCreateNestedManyWithoutEpsInput;
    indicadors?: Prisma.indicadorCreateNestedManyWithoutEpsInput;
    usuarios?: Prisma.usuarioCreateNestedManyWithoutEpsInput;
    fichas?: Prisma.fichaCreateNestedManyWithoutEpsInput;
    tipoPredios?: Prisma.tipo_predioCreateNestedManyWithoutEpsInput;
    actividadDelPredios?: Prisma.actividad_del_predioCreateNestedManyWithoutEpsInput;
    georeferenciaPredios?: Prisma.georeferencia_predioCreateNestedManyWithoutEpsInput;
    condicionDelPredios?: Prisma.condicion_del_predioCreateNestedManyWithoutEpsInput;
    medidorPredios?: Prisma.medidor_predioCreateNestedManyWithoutEpsInput;
    ubicacionConexions?: Prisma.ubicacion_conexionCreateNestedManyWithoutEpsInput;
    georeferenciaConexions?: Prisma.georeferencia_conexionCreateNestedManyWithoutEpsInput;
    situacionConexions?: Prisma.situacion_conexionCreateNestedManyWithoutEpsInput;
    estadoCajas?: Prisma.estado_cajaCreateNestedManyWithoutEpsInput;
    lugarConexions?: Prisma.lugar_conexionCreateNestedManyWithoutEpsInput;
    datosConexionImpedimentos?: Prisma.datos_conexion_impedimentosCreateNestedManyWithoutEpsInput;
    conexionAguaPredios?: Prisma.conexion_agua_predioCreateNestedManyWithoutEpsInput;
    estadoCajaDesagues?: Prisma.estado_caja_desagueCreateNestedManyWithoutEpsInput;
    ubicacionConexionDesagues?: Prisma.ubicacion_conexion_desagueCreateNestedManyWithoutEpsInput;
    georreferenciaDesagues?: Prisma.georreferencia_desagueCreateNestedManyWithoutEpsInput;
    usoDesagues?: Prisma.uso_desagueCreateNestedManyWithoutEpsInput;
    inspeccionDesagues?: Prisma.inspeccion_desagueCreateNestedManyWithoutEpsInput;
};
export type epsUncheckedCreateWithoutVerificadosInput = {
    id_eps?: number;
    id_pais?: number | null;
    id_region?: number | null;
    codigo_eps?: string | null;
    nombre_eps?: string | null;
    regulador_local?: string | null;
    esquema_tarifario?: string | null;
    ruc_equivalente?: string | null;
    estado?: string | null;
    localidades?: Prisma.localidadUncheckedCreateNestedManyWithoutEpsInput;
    rutas?: Prisma.rutaUncheckedCreateNestedManyWithoutEpsInput;
    suministros?: Prisma.suministroUncheckedCreateNestedManyWithoutEpsInput;
    ordenTrabajos?: Prisma.orden_trabajoUncheckedCreateNestedManyWithoutEpsInput;
    indicadors?: Prisma.indicadorUncheckedCreateNestedManyWithoutEpsInput;
    usuarios?: Prisma.usuarioUncheckedCreateNestedManyWithoutEpsInput;
    fichas?: Prisma.fichaUncheckedCreateNestedManyWithoutEpsInput;
    tipoPredios?: Prisma.tipo_predioUncheckedCreateNestedManyWithoutEpsInput;
    actividadDelPredios?: Prisma.actividad_del_predioUncheckedCreateNestedManyWithoutEpsInput;
    georeferenciaPredios?: Prisma.georeferencia_predioUncheckedCreateNestedManyWithoutEpsInput;
    condicionDelPredios?: Prisma.condicion_del_predioUncheckedCreateNestedManyWithoutEpsInput;
    medidorPredios?: Prisma.medidor_predioUncheckedCreateNestedManyWithoutEpsInput;
    ubicacionConexions?: Prisma.ubicacion_conexionUncheckedCreateNestedManyWithoutEpsInput;
    georeferenciaConexions?: Prisma.georeferencia_conexionUncheckedCreateNestedManyWithoutEpsInput;
    situacionConexions?: Prisma.situacion_conexionUncheckedCreateNestedManyWithoutEpsInput;
    estadoCajas?: Prisma.estado_cajaUncheckedCreateNestedManyWithoutEpsInput;
    lugarConexions?: Prisma.lugar_conexionUncheckedCreateNestedManyWithoutEpsInput;
    datosConexionImpedimentos?: Prisma.datos_conexion_impedimentosUncheckedCreateNestedManyWithoutEpsInput;
    conexionAguaPredios?: Prisma.conexion_agua_predioUncheckedCreateNestedManyWithoutEpsInput;
    estadoCajaDesagues?: Prisma.estado_caja_desagueUncheckedCreateNestedManyWithoutEpsInput;
    ubicacionConexionDesagues?: Prisma.ubicacion_conexion_desagueUncheckedCreateNestedManyWithoutEpsInput;
    georreferenciaDesagues?: Prisma.georreferencia_desagueUncheckedCreateNestedManyWithoutEpsInput;
    usoDesagues?: Prisma.uso_desagueUncheckedCreateNestedManyWithoutEpsInput;
    inspeccionDesagues?: Prisma.inspeccion_desagueUncheckedCreateNestedManyWithoutEpsInput;
};
export type epsCreateOrConnectWithoutVerificadosInput = {
    where: Prisma.epsWhereUniqueInput;
    create: Prisma.XOR<Prisma.epsCreateWithoutVerificadosInput, Prisma.epsUncheckedCreateWithoutVerificadosInput>;
};
export type epsUpsertWithoutVerificadosInput = {
    update: Prisma.XOR<Prisma.epsUpdateWithoutVerificadosInput, Prisma.epsUncheckedUpdateWithoutVerificadosInput>;
    create: Prisma.XOR<Prisma.epsCreateWithoutVerificadosInput, Prisma.epsUncheckedCreateWithoutVerificadosInput>;
    where?: Prisma.epsWhereInput;
};
export type epsUpdateToOneWithWhereWithoutVerificadosInput = {
    where?: Prisma.epsWhereInput;
    data: Prisma.XOR<Prisma.epsUpdateWithoutVerificadosInput, Prisma.epsUncheckedUpdateWithoutVerificadosInput>;
};
export type epsUpdateWithoutVerificadosInput = {
    codigo_eps?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nombre_eps?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    regulador_local?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    esquema_tarifario?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ruc_equivalente?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pais?: Prisma.paisUpdateOneWithoutEpsNestedInput;
    region?: Prisma.regionUpdateOneWithoutEpsNestedInput;
    localidades?: Prisma.localidadUpdateManyWithoutEpsNestedInput;
    rutas?: Prisma.rutaUpdateManyWithoutEpsNestedInput;
    suministros?: Prisma.suministroUpdateManyWithoutEpsNestedInput;
    ordenTrabajos?: Prisma.orden_trabajoUpdateManyWithoutEpsNestedInput;
    indicadors?: Prisma.indicadorUpdateManyWithoutEpsNestedInput;
    usuarios?: Prisma.usuarioUpdateManyWithoutEpsNestedInput;
    fichas?: Prisma.fichaUpdateManyWithoutEpsNestedInput;
    tipoPredios?: Prisma.tipo_predioUpdateManyWithoutEpsNestedInput;
    actividadDelPredios?: Prisma.actividad_del_predioUpdateManyWithoutEpsNestedInput;
    georeferenciaPredios?: Prisma.georeferencia_predioUpdateManyWithoutEpsNestedInput;
    condicionDelPredios?: Prisma.condicion_del_predioUpdateManyWithoutEpsNestedInput;
    medidorPredios?: Prisma.medidor_predioUpdateManyWithoutEpsNestedInput;
    ubicacionConexions?: Prisma.ubicacion_conexionUpdateManyWithoutEpsNestedInput;
    georeferenciaConexions?: Prisma.georeferencia_conexionUpdateManyWithoutEpsNestedInput;
    situacionConexions?: Prisma.situacion_conexionUpdateManyWithoutEpsNestedInput;
    estadoCajas?: Prisma.estado_cajaUpdateManyWithoutEpsNestedInput;
    lugarConexions?: Prisma.lugar_conexionUpdateManyWithoutEpsNestedInput;
    datosConexionImpedimentos?: Prisma.datos_conexion_impedimentosUpdateManyWithoutEpsNestedInput;
    conexionAguaPredios?: Prisma.conexion_agua_predioUpdateManyWithoutEpsNestedInput;
    estadoCajaDesagues?: Prisma.estado_caja_desagueUpdateManyWithoutEpsNestedInput;
    ubicacionConexionDesagues?: Prisma.ubicacion_conexion_desagueUpdateManyWithoutEpsNestedInput;
    georreferenciaDesagues?: Prisma.georreferencia_desagueUpdateManyWithoutEpsNestedInput;
    usoDesagues?: Prisma.uso_desagueUpdateManyWithoutEpsNestedInput;
    inspeccionDesagues?: Prisma.inspeccion_desagueUpdateManyWithoutEpsNestedInput;
};
export type epsUncheckedUpdateWithoutVerificadosInput = {
    id_eps?: Prisma.IntFieldUpdateOperationsInput | number;
    id_pais?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_region?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    codigo_eps?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nombre_eps?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    regulador_local?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    esquema_tarifario?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ruc_equivalente?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    localidades?: Prisma.localidadUncheckedUpdateManyWithoutEpsNestedInput;
    rutas?: Prisma.rutaUncheckedUpdateManyWithoutEpsNestedInput;
    suministros?: Prisma.suministroUncheckedUpdateManyWithoutEpsNestedInput;
    ordenTrabajos?: Prisma.orden_trabajoUncheckedUpdateManyWithoutEpsNestedInput;
    indicadors?: Prisma.indicadorUncheckedUpdateManyWithoutEpsNestedInput;
    usuarios?: Prisma.usuarioUncheckedUpdateManyWithoutEpsNestedInput;
    fichas?: Prisma.fichaUncheckedUpdateManyWithoutEpsNestedInput;
    tipoPredios?: Prisma.tipo_predioUncheckedUpdateManyWithoutEpsNestedInput;
    actividadDelPredios?: Prisma.actividad_del_predioUncheckedUpdateManyWithoutEpsNestedInput;
    georeferenciaPredios?: Prisma.georeferencia_predioUncheckedUpdateManyWithoutEpsNestedInput;
    condicionDelPredios?: Prisma.condicion_del_predioUncheckedUpdateManyWithoutEpsNestedInput;
    medidorPredios?: Prisma.medidor_predioUncheckedUpdateManyWithoutEpsNestedInput;
    ubicacionConexions?: Prisma.ubicacion_conexionUncheckedUpdateManyWithoutEpsNestedInput;
    georeferenciaConexions?: Prisma.georeferencia_conexionUncheckedUpdateManyWithoutEpsNestedInput;
    situacionConexions?: Prisma.situacion_conexionUncheckedUpdateManyWithoutEpsNestedInput;
    estadoCajas?: Prisma.estado_cajaUncheckedUpdateManyWithoutEpsNestedInput;
    lugarConexions?: Prisma.lugar_conexionUncheckedUpdateManyWithoutEpsNestedInput;
    datosConexionImpedimentos?: Prisma.datos_conexion_impedimentosUncheckedUpdateManyWithoutEpsNestedInput;
    conexionAguaPredios?: Prisma.conexion_agua_predioUncheckedUpdateManyWithoutEpsNestedInput;
    estadoCajaDesagues?: Prisma.estado_caja_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    ubicacionConexionDesagues?: Prisma.ubicacion_conexion_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    georreferenciaDesagues?: Prisma.georreferencia_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    usoDesagues?: Prisma.uso_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    inspeccionDesagues?: Prisma.inspeccion_desagueUncheckedUpdateManyWithoutEpsNestedInput;
};
export type epsCreateManyPaisInput = {
    id_eps?: number;
    id_region?: number | null;
    codigo_eps?: string | null;
    nombre_eps?: string | null;
    regulador_local?: string | null;
    esquema_tarifario?: string | null;
    ruc_equivalente?: string | null;
    estado?: string | null;
};
export type epsUpdateWithoutPaisInput = {
    codigo_eps?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nombre_eps?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    regulador_local?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    esquema_tarifario?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ruc_equivalente?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    region?: Prisma.regionUpdateOneWithoutEpsNestedInput;
    localidades?: Prisma.localidadUpdateManyWithoutEpsNestedInput;
    rutas?: Prisma.rutaUpdateManyWithoutEpsNestedInput;
    suministros?: Prisma.suministroUpdateManyWithoutEpsNestedInput;
    ordenTrabajos?: Prisma.orden_trabajoUpdateManyWithoutEpsNestedInput;
    indicadors?: Prisma.indicadorUpdateManyWithoutEpsNestedInput;
    usuarios?: Prisma.usuarioUpdateManyWithoutEpsNestedInput;
    fichas?: Prisma.fichaUpdateManyWithoutEpsNestedInput;
    tipoPredios?: Prisma.tipo_predioUpdateManyWithoutEpsNestedInput;
    actividadDelPredios?: Prisma.actividad_del_predioUpdateManyWithoutEpsNestedInput;
    georeferenciaPredios?: Prisma.georeferencia_predioUpdateManyWithoutEpsNestedInput;
    condicionDelPredios?: Prisma.condicion_del_predioUpdateManyWithoutEpsNestedInput;
    medidorPredios?: Prisma.medidor_predioUpdateManyWithoutEpsNestedInput;
    ubicacionConexions?: Prisma.ubicacion_conexionUpdateManyWithoutEpsNestedInput;
    georeferenciaConexions?: Prisma.georeferencia_conexionUpdateManyWithoutEpsNestedInput;
    situacionConexions?: Prisma.situacion_conexionUpdateManyWithoutEpsNestedInput;
    estadoCajas?: Prisma.estado_cajaUpdateManyWithoutEpsNestedInput;
    lugarConexions?: Prisma.lugar_conexionUpdateManyWithoutEpsNestedInput;
    datosConexionImpedimentos?: Prisma.datos_conexion_impedimentosUpdateManyWithoutEpsNestedInput;
    conexionAguaPredios?: Prisma.conexion_agua_predioUpdateManyWithoutEpsNestedInput;
    estadoCajaDesagues?: Prisma.estado_caja_desagueUpdateManyWithoutEpsNestedInput;
    ubicacionConexionDesagues?: Prisma.ubicacion_conexion_desagueUpdateManyWithoutEpsNestedInput;
    georreferenciaDesagues?: Prisma.georreferencia_desagueUpdateManyWithoutEpsNestedInput;
    usoDesagues?: Prisma.uso_desagueUpdateManyWithoutEpsNestedInput;
    inspeccionDesagues?: Prisma.inspeccion_desagueUpdateManyWithoutEpsNestedInput;
    verificados?: Prisma.verificadoUpdateManyWithoutEpsNestedInput;
};
export type epsUncheckedUpdateWithoutPaisInput = {
    id_eps?: Prisma.IntFieldUpdateOperationsInput | number;
    id_region?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    codigo_eps?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nombre_eps?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    regulador_local?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    esquema_tarifario?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ruc_equivalente?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    localidades?: Prisma.localidadUncheckedUpdateManyWithoutEpsNestedInput;
    rutas?: Prisma.rutaUncheckedUpdateManyWithoutEpsNestedInput;
    suministros?: Prisma.suministroUncheckedUpdateManyWithoutEpsNestedInput;
    ordenTrabajos?: Prisma.orden_trabajoUncheckedUpdateManyWithoutEpsNestedInput;
    indicadors?: Prisma.indicadorUncheckedUpdateManyWithoutEpsNestedInput;
    usuarios?: Prisma.usuarioUncheckedUpdateManyWithoutEpsNestedInput;
    fichas?: Prisma.fichaUncheckedUpdateManyWithoutEpsNestedInput;
    tipoPredios?: Prisma.tipo_predioUncheckedUpdateManyWithoutEpsNestedInput;
    actividadDelPredios?: Prisma.actividad_del_predioUncheckedUpdateManyWithoutEpsNestedInput;
    georeferenciaPredios?: Prisma.georeferencia_predioUncheckedUpdateManyWithoutEpsNestedInput;
    condicionDelPredios?: Prisma.condicion_del_predioUncheckedUpdateManyWithoutEpsNestedInput;
    medidorPredios?: Prisma.medidor_predioUncheckedUpdateManyWithoutEpsNestedInput;
    ubicacionConexions?: Prisma.ubicacion_conexionUncheckedUpdateManyWithoutEpsNestedInput;
    georeferenciaConexions?: Prisma.georeferencia_conexionUncheckedUpdateManyWithoutEpsNestedInput;
    situacionConexions?: Prisma.situacion_conexionUncheckedUpdateManyWithoutEpsNestedInput;
    estadoCajas?: Prisma.estado_cajaUncheckedUpdateManyWithoutEpsNestedInput;
    lugarConexions?: Prisma.lugar_conexionUncheckedUpdateManyWithoutEpsNestedInput;
    datosConexionImpedimentos?: Prisma.datos_conexion_impedimentosUncheckedUpdateManyWithoutEpsNestedInput;
    conexionAguaPredios?: Prisma.conexion_agua_predioUncheckedUpdateManyWithoutEpsNestedInput;
    estadoCajaDesagues?: Prisma.estado_caja_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    ubicacionConexionDesagues?: Prisma.ubicacion_conexion_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    georreferenciaDesagues?: Prisma.georreferencia_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    usoDesagues?: Prisma.uso_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    inspeccionDesagues?: Prisma.inspeccion_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    verificados?: Prisma.verificadoUncheckedUpdateManyWithoutEpsNestedInput;
};
export type epsUncheckedUpdateManyWithoutPaisInput = {
    id_eps?: Prisma.IntFieldUpdateOperationsInput | number;
    id_region?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    codigo_eps?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nombre_eps?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    regulador_local?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    esquema_tarifario?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ruc_equivalente?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type epsCreateManyRegionInput = {
    id_eps?: number;
    id_pais?: number | null;
    codigo_eps?: string | null;
    nombre_eps?: string | null;
    regulador_local?: string | null;
    esquema_tarifario?: string | null;
    ruc_equivalente?: string | null;
    estado?: string | null;
};
export type epsUpdateWithoutRegionInput = {
    codigo_eps?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nombre_eps?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    regulador_local?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    esquema_tarifario?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ruc_equivalente?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pais?: Prisma.paisUpdateOneWithoutEpsNestedInput;
    localidades?: Prisma.localidadUpdateManyWithoutEpsNestedInput;
    rutas?: Prisma.rutaUpdateManyWithoutEpsNestedInput;
    suministros?: Prisma.suministroUpdateManyWithoutEpsNestedInput;
    ordenTrabajos?: Prisma.orden_trabajoUpdateManyWithoutEpsNestedInput;
    indicadors?: Prisma.indicadorUpdateManyWithoutEpsNestedInput;
    usuarios?: Prisma.usuarioUpdateManyWithoutEpsNestedInput;
    fichas?: Prisma.fichaUpdateManyWithoutEpsNestedInput;
    tipoPredios?: Prisma.tipo_predioUpdateManyWithoutEpsNestedInput;
    actividadDelPredios?: Prisma.actividad_del_predioUpdateManyWithoutEpsNestedInput;
    georeferenciaPredios?: Prisma.georeferencia_predioUpdateManyWithoutEpsNestedInput;
    condicionDelPredios?: Prisma.condicion_del_predioUpdateManyWithoutEpsNestedInput;
    medidorPredios?: Prisma.medidor_predioUpdateManyWithoutEpsNestedInput;
    ubicacionConexions?: Prisma.ubicacion_conexionUpdateManyWithoutEpsNestedInput;
    georeferenciaConexions?: Prisma.georeferencia_conexionUpdateManyWithoutEpsNestedInput;
    situacionConexions?: Prisma.situacion_conexionUpdateManyWithoutEpsNestedInput;
    estadoCajas?: Prisma.estado_cajaUpdateManyWithoutEpsNestedInput;
    lugarConexions?: Prisma.lugar_conexionUpdateManyWithoutEpsNestedInput;
    datosConexionImpedimentos?: Prisma.datos_conexion_impedimentosUpdateManyWithoutEpsNestedInput;
    conexionAguaPredios?: Prisma.conexion_agua_predioUpdateManyWithoutEpsNestedInput;
    estadoCajaDesagues?: Prisma.estado_caja_desagueUpdateManyWithoutEpsNestedInput;
    ubicacionConexionDesagues?: Prisma.ubicacion_conexion_desagueUpdateManyWithoutEpsNestedInput;
    georreferenciaDesagues?: Prisma.georreferencia_desagueUpdateManyWithoutEpsNestedInput;
    usoDesagues?: Prisma.uso_desagueUpdateManyWithoutEpsNestedInput;
    inspeccionDesagues?: Prisma.inspeccion_desagueUpdateManyWithoutEpsNestedInput;
    verificados?: Prisma.verificadoUpdateManyWithoutEpsNestedInput;
};
export type epsUncheckedUpdateWithoutRegionInput = {
    id_eps?: Prisma.IntFieldUpdateOperationsInput | number;
    id_pais?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    codigo_eps?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nombre_eps?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    regulador_local?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    esquema_tarifario?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ruc_equivalente?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    localidades?: Prisma.localidadUncheckedUpdateManyWithoutEpsNestedInput;
    rutas?: Prisma.rutaUncheckedUpdateManyWithoutEpsNestedInput;
    suministros?: Prisma.suministroUncheckedUpdateManyWithoutEpsNestedInput;
    ordenTrabajos?: Prisma.orden_trabajoUncheckedUpdateManyWithoutEpsNestedInput;
    indicadors?: Prisma.indicadorUncheckedUpdateManyWithoutEpsNestedInput;
    usuarios?: Prisma.usuarioUncheckedUpdateManyWithoutEpsNestedInput;
    fichas?: Prisma.fichaUncheckedUpdateManyWithoutEpsNestedInput;
    tipoPredios?: Prisma.tipo_predioUncheckedUpdateManyWithoutEpsNestedInput;
    actividadDelPredios?: Prisma.actividad_del_predioUncheckedUpdateManyWithoutEpsNestedInput;
    georeferenciaPredios?: Prisma.georeferencia_predioUncheckedUpdateManyWithoutEpsNestedInput;
    condicionDelPredios?: Prisma.condicion_del_predioUncheckedUpdateManyWithoutEpsNestedInput;
    medidorPredios?: Prisma.medidor_predioUncheckedUpdateManyWithoutEpsNestedInput;
    ubicacionConexions?: Prisma.ubicacion_conexionUncheckedUpdateManyWithoutEpsNestedInput;
    georeferenciaConexions?: Prisma.georeferencia_conexionUncheckedUpdateManyWithoutEpsNestedInput;
    situacionConexions?: Prisma.situacion_conexionUncheckedUpdateManyWithoutEpsNestedInput;
    estadoCajas?: Prisma.estado_cajaUncheckedUpdateManyWithoutEpsNestedInput;
    lugarConexions?: Prisma.lugar_conexionUncheckedUpdateManyWithoutEpsNestedInput;
    datosConexionImpedimentos?: Prisma.datos_conexion_impedimentosUncheckedUpdateManyWithoutEpsNestedInput;
    conexionAguaPredios?: Prisma.conexion_agua_predioUncheckedUpdateManyWithoutEpsNestedInput;
    estadoCajaDesagues?: Prisma.estado_caja_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    ubicacionConexionDesagues?: Prisma.ubicacion_conexion_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    georreferenciaDesagues?: Prisma.georreferencia_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    usoDesagues?: Prisma.uso_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    inspeccionDesagues?: Prisma.inspeccion_desagueUncheckedUpdateManyWithoutEpsNestedInput;
    verificados?: Prisma.verificadoUncheckedUpdateManyWithoutEpsNestedInput;
};
export type epsUncheckedUpdateManyWithoutRegionInput = {
    id_eps?: Prisma.IntFieldUpdateOperationsInput | number;
    id_pais?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    codigo_eps?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    nombre_eps?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    regulador_local?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    esquema_tarifario?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ruc_equivalente?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
/**
 * Count Type EpsCountOutputType
 */
export type EpsCountOutputType = {
    localidades: number;
    rutas: number;
    suministros: number;
    ordenTrabajos: number;
    indicadors: number;
    usuarios: number;
    fichas: number;
    tipoPredios: number;
    actividadDelPredios: number;
    georeferenciaPredios: number;
    condicionDelPredios: number;
    medidorPredios: number;
    ubicacionConexions: number;
    georeferenciaConexions: number;
    situacionConexions: number;
    estadoCajas: number;
    lugarConexions: number;
    datosConexionImpedimentos: number;
    conexionAguaPredios: number;
    estadoCajaDesagues: number;
    ubicacionConexionDesagues: number;
    georreferenciaDesagues: number;
    usoDesagues: number;
    inspeccionDesagues: number;
    verificados: number;
};
export type EpsCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    localidades?: boolean | EpsCountOutputTypeCountLocalidadesArgs;
    rutas?: boolean | EpsCountOutputTypeCountRutasArgs;
    suministros?: boolean | EpsCountOutputTypeCountSuministrosArgs;
    ordenTrabajos?: boolean | EpsCountOutputTypeCountOrdenTrabajosArgs;
    indicadors?: boolean | EpsCountOutputTypeCountIndicadorsArgs;
    usuarios?: boolean | EpsCountOutputTypeCountUsuariosArgs;
    fichas?: boolean | EpsCountOutputTypeCountFichasArgs;
    tipoPredios?: boolean | EpsCountOutputTypeCountTipoPrediosArgs;
    actividadDelPredios?: boolean | EpsCountOutputTypeCountActividadDelPrediosArgs;
    georeferenciaPredios?: boolean | EpsCountOutputTypeCountGeoreferenciaPrediosArgs;
    condicionDelPredios?: boolean | EpsCountOutputTypeCountCondicionDelPrediosArgs;
    medidorPredios?: boolean | EpsCountOutputTypeCountMedidorPrediosArgs;
    ubicacionConexions?: boolean | EpsCountOutputTypeCountUbicacionConexionsArgs;
    georeferenciaConexions?: boolean | EpsCountOutputTypeCountGeoreferenciaConexionsArgs;
    situacionConexions?: boolean | EpsCountOutputTypeCountSituacionConexionsArgs;
    estadoCajas?: boolean | EpsCountOutputTypeCountEstadoCajasArgs;
    lugarConexions?: boolean | EpsCountOutputTypeCountLugarConexionsArgs;
    datosConexionImpedimentos?: boolean | EpsCountOutputTypeCountDatosConexionImpedimentosArgs;
    conexionAguaPredios?: boolean | EpsCountOutputTypeCountConexionAguaPrediosArgs;
    estadoCajaDesagues?: boolean | EpsCountOutputTypeCountEstadoCajaDesaguesArgs;
    ubicacionConexionDesagues?: boolean | EpsCountOutputTypeCountUbicacionConexionDesaguesArgs;
    georreferenciaDesagues?: boolean | EpsCountOutputTypeCountGeorreferenciaDesaguesArgs;
    usoDesagues?: boolean | EpsCountOutputTypeCountUsoDesaguesArgs;
    inspeccionDesagues?: boolean | EpsCountOutputTypeCountInspeccionDesaguesArgs;
    verificados?: boolean | EpsCountOutputTypeCountVerificadosArgs;
};
/**
 * EpsCountOutputType without action
 */
export type EpsCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EpsCountOutputType
     */
    select?: Prisma.EpsCountOutputTypeSelect<ExtArgs> | null;
};
/**
 * EpsCountOutputType without action
 */
export type EpsCountOutputTypeCountLocalidadesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.localidadWhereInput;
};
/**
 * EpsCountOutputType without action
 */
export type EpsCountOutputTypeCountRutasArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.rutaWhereInput;
};
/**
 * EpsCountOutputType without action
 */
export type EpsCountOutputTypeCountSuministrosArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.suministroWhereInput;
};
/**
 * EpsCountOutputType without action
 */
export type EpsCountOutputTypeCountOrdenTrabajosArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.orden_trabajoWhereInput;
};
/**
 * EpsCountOutputType without action
 */
export type EpsCountOutputTypeCountIndicadorsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.indicadorWhereInput;
};
/**
 * EpsCountOutputType without action
 */
export type EpsCountOutputTypeCountUsuariosArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.usuarioWhereInput;
};
/**
 * EpsCountOutputType without action
 */
export type EpsCountOutputTypeCountFichasArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.fichaWhereInput;
};
/**
 * EpsCountOutputType without action
 */
export type EpsCountOutputTypeCountTipoPrediosArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.tipo_predioWhereInput;
};
/**
 * EpsCountOutputType without action
 */
export type EpsCountOutputTypeCountActividadDelPrediosArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.actividad_del_predioWhereInput;
};
/**
 * EpsCountOutputType without action
 */
export type EpsCountOutputTypeCountGeoreferenciaPrediosArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.georeferencia_predioWhereInput;
};
/**
 * EpsCountOutputType without action
 */
export type EpsCountOutputTypeCountCondicionDelPrediosArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.condicion_del_predioWhereInput;
};
/**
 * EpsCountOutputType without action
 */
export type EpsCountOutputTypeCountMedidorPrediosArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.medidor_predioWhereInput;
};
/**
 * EpsCountOutputType without action
 */
export type EpsCountOutputTypeCountUbicacionConexionsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ubicacion_conexionWhereInput;
};
/**
 * EpsCountOutputType without action
 */
export type EpsCountOutputTypeCountGeoreferenciaConexionsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.georeferencia_conexionWhereInput;
};
/**
 * EpsCountOutputType without action
 */
export type EpsCountOutputTypeCountSituacionConexionsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.situacion_conexionWhereInput;
};
/**
 * EpsCountOutputType without action
 */
export type EpsCountOutputTypeCountEstadoCajasArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.estado_cajaWhereInput;
};
/**
 * EpsCountOutputType without action
 */
export type EpsCountOutputTypeCountLugarConexionsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.lugar_conexionWhereInput;
};
/**
 * EpsCountOutputType without action
 */
export type EpsCountOutputTypeCountDatosConexionImpedimentosArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.datos_conexion_impedimentosWhereInput;
};
/**
 * EpsCountOutputType without action
 */
export type EpsCountOutputTypeCountConexionAguaPrediosArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.conexion_agua_predioWhereInput;
};
/**
 * EpsCountOutputType without action
 */
export type EpsCountOutputTypeCountEstadoCajaDesaguesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.estado_caja_desagueWhereInput;
};
/**
 * EpsCountOutputType without action
 */
export type EpsCountOutputTypeCountUbicacionConexionDesaguesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ubicacion_conexion_desagueWhereInput;
};
/**
 * EpsCountOutputType without action
 */
export type EpsCountOutputTypeCountGeorreferenciaDesaguesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.georreferencia_desagueWhereInput;
};
/**
 * EpsCountOutputType without action
 */
export type EpsCountOutputTypeCountUsoDesaguesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.uso_desagueWhereInput;
};
/**
 * EpsCountOutputType without action
 */
export type EpsCountOutputTypeCountInspeccionDesaguesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.inspeccion_desagueWhereInput;
};
/**
 * EpsCountOutputType without action
 */
export type EpsCountOutputTypeCountVerificadosArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.verificadoWhereInput;
};
export type epsSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id_eps?: boolean;
    id_pais?: boolean;
    id_region?: boolean;
    codigo_eps?: boolean;
    nombre_eps?: boolean;
    regulador_local?: boolean;
    esquema_tarifario?: boolean;
    ruc_equivalente?: boolean;
    estado?: boolean;
    pais?: boolean | Prisma.eps$paisArgs<ExtArgs>;
    region?: boolean | Prisma.eps$regionArgs<ExtArgs>;
    localidades?: boolean | Prisma.eps$localidadesArgs<ExtArgs>;
    rutas?: boolean | Prisma.eps$rutasArgs<ExtArgs>;
    suministros?: boolean | Prisma.eps$suministrosArgs<ExtArgs>;
    ordenTrabajos?: boolean | Prisma.eps$ordenTrabajosArgs<ExtArgs>;
    indicadors?: boolean | Prisma.eps$indicadorsArgs<ExtArgs>;
    usuarios?: boolean | Prisma.eps$usuariosArgs<ExtArgs>;
    fichas?: boolean | Prisma.eps$fichasArgs<ExtArgs>;
    tipoPredios?: boolean | Prisma.eps$tipoPrediosArgs<ExtArgs>;
    actividadDelPredios?: boolean | Prisma.eps$actividadDelPrediosArgs<ExtArgs>;
    georeferenciaPredios?: boolean | Prisma.eps$georeferenciaPrediosArgs<ExtArgs>;
    condicionDelPredios?: boolean | Prisma.eps$condicionDelPrediosArgs<ExtArgs>;
    medidorPredios?: boolean | Prisma.eps$medidorPrediosArgs<ExtArgs>;
    ubicacionConexions?: boolean | Prisma.eps$ubicacionConexionsArgs<ExtArgs>;
    georeferenciaConexions?: boolean | Prisma.eps$georeferenciaConexionsArgs<ExtArgs>;
    situacionConexions?: boolean | Prisma.eps$situacionConexionsArgs<ExtArgs>;
    estadoCajas?: boolean | Prisma.eps$estadoCajasArgs<ExtArgs>;
    lugarConexions?: boolean | Prisma.eps$lugarConexionsArgs<ExtArgs>;
    datosConexionImpedimentos?: boolean | Prisma.eps$datosConexionImpedimentosArgs<ExtArgs>;
    conexionAguaPredios?: boolean | Prisma.eps$conexionAguaPrediosArgs<ExtArgs>;
    estadoCajaDesagues?: boolean | Prisma.eps$estadoCajaDesaguesArgs<ExtArgs>;
    ubicacionConexionDesagues?: boolean | Prisma.eps$ubicacionConexionDesaguesArgs<ExtArgs>;
    georreferenciaDesagues?: boolean | Prisma.eps$georreferenciaDesaguesArgs<ExtArgs>;
    usoDesagues?: boolean | Prisma.eps$usoDesaguesArgs<ExtArgs>;
    inspeccionDesagues?: boolean | Prisma.eps$inspeccionDesaguesArgs<ExtArgs>;
    verificados?: boolean | Prisma.eps$verificadosArgs<ExtArgs>;
    _count?: boolean | Prisma.EpsCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["eps"]>;
export type epsSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id_eps?: boolean;
    id_pais?: boolean;
    id_region?: boolean;
    codigo_eps?: boolean;
    nombre_eps?: boolean;
    regulador_local?: boolean;
    esquema_tarifario?: boolean;
    ruc_equivalente?: boolean;
    estado?: boolean;
    pais?: boolean | Prisma.eps$paisArgs<ExtArgs>;
    region?: boolean | Prisma.eps$regionArgs<ExtArgs>;
}, ExtArgs["result"]["eps"]>;
export type epsSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id_eps?: boolean;
    id_pais?: boolean;
    id_region?: boolean;
    codigo_eps?: boolean;
    nombre_eps?: boolean;
    regulador_local?: boolean;
    esquema_tarifario?: boolean;
    ruc_equivalente?: boolean;
    estado?: boolean;
    pais?: boolean | Prisma.eps$paisArgs<ExtArgs>;
    region?: boolean | Prisma.eps$regionArgs<ExtArgs>;
}, ExtArgs["result"]["eps"]>;
export type epsSelectScalar = {
    id_eps?: boolean;
    id_pais?: boolean;
    id_region?: boolean;
    codigo_eps?: boolean;
    nombre_eps?: boolean;
    regulador_local?: boolean;
    esquema_tarifario?: boolean;
    ruc_equivalente?: boolean;
    estado?: boolean;
};
export type epsOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id_eps" | "id_pais" | "id_region" | "codigo_eps" | "nombre_eps" | "regulador_local" | "esquema_tarifario" | "ruc_equivalente" | "estado", ExtArgs["result"]["eps"]>;
export type epsInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    pais?: boolean | Prisma.eps$paisArgs<ExtArgs>;
    region?: boolean | Prisma.eps$regionArgs<ExtArgs>;
    localidades?: boolean | Prisma.eps$localidadesArgs<ExtArgs>;
    rutas?: boolean | Prisma.eps$rutasArgs<ExtArgs>;
    suministros?: boolean | Prisma.eps$suministrosArgs<ExtArgs>;
    ordenTrabajos?: boolean | Prisma.eps$ordenTrabajosArgs<ExtArgs>;
    indicadors?: boolean | Prisma.eps$indicadorsArgs<ExtArgs>;
    usuarios?: boolean | Prisma.eps$usuariosArgs<ExtArgs>;
    fichas?: boolean | Prisma.eps$fichasArgs<ExtArgs>;
    tipoPredios?: boolean | Prisma.eps$tipoPrediosArgs<ExtArgs>;
    actividadDelPredios?: boolean | Prisma.eps$actividadDelPrediosArgs<ExtArgs>;
    georeferenciaPredios?: boolean | Prisma.eps$georeferenciaPrediosArgs<ExtArgs>;
    condicionDelPredios?: boolean | Prisma.eps$condicionDelPrediosArgs<ExtArgs>;
    medidorPredios?: boolean | Prisma.eps$medidorPrediosArgs<ExtArgs>;
    ubicacionConexions?: boolean | Prisma.eps$ubicacionConexionsArgs<ExtArgs>;
    georeferenciaConexions?: boolean | Prisma.eps$georeferenciaConexionsArgs<ExtArgs>;
    situacionConexions?: boolean | Prisma.eps$situacionConexionsArgs<ExtArgs>;
    estadoCajas?: boolean | Prisma.eps$estadoCajasArgs<ExtArgs>;
    lugarConexions?: boolean | Prisma.eps$lugarConexionsArgs<ExtArgs>;
    datosConexionImpedimentos?: boolean | Prisma.eps$datosConexionImpedimentosArgs<ExtArgs>;
    conexionAguaPredios?: boolean | Prisma.eps$conexionAguaPrediosArgs<ExtArgs>;
    estadoCajaDesagues?: boolean | Prisma.eps$estadoCajaDesaguesArgs<ExtArgs>;
    ubicacionConexionDesagues?: boolean | Prisma.eps$ubicacionConexionDesaguesArgs<ExtArgs>;
    georreferenciaDesagues?: boolean | Prisma.eps$georreferenciaDesaguesArgs<ExtArgs>;
    usoDesagues?: boolean | Prisma.eps$usoDesaguesArgs<ExtArgs>;
    inspeccionDesagues?: boolean | Prisma.eps$inspeccionDesaguesArgs<ExtArgs>;
    verificados?: boolean | Prisma.eps$verificadosArgs<ExtArgs>;
    _count?: boolean | Prisma.EpsCountOutputTypeDefaultArgs<ExtArgs>;
};
export type epsIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    pais?: boolean | Prisma.eps$paisArgs<ExtArgs>;
    region?: boolean | Prisma.eps$regionArgs<ExtArgs>;
};
export type epsIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    pais?: boolean | Prisma.eps$paisArgs<ExtArgs>;
    region?: boolean | Prisma.eps$regionArgs<ExtArgs>;
};
export type $epsPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "eps";
    objects: {
        pais: Prisma.$paisPayload<ExtArgs> | null;
        region: Prisma.$regionPayload<ExtArgs> | null;
        localidades: Prisma.$localidadPayload<ExtArgs>[];
        rutas: Prisma.$rutaPayload<ExtArgs>[];
        suministros: Prisma.$suministroPayload<ExtArgs>[];
        ordenTrabajos: Prisma.$orden_trabajoPayload<ExtArgs>[];
        indicadors: Prisma.$indicadorPayload<ExtArgs>[];
        usuarios: Prisma.$usuarioPayload<ExtArgs>[];
        fichas: Prisma.$fichaPayload<ExtArgs>[];
        tipoPredios: Prisma.$tipo_predioPayload<ExtArgs>[];
        actividadDelPredios: Prisma.$actividad_del_predioPayload<ExtArgs>[];
        georeferenciaPredios: Prisma.$georeferencia_predioPayload<ExtArgs>[];
        condicionDelPredios: Prisma.$condicion_del_predioPayload<ExtArgs>[];
        medidorPredios: Prisma.$medidor_predioPayload<ExtArgs>[];
        ubicacionConexions: Prisma.$ubicacion_conexionPayload<ExtArgs>[];
        georeferenciaConexions: Prisma.$georeferencia_conexionPayload<ExtArgs>[];
        situacionConexions: Prisma.$situacion_conexionPayload<ExtArgs>[];
        estadoCajas: Prisma.$estado_cajaPayload<ExtArgs>[];
        lugarConexions: Prisma.$lugar_conexionPayload<ExtArgs>[];
        datosConexionImpedimentos: Prisma.$datos_conexion_impedimentosPayload<ExtArgs>[];
        conexionAguaPredios: Prisma.$conexion_agua_predioPayload<ExtArgs>[];
        estadoCajaDesagues: Prisma.$estado_caja_desaguePayload<ExtArgs>[];
        ubicacionConexionDesagues: Prisma.$ubicacion_conexion_desaguePayload<ExtArgs>[];
        georreferenciaDesagues: Prisma.$georreferencia_desaguePayload<ExtArgs>[];
        usoDesagues: Prisma.$uso_desaguePayload<ExtArgs>[];
        inspeccionDesagues: Prisma.$inspeccion_desaguePayload<ExtArgs>[];
        verificados: Prisma.$verificadoPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id_eps: number;
        id_pais: number | null;
        id_region: number | null;
        codigo_eps: string | null;
        nombre_eps: string | null;
        regulador_local: string | null;
        esquema_tarifario: string | null;
        ruc_equivalente: string | null;
        estado: string | null;
    }, ExtArgs["result"]["eps"]>;
    composites: {};
};
export type epsGetPayload<S extends boolean | null | undefined | epsDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$epsPayload, S>;
export type epsCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<epsFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: EpsCountAggregateInputType | true;
};
export interface epsDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['eps'];
        meta: {
            name: 'eps';
        };
    };
    /**
     * Find zero or one Eps that matches the filter.
     * @param {epsFindUniqueArgs} args - Arguments to find a Eps
     * @example
     * // Get one Eps
     * const eps = await prisma.eps.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends epsFindUniqueArgs>(args: Prisma.SelectSubset<T, epsFindUniqueArgs<ExtArgs>>): Prisma.Prisma__epsClient<runtime.Types.Result.GetResult<Prisma.$epsPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one Eps that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {epsFindUniqueOrThrowArgs} args - Arguments to find a Eps
     * @example
     * // Get one Eps
     * const eps = await prisma.eps.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends epsFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, epsFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__epsClient<runtime.Types.Result.GetResult<Prisma.$epsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Eps that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {epsFindFirstArgs} args - Arguments to find a Eps
     * @example
     * // Get one Eps
     * const eps = await prisma.eps.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends epsFindFirstArgs>(args?: Prisma.SelectSubset<T, epsFindFirstArgs<ExtArgs>>): Prisma.Prisma__epsClient<runtime.Types.Result.GetResult<Prisma.$epsPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Eps that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {epsFindFirstOrThrowArgs} args - Arguments to find a Eps
     * @example
     * // Get one Eps
     * const eps = await prisma.eps.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends epsFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, epsFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__epsClient<runtime.Types.Result.GetResult<Prisma.$epsPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more Eps that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {epsFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Eps
     * const eps = await prisma.eps.findMany()
     *
     * // Get first 10 Eps
     * const eps = await prisma.eps.findMany({ take: 10 })
     *
     * // Only select the `id_eps`
     * const epsWithId_epsOnly = await prisma.eps.findMany({ select: { id_eps: true } })
     *
     */
    findMany<T extends epsFindManyArgs>(args?: Prisma.SelectSubset<T, epsFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$epsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a Eps.
     * @param {epsCreateArgs} args - Arguments to create a Eps.
     * @example
     * // Create one Eps
     * const Eps = await prisma.eps.create({
     *   data: {
     *     // ... data to create a Eps
     *   }
     * })
     *
     */
    create<T extends epsCreateArgs>(args: Prisma.SelectSubset<T, epsCreateArgs<ExtArgs>>): Prisma.Prisma__epsClient<runtime.Types.Result.GetResult<Prisma.$epsPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many Eps.
     * @param {epsCreateManyArgs} args - Arguments to create many Eps.
     * @example
     * // Create many Eps
     * const eps = await prisma.eps.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends epsCreateManyArgs>(args?: Prisma.SelectSubset<T, epsCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create many Eps and returns the data saved in the database.
     * @param {epsCreateManyAndReturnArgs} args - Arguments to create many Eps.
     * @example
     * // Create many Eps
     * const eps = await prisma.eps.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many Eps and only return the `id_eps`
     * const epsWithId_epsOnly = await prisma.eps.createManyAndReturn({
     *   select: { id_eps: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends epsCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, epsCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$epsPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    /**
     * Delete a Eps.
     * @param {epsDeleteArgs} args - Arguments to delete one Eps.
     * @example
     * // Delete one Eps
     * const Eps = await prisma.eps.delete({
     *   where: {
     *     // ... filter to delete one Eps
     *   }
     * })
     *
     */
    delete<T extends epsDeleteArgs>(args: Prisma.SelectSubset<T, epsDeleteArgs<ExtArgs>>): Prisma.Prisma__epsClient<runtime.Types.Result.GetResult<Prisma.$epsPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one Eps.
     * @param {epsUpdateArgs} args - Arguments to update one Eps.
     * @example
     * // Update one Eps
     * const eps = await prisma.eps.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends epsUpdateArgs>(args: Prisma.SelectSubset<T, epsUpdateArgs<ExtArgs>>): Prisma.Prisma__epsClient<runtime.Types.Result.GetResult<Prisma.$epsPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more Eps.
     * @param {epsDeleteManyArgs} args - Arguments to filter Eps to delete.
     * @example
     * // Delete a few Eps
     * const { count } = await prisma.eps.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends epsDeleteManyArgs>(args?: Prisma.SelectSubset<T, epsDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Eps.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {epsUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Eps
     * const eps = await prisma.eps.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends epsUpdateManyArgs>(args: Prisma.SelectSubset<T, epsUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Eps and returns the data updated in the database.
     * @param {epsUpdateManyAndReturnArgs} args - Arguments to update many Eps.
     * @example
     * // Update many Eps
     * const eps = await prisma.eps.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more Eps and only return the `id_eps`
     * const epsWithId_epsOnly = await prisma.eps.updateManyAndReturn({
     *   select: { id_eps: true },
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
    updateManyAndReturn<T extends epsUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, epsUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$epsPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    /**
     * Create or update one Eps.
     * @param {epsUpsertArgs} args - Arguments to update or create a Eps.
     * @example
     * // Update or create a Eps
     * const eps = await prisma.eps.upsert({
     *   create: {
     *     // ... data to create a Eps
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Eps we want to update
     *   }
     * })
     */
    upsert<T extends epsUpsertArgs>(args: Prisma.SelectSubset<T, epsUpsertArgs<ExtArgs>>): Prisma.Prisma__epsClient<runtime.Types.Result.GetResult<Prisma.$epsPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of Eps.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {epsCountArgs} args - Arguments to filter Eps to count.
     * @example
     * // Count the number of Eps
     * const count = await prisma.eps.count({
     *   where: {
     *     // ... the filter for the Eps we want to count
     *   }
     * })
    **/
    count<T extends epsCountArgs>(args?: Prisma.Subset<T, epsCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], EpsCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a Eps.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EpsAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends EpsAggregateArgs>(args: Prisma.Subset<T, EpsAggregateArgs>): Prisma.PrismaPromise<GetEpsAggregateType<T>>;
    /**
     * Group by Eps.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {epsGroupByArgs} args - Group by arguments.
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
    groupBy<T extends epsGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: epsGroupByArgs['orderBy'];
    } : {
        orderBy?: epsGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, epsGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetEpsGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the eps model
     */
    readonly fields: epsFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for eps.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__epsClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    pais<T extends Prisma.eps$paisArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.eps$paisArgs<ExtArgs>>): Prisma.Prisma__paisClient<runtime.Types.Result.GetResult<Prisma.$paisPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    region<T extends Prisma.eps$regionArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.eps$regionArgs<ExtArgs>>): Prisma.Prisma__regionClient<runtime.Types.Result.GetResult<Prisma.$regionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    localidades<T extends Prisma.eps$localidadesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.eps$localidadesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$localidadPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    rutas<T extends Prisma.eps$rutasArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.eps$rutasArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$rutaPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    suministros<T extends Prisma.eps$suministrosArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.eps$suministrosArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$suministroPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    ordenTrabajos<T extends Prisma.eps$ordenTrabajosArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.eps$ordenTrabajosArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$orden_trabajoPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    indicadors<T extends Prisma.eps$indicadorsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.eps$indicadorsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$indicadorPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    usuarios<T extends Prisma.eps$usuariosArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.eps$usuariosArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$usuarioPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    fichas<T extends Prisma.eps$fichasArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.eps$fichasArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$fichaPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    tipoPredios<T extends Prisma.eps$tipoPrediosArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.eps$tipoPrediosArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$tipo_predioPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    actividadDelPredios<T extends Prisma.eps$actividadDelPrediosArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.eps$actividadDelPrediosArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$actividad_del_predioPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    georeferenciaPredios<T extends Prisma.eps$georeferenciaPrediosArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.eps$georeferenciaPrediosArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$georeferencia_predioPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    condicionDelPredios<T extends Prisma.eps$condicionDelPrediosArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.eps$condicionDelPrediosArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$condicion_del_predioPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    medidorPredios<T extends Prisma.eps$medidorPrediosArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.eps$medidorPrediosArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$medidor_predioPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    ubicacionConexions<T extends Prisma.eps$ubicacionConexionsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.eps$ubicacionConexionsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ubicacion_conexionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    georeferenciaConexions<T extends Prisma.eps$georeferenciaConexionsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.eps$georeferenciaConexionsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$georeferencia_conexionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    situacionConexions<T extends Prisma.eps$situacionConexionsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.eps$situacionConexionsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$situacion_conexionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    estadoCajas<T extends Prisma.eps$estadoCajasArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.eps$estadoCajasArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$estado_cajaPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    lugarConexions<T extends Prisma.eps$lugarConexionsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.eps$lugarConexionsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$lugar_conexionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    datosConexionImpedimentos<T extends Prisma.eps$datosConexionImpedimentosArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.eps$datosConexionImpedimentosArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$datos_conexion_impedimentosPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    conexionAguaPredios<T extends Prisma.eps$conexionAguaPrediosArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.eps$conexionAguaPrediosArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$conexion_agua_predioPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    estadoCajaDesagues<T extends Prisma.eps$estadoCajaDesaguesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.eps$estadoCajaDesaguesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$estado_caja_desaguePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    ubicacionConexionDesagues<T extends Prisma.eps$ubicacionConexionDesaguesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.eps$ubicacionConexionDesaguesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ubicacion_conexion_desaguePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    georreferenciaDesagues<T extends Prisma.eps$georreferenciaDesaguesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.eps$georreferenciaDesaguesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$georreferencia_desaguePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    usoDesagues<T extends Prisma.eps$usoDesaguesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.eps$usoDesaguesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$uso_desaguePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    inspeccionDesagues<T extends Prisma.eps$inspeccionDesaguesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.eps$inspeccionDesaguesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$inspeccion_desaguePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    verificados<T extends Prisma.eps$verificadosArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.eps$verificadosArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$verificadoPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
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
 * Fields of the eps model
 */
export interface epsFieldRefs {
    readonly id_eps: Prisma.FieldRef<"eps", 'Int'>;
    readonly id_pais: Prisma.FieldRef<"eps", 'Int'>;
    readonly id_region: Prisma.FieldRef<"eps", 'Int'>;
    readonly codigo_eps: Prisma.FieldRef<"eps", 'String'>;
    readonly nombre_eps: Prisma.FieldRef<"eps", 'String'>;
    readonly regulador_local: Prisma.FieldRef<"eps", 'String'>;
    readonly esquema_tarifario: Prisma.FieldRef<"eps", 'String'>;
    readonly ruc_equivalente: Prisma.FieldRef<"eps", 'String'>;
    readonly estado: Prisma.FieldRef<"eps", 'String'>;
}
/**
 * eps findUnique
 */
export type epsFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which eps to fetch.
     */
    where: Prisma.epsWhereUniqueInput;
};
/**
 * eps findUniqueOrThrow
 */
export type epsFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which eps to fetch.
     */
    where: Prisma.epsWhereUniqueInput;
};
/**
 * eps findFirst
 */
export type epsFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which eps to fetch.
     */
    where?: Prisma.epsWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of eps to fetch.
     */
    orderBy?: Prisma.epsOrderByWithRelationInput | Prisma.epsOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for eps.
     */
    cursor?: Prisma.epsWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` eps from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` eps.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of eps.
     */
    distinct?: Prisma.EpsScalarFieldEnum | Prisma.EpsScalarFieldEnum[];
};
/**
 * eps findFirstOrThrow
 */
export type epsFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which eps to fetch.
     */
    where?: Prisma.epsWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of eps to fetch.
     */
    orderBy?: Prisma.epsOrderByWithRelationInput | Prisma.epsOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for eps.
     */
    cursor?: Prisma.epsWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` eps from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` eps.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of eps.
     */
    distinct?: Prisma.EpsScalarFieldEnum | Prisma.EpsScalarFieldEnum[];
};
/**
 * eps findMany
 */
export type epsFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which eps to fetch.
     */
    where?: Prisma.epsWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of eps to fetch.
     */
    orderBy?: Prisma.epsOrderByWithRelationInput | Prisma.epsOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing eps.
     */
    cursor?: Prisma.epsWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` eps from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` eps.
     */
    skip?: number;
    distinct?: Prisma.EpsScalarFieldEnum | Prisma.EpsScalarFieldEnum[];
};
/**
 * eps create
 */
export type epsCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to create a eps.
     */
    data?: Prisma.XOR<Prisma.epsCreateInput, Prisma.epsUncheckedCreateInput>;
};
/**
 * eps createMany
 */
export type epsCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many eps.
     */
    data: Prisma.epsCreateManyInput | Prisma.epsCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * eps createManyAndReturn
 */
export type epsCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the eps
     */
    select?: Prisma.epsSelectCreateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the eps
     */
    omit?: Prisma.epsOmit<ExtArgs> | null;
    /**
     * The data used to create many eps.
     */
    data: Prisma.epsCreateManyInput | Prisma.epsCreateManyInput[];
    skipDuplicates?: boolean;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.epsIncludeCreateManyAndReturn<ExtArgs> | null;
};
/**
 * eps update
 */
export type epsUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to update a eps.
     */
    data: Prisma.XOR<Prisma.epsUpdateInput, Prisma.epsUncheckedUpdateInput>;
    /**
     * Choose, which eps to update.
     */
    where: Prisma.epsWhereUniqueInput;
};
/**
 * eps updateMany
 */
export type epsUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update eps.
     */
    data: Prisma.XOR<Prisma.epsUpdateManyMutationInput, Prisma.epsUncheckedUpdateManyInput>;
    /**
     * Filter which eps to update
     */
    where?: Prisma.epsWhereInput;
    /**
     * Limit how many eps to update.
     */
    limit?: number;
};
/**
 * eps updateManyAndReturn
 */
export type epsUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the eps
     */
    select?: Prisma.epsSelectUpdateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the eps
     */
    omit?: Prisma.epsOmit<ExtArgs> | null;
    /**
     * The data used to update eps.
     */
    data: Prisma.XOR<Prisma.epsUpdateManyMutationInput, Prisma.epsUncheckedUpdateManyInput>;
    /**
     * Filter which eps to update
     */
    where?: Prisma.epsWhereInput;
    /**
     * Limit how many eps to update.
     */
    limit?: number;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.epsIncludeUpdateManyAndReturn<ExtArgs> | null;
};
/**
 * eps upsert
 */
export type epsUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The filter to search for the eps to update in case it exists.
     */
    where: Prisma.epsWhereUniqueInput;
    /**
     * In case the eps found by the `where` argument doesn't exist, create a new eps with this data.
     */
    create: Prisma.XOR<Prisma.epsCreateInput, Prisma.epsUncheckedCreateInput>;
    /**
     * In case the eps was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.epsUpdateInput, Prisma.epsUncheckedUpdateInput>;
};
/**
 * eps delete
 */
export type epsDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter which eps to delete.
     */
    where: Prisma.epsWhereUniqueInput;
};
/**
 * eps deleteMany
 */
export type epsDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which eps to delete
     */
    where?: Prisma.epsWhereInput;
    /**
     * Limit how many eps to delete.
     */
    limit?: number;
};
/**
 * eps.pais
 */
export type eps$paisArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * eps.region
 */
export type eps$regionArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the region
     */
    select?: Prisma.regionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the region
     */
    omit?: Prisma.regionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.regionInclude<ExtArgs> | null;
    where?: Prisma.regionWhereInput;
};
/**
 * eps.localidades
 */
export type eps$localidadesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the localidad
     */
    select?: Prisma.localidadSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the localidad
     */
    omit?: Prisma.localidadOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.localidadInclude<ExtArgs> | null;
    where?: Prisma.localidadWhereInput;
    orderBy?: Prisma.localidadOrderByWithRelationInput | Prisma.localidadOrderByWithRelationInput[];
    cursor?: Prisma.localidadWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.LocalidadScalarFieldEnum | Prisma.LocalidadScalarFieldEnum[];
};
/**
 * eps.rutas
 */
export type eps$rutasArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    orderBy?: Prisma.rutaOrderByWithRelationInput | Prisma.rutaOrderByWithRelationInput[];
    cursor?: Prisma.rutaWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.RutaScalarFieldEnum | Prisma.RutaScalarFieldEnum[];
};
/**
 * eps.suministros
 */
export type eps$suministrosArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    orderBy?: Prisma.suministroOrderByWithRelationInput | Prisma.suministroOrderByWithRelationInput[];
    cursor?: Prisma.suministroWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.SuministroScalarFieldEnum | Prisma.SuministroScalarFieldEnum[];
};
/**
 * eps.ordenTrabajos
 */
export type eps$ordenTrabajosArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * eps.indicadors
 */
export type eps$indicadorsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    where?: Prisma.indicadorWhereInput;
    orderBy?: Prisma.indicadorOrderByWithRelationInput | Prisma.indicadorOrderByWithRelationInput[];
    cursor?: Prisma.indicadorWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.IndicadorScalarFieldEnum | Prisma.IndicadorScalarFieldEnum[];
};
/**
 * eps.usuarios
 */
export type eps$usuariosArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the usuario
     */
    select?: Prisma.usuarioSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the usuario
     */
    omit?: Prisma.usuarioOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.usuarioInclude<ExtArgs> | null;
    where?: Prisma.usuarioWhereInput;
    orderBy?: Prisma.usuarioOrderByWithRelationInput | Prisma.usuarioOrderByWithRelationInput[];
    cursor?: Prisma.usuarioWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.UsuarioScalarFieldEnum | Prisma.UsuarioScalarFieldEnum[];
};
/**
 * eps.fichas
 */
export type eps$fichasArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    orderBy?: Prisma.fichaOrderByWithRelationInput | Prisma.fichaOrderByWithRelationInput[];
    cursor?: Prisma.fichaWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.FichaScalarFieldEnum | Prisma.FichaScalarFieldEnum[];
};
/**
 * eps.tipoPredios
 */
export type eps$tipoPrediosArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the tipo_predio
     */
    select?: Prisma.tipo_predioSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the tipo_predio
     */
    omit?: Prisma.tipo_predioOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.tipo_predioInclude<ExtArgs> | null;
    where?: Prisma.tipo_predioWhereInput;
    orderBy?: Prisma.tipo_predioOrderByWithRelationInput | Prisma.tipo_predioOrderByWithRelationInput[];
    cursor?: Prisma.tipo_predioWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.Tipo_predioScalarFieldEnum | Prisma.Tipo_predioScalarFieldEnum[];
};
/**
 * eps.actividadDelPredios
 */
export type eps$actividadDelPrediosArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the actividad_del_predio
     */
    select?: Prisma.actividad_del_predioSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the actividad_del_predio
     */
    omit?: Prisma.actividad_del_predioOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.actividad_del_predioInclude<ExtArgs> | null;
    where?: Prisma.actividad_del_predioWhereInput;
    orderBy?: Prisma.actividad_del_predioOrderByWithRelationInput | Prisma.actividad_del_predioOrderByWithRelationInput[];
    cursor?: Prisma.actividad_del_predioWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.Actividad_del_predioScalarFieldEnum | Prisma.Actividad_del_predioScalarFieldEnum[];
};
/**
 * eps.georeferenciaPredios
 */
export type eps$georeferenciaPrediosArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the georeferencia_predio
     */
    select?: Prisma.georeferencia_predioSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the georeferencia_predio
     */
    omit?: Prisma.georeferencia_predioOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.georeferencia_predioInclude<ExtArgs> | null;
    where?: Prisma.georeferencia_predioWhereInput;
    orderBy?: Prisma.georeferencia_predioOrderByWithRelationInput | Prisma.georeferencia_predioOrderByWithRelationInput[];
    cursor?: Prisma.georeferencia_predioWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.Georeferencia_predioScalarFieldEnum | Prisma.Georeferencia_predioScalarFieldEnum[];
};
/**
 * eps.condicionDelPredios
 */
export type eps$condicionDelPrediosArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the condicion_del_predio
     */
    select?: Prisma.condicion_del_predioSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the condicion_del_predio
     */
    omit?: Prisma.condicion_del_predioOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.condicion_del_predioInclude<ExtArgs> | null;
    where?: Prisma.condicion_del_predioWhereInput;
    orderBy?: Prisma.condicion_del_predioOrderByWithRelationInput | Prisma.condicion_del_predioOrderByWithRelationInput[];
    cursor?: Prisma.condicion_del_predioWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.Condicion_del_predioScalarFieldEnum | Prisma.Condicion_del_predioScalarFieldEnum[];
};
/**
 * eps.medidorPredios
 */
export type eps$medidorPrediosArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the medidor_predio
     */
    select?: Prisma.medidor_predioSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the medidor_predio
     */
    omit?: Prisma.medidor_predioOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.medidor_predioInclude<ExtArgs> | null;
    where?: Prisma.medidor_predioWhereInput;
    orderBy?: Prisma.medidor_predioOrderByWithRelationInput | Prisma.medidor_predioOrderByWithRelationInput[];
    cursor?: Prisma.medidor_predioWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.Medidor_predioScalarFieldEnum | Prisma.Medidor_predioScalarFieldEnum[];
};
/**
 * eps.ubicacionConexions
 */
export type eps$ubicacionConexionsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    orderBy?: Prisma.ubicacion_conexionOrderByWithRelationInput | Prisma.ubicacion_conexionOrderByWithRelationInput[];
    cursor?: Prisma.ubicacion_conexionWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.Ubicacion_conexionScalarFieldEnum | Prisma.Ubicacion_conexionScalarFieldEnum[];
};
/**
 * eps.georeferenciaConexions
 */
export type eps$georeferenciaConexionsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    orderBy?: Prisma.georeferencia_conexionOrderByWithRelationInput | Prisma.georeferencia_conexionOrderByWithRelationInput[];
    cursor?: Prisma.georeferencia_conexionWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.Georeferencia_conexionScalarFieldEnum | Prisma.Georeferencia_conexionScalarFieldEnum[];
};
/**
 * eps.situacionConexions
 */
export type eps$situacionConexionsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    orderBy?: Prisma.situacion_conexionOrderByWithRelationInput | Prisma.situacion_conexionOrderByWithRelationInput[];
    cursor?: Prisma.situacion_conexionWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.Situacion_conexionScalarFieldEnum | Prisma.Situacion_conexionScalarFieldEnum[];
};
/**
 * eps.estadoCajas
 */
export type eps$estadoCajasArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    orderBy?: Prisma.estado_cajaOrderByWithRelationInput | Prisma.estado_cajaOrderByWithRelationInput[];
    cursor?: Prisma.estado_cajaWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.Estado_cajaScalarFieldEnum | Prisma.Estado_cajaScalarFieldEnum[];
};
/**
 * eps.lugarConexions
 */
export type eps$lugarConexionsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    orderBy?: Prisma.lugar_conexionOrderByWithRelationInput | Prisma.lugar_conexionOrderByWithRelationInput[];
    cursor?: Prisma.lugar_conexionWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.Lugar_conexionScalarFieldEnum | Prisma.Lugar_conexionScalarFieldEnum[];
};
/**
 * eps.datosConexionImpedimentos
 */
export type eps$datosConexionImpedimentosArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    orderBy?: Prisma.datos_conexion_impedimentosOrderByWithRelationInput | Prisma.datos_conexion_impedimentosOrderByWithRelationInput[];
    cursor?: Prisma.datos_conexion_impedimentosWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.Datos_conexion_impedimentosScalarFieldEnum | Prisma.Datos_conexion_impedimentosScalarFieldEnum[];
};
/**
 * eps.conexionAguaPredios
 */
export type eps$conexionAguaPrediosArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    where?: Prisma.conexion_agua_predioWhereInput;
    orderBy?: Prisma.conexion_agua_predioOrderByWithRelationInput | Prisma.conexion_agua_predioOrderByWithRelationInput[];
    cursor?: Prisma.conexion_agua_predioWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.Conexion_agua_predioScalarFieldEnum | Prisma.Conexion_agua_predioScalarFieldEnum[];
};
/**
 * eps.estadoCajaDesagues
 */
export type eps$estadoCajaDesaguesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the estado_caja_desague
     */
    select?: Prisma.estado_caja_desagueSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the estado_caja_desague
     */
    omit?: Prisma.estado_caja_desagueOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.estado_caja_desagueInclude<ExtArgs> | null;
    where?: Prisma.estado_caja_desagueWhereInput;
    orderBy?: Prisma.estado_caja_desagueOrderByWithRelationInput | Prisma.estado_caja_desagueOrderByWithRelationInput[];
    cursor?: Prisma.estado_caja_desagueWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.Estado_caja_desagueScalarFieldEnum | Prisma.Estado_caja_desagueScalarFieldEnum[];
};
/**
 * eps.ubicacionConexionDesagues
 */
export type eps$ubicacionConexionDesaguesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ubicacion_conexion_desague
     */
    select?: Prisma.ubicacion_conexion_desagueSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ubicacion_conexion_desague
     */
    omit?: Prisma.ubicacion_conexion_desagueOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ubicacion_conexion_desagueInclude<ExtArgs> | null;
    where?: Prisma.ubicacion_conexion_desagueWhereInput;
    orderBy?: Prisma.ubicacion_conexion_desagueOrderByWithRelationInput | Prisma.ubicacion_conexion_desagueOrderByWithRelationInput[];
    cursor?: Prisma.ubicacion_conexion_desagueWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.Ubicacion_conexion_desagueScalarFieldEnum | Prisma.Ubicacion_conexion_desagueScalarFieldEnum[];
};
/**
 * eps.georreferenciaDesagues
 */
export type eps$georreferenciaDesaguesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the georreferencia_desague
     */
    select?: Prisma.georreferencia_desagueSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the georreferencia_desague
     */
    omit?: Prisma.georreferencia_desagueOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.georreferencia_desagueInclude<ExtArgs> | null;
    where?: Prisma.georreferencia_desagueWhereInput;
    orderBy?: Prisma.georreferencia_desagueOrderByWithRelationInput | Prisma.georreferencia_desagueOrderByWithRelationInput[];
    cursor?: Prisma.georreferencia_desagueWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.Georreferencia_desagueScalarFieldEnum | Prisma.Georreferencia_desagueScalarFieldEnum[];
};
/**
 * eps.usoDesagues
 */
export type eps$usoDesaguesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the uso_desague
     */
    select?: Prisma.uso_desagueSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the uso_desague
     */
    omit?: Prisma.uso_desagueOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.uso_desagueInclude<ExtArgs> | null;
    where?: Prisma.uso_desagueWhereInput;
    orderBy?: Prisma.uso_desagueOrderByWithRelationInput | Prisma.uso_desagueOrderByWithRelationInput[];
    cursor?: Prisma.uso_desagueWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.Uso_desagueScalarFieldEnum | Prisma.Uso_desagueScalarFieldEnum[];
};
/**
 * eps.inspeccionDesagues
 */
export type eps$inspeccionDesaguesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the inspeccion_desague
     */
    select?: Prisma.inspeccion_desagueSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the inspeccion_desague
     */
    omit?: Prisma.inspeccion_desagueOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.inspeccion_desagueInclude<ExtArgs> | null;
    where?: Prisma.inspeccion_desagueWhereInput;
    orderBy?: Prisma.inspeccion_desagueOrderByWithRelationInput | Prisma.inspeccion_desagueOrderByWithRelationInput[];
    cursor?: Prisma.inspeccion_desagueWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.Inspeccion_desagueScalarFieldEnum | Prisma.Inspeccion_desagueScalarFieldEnum[];
};
/**
 * eps.verificados
 */
export type eps$verificadosArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the verificado
     */
    select?: Prisma.verificadoSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the verificado
     */
    omit?: Prisma.verificadoOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.verificadoInclude<ExtArgs> | null;
    where?: Prisma.verificadoWhereInput;
    orderBy?: Prisma.verificadoOrderByWithRelationInput | Prisma.verificadoOrderByWithRelationInput[];
    cursor?: Prisma.verificadoWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.VerificadoScalarFieldEnum | Prisma.VerificadoScalarFieldEnum[];
};
/**
 * eps without action
 */
export type epsDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
};
export {};
//# sourceMappingURL=eps.d.ts.map