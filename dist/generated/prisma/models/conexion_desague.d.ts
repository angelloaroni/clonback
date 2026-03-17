import type * as runtime from "@prisma/client/runtime/library";
import type * as Prisma from "../internal/prismaNamespace.js";
/**
 * Model conexion_desague
 *
 */
export type conexion_desagueModel = runtime.Types.Result.DefaultSelection<Prisma.$conexion_desaguePayload>;
export type AggregateConexion_desague = {
    _count: Conexion_desagueCountAggregateOutputType | null;
    _avg: Conexion_desagueAvgAggregateOutputType | null;
    _sum: Conexion_desagueSumAggregateOutputType | null;
    _min: Conexion_desagueMinAggregateOutputType | null;
    _max: Conexion_desagueMaxAggregateOutputType | null;
};
export type Conexion_desagueAvgAggregateOutputType = {
    id_conexion_desague: number | null;
    id_suministro: number | null;
    lat_conexion: runtime.Decimal | null;
    lon_conexion: runtime.Decimal | null;
};
export type Conexion_desagueSumAggregateOutputType = {
    id_conexion_desague: number | null;
    id_suministro: number | null;
    lat_conexion: runtime.Decimal | null;
    lon_conexion: runtime.Decimal | null;
};
export type Conexion_desagueMinAggregateOutputType = {
    id_conexion_desague: number | null;
    id_suministro: number | null;
    tipo_descarga: string | null;
    estado_caja: string | null;
    lat_conexion: runtime.Decimal | null;
    lon_conexion: runtime.Decimal | null;
    uso_reciente: boolean | null;
    fecha_inspeccion: Date | null;
};
export type Conexion_desagueMaxAggregateOutputType = {
    id_conexion_desague: number | null;
    id_suministro: number | null;
    tipo_descarga: string | null;
    estado_caja: string | null;
    lat_conexion: runtime.Decimal | null;
    lon_conexion: runtime.Decimal | null;
    uso_reciente: boolean | null;
    fecha_inspeccion: Date | null;
};
export type Conexion_desagueCountAggregateOutputType = {
    id_conexion_desague: number;
    id_suministro: number;
    tipo_descarga: number;
    estado_caja: number;
    lat_conexion: number;
    lon_conexion: number;
    uso_reciente: number;
    fecha_inspeccion: number;
    _all: number;
};
export type Conexion_desagueAvgAggregateInputType = {
    id_conexion_desague?: true;
    id_suministro?: true;
    lat_conexion?: true;
    lon_conexion?: true;
};
export type Conexion_desagueSumAggregateInputType = {
    id_conexion_desague?: true;
    id_suministro?: true;
    lat_conexion?: true;
    lon_conexion?: true;
};
export type Conexion_desagueMinAggregateInputType = {
    id_conexion_desague?: true;
    id_suministro?: true;
    tipo_descarga?: true;
    estado_caja?: true;
    lat_conexion?: true;
    lon_conexion?: true;
    uso_reciente?: true;
    fecha_inspeccion?: true;
};
export type Conexion_desagueMaxAggregateInputType = {
    id_conexion_desague?: true;
    id_suministro?: true;
    tipo_descarga?: true;
    estado_caja?: true;
    lat_conexion?: true;
    lon_conexion?: true;
    uso_reciente?: true;
    fecha_inspeccion?: true;
};
export type Conexion_desagueCountAggregateInputType = {
    id_conexion_desague?: true;
    id_suministro?: true;
    tipo_descarga?: true;
    estado_caja?: true;
    lat_conexion?: true;
    lon_conexion?: true;
    uso_reciente?: true;
    fecha_inspeccion?: true;
    _all?: true;
};
export type Conexion_desagueAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which conexion_desague to aggregate.
     */
    where?: Prisma.conexion_desagueWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of conexion_desagues to fetch.
     */
    orderBy?: Prisma.conexion_desagueOrderByWithRelationInput | Prisma.conexion_desagueOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.conexion_desagueWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` conexion_desagues from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` conexion_desagues.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned conexion_desagues
    **/
    _count?: true | Conexion_desagueCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
    **/
    _avg?: Conexion_desagueAvgAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
    **/
    _sum?: Conexion_desagueSumAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: Conexion_desagueMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: Conexion_desagueMaxAggregateInputType;
};
export type GetConexion_desagueAggregateType<T extends Conexion_desagueAggregateArgs> = {
    [P in keyof T & keyof AggregateConexion_desague]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateConexion_desague[P]> : Prisma.GetScalarType<T[P], AggregateConexion_desague[P]>;
};
export type conexion_desagueGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.conexion_desagueWhereInput;
    orderBy?: Prisma.conexion_desagueOrderByWithAggregationInput | Prisma.conexion_desagueOrderByWithAggregationInput[];
    by: Prisma.Conexion_desagueScalarFieldEnum[] | Prisma.Conexion_desagueScalarFieldEnum;
    having?: Prisma.conexion_desagueScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: Conexion_desagueCountAggregateInputType | true;
    _avg?: Conexion_desagueAvgAggregateInputType;
    _sum?: Conexion_desagueSumAggregateInputType;
    _min?: Conexion_desagueMinAggregateInputType;
    _max?: Conexion_desagueMaxAggregateInputType;
};
export type Conexion_desagueGroupByOutputType = {
    id_conexion_desague: number;
    id_suministro: number | null;
    tipo_descarga: string | null;
    estado_caja: string | null;
    lat_conexion: runtime.Decimal | null;
    lon_conexion: runtime.Decimal | null;
    uso_reciente: boolean | null;
    fecha_inspeccion: Date | null;
    _count: Conexion_desagueCountAggregateOutputType | null;
    _avg: Conexion_desagueAvgAggregateOutputType | null;
    _sum: Conexion_desagueSumAggregateOutputType | null;
    _min: Conexion_desagueMinAggregateOutputType | null;
    _max: Conexion_desagueMaxAggregateOutputType | null;
};
type GetConexion_desagueGroupByPayload<T extends conexion_desagueGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<Conexion_desagueGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof Conexion_desagueGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], Conexion_desagueGroupByOutputType[P]> : Prisma.GetScalarType<T[P], Conexion_desagueGroupByOutputType[P]>;
}>>;
export type conexion_desagueWhereInput = {
    AND?: Prisma.conexion_desagueWhereInput | Prisma.conexion_desagueWhereInput[];
    OR?: Prisma.conexion_desagueWhereInput[];
    NOT?: Prisma.conexion_desagueWhereInput | Prisma.conexion_desagueWhereInput[];
    id_conexion_desague?: Prisma.IntFilter<"conexion_desague"> | number;
    id_suministro?: Prisma.IntNullableFilter<"conexion_desague"> | number | null;
    tipo_descarga?: Prisma.StringNullableFilter<"conexion_desague"> | string | null;
    estado_caja?: Prisma.StringNullableFilter<"conexion_desague"> | string | null;
    lat_conexion?: Prisma.DecimalNullableFilter<"conexion_desague"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    lon_conexion?: Prisma.DecimalNullableFilter<"conexion_desague"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    uso_reciente?: Prisma.BoolNullableFilter<"conexion_desague"> | boolean | null;
    fecha_inspeccion?: Prisma.DateTimeNullableFilter<"conexion_desague"> | Date | string | null;
    suministro?: Prisma.XOR<Prisma.SuministroNullableScalarRelationFilter, Prisma.suministroWhereInput> | null;
};
export type conexion_desagueOrderByWithRelationInput = {
    id_conexion_desague?: Prisma.SortOrder;
    id_suministro?: Prisma.SortOrderInput | Prisma.SortOrder;
    tipo_descarga?: Prisma.SortOrderInput | Prisma.SortOrder;
    estado_caja?: Prisma.SortOrderInput | Prisma.SortOrder;
    lat_conexion?: Prisma.SortOrderInput | Prisma.SortOrder;
    lon_conexion?: Prisma.SortOrderInput | Prisma.SortOrder;
    uso_reciente?: Prisma.SortOrderInput | Prisma.SortOrder;
    fecha_inspeccion?: Prisma.SortOrderInput | Prisma.SortOrder;
    suministro?: Prisma.suministroOrderByWithRelationInput;
};
export type conexion_desagueWhereUniqueInput = Prisma.AtLeast<{
    id_conexion_desague?: number;
    AND?: Prisma.conexion_desagueWhereInput | Prisma.conexion_desagueWhereInput[];
    OR?: Prisma.conexion_desagueWhereInput[];
    NOT?: Prisma.conexion_desagueWhereInput | Prisma.conexion_desagueWhereInput[];
    id_suministro?: Prisma.IntNullableFilter<"conexion_desague"> | number | null;
    tipo_descarga?: Prisma.StringNullableFilter<"conexion_desague"> | string | null;
    estado_caja?: Prisma.StringNullableFilter<"conexion_desague"> | string | null;
    lat_conexion?: Prisma.DecimalNullableFilter<"conexion_desague"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    lon_conexion?: Prisma.DecimalNullableFilter<"conexion_desague"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    uso_reciente?: Prisma.BoolNullableFilter<"conexion_desague"> | boolean | null;
    fecha_inspeccion?: Prisma.DateTimeNullableFilter<"conexion_desague"> | Date | string | null;
    suministro?: Prisma.XOR<Prisma.SuministroNullableScalarRelationFilter, Prisma.suministroWhereInput> | null;
}, "id_conexion_desague">;
export type conexion_desagueOrderByWithAggregationInput = {
    id_conexion_desague?: Prisma.SortOrder;
    id_suministro?: Prisma.SortOrderInput | Prisma.SortOrder;
    tipo_descarga?: Prisma.SortOrderInput | Prisma.SortOrder;
    estado_caja?: Prisma.SortOrderInput | Prisma.SortOrder;
    lat_conexion?: Prisma.SortOrderInput | Prisma.SortOrder;
    lon_conexion?: Prisma.SortOrderInput | Prisma.SortOrder;
    uso_reciente?: Prisma.SortOrderInput | Prisma.SortOrder;
    fecha_inspeccion?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.conexion_desagueCountOrderByAggregateInput;
    _avg?: Prisma.conexion_desagueAvgOrderByAggregateInput;
    _max?: Prisma.conexion_desagueMaxOrderByAggregateInput;
    _min?: Prisma.conexion_desagueMinOrderByAggregateInput;
    _sum?: Prisma.conexion_desagueSumOrderByAggregateInput;
};
export type conexion_desagueScalarWhereWithAggregatesInput = {
    AND?: Prisma.conexion_desagueScalarWhereWithAggregatesInput | Prisma.conexion_desagueScalarWhereWithAggregatesInput[];
    OR?: Prisma.conexion_desagueScalarWhereWithAggregatesInput[];
    NOT?: Prisma.conexion_desagueScalarWhereWithAggregatesInput | Prisma.conexion_desagueScalarWhereWithAggregatesInput[];
    id_conexion_desague?: Prisma.IntWithAggregatesFilter<"conexion_desague"> | number;
    id_suministro?: Prisma.IntNullableWithAggregatesFilter<"conexion_desague"> | number | null;
    tipo_descarga?: Prisma.StringNullableWithAggregatesFilter<"conexion_desague"> | string | null;
    estado_caja?: Prisma.StringNullableWithAggregatesFilter<"conexion_desague"> | string | null;
    lat_conexion?: Prisma.DecimalNullableWithAggregatesFilter<"conexion_desague"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    lon_conexion?: Prisma.DecimalNullableWithAggregatesFilter<"conexion_desague"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    uso_reciente?: Prisma.BoolNullableWithAggregatesFilter<"conexion_desague"> | boolean | null;
    fecha_inspeccion?: Prisma.DateTimeNullableWithAggregatesFilter<"conexion_desague"> | Date | string | null;
};
export type conexion_desagueCreateInput = {
    tipo_descarga?: string | null;
    estado_caja?: string | null;
    lat_conexion?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    lon_conexion?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    uso_reciente?: boolean | null;
    fecha_inspeccion?: Date | string | null;
    suministro?: Prisma.suministroCreateNestedOneWithoutConexiones_desagueInput;
};
export type conexion_desagueUncheckedCreateInput = {
    id_conexion_desague?: number;
    id_suministro?: number | null;
    tipo_descarga?: string | null;
    estado_caja?: string | null;
    lat_conexion?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    lon_conexion?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    uso_reciente?: boolean | null;
    fecha_inspeccion?: Date | string | null;
};
export type conexion_desagueUpdateInput = {
    tipo_descarga?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado_caja?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lat_conexion?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    lon_conexion?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    uso_reciente?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    fecha_inspeccion?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    suministro?: Prisma.suministroUpdateOneWithoutConexiones_desagueNestedInput;
};
export type conexion_desagueUncheckedUpdateInput = {
    id_conexion_desague?: Prisma.IntFieldUpdateOperationsInput | number;
    id_suministro?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    tipo_descarga?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado_caja?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lat_conexion?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    lon_conexion?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    uso_reciente?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    fecha_inspeccion?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type conexion_desagueCreateManyInput = {
    id_conexion_desague?: number;
    id_suministro?: number | null;
    tipo_descarga?: string | null;
    estado_caja?: string | null;
    lat_conexion?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    lon_conexion?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    uso_reciente?: boolean | null;
    fecha_inspeccion?: Date | string | null;
};
export type conexion_desagueUpdateManyMutationInput = {
    tipo_descarga?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado_caja?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lat_conexion?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    lon_conexion?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    uso_reciente?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    fecha_inspeccion?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type conexion_desagueUncheckedUpdateManyInput = {
    id_conexion_desague?: Prisma.IntFieldUpdateOperationsInput | number;
    id_suministro?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    tipo_descarga?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado_caja?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lat_conexion?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    lon_conexion?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    uso_reciente?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    fecha_inspeccion?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type Conexion_desagueListRelationFilter = {
    every?: Prisma.conexion_desagueWhereInput;
    some?: Prisma.conexion_desagueWhereInput;
    none?: Prisma.conexion_desagueWhereInput;
};
export type conexion_desagueOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type conexion_desagueCountOrderByAggregateInput = {
    id_conexion_desague?: Prisma.SortOrder;
    id_suministro?: Prisma.SortOrder;
    tipo_descarga?: Prisma.SortOrder;
    estado_caja?: Prisma.SortOrder;
    lat_conexion?: Prisma.SortOrder;
    lon_conexion?: Prisma.SortOrder;
    uso_reciente?: Prisma.SortOrder;
    fecha_inspeccion?: Prisma.SortOrder;
};
export type conexion_desagueAvgOrderByAggregateInput = {
    id_conexion_desague?: Prisma.SortOrder;
    id_suministro?: Prisma.SortOrder;
    lat_conexion?: Prisma.SortOrder;
    lon_conexion?: Prisma.SortOrder;
};
export type conexion_desagueMaxOrderByAggregateInput = {
    id_conexion_desague?: Prisma.SortOrder;
    id_suministro?: Prisma.SortOrder;
    tipo_descarga?: Prisma.SortOrder;
    estado_caja?: Prisma.SortOrder;
    lat_conexion?: Prisma.SortOrder;
    lon_conexion?: Prisma.SortOrder;
    uso_reciente?: Prisma.SortOrder;
    fecha_inspeccion?: Prisma.SortOrder;
};
export type conexion_desagueMinOrderByAggregateInput = {
    id_conexion_desague?: Prisma.SortOrder;
    id_suministro?: Prisma.SortOrder;
    tipo_descarga?: Prisma.SortOrder;
    estado_caja?: Prisma.SortOrder;
    lat_conexion?: Prisma.SortOrder;
    lon_conexion?: Prisma.SortOrder;
    uso_reciente?: Prisma.SortOrder;
    fecha_inspeccion?: Prisma.SortOrder;
};
export type conexion_desagueSumOrderByAggregateInput = {
    id_conexion_desague?: Prisma.SortOrder;
    id_suministro?: Prisma.SortOrder;
    lat_conexion?: Prisma.SortOrder;
    lon_conexion?: Prisma.SortOrder;
};
export type conexion_desagueCreateNestedManyWithoutSuministroInput = {
    create?: Prisma.XOR<Prisma.conexion_desagueCreateWithoutSuministroInput, Prisma.conexion_desagueUncheckedCreateWithoutSuministroInput> | Prisma.conexion_desagueCreateWithoutSuministroInput[] | Prisma.conexion_desagueUncheckedCreateWithoutSuministroInput[];
    connectOrCreate?: Prisma.conexion_desagueCreateOrConnectWithoutSuministroInput | Prisma.conexion_desagueCreateOrConnectWithoutSuministroInput[];
    createMany?: Prisma.conexion_desagueCreateManySuministroInputEnvelope;
    connect?: Prisma.conexion_desagueWhereUniqueInput | Prisma.conexion_desagueWhereUniqueInput[];
};
export type conexion_desagueUncheckedCreateNestedManyWithoutSuministroInput = {
    create?: Prisma.XOR<Prisma.conexion_desagueCreateWithoutSuministroInput, Prisma.conexion_desagueUncheckedCreateWithoutSuministroInput> | Prisma.conexion_desagueCreateWithoutSuministroInput[] | Prisma.conexion_desagueUncheckedCreateWithoutSuministroInput[];
    connectOrCreate?: Prisma.conexion_desagueCreateOrConnectWithoutSuministroInput | Prisma.conexion_desagueCreateOrConnectWithoutSuministroInput[];
    createMany?: Prisma.conexion_desagueCreateManySuministroInputEnvelope;
    connect?: Prisma.conexion_desagueWhereUniqueInput | Prisma.conexion_desagueWhereUniqueInput[];
};
export type conexion_desagueUpdateManyWithoutSuministroNestedInput = {
    create?: Prisma.XOR<Prisma.conexion_desagueCreateWithoutSuministroInput, Prisma.conexion_desagueUncheckedCreateWithoutSuministroInput> | Prisma.conexion_desagueCreateWithoutSuministroInput[] | Prisma.conexion_desagueUncheckedCreateWithoutSuministroInput[];
    connectOrCreate?: Prisma.conexion_desagueCreateOrConnectWithoutSuministroInput | Prisma.conexion_desagueCreateOrConnectWithoutSuministroInput[];
    upsert?: Prisma.conexion_desagueUpsertWithWhereUniqueWithoutSuministroInput | Prisma.conexion_desagueUpsertWithWhereUniqueWithoutSuministroInput[];
    createMany?: Prisma.conexion_desagueCreateManySuministroInputEnvelope;
    set?: Prisma.conexion_desagueWhereUniqueInput | Prisma.conexion_desagueWhereUniqueInput[];
    disconnect?: Prisma.conexion_desagueWhereUniqueInput | Prisma.conexion_desagueWhereUniqueInput[];
    delete?: Prisma.conexion_desagueWhereUniqueInput | Prisma.conexion_desagueWhereUniqueInput[];
    connect?: Prisma.conexion_desagueWhereUniqueInput | Prisma.conexion_desagueWhereUniqueInput[];
    update?: Prisma.conexion_desagueUpdateWithWhereUniqueWithoutSuministroInput | Prisma.conexion_desagueUpdateWithWhereUniqueWithoutSuministroInput[];
    updateMany?: Prisma.conexion_desagueUpdateManyWithWhereWithoutSuministroInput | Prisma.conexion_desagueUpdateManyWithWhereWithoutSuministroInput[];
    deleteMany?: Prisma.conexion_desagueScalarWhereInput | Prisma.conexion_desagueScalarWhereInput[];
};
export type conexion_desagueUncheckedUpdateManyWithoutSuministroNestedInput = {
    create?: Prisma.XOR<Prisma.conexion_desagueCreateWithoutSuministroInput, Prisma.conexion_desagueUncheckedCreateWithoutSuministroInput> | Prisma.conexion_desagueCreateWithoutSuministroInput[] | Prisma.conexion_desagueUncheckedCreateWithoutSuministroInput[];
    connectOrCreate?: Prisma.conexion_desagueCreateOrConnectWithoutSuministroInput | Prisma.conexion_desagueCreateOrConnectWithoutSuministroInput[];
    upsert?: Prisma.conexion_desagueUpsertWithWhereUniqueWithoutSuministroInput | Prisma.conexion_desagueUpsertWithWhereUniqueWithoutSuministroInput[];
    createMany?: Prisma.conexion_desagueCreateManySuministroInputEnvelope;
    set?: Prisma.conexion_desagueWhereUniqueInput | Prisma.conexion_desagueWhereUniqueInput[];
    disconnect?: Prisma.conexion_desagueWhereUniqueInput | Prisma.conexion_desagueWhereUniqueInput[];
    delete?: Prisma.conexion_desagueWhereUniqueInput | Prisma.conexion_desagueWhereUniqueInput[];
    connect?: Prisma.conexion_desagueWhereUniqueInput | Prisma.conexion_desagueWhereUniqueInput[];
    update?: Prisma.conexion_desagueUpdateWithWhereUniqueWithoutSuministroInput | Prisma.conexion_desagueUpdateWithWhereUniqueWithoutSuministroInput[];
    updateMany?: Prisma.conexion_desagueUpdateManyWithWhereWithoutSuministroInput | Prisma.conexion_desagueUpdateManyWithWhereWithoutSuministroInput[];
    deleteMany?: Prisma.conexion_desagueScalarWhereInput | Prisma.conexion_desagueScalarWhereInput[];
};
export type NullableBoolFieldUpdateOperationsInput = {
    set?: boolean | null;
};
export type conexion_desagueCreateWithoutSuministroInput = {
    tipo_descarga?: string | null;
    estado_caja?: string | null;
    lat_conexion?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    lon_conexion?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    uso_reciente?: boolean | null;
    fecha_inspeccion?: Date | string | null;
};
export type conexion_desagueUncheckedCreateWithoutSuministroInput = {
    id_conexion_desague?: number;
    tipo_descarga?: string | null;
    estado_caja?: string | null;
    lat_conexion?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    lon_conexion?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    uso_reciente?: boolean | null;
    fecha_inspeccion?: Date | string | null;
};
export type conexion_desagueCreateOrConnectWithoutSuministroInput = {
    where: Prisma.conexion_desagueWhereUniqueInput;
    create: Prisma.XOR<Prisma.conexion_desagueCreateWithoutSuministroInput, Prisma.conexion_desagueUncheckedCreateWithoutSuministroInput>;
};
export type conexion_desagueCreateManySuministroInputEnvelope = {
    data: Prisma.conexion_desagueCreateManySuministroInput | Prisma.conexion_desagueCreateManySuministroInput[];
    skipDuplicates?: boolean;
};
export type conexion_desagueUpsertWithWhereUniqueWithoutSuministroInput = {
    where: Prisma.conexion_desagueWhereUniqueInput;
    update: Prisma.XOR<Prisma.conexion_desagueUpdateWithoutSuministroInput, Prisma.conexion_desagueUncheckedUpdateWithoutSuministroInput>;
    create: Prisma.XOR<Prisma.conexion_desagueCreateWithoutSuministroInput, Prisma.conexion_desagueUncheckedCreateWithoutSuministroInput>;
};
export type conexion_desagueUpdateWithWhereUniqueWithoutSuministroInput = {
    where: Prisma.conexion_desagueWhereUniqueInput;
    data: Prisma.XOR<Prisma.conexion_desagueUpdateWithoutSuministroInput, Prisma.conexion_desagueUncheckedUpdateWithoutSuministroInput>;
};
export type conexion_desagueUpdateManyWithWhereWithoutSuministroInput = {
    where: Prisma.conexion_desagueScalarWhereInput;
    data: Prisma.XOR<Prisma.conexion_desagueUpdateManyMutationInput, Prisma.conexion_desagueUncheckedUpdateManyWithoutSuministroInput>;
};
export type conexion_desagueScalarWhereInput = {
    AND?: Prisma.conexion_desagueScalarWhereInput | Prisma.conexion_desagueScalarWhereInput[];
    OR?: Prisma.conexion_desagueScalarWhereInput[];
    NOT?: Prisma.conexion_desagueScalarWhereInput | Prisma.conexion_desagueScalarWhereInput[];
    id_conexion_desague?: Prisma.IntFilter<"conexion_desague"> | number;
    id_suministro?: Prisma.IntNullableFilter<"conexion_desague"> | number | null;
    tipo_descarga?: Prisma.StringNullableFilter<"conexion_desague"> | string | null;
    estado_caja?: Prisma.StringNullableFilter<"conexion_desague"> | string | null;
    lat_conexion?: Prisma.DecimalNullableFilter<"conexion_desague"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    lon_conexion?: Prisma.DecimalNullableFilter<"conexion_desague"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    uso_reciente?: Prisma.BoolNullableFilter<"conexion_desague"> | boolean | null;
    fecha_inspeccion?: Prisma.DateTimeNullableFilter<"conexion_desague"> | Date | string | null;
};
export type conexion_desagueCreateManySuministroInput = {
    id_conexion_desague?: number;
    tipo_descarga?: string | null;
    estado_caja?: string | null;
    lat_conexion?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    lon_conexion?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    uso_reciente?: boolean | null;
    fecha_inspeccion?: Date | string | null;
};
export type conexion_desagueUpdateWithoutSuministroInput = {
    tipo_descarga?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado_caja?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lat_conexion?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    lon_conexion?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    uso_reciente?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    fecha_inspeccion?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type conexion_desagueUncheckedUpdateWithoutSuministroInput = {
    id_conexion_desague?: Prisma.IntFieldUpdateOperationsInput | number;
    tipo_descarga?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado_caja?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lat_conexion?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    lon_conexion?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    uso_reciente?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    fecha_inspeccion?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type conexion_desagueUncheckedUpdateManyWithoutSuministroInput = {
    id_conexion_desague?: Prisma.IntFieldUpdateOperationsInput | number;
    tipo_descarga?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado_caja?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    lat_conexion?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    lon_conexion?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    uso_reciente?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    fecha_inspeccion?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type conexion_desagueSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id_conexion_desague?: boolean;
    id_suministro?: boolean;
    tipo_descarga?: boolean;
    estado_caja?: boolean;
    lat_conexion?: boolean;
    lon_conexion?: boolean;
    uso_reciente?: boolean;
    fecha_inspeccion?: boolean;
    suministro?: boolean | Prisma.conexion_desague$suministroArgs<ExtArgs>;
}, ExtArgs["result"]["conexion_desague"]>;
export type conexion_desagueSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id_conexion_desague?: boolean;
    id_suministro?: boolean;
    tipo_descarga?: boolean;
    estado_caja?: boolean;
    lat_conexion?: boolean;
    lon_conexion?: boolean;
    uso_reciente?: boolean;
    fecha_inspeccion?: boolean;
    suministro?: boolean | Prisma.conexion_desague$suministroArgs<ExtArgs>;
}, ExtArgs["result"]["conexion_desague"]>;
export type conexion_desagueSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id_conexion_desague?: boolean;
    id_suministro?: boolean;
    tipo_descarga?: boolean;
    estado_caja?: boolean;
    lat_conexion?: boolean;
    lon_conexion?: boolean;
    uso_reciente?: boolean;
    fecha_inspeccion?: boolean;
    suministro?: boolean | Prisma.conexion_desague$suministroArgs<ExtArgs>;
}, ExtArgs["result"]["conexion_desague"]>;
export type conexion_desagueSelectScalar = {
    id_conexion_desague?: boolean;
    id_suministro?: boolean;
    tipo_descarga?: boolean;
    estado_caja?: boolean;
    lat_conexion?: boolean;
    lon_conexion?: boolean;
    uso_reciente?: boolean;
    fecha_inspeccion?: boolean;
};
export type conexion_desagueOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id_conexion_desague" | "id_suministro" | "tipo_descarga" | "estado_caja" | "lat_conexion" | "lon_conexion" | "uso_reciente" | "fecha_inspeccion", ExtArgs["result"]["conexion_desague"]>;
export type conexion_desagueInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    suministro?: boolean | Prisma.conexion_desague$suministroArgs<ExtArgs>;
};
export type conexion_desagueIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    suministro?: boolean | Prisma.conexion_desague$suministroArgs<ExtArgs>;
};
export type conexion_desagueIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    suministro?: boolean | Prisma.conexion_desague$suministroArgs<ExtArgs>;
};
export type $conexion_desaguePayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "conexion_desague";
    objects: {
        suministro: Prisma.$suministroPayload<ExtArgs> | null;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id_conexion_desague: number;
        id_suministro: number | null;
        tipo_descarga: string | null;
        estado_caja: string | null;
        lat_conexion: runtime.Decimal | null;
        lon_conexion: runtime.Decimal | null;
        uso_reciente: boolean | null;
        fecha_inspeccion: Date | null;
    }, ExtArgs["result"]["conexion_desague"]>;
    composites: {};
};
export type conexion_desagueGetPayload<S extends boolean | null | undefined | conexion_desagueDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$conexion_desaguePayload, S>;
export type conexion_desagueCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<conexion_desagueFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: Conexion_desagueCountAggregateInputType | true;
};
export interface conexion_desagueDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['conexion_desague'];
        meta: {
            name: 'conexion_desague';
        };
    };
    /**
     * Find zero or one Conexion_desague that matches the filter.
     * @param {conexion_desagueFindUniqueArgs} args - Arguments to find a Conexion_desague
     * @example
     * // Get one Conexion_desague
     * const conexion_desague = await prisma.conexion_desague.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends conexion_desagueFindUniqueArgs>(args: Prisma.SelectSubset<T, conexion_desagueFindUniqueArgs<ExtArgs>>): Prisma.Prisma__conexion_desagueClient<runtime.Types.Result.GetResult<Prisma.$conexion_desaguePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one Conexion_desague that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {conexion_desagueFindUniqueOrThrowArgs} args - Arguments to find a Conexion_desague
     * @example
     * // Get one Conexion_desague
     * const conexion_desague = await prisma.conexion_desague.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends conexion_desagueFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, conexion_desagueFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__conexion_desagueClient<runtime.Types.Result.GetResult<Prisma.$conexion_desaguePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Conexion_desague that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {conexion_desagueFindFirstArgs} args - Arguments to find a Conexion_desague
     * @example
     * // Get one Conexion_desague
     * const conexion_desague = await prisma.conexion_desague.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends conexion_desagueFindFirstArgs>(args?: Prisma.SelectSubset<T, conexion_desagueFindFirstArgs<ExtArgs>>): Prisma.Prisma__conexion_desagueClient<runtime.Types.Result.GetResult<Prisma.$conexion_desaguePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Conexion_desague that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {conexion_desagueFindFirstOrThrowArgs} args - Arguments to find a Conexion_desague
     * @example
     * // Get one Conexion_desague
     * const conexion_desague = await prisma.conexion_desague.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends conexion_desagueFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, conexion_desagueFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__conexion_desagueClient<runtime.Types.Result.GetResult<Prisma.$conexion_desaguePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more Conexion_desagues that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {conexion_desagueFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Conexion_desagues
     * const conexion_desagues = await prisma.conexion_desague.findMany()
     *
     * // Get first 10 Conexion_desagues
     * const conexion_desagues = await prisma.conexion_desague.findMany({ take: 10 })
     *
     * // Only select the `id_conexion_desague`
     * const conexion_desagueWithId_conexion_desagueOnly = await prisma.conexion_desague.findMany({ select: { id_conexion_desague: true } })
     *
     */
    findMany<T extends conexion_desagueFindManyArgs>(args?: Prisma.SelectSubset<T, conexion_desagueFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$conexion_desaguePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a Conexion_desague.
     * @param {conexion_desagueCreateArgs} args - Arguments to create a Conexion_desague.
     * @example
     * // Create one Conexion_desague
     * const Conexion_desague = await prisma.conexion_desague.create({
     *   data: {
     *     // ... data to create a Conexion_desague
     *   }
     * })
     *
     */
    create<T extends conexion_desagueCreateArgs>(args: Prisma.SelectSubset<T, conexion_desagueCreateArgs<ExtArgs>>): Prisma.Prisma__conexion_desagueClient<runtime.Types.Result.GetResult<Prisma.$conexion_desaguePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many Conexion_desagues.
     * @param {conexion_desagueCreateManyArgs} args - Arguments to create many Conexion_desagues.
     * @example
     * // Create many Conexion_desagues
     * const conexion_desague = await prisma.conexion_desague.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends conexion_desagueCreateManyArgs>(args?: Prisma.SelectSubset<T, conexion_desagueCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create many Conexion_desagues and returns the data saved in the database.
     * @param {conexion_desagueCreateManyAndReturnArgs} args - Arguments to create many Conexion_desagues.
     * @example
     * // Create many Conexion_desagues
     * const conexion_desague = await prisma.conexion_desague.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many Conexion_desagues and only return the `id_conexion_desague`
     * const conexion_desagueWithId_conexion_desagueOnly = await prisma.conexion_desague.createManyAndReturn({
     *   select: { id_conexion_desague: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends conexion_desagueCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, conexion_desagueCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$conexion_desaguePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    /**
     * Delete a Conexion_desague.
     * @param {conexion_desagueDeleteArgs} args - Arguments to delete one Conexion_desague.
     * @example
     * // Delete one Conexion_desague
     * const Conexion_desague = await prisma.conexion_desague.delete({
     *   where: {
     *     // ... filter to delete one Conexion_desague
     *   }
     * })
     *
     */
    delete<T extends conexion_desagueDeleteArgs>(args: Prisma.SelectSubset<T, conexion_desagueDeleteArgs<ExtArgs>>): Prisma.Prisma__conexion_desagueClient<runtime.Types.Result.GetResult<Prisma.$conexion_desaguePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one Conexion_desague.
     * @param {conexion_desagueUpdateArgs} args - Arguments to update one Conexion_desague.
     * @example
     * // Update one Conexion_desague
     * const conexion_desague = await prisma.conexion_desague.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends conexion_desagueUpdateArgs>(args: Prisma.SelectSubset<T, conexion_desagueUpdateArgs<ExtArgs>>): Prisma.Prisma__conexion_desagueClient<runtime.Types.Result.GetResult<Prisma.$conexion_desaguePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more Conexion_desagues.
     * @param {conexion_desagueDeleteManyArgs} args - Arguments to filter Conexion_desagues to delete.
     * @example
     * // Delete a few Conexion_desagues
     * const { count } = await prisma.conexion_desague.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends conexion_desagueDeleteManyArgs>(args?: Prisma.SelectSubset<T, conexion_desagueDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Conexion_desagues.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {conexion_desagueUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Conexion_desagues
     * const conexion_desague = await prisma.conexion_desague.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends conexion_desagueUpdateManyArgs>(args: Prisma.SelectSubset<T, conexion_desagueUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Conexion_desagues and returns the data updated in the database.
     * @param {conexion_desagueUpdateManyAndReturnArgs} args - Arguments to update many Conexion_desagues.
     * @example
     * // Update many Conexion_desagues
     * const conexion_desague = await prisma.conexion_desague.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more Conexion_desagues and only return the `id_conexion_desague`
     * const conexion_desagueWithId_conexion_desagueOnly = await prisma.conexion_desague.updateManyAndReturn({
     *   select: { id_conexion_desague: true },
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
    updateManyAndReturn<T extends conexion_desagueUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, conexion_desagueUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$conexion_desaguePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    /**
     * Create or update one Conexion_desague.
     * @param {conexion_desagueUpsertArgs} args - Arguments to update or create a Conexion_desague.
     * @example
     * // Update or create a Conexion_desague
     * const conexion_desague = await prisma.conexion_desague.upsert({
     *   create: {
     *     // ... data to create a Conexion_desague
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Conexion_desague we want to update
     *   }
     * })
     */
    upsert<T extends conexion_desagueUpsertArgs>(args: Prisma.SelectSubset<T, conexion_desagueUpsertArgs<ExtArgs>>): Prisma.Prisma__conexion_desagueClient<runtime.Types.Result.GetResult<Prisma.$conexion_desaguePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of Conexion_desagues.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {conexion_desagueCountArgs} args - Arguments to filter Conexion_desagues to count.
     * @example
     * // Count the number of Conexion_desagues
     * const count = await prisma.conexion_desague.count({
     *   where: {
     *     // ... the filter for the Conexion_desagues we want to count
     *   }
     * })
    **/
    count<T extends conexion_desagueCountArgs>(args?: Prisma.Subset<T, conexion_desagueCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], Conexion_desagueCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a Conexion_desague.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Conexion_desagueAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends Conexion_desagueAggregateArgs>(args: Prisma.Subset<T, Conexion_desagueAggregateArgs>): Prisma.PrismaPromise<GetConexion_desagueAggregateType<T>>;
    /**
     * Group by Conexion_desague.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {conexion_desagueGroupByArgs} args - Group by arguments.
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
    groupBy<T extends conexion_desagueGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: conexion_desagueGroupByArgs['orderBy'];
    } : {
        orderBy?: conexion_desagueGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, conexion_desagueGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetConexion_desagueGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the conexion_desague model
     */
    readonly fields: conexion_desagueFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for conexion_desague.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__conexion_desagueClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    suministro<T extends Prisma.conexion_desague$suministroArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.conexion_desague$suministroArgs<ExtArgs>>): Prisma.Prisma__suministroClient<runtime.Types.Result.GetResult<Prisma.$suministroPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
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
 * Fields of the conexion_desague model
 */
export interface conexion_desagueFieldRefs {
    readonly id_conexion_desague: Prisma.FieldRef<"conexion_desague", 'Int'>;
    readonly id_suministro: Prisma.FieldRef<"conexion_desague", 'Int'>;
    readonly tipo_descarga: Prisma.FieldRef<"conexion_desague", 'String'>;
    readonly estado_caja: Prisma.FieldRef<"conexion_desague", 'String'>;
    readonly lat_conexion: Prisma.FieldRef<"conexion_desague", 'Decimal'>;
    readonly lon_conexion: Prisma.FieldRef<"conexion_desague", 'Decimal'>;
    readonly uso_reciente: Prisma.FieldRef<"conexion_desague", 'Boolean'>;
    readonly fecha_inspeccion: Prisma.FieldRef<"conexion_desague", 'DateTime'>;
}
/**
 * conexion_desague findUnique
 */
export type conexion_desagueFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which conexion_desague to fetch.
     */
    where: Prisma.conexion_desagueWhereUniqueInput;
};
/**
 * conexion_desague findUniqueOrThrow
 */
export type conexion_desagueFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which conexion_desague to fetch.
     */
    where: Prisma.conexion_desagueWhereUniqueInput;
};
/**
 * conexion_desague findFirst
 */
export type conexion_desagueFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which conexion_desague to fetch.
     */
    where?: Prisma.conexion_desagueWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of conexion_desagues to fetch.
     */
    orderBy?: Prisma.conexion_desagueOrderByWithRelationInput | Prisma.conexion_desagueOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for conexion_desagues.
     */
    cursor?: Prisma.conexion_desagueWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` conexion_desagues from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` conexion_desagues.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of conexion_desagues.
     */
    distinct?: Prisma.Conexion_desagueScalarFieldEnum | Prisma.Conexion_desagueScalarFieldEnum[];
};
/**
 * conexion_desague findFirstOrThrow
 */
export type conexion_desagueFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which conexion_desague to fetch.
     */
    where?: Prisma.conexion_desagueWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of conexion_desagues to fetch.
     */
    orderBy?: Prisma.conexion_desagueOrderByWithRelationInput | Prisma.conexion_desagueOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for conexion_desagues.
     */
    cursor?: Prisma.conexion_desagueWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` conexion_desagues from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` conexion_desagues.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of conexion_desagues.
     */
    distinct?: Prisma.Conexion_desagueScalarFieldEnum | Prisma.Conexion_desagueScalarFieldEnum[];
};
/**
 * conexion_desague findMany
 */
export type conexion_desagueFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which conexion_desagues to fetch.
     */
    where?: Prisma.conexion_desagueWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of conexion_desagues to fetch.
     */
    orderBy?: Prisma.conexion_desagueOrderByWithRelationInput | Prisma.conexion_desagueOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing conexion_desagues.
     */
    cursor?: Prisma.conexion_desagueWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` conexion_desagues from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` conexion_desagues.
     */
    skip?: number;
    distinct?: Prisma.Conexion_desagueScalarFieldEnum | Prisma.Conexion_desagueScalarFieldEnum[];
};
/**
 * conexion_desague create
 */
export type conexion_desagueCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to create a conexion_desague.
     */
    data?: Prisma.XOR<Prisma.conexion_desagueCreateInput, Prisma.conexion_desagueUncheckedCreateInput>;
};
/**
 * conexion_desague createMany
 */
export type conexion_desagueCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many conexion_desagues.
     */
    data: Prisma.conexion_desagueCreateManyInput | Prisma.conexion_desagueCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * conexion_desague createManyAndReturn
 */
export type conexion_desagueCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the conexion_desague
     */
    select?: Prisma.conexion_desagueSelectCreateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the conexion_desague
     */
    omit?: Prisma.conexion_desagueOmit<ExtArgs> | null;
    /**
     * The data used to create many conexion_desagues.
     */
    data: Prisma.conexion_desagueCreateManyInput | Prisma.conexion_desagueCreateManyInput[];
    skipDuplicates?: boolean;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.conexion_desagueIncludeCreateManyAndReturn<ExtArgs> | null;
};
/**
 * conexion_desague update
 */
export type conexion_desagueUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to update a conexion_desague.
     */
    data: Prisma.XOR<Prisma.conexion_desagueUpdateInput, Prisma.conexion_desagueUncheckedUpdateInput>;
    /**
     * Choose, which conexion_desague to update.
     */
    where: Prisma.conexion_desagueWhereUniqueInput;
};
/**
 * conexion_desague updateMany
 */
export type conexion_desagueUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update conexion_desagues.
     */
    data: Prisma.XOR<Prisma.conexion_desagueUpdateManyMutationInput, Prisma.conexion_desagueUncheckedUpdateManyInput>;
    /**
     * Filter which conexion_desagues to update
     */
    where?: Prisma.conexion_desagueWhereInput;
    /**
     * Limit how many conexion_desagues to update.
     */
    limit?: number;
};
/**
 * conexion_desague updateManyAndReturn
 */
export type conexion_desagueUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the conexion_desague
     */
    select?: Prisma.conexion_desagueSelectUpdateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the conexion_desague
     */
    omit?: Prisma.conexion_desagueOmit<ExtArgs> | null;
    /**
     * The data used to update conexion_desagues.
     */
    data: Prisma.XOR<Prisma.conexion_desagueUpdateManyMutationInput, Prisma.conexion_desagueUncheckedUpdateManyInput>;
    /**
     * Filter which conexion_desagues to update
     */
    where?: Prisma.conexion_desagueWhereInput;
    /**
     * Limit how many conexion_desagues to update.
     */
    limit?: number;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.conexion_desagueIncludeUpdateManyAndReturn<ExtArgs> | null;
};
/**
 * conexion_desague upsert
 */
export type conexion_desagueUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The filter to search for the conexion_desague to update in case it exists.
     */
    where: Prisma.conexion_desagueWhereUniqueInput;
    /**
     * In case the conexion_desague found by the `where` argument doesn't exist, create a new conexion_desague with this data.
     */
    create: Prisma.XOR<Prisma.conexion_desagueCreateInput, Prisma.conexion_desagueUncheckedCreateInput>;
    /**
     * In case the conexion_desague was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.conexion_desagueUpdateInput, Prisma.conexion_desagueUncheckedUpdateInput>;
};
/**
 * conexion_desague delete
 */
export type conexion_desagueDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter which conexion_desague to delete.
     */
    where: Prisma.conexion_desagueWhereUniqueInput;
};
/**
 * conexion_desague deleteMany
 */
export type conexion_desagueDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which conexion_desagues to delete
     */
    where?: Prisma.conexion_desagueWhereInput;
    /**
     * Limit how many conexion_desagues to delete.
     */
    limit?: number;
};
/**
 * conexion_desague.suministro
 */
export type conexion_desague$suministroArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * conexion_desague without action
 */
export type conexion_desagueDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
};
export {};
//# sourceMappingURL=conexion_desague.d.ts.map