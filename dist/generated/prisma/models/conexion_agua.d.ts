import type * as runtime from "@prisma/client/runtime/library";
import type * as Prisma from "../internal/prismaNamespace.js";
/**
 * Model conexion_agua
 *
 */
export type conexion_aguaModel = runtime.Types.Result.DefaultSelection<Prisma.$conexion_aguaPayload>;
export type AggregateConexion_agua = {
    _count: Conexion_aguaCountAggregateOutputType | null;
    _avg: Conexion_aguaAvgAggregateOutputType | null;
    _sum: Conexion_aguaSumAggregateOutputType | null;
    _min: Conexion_aguaMinAggregateOutputType | null;
    _max: Conexion_aguaMaxAggregateOutputType | null;
};
export type Conexion_aguaAvgAggregateOutputType = {
    id_conexion_agua: number | null;
    id_suministro: number | null;
    diametro_tuberia: number | null;
    lat_conexion: runtime.Decimal | null;
    lon_conexion: runtime.Decimal | null;
};
export type Conexion_aguaSumAggregateOutputType = {
    id_conexion_agua: number | null;
    id_suministro: number | null;
    diametro_tuberia: number | null;
    lat_conexion: runtime.Decimal | null;
    lon_conexion: runtime.Decimal | null;
};
export type Conexion_aguaMinAggregateOutputType = {
    id_conexion_agua: number | null;
    id_suministro: number | null;
    diametro_tuberia: number | null;
    material_tuberia: string | null;
    ubicacion: string | null;
    lat_conexion: runtime.Decimal | null;
    lon_conexion: runtime.Decimal | null;
    estado_caja: string | null;
    situacion_conexion: string | null;
    fecha_inspeccion: Date | null;
};
export type Conexion_aguaMaxAggregateOutputType = {
    id_conexion_agua: number | null;
    id_suministro: number | null;
    diametro_tuberia: number | null;
    material_tuberia: string | null;
    ubicacion: string | null;
    lat_conexion: runtime.Decimal | null;
    lon_conexion: runtime.Decimal | null;
    estado_caja: string | null;
    situacion_conexion: string | null;
    fecha_inspeccion: Date | null;
};
export type Conexion_aguaCountAggregateOutputType = {
    id_conexion_agua: number;
    id_suministro: number;
    diametro_tuberia: number;
    material_tuberia: number;
    ubicacion: number;
    lat_conexion: number;
    lon_conexion: number;
    estado_caja: number;
    situacion_conexion: number;
    fecha_inspeccion: number;
    _all: number;
};
export type Conexion_aguaAvgAggregateInputType = {
    id_conexion_agua?: true;
    id_suministro?: true;
    diametro_tuberia?: true;
    lat_conexion?: true;
    lon_conexion?: true;
};
export type Conexion_aguaSumAggregateInputType = {
    id_conexion_agua?: true;
    id_suministro?: true;
    diametro_tuberia?: true;
    lat_conexion?: true;
    lon_conexion?: true;
};
export type Conexion_aguaMinAggregateInputType = {
    id_conexion_agua?: true;
    id_suministro?: true;
    diametro_tuberia?: true;
    material_tuberia?: true;
    ubicacion?: true;
    lat_conexion?: true;
    lon_conexion?: true;
    estado_caja?: true;
    situacion_conexion?: true;
    fecha_inspeccion?: true;
};
export type Conexion_aguaMaxAggregateInputType = {
    id_conexion_agua?: true;
    id_suministro?: true;
    diametro_tuberia?: true;
    material_tuberia?: true;
    ubicacion?: true;
    lat_conexion?: true;
    lon_conexion?: true;
    estado_caja?: true;
    situacion_conexion?: true;
    fecha_inspeccion?: true;
};
export type Conexion_aguaCountAggregateInputType = {
    id_conexion_agua?: true;
    id_suministro?: true;
    diametro_tuberia?: true;
    material_tuberia?: true;
    ubicacion?: true;
    lat_conexion?: true;
    lon_conexion?: true;
    estado_caja?: true;
    situacion_conexion?: true;
    fecha_inspeccion?: true;
    _all?: true;
};
export type Conexion_aguaAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which conexion_agua to aggregate.
     */
    where?: Prisma.conexion_aguaWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of conexion_aguas to fetch.
     */
    orderBy?: Prisma.conexion_aguaOrderByWithRelationInput | Prisma.conexion_aguaOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.conexion_aguaWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` conexion_aguas from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` conexion_aguas.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned conexion_aguas
    **/
    _count?: true | Conexion_aguaCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
    **/
    _avg?: Conexion_aguaAvgAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
    **/
    _sum?: Conexion_aguaSumAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: Conexion_aguaMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: Conexion_aguaMaxAggregateInputType;
};
export type GetConexion_aguaAggregateType<T extends Conexion_aguaAggregateArgs> = {
    [P in keyof T & keyof AggregateConexion_agua]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateConexion_agua[P]> : Prisma.GetScalarType<T[P], AggregateConexion_agua[P]>;
};
export type conexion_aguaGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.conexion_aguaWhereInput;
    orderBy?: Prisma.conexion_aguaOrderByWithAggregationInput | Prisma.conexion_aguaOrderByWithAggregationInput[];
    by: Prisma.Conexion_aguaScalarFieldEnum[] | Prisma.Conexion_aguaScalarFieldEnum;
    having?: Prisma.conexion_aguaScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: Conexion_aguaCountAggregateInputType | true;
    _avg?: Conexion_aguaAvgAggregateInputType;
    _sum?: Conexion_aguaSumAggregateInputType;
    _min?: Conexion_aguaMinAggregateInputType;
    _max?: Conexion_aguaMaxAggregateInputType;
};
export type Conexion_aguaGroupByOutputType = {
    id_conexion_agua: number;
    id_suministro: number | null;
    diametro_tuberia: number | null;
    material_tuberia: string | null;
    ubicacion: string | null;
    lat_conexion: runtime.Decimal | null;
    lon_conexion: runtime.Decimal | null;
    estado_caja: string | null;
    situacion_conexion: string | null;
    fecha_inspeccion: Date | null;
    _count: Conexion_aguaCountAggregateOutputType | null;
    _avg: Conexion_aguaAvgAggregateOutputType | null;
    _sum: Conexion_aguaSumAggregateOutputType | null;
    _min: Conexion_aguaMinAggregateOutputType | null;
    _max: Conexion_aguaMaxAggregateOutputType | null;
};
type GetConexion_aguaGroupByPayload<T extends conexion_aguaGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<Conexion_aguaGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof Conexion_aguaGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], Conexion_aguaGroupByOutputType[P]> : Prisma.GetScalarType<T[P], Conexion_aguaGroupByOutputType[P]>;
}>>;
export type conexion_aguaWhereInput = {
    AND?: Prisma.conexion_aguaWhereInput | Prisma.conexion_aguaWhereInput[];
    OR?: Prisma.conexion_aguaWhereInput[];
    NOT?: Prisma.conexion_aguaWhereInput | Prisma.conexion_aguaWhereInput[];
    id_conexion_agua?: Prisma.IntFilter<"conexion_agua"> | number;
    id_suministro?: Prisma.IntNullableFilter<"conexion_agua"> | number | null;
    diametro_tuberia?: Prisma.IntNullableFilter<"conexion_agua"> | number | null;
    material_tuberia?: Prisma.StringNullableFilter<"conexion_agua"> | string | null;
    ubicacion?: Prisma.StringNullableFilter<"conexion_agua"> | string | null;
    lat_conexion?: Prisma.DecimalNullableFilter<"conexion_agua"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    lon_conexion?: Prisma.DecimalNullableFilter<"conexion_agua"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    estado_caja?: Prisma.StringNullableFilter<"conexion_agua"> | string | null;
    situacion_conexion?: Prisma.StringNullableFilter<"conexion_agua"> | string | null;
    fecha_inspeccion?: Prisma.DateTimeNullableFilter<"conexion_agua"> | Date | string | null;
    suministro?: Prisma.XOR<Prisma.SuministroNullableScalarRelationFilter, Prisma.suministroWhereInput> | null;
};
export type conexion_aguaOrderByWithRelationInput = {
    id_conexion_agua?: Prisma.SortOrder;
    id_suministro?: Prisma.SortOrderInput | Prisma.SortOrder;
    diametro_tuberia?: Prisma.SortOrderInput | Prisma.SortOrder;
    material_tuberia?: Prisma.SortOrderInput | Prisma.SortOrder;
    ubicacion?: Prisma.SortOrderInput | Prisma.SortOrder;
    lat_conexion?: Prisma.SortOrderInput | Prisma.SortOrder;
    lon_conexion?: Prisma.SortOrderInput | Prisma.SortOrder;
    estado_caja?: Prisma.SortOrderInput | Prisma.SortOrder;
    situacion_conexion?: Prisma.SortOrderInput | Prisma.SortOrder;
    fecha_inspeccion?: Prisma.SortOrderInput | Prisma.SortOrder;
    suministro?: Prisma.suministroOrderByWithRelationInput;
};
export type conexion_aguaWhereUniqueInput = Prisma.AtLeast<{
    id_conexion_agua?: number;
    AND?: Prisma.conexion_aguaWhereInput | Prisma.conexion_aguaWhereInput[];
    OR?: Prisma.conexion_aguaWhereInput[];
    NOT?: Prisma.conexion_aguaWhereInput | Prisma.conexion_aguaWhereInput[];
    id_suministro?: Prisma.IntNullableFilter<"conexion_agua"> | number | null;
    diametro_tuberia?: Prisma.IntNullableFilter<"conexion_agua"> | number | null;
    material_tuberia?: Prisma.StringNullableFilter<"conexion_agua"> | string | null;
    ubicacion?: Prisma.StringNullableFilter<"conexion_agua"> | string | null;
    lat_conexion?: Prisma.DecimalNullableFilter<"conexion_agua"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    lon_conexion?: Prisma.DecimalNullableFilter<"conexion_agua"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    estado_caja?: Prisma.StringNullableFilter<"conexion_agua"> | string | null;
    situacion_conexion?: Prisma.StringNullableFilter<"conexion_agua"> | string | null;
    fecha_inspeccion?: Prisma.DateTimeNullableFilter<"conexion_agua"> | Date | string | null;
    suministro?: Prisma.XOR<Prisma.SuministroNullableScalarRelationFilter, Prisma.suministroWhereInput> | null;
}, "id_conexion_agua">;
export type conexion_aguaOrderByWithAggregationInput = {
    id_conexion_agua?: Prisma.SortOrder;
    id_suministro?: Prisma.SortOrderInput | Prisma.SortOrder;
    diametro_tuberia?: Prisma.SortOrderInput | Prisma.SortOrder;
    material_tuberia?: Prisma.SortOrderInput | Prisma.SortOrder;
    ubicacion?: Prisma.SortOrderInput | Prisma.SortOrder;
    lat_conexion?: Prisma.SortOrderInput | Prisma.SortOrder;
    lon_conexion?: Prisma.SortOrderInput | Prisma.SortOrder;
    estado_caja?: Prisma.SortOrderInput | Prisma.SortOrder;
    situacion_conexion?: Prisma.SortOrderInput | Prisma.SortOrder;
    fecha_inspeccion?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.conexion_aguaCountOrderByAggregateInput;
    _avg?: Prisma.conexion_aguaAvgOrderByAggregateInput;
    _max?: Prisma.conexion_aguaMaxOrderByAggregateInput;
    _min?: Prisma.conexion_aguaMinOrderByAggregateInput;
    _sum?: Prisma.conexion_aguaSumOrderByAggregateInput;
};
export type conexion_aguaScalarWhereWithAggregatesInput = {
    AND?: Prisma.conexion_aguaScalarWhereWithAggregatesInput | Prisma.conexion_aguaScalarWhereWithAggregatesInput[];
    OR?: Prisma.conexion_aguaScalarWhereWithAggregatesInput[];
    NOT?: Prisma.conexion_aguaScalarWhereWithAggregatesInput | Prisma.conexion_aguaScalarWhereWithAggregatesInput[];
    id_conexion_agua?: Prisma.IntWithAggregatesFilter<"conexion_agua"> | number;
    id_suministro?: Prisma.IntNullableWithAggregatesFilter<"conexion_agua"> | number | null;
    diametro_tuberia?: Prisma.IntNullableWithAggregatesFilter<"conexion_agua"> | number | null;
    material_tuberia?: Prisma.StringNullableWithAggregatesFilter<"conexion_agua"> | string | null;
    ubicacion?: Prisma.StringNullableWithAggregatesFilter<"conexion_agua"> | string | null;
    lat_conexion?: Prisma.DecimalNullableWithAggregatesFilter<"conexion_agua"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    lon_conexion?: Prisma.DecimalNullableWithAggregatesFilter<"conexion_agua"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    estado_caja?: Prisma.StringNullableWithAggregatesFilter<"conexion_agua"> | string | null;
    situacion_conexion?: Prisma.StringNullableWithAggregatesFilter<"conexion_agua"> | string | null;
    fecha_inspeccion?: Prisma.DateTimeNullableWithAggregatesFilter<"conexion_agua"> | Date | string | null;
};
export type conexion_aguaCreateInput = {
    diametro_tuberia?: number | null;
    material_tuberia?: string | null;
    ubicacion?: string | null;
    lat_conexion?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    lon_conexion?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    estado_caja?: string | null;
    situacion_conexion?: string | null;
    fecha_inspeccion?: Date | string | null;
    suministro?: Prisma.suministroCreateNestedOneWithoutConexiones_aguaInput;
};
export type conexion_aguaUncheckedCreateInput = {
    id_conexion_agua?: number;
    id_suministro?: number | null;
    diametro_tuberia?: number | null;
    material_tuberia?: string | null;
    ubicacion?: string | null;
    lat_conexion?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    lon_conexion?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    estado_caja?: string | null;
    situacion_conexion?: string | null;
    fecha_inspeccion?: Date | string | null;
};
export type conexion_aguaUpdateInput = {
    diametro_tuberia?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    material_tuberia?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ubicacion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lat_conexion?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    lon_conexion?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    estado_caja?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    situacion_conexion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    fecha_inspeccion?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    suministro?: Prisma.suministroUpdateOneWithoutConexiones_aguaNestedInput;
};
export type conexion_aguaUncheckedUpdateInput = {
    id_conexion_agua?: Prisma.IntFieldUpdateOperationsInput | number;
    id_suministro?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    diametro_tuberia?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    material_tuberia?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ubicacion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lat_conexion?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    lon_conexion?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    estado_caja?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    situacion_conexion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    fecha_inspeccion?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type conexion_aguaCreateManyInput = {
    id_conexion_agua?: number;
    id_suministro?: number | null;
    diametro_tuberia?: number | null;
    material_tuberia?: string | null;
    ubicacion?: string | null;
    lat_conexion?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    lon_conexion?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    estado_caja?: string | null;
    situacion_conexion?: string | null;
    fecha_inspeccion?: Date | string | null;
};
export type conexion_aguaUpdateManyMutationInput = {
    diametro_tuberia?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    material_tuberia?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ubicacion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lat_conexion?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    lon_conexion?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    estado_caja?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    situacion_conexion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    fecha_inspeccion?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type conexion_aguaUncheckedUpdateManyInput = {
    id_conexion_agua?: Prisma.IntFieldUpdateOperationsInput | number;
    id_suministro?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    diametro_tuberia?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    material_tuberia?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ubicacion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lat_conexion?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    lon_conexion?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    estado_caja?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    situacion_conexion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    fecha_inspeccion?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type Conexion_aguaListRelationFilter = {
    every?: Prisma.conexion_aguaWhereInput;
    some?: Prisma.conexion_aguaWhereInput;
    none?: Prisma.conexion_aguaWhereInput;
};
export type conexion_aguaOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type conexion_aguaCountOrderByAggregateInput = {
    id_conexion_agua?: Prisma.SortOrder;
    id_suministro?: Prisma.SortOrder;
    diametro_tuberia?: Prisma.SortOrder;
    material_tuberia?: Prisma.SortOrder;
    ubicacion?: Prisma.SortOrder;
    lat_conexion?: Prisma.SortOrder;
    lon_conexion?: Prisma.SortOrder;
    estado_caja?: Prisma.SortOrder;
    situacion_conexion?: Prisma.SortOrder;
    fecha_inspeccion?: Prisma.SortOrder;
};
export type conexion_aguaAvgOrderByAggregateInput = {
    id_conexion_agua?: Prisma.SortOrder;
    id_suministro?: Prisma.SortOrder;
    diametro_tuberia?: Prisma.SortOrder;
    lat_conexion?: Prisma.SortOrder;
    lon_conexion?: Prisma.SortOrder;
};
export type conexion_aguaMaxOrderByAggregateInput = {
    id_conexion_agua?: Prisma.SortOrder;
    id_suministro?: Prisma.SortOrder;
    diametro_tuberia?: Prisma.SortOrder;
    material_tuberia?: Prisma.SortOrder;
    ubicacion?: Prisma.SortOrder;
    lat_conexion?: Prisma.SortOrder;
    lon_conexion?: Prisma.SortOrder;
    estado_caja?: Prisma.SortOrder;
    situacion_conexion?: Prisma.SortOrder;
    fecha_inspeccion?: Prisma.SortOrder;
};
export type conexion_aguaMinOrderByAggregateInput = {
    id_conexion_agua?: Prisma.SortOrder;
    id_suministro?: Prisma.SortOrder;
    diametro_tuberia?: Prisma.SortOrder;
    material_tuberia?: Prisma.SortOrder;
    ubicacion?: Prisma.SortOrder;
    lat_conexion?: Prisma.SortOrder;
    lon_conexion?: Prisma.SortOrder;
    estado_caja?: Prisma.SortOrder;
    situacion_conexion?: Prisma.SortOrder;
    fecha_inspeccion?: Prisma.SortOrder;
};
export type conexion_aguaSumOrderByAggregateInput = {
    id_conexion_agua?: Prisma.SortOrder;
    id_suministro?: Prisma.SortOrder;
    diametro_tuberia?: Prisma.SortOrder;
    lat_conexion?: Prisma.SortOrder;
    lon_conexion?: Prisma.SortOrder;
};
export type conexion_aguaCreateNestedManyWithoutSuministroInput = {
    create?: Prisma.XOR<Prisma.conexion_aguaCreateWithoutSuministroInput, Prisma.conexion_aguaUncheckedCreateWithoutSuministroInput> | Prisma.conexion_aguaCreateWithoutSuministroInput[] | Prisma.conexion_aguaUncheckedCreateWithoutSuministroInput[];
    connectOrCreate?: Prisma.conexion_aguaCreateOrConnectWithoutSuministroInput | Prisma.conexion_aguaCreateOrConnectWithoutSuministroInput[];
    createMany?: Prisma.conexion_aguaCreateManySuministroInputEnvelope;
    connect?: Prisma.conexion_aguaWhereUniqueInput | Prisma.conexion_aguaWhereUniqueInput[];
};
export type conexion_aguaUncheckedCreateNestedManyWithoutSuministroInput = {
    create?: Prisma.XOR<Prisma.conexion_aguaCreateWithoutSuministroInput, Prisma.conexion_aguaUncheckedCreateWithoutSuministroInput> | Prisma.conexion_aguaCreateWithoutSuministroInput[] | Prisma.conexion_aguaUncheckedCreateWithoutSuministroInput[];
    connectOrCreate?: Prisma.conexion_aguaCreateOrConnectWithoutSuministroInput | Prisma.conexion_aguaCreateOrConnectWithoutSuministroInput[];
    createMany?: Prisma.conexion_aguaCreateManySuministroInputEnvelope;
    connect?: Prisma.conexion_aguaWhereUniqueInput | Prisma.conexion_aguaWhereUniqueInput[];
};
export type conexion_aguaUpdateManyWithoutSuministroNestedInput = {
    create?: Prisma.XOR<Prisma.conexion_aguaCreateWithoutSuministroInput, Prisma.conexion_aguaUncheckedCreateWithoutSuministroInput> | Prisma.conexion_aguaCreateWithoutSuministroInput[] | Prisma.conexion_aguaUncheckedCreateWithoutSuministroInput[];
    connectOrCreate?: Prisma.conexion_aguaCreateOrConnectWithoutSuministroInput | Prisma.conexion_aguaCreateOrConnectWithoutSuministroInput[];
    upsert?: Prisma.conexion_aguaUpsertWithWhereUniqueWithoutSuministroInput | Prisma.conexion_aguaUpsertWithWhereUniqueWithoutSuministroInput[];
    createMany?: Prisma.conexion_aguaCreateManySuministroInputEnvelope;
    set?: Prisma.conexion_aguaWhereUniqueInput | Prisma.conexion_aguaWhereUniqueInput[];
    disconnect?: Prisma.conexion_aguaWhereUniqueInput | Prisma.conexion_aguaWhereUniqueInput[];
    delete?: Prisma.conexion_aguaWhereUniqueInput | Prisma.conexion_aguaWhereUniqueInput[];
    connect?: Prisma.conexion_aguaWhereUniqueInput | Prisma.conexion_aguaWhereUniqueInput[];
    update?: Prisma.conexion_aguaUpdateWithWhereUniqueWithoutSuministroInput | Prisma.conexion_aguaUpdateWithWhereUniqueWithoutSuministroInput[];
    updateMany?: Prisma.conexion_aguaUpdateManyWithWhereWithoutSuministroInput | Prisma.conexion_aguaUpdateManyWithWhereWithoutSuministroInput[];
    deleteMany?: Prisma.conexion_aguaScalarWhereInput | Prisma.conexion_aguaScalarWhereInput[];
};
export type conexion_aguaUncheckedUpdateManyWithoutSuministroNestedInput = {
    create?: Prisma.XOR<Prisma.conexion_aguaCreateWithoutSuministroInput, Prisma.conexion_aguaUncheckedCreateWithoutSuministroInput> | Prisma.conexion_aguaCreateWithoutSuministroInput[] | Prisma.conexion_aguaUncheckedCreateWithoutSuministroInput[];
    connectOrCreate?: Prisma.conexion_aguaCreateOrConnectWithoutSuministroInput | Prisma.conexion_aguaCreateOrConnectWithoutSuministroInput[];
    upsert?: Prisma.conexion_aguaUpsertWithWhereUniqueWithoutSuministroInput | Prisma.conexion_aguaUpsertWithWhereUniqueWithoutSuministroInput[];
    createMany?: Prisma.conexion_aguaCreateManySuministroInputEnvelope;
    set?: Prisma.conexion_aguaWhereUniqueInput | Prisma.conexion_aguaWhereUniqueInput[];
    disconnect?: Prisma.conexion_aguaWhereUniqueInput | Prisma.conexion_aguaWhereUniqueInput[];
    delete?: Prisma.conexion_aguaWhereUniqueInput | Prisma.conexion_aguaWhereUniqueInput[];
    connect?: Prisma.conexion_aguaWhereUniqueInput | Prisma.conexion_aguaWhereUniqueInput[];
    update?: Prisma.conexion_aguaUpdateWithWhereUniqueWithoutSuministroInput | Prisma.conexion_aguaUpdateWithWhereUniqueWithoutSuministroInput[];
    updateMany?: Prisma.conexion_aguaUpdateManyWithWhereWithoutSuministroInput | Prisma.conexion_aguaUpdateManyWithWhereWithoutSuministroInput[];
    deleteMany?: Prisma.conexion_aguaScalarWhereInput | Prisma.conexion_aguaScalarWhereInput[];
};
export type conexion_aguaCreateWithoutSuministroInput = {
    diametro_tuberia?: number | null;
    material_tuberia?: string | null;
    ubicacion?: string | null;
    lat_conexion?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    lon_conexion?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    estado_caja?: string | null;
    situacion_conexion?: string | null;
    fecha_inspeccion?: Date | string | null;
};
export type conexion_aguaUncheckedCreateWithoutSuministroInput = {
    id_conexion_agua?: number;
    diametro_tuberia?: number | null;
    material_tuberia?: string | null;
    ubicacion?: string | null;
    lat_conexion?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    lon_conexion?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    estado_caja?: string | null;
    situacion_conexion?: string | null;
    fecha_inspeccion?: Date | string | null;
};
export type conexion_aguaCreateOrConnectWithoutSuministroInput = {
    where: Prisma.conexion_aguaWhereUniqueInput;
    create: Prisma.XOR<Prisma.conexion_aguaCreateWithoutSuministroInput, Prisma.conexion_aguaUncheckedCreateWithoutSuministroInput>;
};
export type conexion_aguaCreateManySuministroInputEnvelope = {
    data: Prisma.conexion_aguaCreateManySuministroInput | Prisma.conexion_aguaCreateManySuministroInput[];
    skipDuplicates?: boolean;
};
export type conexion_aguaUpsertWithWhereUniqueWithoutSuministroInput = {
    where: Prisma.conexion_aguaWhereUniqueInput;
    update: Prisma.XOR<Prisma.conexion_aguaUpdateWithoutSuministroInput, Prisma.conexion_aguaUncheckedUpdateWithoutSuministroInput>;
    create: Prisma.XOR<Prisma.conexion_aguaCreateWithoutSuministroInput, Prisma.conexion_aguaUncheckedCreateWithoutSuministroInput>;
};
export type conexion_aguaUpdateWithWhereUniqueWithoutSuministroInput = {
    where: Prisma.conexion_aguaWhereUniqueInput;
    data: Prisma.XOR<Prisma.conexion_aguaUpdateWithoutSuministroInput, Prisma.conexion_aguaUncheckedUpdateWithoutSuministroInput>;
};
export type conexion_aguaUpdateManyWithWhereWithoutSuministroInput = {
    where: Prisma.conexion_aguaScalarWhereInput;
    data: Prisma.XOR<Prisma.conexion_aguaUpdateManyMutationInput, Prisma.conexion_aguaUncheckedUpdateManyWithoutSuministroInput>;
};
export type conexion_aguaScalarWhereInput = {
    AND?: Prisma.conexion_aguaScalarWhereInput | Prisma.conexion_aguaScalarWhereInput[];
    OR?: Prisma.conexion_aguaScalarWhereInput[];
    NOT?: Prisma.conexion_aguaScalarWhereInput | Prisma.conexion_aguaScalarWhereInput[];
    id_conexion_agua?: Prisma.IntFilter<"conexion_agua"> | number;
    id_suministro?: Prisma.IntNullableFilter<"conexion_agua"> | number | null;
    diametro_tuberia?: Prisma.IntNullableFilter<"conexion_agua"> | number | null;
    material_tuberia?: Prisma.StringNullableFilter<"conexion_agua"> | string | null;
    ubicacion?: Prisma.StringNullableFilter<"conexion_agua"> | string | null;
    lat_conexion?: Prisma.DecimalNullableFilter<"conexion_agua"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    lon_conexion?: Prisma.DecimalNullableFilter<"conexion_agua"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    estado_caja?: Prisma.StringNullableFilter<"conexion_agua"> | string | null;
    situacion_conexion?: Prisma.StringNullableFilter<"conexion_agua"> | string | null;
    fecha_inspeccion?: Prisma.DateTimeNullableFilter<"conexion_agua"> | Date | string | null;
};
export type conexion_aguaCreateManySuministroInput = {
    id_conexion_agua?: number;
    diametro_tuberia?: number | null;
    material_tuberia?: string | null;
    ubicacion?: string | null;
    lat_conexion?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    lon_conexion?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    estado_caja?: string | null;
    situacion_conexion?: string | null;
    fecha_inspeccion?: Date | string | null;
};
export type conexion_aguaUpdateWithoutSuministroInput = {
    diametro_tuberia?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    material_tuberia?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ubicacion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lat_conexion?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    lon_conexion?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    estado_caja?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    situacion_conexion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    fecha_inspeccion?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type conexion_aguaUncheckedUpdateWithoutSuministroInput = {
    id_conexion_agua?: Prisma.IntFieldUpdateOperationsInput | number;
    diametro_tuberia?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    material_tuberia?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ubicacion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lat_conexion?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    lon_conexion?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    estado_caja?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    situacion_conexion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    fecha_inspeccion?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type conexion_aguaUncheckedUpdateManyWithoutSuministroInput = {
    id_conexion_agua?: Prisma.IntFieldUpdateOperationsInput | number;
    diametro_tuberia?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    material_tuberia?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ubicacion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lat_conexion?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    lon_conexion?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    estado_caja?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    situacion_conexion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    fecha_inspeccion?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type conexion_aguaSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id_conexion_agua?: boolean;
    id_suministro?: boolean;
    diametro_tuberia?: boolean;
    material_tuberia?: boolean;
    ubicacion?: boolean;
    lat_conexion?: boolean;
    lon_conexion?: boolean;
    estado_caja?: boolean;
    situacion_conexion?: boolean;
    fecha_inspeccion?: boolean;
    suministro?: boolean | Prisma.conexion_agua$suministroArgs<ExtArgs>;
}, ExtArgs["result"]["conexion_agua"]>;
export type conexion_aguaSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id_conexion_agua?: boolean;
    id_suministro?: boolean;
    diametro_tuberia?: boolean;
    material_tuberia?: boolean;
    ubicacion?: boolean;
    lat_conexion?: boolean;
    lon_conexion?: boolean;
    estado_caja?: boolean;
    situacion_conexion?: boolean;
    fecha_inspeccion?: boolean;
    suministro?: boolean | Prisma.conexion_agua$suministroArgs<ExtArgs>;
}, ExtArgs["result"]["conexion_agua"]>;
export type conexion_aguaSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id_conexion_agua?: boolean;
    id_suministro?: boolean;
    diametro_tuberia?: boolean;
    material_tuberia?: boolean;
    ubicacion?: boolean;
    lat_conexion?: boolean;
    lon_conexion?: boolean;
    estado_caja?: boolean;
    situacion_conexion?: boolean;
    fecha_inspeccion?: boolean;
    suministro?: boolean | Prisma.conexion_agua$suministroArgs<ExtArgs>;
}, ExtArgs["result"]["conexion_agua"]>;
export type conexion_aguaSelectScalar = {
    id_conexion_agua?: boolean;
    id_suministro?: boolean;
    diametro_tuberia?: boolean;
    material_tuberia?: boolean;
    ubicacion?: boolean;
    lat_conexion?: boolean;
    lon_conexion?: boolean;
    estado_caja?: boolean;
    situacion_conexion?: boolean;
    fecha_inspeccion?: boolean;
};
export type conexion_aguaOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id_conexion_agua" | "id_suministro" | "diametro_tuberia" | "material_tuberia" | "ubicacion" | "lat_conexion" | "lon_conexion" | "estado_caja" | "situacion_conexion" | "fecha_inspeccion", ExtArgs["result"]["conexion_agua"]>;
export type conexion_aguaInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    suministro?: boolean | Prisma.conexion_agua$suministroArgs<ExtArgs>;
};
export type conexion_aguaIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    suministro?: boolean | Prisma.conexion_agua$suministroArgs<ExtArgs>;
};
export type conexion_aguaIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    suministro?: boolean | Prisma.conexion_agua$suministroArgs<ExtArgs>;
};
export type $conexion_aguaPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "conexion_agua";
    objects: {
        suministro: Prisma.$suministroPayload<ExtArgs> | null;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id_conexion_agua: number;
        id_suministro: number | null;
        diametro_tuberia: number | null;
        material_tuberia: string | null;
        ubicacion: string | null;
        lat_conexion: runtime.Decimal | null;
        lon_conexion: runtime.Decimal | null;
        estado_caja: string | null;
        situacion_conexion: string | null;
        fecha_inspeccion: Date | null;
    }, ExtArgs["result"]["conexion_agua"]>;
    composites: {};
};
export type conexion_aguaGetPayload<S extends boolean | null | undefined | conexion_aguaDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$conexion_aguaPayload, S>;
export type conexion_aguaCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<conexion_aguaFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: Conexion_aguaCountAggregateInputType | true;
};
export interface conexion_aguaDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['conexion_agua'];
        meta: {
            name: 'conexion_agua';
        };
    };
    /**
     * Find zero or one Conexion_agua that matches the filter.
     * @param {conexion_aguaFindUniqueArgs} args - Arguments to find a Conexion_agua
     * @example
     * // Get one Conexion_agua
     * const conexion_agua = await prisma.conexion_agua.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends conexion_aguaFindUniqueArgs>(args: Prisma.SelectSubset<T, conexion_aguaFindUniqueArgs<ExtArgs>>): Prisma.Prisma__conexion_aguaClient<runtime.Types.Result.GetResult<Prisma.$conexion_aguaPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one Conexion_agua that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {conexion_aguaFindUniqueOrThrowArgs} args - Arguments to find a Conexion_agua
     * @example
     * // Get one Conexion_agua
     * const conexion_agua = await prisma.conexion_agua.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends conexion_aguaFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, conexion_aguaFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__conexion_aguaClient<runtime.Types.Result.GetResult<Prisma.$conexion_aguaPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Conexion_agua that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {conexion_aguaFindFirstArgs} args - Arguments to find a Conexion_agua
     * @example
     * // Get one Conexion_agua
     * const conexion_agua = await prisma.conexion_agua.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends conexion_aguaFindFirstArgs>(args?: Prisma.SelectSubset<T, conexion_aguaFindFirstArgs<ExtArgs>>): Prisma.Prisma__conexion_aguaClient<runtime.Types.Result.GetResult<Prisma.$conexion_aguaPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Conexion_agua that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {conexion_aguaFindFirstOrThrowArgs} args - Arguments to find a Conexion_agua
     * @example
     * // Get one Conexion_agua
     * const conexion_agua = await prisma.conexion_agua.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends conexion_aguaFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, conexion_aguaFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__conexion_aguaClient<runtime.Types.Result.GetResult<Prisma.$conexion_aguaPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more Conexion_aguas that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {conexion_aguaFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Conexion_aguas
     * const conexion_aguas = await prisma.conexion_agua.findMany()
     *
     * // Get first 10 Conexion_aguas
     * const conexion_aguas = await prisma.conexion_agua.findMany({ take: 10 })
     *
     * // Only select the `id_conexion_agua`
     * const conexion_aguaWithId_conexion_aguaOnly = await prisma.conexion_agua.findMany({ select: { id_conexion_agua: true } })
     *
     */
    findMany<T extends conexion_aguaFindManyArgs>(args?: Prisma.SelectSubset<T, conexion_aguaFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$conexion_aguaPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a Conexion_agua.
     * @param {conexion_aguaCreateArgs} args - Arguments to create a Conexion_agua.
     * @example
     * // Create one Conexion_agua
     * const Conexion_agua = await prisma.conexion_agua.create({
     *   data: {
     *     // ... data to create a Conexion_agua
     *   }
     * })
     *
     */
    create<T extends conexion_aguaCreateArgs>(args: Prisma.SelectSubset<T, conexion_aguaCreateArgs<ExtArgs>>): Prisma.Prisma__conexion_aguaClient<runtime.Types.Result.GetResult<Prisma.$conexion_aguaPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many Conexion_aguas.
     * @param {conexion_aguaCreateManyArgs} args - Arguments to create many Conexion_aguas.
     * @example
     * // Create many Conexion_aguas
     * const conexion_agua = await prisma.conexion_agua.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends conexion_aguaCreateManyArgs>(args?: Prisma.SelectSubset<T, conexion_aguaCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create many Conexion_aguas and returns the data saved in the database.
     * @param {conexion_aguaCreateManyAndReturnArgs} args - Arguments to create many Conexion_aguas.
     * @example
     * // Create many Conexion_aguas
     * const conexion_agua = await prisma.conexion_agua.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many Conexion_aguas and only return the `id_conexion_agua`
     * const conexion_aguaWithId_conexion_aguaOnly = await prisma.conexion_agua.createManyAndReturn({
     *   select: { id_conexion_agua: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends conexion_aguaCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, conexion_aguaCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$conexion_aguaPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    /**
     * Delete a Conexion_agua.
     * @param {conexion_aguaDeleteArgs} args - Arguments to delete one Conexion_agua.
     * @example
     * // Delete one Conexion_agua
     * const Conexion_agua = await prisma.conexion_agua.delete({
     *   where: {
     *     // ... filter to delete one Conexion_agua
     *   }
     * })
     *
     */
    delete<T extends conexion_aguaDeleteArgs>(args: Prisma.SelectSubset<T, conexion_aguaDeleteArgs<ExtArgs>>): Prisma.Prisma__conexion_aguaClient<runtime.Types.Result.GetResult<Prisma.$conexion_aguaPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one Conexion_agua.
     * @param {conexion_aguaUpdateArgs} args - Arguments to update one Conexion_agua.
     * @example
     * // Update one Conexion_agua
     * const conexion_agua = await prisma.conexion_agua.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends conexion_aguaUpdateArgs>(args: Prisma.SelectSubset<T, conexion_aguaUpdateArgs<ExtArgs>>): Prisma.Prisma__conexion_aguaClient<runtime.Types.Result.GetResult<Prisma.$conexion_aguaPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more Conexion_aguas.
     * @param {conexion_aguaDeleteManyArgs} args - Arguments to filter Conexion_aguas to delete.
     * @example
     * // Delete a few Conexion_aguas
     * const { count } = await prisma.conexion_agua.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends conexion_aguaDeleteManyArgs>(args?: Prisma.SelectSubset<T, conexion_aguaDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Conexion_aguas.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {conexion_aguaUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Conexion_aguas
     * const conexion_agua = await prisma.conexion_agua.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends conexion_aguaUpdateManyArgs>(args: Prisma.SelectSubset<T, conexion_aguaUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Conexion_aguas and returns the data updated in the database.
     * @param {conexion_aguaUpdateManyAndReturnArgs} args - Arguments to update many Conexion_aguas.
     * @example
     * // Update many Conexion_aguas
     * const conexion_agua = await prisma.conexion_agua.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more Conexion_aguas and only return the `id_conexion_agua`
     * const conexion_aguaWithId_conexion_aguaOnly = await prisma.conexion_agua.updateManyAndReturn({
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
    updateManyAndReturn<T extends conexion_aguaUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, conexion_aguaUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$conexion_aguaPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    /**
     * Create or update one Conexion_agua.
     * @param {conexion_aguaUpsertArgs} args - Arguments to update or create a Conexion_agua.
     * @example
     * // Update or create a Conexion_agua
     * const conexion_agua = await prisma.conexion_agua.upsert({
     *   create: {
     *     // ... data to create a Conexion_agua
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Conexion_agua we want to update
     *   }
     * })
     */
    upsert<T extends conexion_aguaUpsertArgs>(args: Prisma.SelectSubset<T, conexion_aguaUpsertArgs<ExtArgs>>): Prisma.Prisma__conexion_aguaClient<runtime.Types.Result.GetResult<Prisma.$conexion_aguaPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of Conexion_aguas.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {conexion_aguaCountArgs} args - Arguments to filter Conexion_aguas to count.
     * @example
     * // Count the number of Conexion_aguas
     * const count = await prisma.conexion_agua.count({
     *   where: {
     *     // ... the filter for the Conexion_aguas we want to count
     *   }
     * })
    **/
    count<T extends conexion_aguaCountArgs>(args?: Prisma.Subset<T, conexion_aguaCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], Conexion_aguaCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a Conexion_agua.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Conexion_aguaAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends Conexion_aguaAggregateArgs>(args: Prisma.Subset<T, Conexion_aguaAggregateArgs>): Prisma.PrismaPromise<GetConexion_aguaAggregateType<T>>;
    /**
     * Group by Conexion_agua.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {conexion_aguaGroupByArgs} args - Group by arguments.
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
    groupBy<T extends conexion_aguaGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: conexion_aguaGroupByArgs['orderBy'];
    } : {
        orderBy?: conexion_aguaGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, conexion_aguaGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetConexion_aguaGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the conexion_agua model
     */
    readonly fields: conexion_aguaFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for conexion_agua.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__conexion_aguaClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    suministro<T extends Prisma.conexion_agua$suministroArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.conexion_agua$suministroArgs<ExtArgs>>): Prisma.Prisma__suministroClient<runtime.Types.Result.GetResult<Prisma.$suministroPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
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
 * Fields of the conexion_agua model
 */
export interface conexion_aguaFieldRefs {
    readonly id_conexion_agua: Prisma.FieldRef<"conexion_agua", 'Int'>;
    readonly id_suministro: Prisma.FieldRef<"conexion_agua", 'Int'>;
    readonly diametro_tuberia: Prisma.FieldRef<"conexion_agua", 'Int'>;
    readonly material_tuberia: Prisma.FieldRef<"conexion_agua", 'String'>;
    readonly ubicacion: Prisma.FieldRef<"conexion_agua", 'String'>;
    readonly lat_conexion: Prisma.FieldRef<"conexion_agua", 'Decimal'>;
    readonly lon_conexion: Prisma.FieldRef<"conexion_agua", 'Decimal'>;
    readonly estado_caja: Prisma.FieldRef<"conexion_agua", 'String'>;
    readonly situacion_conexion: Prisma.FieldRef<"conexion_agua", 'String'>;
    readonly fecha_inspeccion: Prisma.FieldRef<"conexion_agua", 'DateTime'>;
}
/**
 * conexion_agua findUnique
 */
export type conexion_aguaFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which conexion_agua to fetch.
     */
    where: Prisma.conexion_aguaWhereUniqueInput;
};
/**
 * conexion_agua findUniqueOrThrow
 */
export type conexion_aguaFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which conexion_agua to fetch.
     */
    where: Prisma.conexion_aguaWhereUniqueInput;
};
/**
 * conexion_agua findFirst
 */
export type conexion_aguaFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which conexion_agua to fetch.
     */
    where?: Prisma.conexion_aguaWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of conexion_aguas to fetch.
     */
    orderBy?: Prisma.conexion_aguaOrderByWithRelationInput | Prisma.conexion_aguaOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for conexion_aguas.
     */
    cursor?: Prisma.conexion_aguaWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` conexion_aguas from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` conexion_aguas.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of conexion_aguas.
     */
    distinct?: Prisma.Conexion_aguaScalarFieldEnum | Prisma.Conexion_aguaScalarFieldEnum[];
};
/**
 * conexion_agua findFirstOrThrow
 */
export type conexion_aguaFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which conexion_agua to fetch.
     */
    where?: Prisma.conexion_aguaWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of conexion_aguas to fetch.
     */
    orderBy?: Prisma.conexion_aguaOrderByWithRelationInput | Prisma.conexion_aguaOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for conexion_aguas.
     */
    cursor?: Prisma.conexion_aguaWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` conexion_aguas from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` conexion_aguas.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of conexion_aguas.
     */
    distinct?: Prisma.Conexion_aguaScalarFieldEnum | Prisma.Conexion_aguaScalarFieldEnum[];
};
/**
 * conexion_agua findMany
 */
export type conexion_aguaFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which conexion_aguas to fetch.
     */
    where?: Prisma.conexion_aguaWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of conexion_aguas to fetch.
     */
    orderBy?: Prisma.conexion_aguaOrderByWithRelationInput | Prisma.conexion_aguaOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing conexion_aguas.
     */
    cursor?: Prisma.conexion_aguaWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` conexion_aguas from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` conexion_aguas.
     */
    skip?: number;
    distinct?: Prisma.Conexion_aguaScalarFieldEnum | Prisma.Conexion_aguaScalarFieldEnum[];
};
/**
 * conexion_agua create
 */
export type conexion_aguaCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to create a conexion_agua.
     */
    data?: Prisma.XOR<Prisma.conexion_aguaCreateInput, Prisma.conexion_aguaUncheckedCreateInput>;
};
/**
 * conexion_agua createMany
 */
export type conexion_aguaCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many conexion_aguas.
     */
    data: Prisma.conexion_aguaCreateManyInput | Prisma.conexion_aguaCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * conexion_agua createManyAndReturn
 */
export type conexion_aguaCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the conexion_agua
     */
    select?: Prisma.conexion_aguaSelectCreateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the conexion_agua
     */
    omit?: Prisma.conexion_aguaOmit<ExtArgs> | null;
    /**
     * The data used to create many conexion_aguas.
     */
    data: Prisma.conexion_aguaCreateManyInput | Prisma.conexion_aguaCreateManyInput[];
    skipDuplicates?: boolean;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.conexion_aguaIncludeCreateManyAndReturn<ExtArgs> | null;
};
/**
 * conexion_agua update
 */
export type conexion_aguaUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to update a conexion_agua.
     */
    data: Prisma.XOR<Prisma.conexion_aguaUpdateInput, Prisma.conexion_aguaUncheckedUpdateInput>;
    /**
     * Choose, which conexion_agua to update.
     */
    where: Prisma.conexion_aguaWhereUniqueInput;
};
/**
 * conexion_agua updateMany
 */
export type conexion_aguaUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update conexion_aguas.
     */
    data: Prisma.XOR<Prisma.conexion_aguaUpdateManyMutationInput, Prisma.conexion_aguaUncheckedUpdateManyInput>;
    /**
     * Filter which conexion_aguas to update
     */
    where?: Prisma.conexion_aguaWhereInput;
    /**
     * Limit how many conexion_aguas to update.
     */
    limit?: number;
};
/**
 * conexion_agua updateManyAndReturn
 */
export type conexion_aguaUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the conexion_agua
     */
    select?: Prisma.conexion_aguaSelectUpdateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the conexion_agua
     */
    omit?: Prisma.conexion_aguaOmit<ExtArgs> | null;
    /**
     * The data used to update conexion_aguas.
     */
    data: Prisma.XOR<Prisma.conexion_aguaUpdateManyMutationInput, Prisma.conexion_aguaUncheckedUpdateManyInput>;
    /**
     * Filter which conexion_aguas to update
     */
    where?: Prisma.conexion_aguaWhereInput;
    /**
     * Limit how many conexion_aguas to update.
     */
    limit?: number;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.conexion_aguaIncludeUpdateManyAndReturn<ExtArgs> | null;
};
/**
 * conexion_agua upsert
 */
export type conexion_aguaUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The filter to search for the conexion_agua to update in case it exists.
     */
    where: Prisma.conexion_aguaWhereUniqueInput;
    /**
     * In case the conexion_agua found by the `where` argument doesn't exist, create a new conexion_agua with this data.
     */
    create: Prisma.XOR<Prisma.conexion_aguaCreateInput, Prisma.conexion_aguaUncheckedCreateInput>;
    /**
     * In case the conexion_agua was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.conexion_aguaUpdateInput, Prisma.conexion_aguaUncheckedUpdateInput>;
};
/**
 * conexion_agua delete
 */
export type conexion_aguaDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter which conexion_agua to delete.
     */
    where: Prisma.conexion_aguaWhereUniqueInput;
};
/**
 * conexion_agua deleteMany
 */
export type conexion_aguaDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which conexion_aguas to delete
     */
    where?: Prisma.conexion_aguaWhereInput;
    /**
     * Limit how many conexion_aguas to delete.
     */
    limit?: number;
};
/**
 * conexion_agua.suministro
 */
export type conexion_agua$suministroArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * conexion_agua without action
 */
export type conexion_aguaDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
};
export {};
//# sourceMappingURL=conexion_agua.d.ts.map