import type * as runtime from "@prisma/client/runtime/library";
import type * as Prisma from "../internal/prismaNamespace.js";
/**
 * Model pais
 *
 */
export type paisModel = runtime.Types.Result.DefaultSelection<Prisma.$paisPayload>;
export type AggregatePais = {
    _count: PaisCountAggregateOutputType | null;
    _avg: PaisAvgAggregateOutputType | null;
    _sum: PaisSumAggregateOutputType | null;
    _min: PaisMinAggregateOutputType | null;
    _max: PaisMaxAggregateOutputType | null;
};
export type PaisAvgAggregateOutputType = {
    id_pais: number | null;
};
export type PaisSumAggregateOutputType = {
    id_pais: number | null;
};
export type PaisMinAggregateOutputType = {
    id_pais: number | null;
    codigo_iso: string | null;
    nombre_pais: string | null;
    moneda_oficial: string | null;
    zona_horaria: string | null;
    idioma_principal: string | null;
    estado: string | null;
};
export type PaisMaxAggregateOutputType = {
    id_pais: number | null;
    codigo_iso: string | null;
    nombre_pais: string | null;
    moneda_oficial: string | null;
    zona_horaria: string | null;
    idioma_principal: string | null;
    estado: string | null;
};
export type PaisCountAggregateOutputType = {
    id_pais: number;
    codigo_iso: number;
    nombre_pais: number;
    moneda_oficial: number;
    zona_horaria: number;
    idioma_principal: number;
    estado: number;
    _all: number;
};
export type PaisAvgAggregateInputType = {
    id_pais?: true;
};
export type PaisSumAggregateInputType = {
    id_pais?: true;
};
export type PaisMinAggregateInputType = {
    id_pais?: true;
    codigo_iso?: true;
    nombre_pais?: true;
    moneda_oficial?: true;
    zona_horaria?: true;
    idioma_principal?: true;
    estado?: true;
};
export type PaisMaxAggregateInputType = {
    id_pais?: true;
    codigo_iso?: true;
    nombre_pais?: true;
    moneda_oficial?: true;
    zona_horaria?: true;
    idioma_principal?: true;
    estado?: true;
};
export type PaisCountAggregateInputType = {
    id_pais?: true;
    codigo_iso?: true;
    nombre_pais?: true;
    moneda_oficial?: true;
    zona_horaria?: true;
    idioma_principal?: true;
    estado?: true;
    _all?: true;
};
export type PaisAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which pais to aggregate.
     */
    where?: Prisma.paisWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of pais to fetch.
     */
    orderBy?: Prisma.paisOrderByWithRelationInput | Prisma.paisOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.paisWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` pais from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` pais.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned pais
    **/
    _count?: true | PaisCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
    **/
    _avg?: PaisAvgAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
    **/
    _sum?: PaisSumAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: PaisMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: PaisMaxAggregateInputType;
};
export type GetPaisAggregateType<T extends PaisAggregateArgs> = {
    [P in keyof T & keyof AggregatePais]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregatePais[P]> : Prisma.GetScalarType<T[P], AggregatePais[P]>;
};
export type paisGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.paisWhereInput;
    orderBy?: Prisma.paisOrderByWithAggregationInput | Prisma.paisOrderByWithAggregationInput[];
    by: Prisma.PaisScalarFieldEnum[] | Prisma.PaisScalarFieldEnum;
    having?: Prisma.paisScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: PaisCountAggregateInputType | true;
    _avg?: PaisAvgAggregateInputType;
    _sum?: PaisSumAggregateInputType;
    _min?: PaisMinAggregateInputType;
    _max?: PaisMaxAggregateInputType;
};
export type PaisGroupByOutputType = {
    id_pais: number;
    codigo_iso: string;
    nombre_pais: string;
    moneda_oficial: string | null;
    zona_horaria: string | null;
    idioma_principal: string | null;
    estado: string | null;
    _count: PaisCountAggregateOutputType | null;
    _avg: PaisAvgAggregateOutputType | null;
    _sum: PaisSumAggregateOutputType | null;
    _min: PaisMinAggregateOutputType | null;
    _max: PaisMaxAggregateOutputType | null;
};
type GetPaisGroupByPayload<T extends paisGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<PaisGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof PaisGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], PaisGroupByOutputType[P]> : Prisma.GetScalarType<T[P], PaisGroupByOutputType[P]>;
}>>;
export type paisWhereInput = {
    AND?: Prisma.paisWhereInput | Prisma.paisWhereInput[];
    OR?: Prisma.paisWhereInput[];
    NOT?: Prisma.paisWhereInput | Prisma.paisWhereInput[];
    id_pais?: Prisma.IntFilter<"pais"> | number;
    codigo_iso?: Prisma.StringFilter<"pais"> | string;
    nombre_pais?: Prisma.StringFilter<"pais"> | string;
    moneda_oficial?: Prisma.StringNullableFilter<"pais"> | string | null;
    zona_horaria?: Prisma.StringNullableFilter<"pais"> | string | null;
    idioma_principal?: Prisma.StringNullableFilter<"pais"> | string | null;
    estado?: Prisma.StringNullableFilter<"pais"> | string | null;
    regiones?: Prisma.RegionListRelationFilter;
    eps?: Prisma.EpsListRelationFilter;
    rutas?: Prisma.RutaListRelationFilter;
    suministros?: Prisma.SuministroListRelationFilter;
    ordenTrabajos?: Prisma.Orden_trabajoListRelationFilter;
    indicadors?: Prisma.IndicadorListRelationFilter;
};
export type paisOrderByWithRelationInput = {
    id_pais?: Prisma.SortOrder;
    codigo_iso?: Prisma.SortOrder;
    nombre_pais?: Prisma.SortOrder;
    moneda_oficial?: Prisma.SortOrderInput | Prisma.SortOrder;
    zona_horaria?: Prisma.SortOrderInput | Prisma.SortOrder;
    idioma_principal?: Prisma.SortOrderInput | Prisma.SortOrder;
    estado?: Prisma.SortOrderInput | Prisma.SortOrder;
    regiones?: Prisma.regionOrderByRelationAggregateInput;
    eps?: Prisma.epsOrderByRelationAggregateInput;
    rutas?: Prisma.rutaOrderByRelationAggregateInput;
    suministros?: Prisma.suministroOrderByRelationAggregateInput;
    ordenTrabajos?: Prisma.orden_trabajoOrderByRelationAggregateInput;
    indicadors?: Prisma.indicadorOrderByRelationAggregateInput;
};
export type paisWhereUniqueInput = Prisma.AtLeast<{
    id_pais?: number;
    AND?: Prisma.paisWhereInput | Prisma.paisWhereInput[];
    OR?: Prisma.paisWhereInput[];
    NOT?: Prisma.paisWhereInput | Prisma.paisWhereInput[];
    codigo_iso?: Prisma.StringFilter<"pais"> | string;
    nombre_pais?: Prisma.StringFilter<"pais"> | string;
    moneda_oficial?: Prisma.StringNullableFilter<"pais"> | string | null;
    zona_horaria?: Prisma.StringNullableFilter<"pais"> | string | null;
    idioma_principal?: Prisma.StringNullableFilter<"pais"> | string | null;
    estado?: Prisma.StringNullableFilter<"pais"> | string | null;
    regiones?: Prisma.RegionListRelationFilter;
    eps?: Prisma.EpsListRelationFilter;
    rutas?: Prisma.RutaListRelationFilter;
    suministros?: Prisma.SuministroListRelationFilter;
    ordenTrabajos?: Prisma.Orden_trabajoListRelationFilter;
    indicadors?: Prisma.IndicadorListRelationFilter;
}, "id_pais">;
export type paisOrderByWithAggregationInput = {
    id_pais?: Prisma.SortOrder;
    codigo_iso?: Prisma.SortOrder;
    nombre_pais?: Prisma.SortOrder;
    moneda_oficial?: Prisma.SortOrderInput | Prisma.SortOrder;
    zona_horaria?: Prisma.SortOrderInput | Prisma.SortOrder;
    idioma_principal?: Prisma.SortOrderInput | Prisma.SortOrder;
    estado?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.paisCountOrderByAggregateInput;
    _avg?: Prisma.paisAvgOrderByAggregateInput;
    _max?: Prisma.paisMaxOrderByAggregateInput;
    _min?: Prisma.paisMinOrderByAggregateInput;
    _sum?: Prisma.paisSumOrderByAggregateInput;
};
export type paisScalarWhereWithAggregatesInput = {
    AND?: Prisma.paisScalarWhereWithAggregatesInput | Prisma.paisScalarWhereWithAggregatesInput[];
    OR?: Prisma.paisScalarWhereWithAggregatesInput[];
    NOT?: Prisma.paisScalarWhereWithAggregatesInput | Prisma.paisScalarWhereWithAggregatesInput[];
    id_pais?: Prisma.IntWithAggregatesFilter<"pais"> | number;
    codigo_iso?: Prisma.StringWithAggregatesFilter<"pais"> | string;
    nombre_pais?: Prisma.StringWithAggregatesFilter<"pais"> | string;
    moneda_oficial?: Prisma.StringNullableWithAggregatesFilter<"pais"> | string | null;
    zona_horaria?: Prisma.StringNullableWithAggregatesFilter<"pais"> | string | null;
    idioma_principal?: Prisma.StringNullableWithAggregatesFilter<"pais"> | string | null;
    estado?: Prisma.StringNullableWithAggregatesFilter<"pais"> | string | null;
};
export type paisCreateInput = {
    codigo_iso: string;
    nombre_pais: string;
    moneda_oficial?: string | null;
    zona_horaria?: string | null;
    idioma_principal?: string | null;
    estado?: string | null;
    regiones?: Prisma.regionCreateNestedManyWithoutPaisInput;
    eps?: Prisma.epsCreateNestedManyWithoutPaisInput;
    rutas?: Prisma.rutaCreateNestedManyWithoutPaisInput;
    suministros?: Prisma.suministroCreateNestedManyWithoutPaisInput;
    ordenTrabajos?: Prisma.orden_trabajoCreateNestedManyWithoutPaisInput;
    indicadors?: Prisma.indicadorCreateNestedManyWithoutPaisInput;
};
export type paisUncheckedCreateInput = {
    id_pais?: number;
    codigo_iso: string;
    nombre_pais: string;
    moneda_oficial?: string | null;
    zona_horaria?: string | null;
    idioma_principal?: string | null;
    estado?: string | null;
    regiones?: Prisma.regionUncheckedCreateNestedManyWithoutPaisInput;
    eps?: Prisma.epsUncheckedCreateNestedManyWithoutPaisInput;
    rutas?: Prisma.rutaUncheckedCreateNestedManyWithoutPaisInput;
    suministros?: Prisma.suministroUncheckedCreateNestedManyWithoutPaisInput;
    ordenTrabajos?: Prisma.orden_trabajoUncheckedCreateNestedManyWithoutPaisInput;
    indicadors?: Prisma.indicadorUncheckedCreateNestedManyWithoutPaisInput;
};
export type paisUpdateInput = {
    codigo_iso?: Prisma.StringFieldUpdateOperationsInput | string;
    nombre_pais?: Prisma.StringFieldUpdateOperationsInput | string;
    moneda_oficial?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    zona_horaria?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    idioma_principal?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    regiones?: Prisma.regionUpdateManyWithoutPaisNestedInput;
    eps?: Prisma.epsUpdateManyWithoutPaisNestedInput;
    rutas?: Prisma.rutaUpdateManyWithoutPaisNestedInput;
    suministros?: Prisma.suministroUpdateManyWithoutPaisNestedInput;
    ordenTrabajos?: Prisma.orden_trabajoUpdateManyWithoutPaisNestedInput;
    indicadors?: Prisma.indicadorUpdateManyWithoutPaisNestedInput;
};
export type paisUncheckedUpdateInput = {
    id_pais?: Prisma.IntFieldUpdateOperationsInput | number;
    codigo_iso?: Prisma.StringFieldUpdateOperationsInput | string;
    nombre_pais?: Prisma.StringFieldUpdateOperationsInput | string;
    moneda_oficial?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    zona_horaria?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    idioma_principal?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    regiones?: Prisma.regionUncheckedUpdateManyWithoutPaisNestedInput;
    eps?: Prisma.epsUncheckedUpdateManyWithoutPaisNestedInput;
    rutas?: Prisma.rutaUncheckedUpdateManyWithoutPaisNestedInput;
    suministros?: Prisma.suministroUncheckedUpdateManyWithoutPaisNestedInput;
    ordenTrabajos?: Prisma.orden_trabajoUncheckedUpdateManyWithoutPaisNestedInput;
    indicadors?: Prisma.indicadorUncheckedUpdateManyWithoutPaisNestedInput;
};
export type paisCreateManyInput = {
    id_pais?: number;
    codigo_iso: string;
    nombre_pais: string;
    moneda_oficial?: string | null;
    zona_horaria?: string | null;
    idioma_principal?: string | null;
    estado?: string | null;
};
export type paisUpdateManyMutationInput = {
    codigo_iso?: Prisma.StringFieldUpdateOperationsInput | string;
    nombre_pais?: Prisma.StringFieldUpdateOperationsInput | string;
    moneda_oficial?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    zona_horaria?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    idioma_principal?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type paisUncheckedUpdateManyInput = {
    id_pais?: Prisma.IntFieldUpdateOperationsInput | number;
    codigo_iso?: Prisma.StringFieldUpdateOperationsInput | string;
    nombre_pais?: Prisma.StringFieldUpdateOperationsInput | string;
    moneda_oficial?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    zona_horaria?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    idioma_principal?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type paisCountOrderByAggregateInput = {
    id_pais?: Prisma.SortOrder;
    codigo_iso?: Prisma.SortOrder;
    nombre_pais?: Prisma.SortOrder;
    moneda_oficial?: Prisma.SortOrder;
    zona_horaria?: Prisma.SortOrder;
    idioma_principal?: Prisma.SortOrder;
    estado?: Prisma.SortOrder;
};
export type paisAvgOrderByAggregateInput = {
    id_pais?: Prisma.SortOrder;
};
export type paisMaxOrderByAggregateInput = {
    id_pais?: Prisma.SortOrder;
    codigo_iso?: Prisma.SortOrder;
    nombre_pais?: Prisma.SortOrder;
    moneda_oficial?: Prisma.SortOrder;
    zona_horaria?: Prisma.SortOrder;
    idioma_principal?: Prisma.SortOrder;
    estado?: Prisma.SortOrder;
};
export type paisMinOrderByAggregateInput = {
    id_pais?: Prisma.SortOrder;
    codigo_iso?: Prisma.SortOrder;
    nombre_pais?: Prisma.SortOrder;
    moneda_oficial?: Prisma.SortOrder;
    zona_horaria?: Prisma.SortOrder;
    idioma_principal?: Prisma.SortOrder;
    estado?: Prisma.SortOrder;
};
export type paisSumOrderByAggregateInput = {
    id_pais?: Prisma.SortOrder;
};
export type PaisNullableScalarRelationFilter = {
    is?: Prisma.paisWhereInput | null;
    isNot?: Prisma.paisWhereInput | null;
};
export type StringFieldUpdateOperationsInput = {
    set?: string;
};
export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null;
};
export type IntFieldUpdateOperationsInput = {
    set?: number;
    increment?: number;
    decrement?: number;
    multiply?: number;
    divide?: number;
};
export type paisCreateNestedOneWithoutRegionesInput = {
    create?: Prisma.XOR<Prisma.paisCreateWithoutRegionesInput, Prisma.paisUncheckedCreateWithoutRegionesInput>;
    connectOrCreate?: Prisma.paisCreateOrConnectWithoutRegionesInput;
    connect?: Prisma.paisWhereUniqueInput;
};
export type paisUpdateOneWithoutRegionesNestedInput = {
    create?: Prisma.XOR<Prisma.paisCreateWithoutRegionesInput, Prisma.paisUncheckedCreateWithoutRegionesInput>;
    connectOrCreate?: Prisma.paisCreateOrConnectWithoutRegionesInput;
    upsert?: Prisma.paisUpsertWithoutRegionesInput;
    disconnect?: Prisma.paisWhereInput | boolean;
    delete?: Prisma.paisWhereInput | boolean;
    connect?: Prisma.paisWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.paisUpdateToOneWithWhereWithoutRegionesInput, Prisma.paisUpdateWithoutRegionesInput>, Prisma.paisUncheckedUpdateWithoutRegionesInput>;
};
export type paisCreateNestedOneWithoutEpsInput = {
    create?: Prisma.XOR<Prisma.paisCreateWithoutEpsInput, Prisma.paisUncheckedCreateWithoutEpsInput>;
    connectOrCreate?: Prisma.paisCreateOrConnectWithoutEpsInput;
    connect?: Prisma.paisWhereUniqueInput;
};
export type paisUpdateOneWithoutEpsNestedInput = {
    create?: Prisma.XOR<Prisma.paisCreateWithoutEpsInput, Prisma.paisUncheckedCreateWithoutEpsInput>;
    connectOrCreate?: Prisma.paisCreateOrConnectWithoutEpsInput;
    upsert?: Prisma.paisUpsertWithoutEpsInput;
    disconnect?: Prisma.paisWhereInput | boolean;
    delete?: Prisma.paisWhereInput | boolean;
    connect?: Prisma.paisWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.paisUpdateToOneWithWhereWithoutEpsInput, Prisma.paisUpdateWithoutEpsInput>, Prisma.paisUncheckedUpdateWithoutEpsInput>;
};
export type paisCreateNestedOneWithoutRutasInput = {
    create?: Prisma.XOR<Prisma.paisCreateWithoutRutasInput, Prisma.paisUncheckedCreateWithoutRutasInput>;
    connectOrCreate?: Prisma.paisCreateOrConnectWithoutRutasInput;
    connect?: Prisma.paisWhereUniqueInput;
};
export type paisUpdateOneWithoutRutasNestedInput = {
    create?: Prisma.XOR<Prisma.paisCreateWithoutRutasInput, Prisma.paisUncheckedCreateWithoutRutasInput>;
    connectOrCreate?: Prisma.paisCreateOrConnectWithoutRutasInput;
    upsert?: Prisma.paisUpsertWithoutRutasInput;
    disconnect?: Prisma.paisWhereInput | boolean;
    delete?: Prisma.paisWhereInput | boolean;
    connect?: Prisma.paisWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.paisUpdateToOneWithWhereWithoutRutasInput, Prisma.paisUpdateWithoutRutasInput>, Prisma.paisUncheckedUpdateWithoutRutasInput>;
};
export type paisCreateNestedOneWithoutSuministrosInput = {
    create?: Prisma.XOR<Prisma.paisCreateWithoutSuministrosInput, Prisma.paisUncheckedCreateWithoutSuministrosInput>;
    connectOrCreate?: Prisma.paisCreateOrConnectWithoutSuministrosInput;
    connect?: Prisma.paisWhereUniqueInput;
};
export type paisUpdateOneWithoutSuministrosNestedInput = {
    create?: Prisma.XOR<Prisma.paisCreateWithoutSuministrosInput, Prisma.paisUncheckedCreateWithoutSuministrosInput>;
    connectOrCreate?: Prisma.paisCreateOrConnectWithoutSuministrosInput;
    upsert?: Prisma.paisUpsertWithoutSuministrosInput;
    disconnect?: Prisma.paisWhereInput | boolean;
    delete?: Prisma.paisWhereInput | boolean;
    connect?: Prisma.paisWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.paisUpdateToOneWithWhereWithoutSuministrosInput, Prisma.paisUpdateWithoutSuministrosInput>, Prisma.paisUncheckedUpdateWithoutSuministrosInput>;
};
export type paisCreateNestedOneWithoutOrdenTrabajosInput = {
    create?: Prisma.XOR<Prisma.paisCreateWithoutOrdenTrabajosInput, Prisma.paisUncheckedCreateWithoutOrdenTrabajosInput>;
    connectOrCreate?: Prisma.paisCreateOrConnectWithoutOrdenTrabajosInput;
    connect?: Prisma.paisWhereUniqueInput;
};
export type paisUpdateOneWithoutOrdenTrabajosNestedInput = {
    create?: Prisma.XOR<Prisma.paisCreateWithoutOrdenTrabajosInput, Prisma.paisUncheckedCreateWithoutOrdenTrabajosInput>;
    connectOrCreate?: Prisma.paisCreateOrConnectWithoutOrdenTrabajosInput;
    upsert?: Prisma.paisUpsertWithoutOrdenTrabajosInput;
    disconnect?: Prisma.paisWhereInput | boolean;
    delete?: Prisma.paisWhereInput | boolean;
    connect?: Prisma.paisWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.paisUpdateToOneWithWhereWithoutOrdenTrabajosInput, Prisma.paisUpdateWithoutOrdenTrabajosInput>, Prisma.paisUncheckedUpdateWithoutOrdenTrabajosInput>;
};
export type paisCreateNestedOneWithoutIndicadorsInput = {
    create?: Prisma.XOR<Prisma.paisCreateWithoutIndicadorsInput, Prisma.paisUncheckedCreateWithoutIndicadorsInput>;
    connectOrCreate?: Prisma.paisCreateOrConnectWithoutIndicadorsInput;
    connect?: Prisma.paisWhereUniqueInput;
};
export type paisUpdateOneWithoutIndicadorsNestedInput = {
    create?: Prisma.XOR<Prisma.paisCreateWithoutIndicadorsInput, Prisma.paisUncheckedCreateWithoutIndicadorsInput>;
    connectOrCreate?: Prisma.paisCreateOrConnectWithoutIndicadorsInput;
    upsert?: Prisma.paisUpsertWithoutIndicadorsInput;
    disconnect?: Prisma.paisWhereInput | boolean;
    delete?: Prisma.paisWhereInput | boolean;
    connect?: Prisma.paisWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.paisUpdateToOneWithWhereWithoutIndicadorsInput, Prisma.paisUpdateWithoutIndicadorsInput>, Prisma.paisUncheckedUpdateWithoutIndicadorsInput>;
};
export type paisCreateWithoutRegionesInput = {
    codigo_iso: string;
    nombre_pais: string;
    moneda_oficial?: string | null;
    zona_horaria?: string | null;
    idioma_principal?: string | null;
    estado?: string | null;
    eps?: Prisma.epsCreateNestedManyWithoutPaisInput;
    rutas?: Prisma.rutaCreateNestedManyWithoutPaisInput;
    suministros?: Prisma.suministroCreateNestedManyWithoutPaisInput;
    ordenTrabajos?: Prisma.orden_trabajoCreateNestedManyWithoutPaisInput;
    indicadors?: Prisma.indicadorCreateNestedManyWithoutPaisInput;
};
export type paisUncheckedCreateWithoutRegionesInput = {
    id_pais?: number;
    codigo_iso: string;
    nombre_pais: string;
    moneda_oficial?: string | null;
    zona_horaria?: string | null;
    idioma_principal?: string | null;
    estado?: string | null;
    eps?: Prisma.epsUncheckedCreateNestedManyWithoutPaisInput;
    rutas?: Prisma.rutaUncheckedCreateNestedManyWithoutPaisInput;
    suministros?: Prisma.suministroUncheckedCreateNestedManyWithoutPaisInput;
    ordenTrabajos?: Prisma.orden_trabajoUncheckedCreateNestedManyWithoutPaisInput;
    indicadors?: Prisma.indicadorUncheckedCreateNestedManyWithoutPaisInput;
};
export type paisCreateOrConnectWithoutRegionesInput = {
    where: Prisma.paisWhereUniqueInput;
    create: Prisma.XOR<Prisma.paisCreateWithoutRegionesInput, Prisma.paisUncheckedCreateWithoutRegionesInput>;
};
export type paisUpsertWithoutRegionesInput = {
    update: Prisma.XOR<Prisma.paisUpdateWithoutRegionesInput, Prisma.paisUncheckedUpdateWithoutRegionesInput>;
    create: Prisma.XOR<Prisma.paisCreateWithoutRegionesInput, Prisma.paisUncheckedCreateWithoutRegionesInput>;
    where?: Prisma.paisWhereInput;
};
export type paisUpdateToOneWithWhereWithoutRegionesInput = {
    where?: Prisma.paisWhereInput;
    data: Prisma.XOR<Prisma.paisUpdateWithoutRegionesInput, Prisma.paisUncheckedUpdateWithoutRegionesInput>;
};
export type paisUpdateWithoutRegionesInput = {
    codigo_iso?: Prisma.StringFieldUpdateOperationsInput | string;
    nombre_pais?: Prisma.StringFieldUpdateOperationsInput | string;
    moneda_oficial?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    zona_horaria?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    idioma_principal?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    eps?: Prisma.epsUpdateManyWithoutPaisNestedInput;
    rutas?: Prisma.rutaUpdateManyWithoutPaisNestedInput;
    suministros?: Prisma.suministroUpdateManyWithoutPaisNestedInput;
    ordenTrabajos?: Prisma.orden_trabajoUpdateManyWithoutPaisNestedInput;
    indicadors?: Prisma.indicadorUpdateManyWithoutPaisNestedInput;
};
export type paisUncheckedUpdateWithoutRegionesInput = {
    id_pais?: Prisma.IntFieldUpdateOperationsInput | number;
    codigo_iso?: Prisma.StringFieldUpdateOperationsInput | string;
    nombre_pais?: Prisma.StringFieldUpdateOperationsInput | string;
    moneda_oficial?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    zona_horaria?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    idioma_principal?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    eps?: Prisma.epsUncheckedUpdateManyWithoutPaisNestedInput;
    rutas?: Prisma.rutaUncheckedUpdateManyWithoutPaisNestedInput;
    suministros?: Prisma.suministroUncheckedUpdateManyWithoutPaisNestedInput;
    ordenTrabajos?: Prisma.orden_trabajoUncheckedUpdateManyWithoutPaisNestedInput;
    indicadors?: Prisma.indicadorUncheckedUpdateManyWithoutPaisNestedInput;
};
export type paisCreateWithoutEpsInput = {
    codigo_iso: string;
    nombre_pais: string;
    moneda_oficial?: string | null;
    zona_horaria?: string | null;
    idioma_principal?: string | null;
    estado?: string | null;
    regiones?: Prisma.regionCreateNestedManyWithoutPaisInput;
    rutas?: Prisma.rutaCreateNestedManyWithoutPaisInput;
    suministros?: Prisma.suministroCreateNestedManyWithoutPaisInput;
    ordenTrabajos?: Prisma.orden_trabajoCreateNestedManyWithoutPaisInput;
    indicadors?: Prisma.indicadorCreateNestedManyWithoutPaisInput;
};
export type paisUncheckedCreateWithoutEpsInput = {
    id_pais?: number;
    codigo_iso: string;
    nombre_pais: string;
    moneda_oficial?: string | null;
    zona_horaria?: string | null;
    idioma_principal?: string | null;
    estado?: string | null;
    regiones?: Prisma.regionUncheckedCreateNestedManyWithoutPaisInput;
    rutas?: Prisma.rutaUncheckedCreateNestedManyWithoutPaisInput;
    suministros?: Prisma.suministroUncheckedCreateNestedManyWithoutPaisInput;
    ordenTrabajos?: Prisma.orden_trabajoUncheckedCreateNestedManyWithoutPaisInput;
    indicadors?: Prisma.indicadorUncheckedCreateNestedManyWithoutPaisInput;
};
export type paisCreateOrConnectWithoutEpsInput = {
    where: Prisma.paisWhereUniqueInput;
    create: Prisma.XOR<Prisma.paisCreateWithoutEpsInput, Prisma.paisUncheckedCreateWithoutEpsInput>;
};
export type paisUpsertWithoutEpsInput = {
    update: Prisma.XOR<Prisma.paisUpdateWithoutEpsInput, Prisma.paisUncheckedUpdateWithoutEpsInput>;
    create: Prisma.XOR<Prisma.paisCreateWithoutEpsInput, Prisma.paisUncheckedCreateWithoutEpsInput>;
    where?: Prisma.paisWhereInput;
};
export type paisUpdateToOneWithWhereWithoutEpsInput = {
    where?: Prisma.paisWhereInput;
    data: Prisma.XOR<Prisma.paisUpdateWithoutEpsInput, Prisma.paisUncheckedUpdateWithoutEpsInput>;
};
export type paisUpdateWithoutEpsInput = {
    codigo_iso?: Prisma.StringFieldUpdateOperationsInput | string;
    nombre_pais?: Prisma.StringFieldUpdateOperationsInput | string;
    moneda_oficial?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    zona_horaria?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    idioma_principal?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    regiones?: Prisma.regionUpdateManyWithoutPaisNestedInput;
    rutas?: Prisma.rutaUpdateManyWithoutPaisNestedInput;
    suministros?: Prisma.suministroUpdateManyWithoutPaisNestedInput;
    ordenTrabajos?: Prisma.orden_trabajoUpdateManyWithoutPaisNestedInput;
    indicadors?: Prisma.indicadorUpdateManyWithoutPaisNestedInput;
};
export type paisUncheckedUpdateWithoutEpsInput = {
    id_pais?: Prisma.IntFieldUpdateOperationsInput | number;
    codigo_iso?: Prisma.StringFieldUpdateOperationsInput | string;
    nombre_pais?: Prisma.StringFieldUpdateOperationsInput | string;
    moneda_oficial?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    zona_horaria?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    idioma_principal?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    regiones?: Prisma.regionUncheckedUpdateManyWithoutPaisNestedInput;
    rutas?: Prisma.rutaUncheckedUpdateManyWithoutPaisNestedInput;
    suministros?: Prisma.suministroUncheckedUpdateManyWithoutPaisNestedInput;
    ordenTrabajos?: Prisma.orden_trabajoUncheckedUpdateManyWithoutPaisNestedInput;
    indicadors?: Prisma.indicadorUncheckedUpdateManyWithoutPaisNestedInput;
};
export type paisCreateWithoutRutasInput = {
    codigo_iso: string;
    nombre_pais: string;
    moneda_oficial?: string | null;
    zona_horaria?: string | null;
    idioma_principal?: string | null;
    estado?: string | null;
    regiones?: Prisma.regionCreateNestedManyWithoutPaisInput;
    eps?: Prisma.epsCreateNestedManyWithoutPaisInput;
    suministros?: Prisma.suministroCreateNestedManyWithoutPaisInput;
    ordenTrabajos?: Prisma.orden_trabajoCreateNestedManyWithoutPaisInput;
    indicadors?: Prisma.indicadorCreateNestedManyWithoutPaisInput;
};
export type paisUncheckedCreateWithoutRutasInput = {
    id_pais?: number;
    codigo_iso: string;
    nombre_pais: string;
    moneda_oficial?: string | null;
    zona_horaria?: string | null;
    idioma_principal?: string | null;
    estado?: string | null;
    regiones?: Prisma.regionUncheckedCreateNestedManyWithoutPaisInput;
    eps?: Prisma.epsUncheckedCreateNestedManyWithoutPaisInput;
    suministros?: Prisma.suministroUncheckedCreateNestedManyWithoutPaisInput;
    ordenTrabajos?: Prisma.orden_trabajoUncheckedCreateNestedManyWithoutPaisInput;
    indicadors?: Prisma.indicadorUncheckedCreateNestedManyWithoutPaisInput;
};
export type paisCreateOrConnectWithoutRutasInput = {
    where: Prisma.paisWhereUniqueInput;
    create: Prisma.XOR<Prisma.paisCreateWithoutRutasInput, Prisma.paisUncheckedCreateWithoutRutasInput>;
};
export type paisUpsertWithoutRutasInput = {
    update: Prisma.XOR<Prisma.paisUpdateWithoutRutasInput, Prisma.paisUncheckedUpdateWithoutRutasInput>;
    create: Prisma.XOR<Prisma.paisCreateWithoutRutasInput, Prisma.paisUncheckedCreateWithoutRutasInput>;
    where?: Prisma.paisWhereInput;
};
export type paisUpdateToOneWithWhereWithoutRutasInput = {
    where?: Prisma.paisWhereInput;
    data: Prisma.XOR<Prisma.paisUpdateWithoutRutasInput, Prisma.paisUncheckedUpdateWithoutRutasInput>;
};
export type paisUpdateWithoutRutasInput = {
    codigo_iso?: Prisma.StringFieldUpdateOperationsInput | string;
    nombre_pais?: Prisma.StringFieldUpdateOperationsInput | string;
    moneda_oficial?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    zona_horaria?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    idioma_principal?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    regiones?: Prisma.regionUpdateManyWithoutPaisNestedInput;
    eps?: Prisma.epsUpdateManyWithoutPaisNestedInput;
    suministros?: Prisma.suministroUpdateManyWithoutPaisNestedInput;
    ordenTrabajos?: Prisma.orden_trabajoUpdateManyWithoutPaisNestedInput;
    indicadors?: Prisma.indicadorUpdateManyWithoutPaisNestedInput;
};
export type paisUncheckedUpdateWithoutRutasInput = {
    id_pais?: Prisma.IntFieldUpdateOperationsInput | number;
    codigo_iso?: Prisma.StringFieldUpdateOperationsInput | string;
    nombre_pais?: Prisma.StringFieldUpdateOperationsInput | string;
    moneda_oficial?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    zona_horaria?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    idioma_principal?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    regiones?: Prisma.regionUncheckedUpdateManyWithoutPaisNestedInput;
    eps?: Prisma.epsUncheckedUpdateManyWithoutPaisNestedInput;
    suministros?: Prisma.suministroUncheckedUpdateManyWithoutPaisNestedInput;
    ordenTrabajos?: Prisma.orden_trabajoUncheckedUpdateManyWithoutPaisNestedInput;
    indicadors?: Prisma.indicadorUncheckedUpdateManyWithoutPaisNestedInput;
};
export type paisCreateWithoutSuministrosInput = {
    codigo_iso: string;
    nombre_pais: string;
    moneda_oficial?: string | null;
    zona_horaria?: string | null;
    idioma_principal?: string | null;
    estado?: string | null;
    regiones?: Prisma.regionCreateNestedManyWithoutPaisInput;
    eps?: Prisma.epsCreateNestedManyWithoutPaisInput;
    rutas?: Prisma.rutaCreateNestedManyWithoutPaisInput;
    ordenTrabajos?: Prisma.orden_trabajoCreateNestedManyWithoutPaisInput;
    indicadors?: Prisma.indicadorCreateNestedManyWithoutPaisInput;
};
export type paisUncheckedCreateWithoutSuministrosInput = {
    id_pais?: number;
    codigo_iso: string;
    nombre_pais: string;
    moneda_oficial?: string | null;
    zona_horaria?: string | null;
    idioma_principal?: string | null;
    estado?: string | null;
    regiones?: Prisma.regionUncheckedCreateNestedManyWithoutPaisInput;
    eps?: Prisma.epsUncheckedCreateNestedManyWithoutPaisInput;
    rutas?: Prisma.rutaUncheckedCreateNestedManyWithoutPaisInput;
    ordenTrabajos?: Prisma.orden_trabajoUncheckedCreateNestedManyWithoutPaisInput;
    indicadors?: Prisma.indicadorUncheckedCreateNestedManyWithoutPaisInput;
};
export type paisCreateOrConnectWithoutSuministrosInput = {
    where: Prisma.paisWhereUniqueInput;
    create: Prisma.XOR<Prisma.paisCreateWithoutSuministrosInput, Prisma.paisUncheckedCreateWithoutSuministrosInput>;
};
export type paisUpsertWithoutSuministrosInput = {
    update: Prisma.XOR<Prisma.paisUpdateWithoutSuministrosInput, Prisma.paisUncheckedUpdateWithoutSuministrosInput>;
    create: Prisma.XOR<Prisma.paisCreateWithoutSuministrosInput, Prisma.paisUncheckedCreateWithoutSuministrosInput>;
    where?: Prisma.paisWhereInput;
};
export type paisUpdateToOneWithWhereWithoutSuministrosInput = {
    where?: Prisma.paisWhereInput;
    data: Prisma.XOR<Prisma.paisUpdateWithoutSuministrosInput, Prisma.paisUncheckedUpdateWithoutSuministrosInput>;
};
export type paisUpdateWithoutSuministrosInput = {
    codigo_iso?: Prisma.StringFieldUpdateOperationsInput | string;
    nombre_pais?: Prisma.StringFieldUpdateOperationsInput | string;
    moneda_oficial?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    zona_horaria?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    idioma_principal?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    regiones?: Prisma.regionUpdateManyWithoutPaisNestedInput;
    eps?: Prisma.epsUpdateManyWithoutPaisNestedInput;
    rutas?: Prisma.rutaUpdateManyWithoutPaisNestedInput;
    ordenTrabajos?: Prisma.orden_trabajoUpdateManyWithoutPaisNestedInput;
    indicadors?: Prisma.indicadorUpdateManyWithoutPaisNestedInput;
};
export type paisUncheckedUpdateWithoutSuministrosInput = {
    id_pais?: Prisma.IntFieldUpdateOperationsInput | number;
    codigo_iso?: Prisma.StringFieldUpdateOperationsInput | string;
    nombre_pais?: Prisma.StringFieldUpdateOperationsInput | string;
    moneda_oficial?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    zona_horaria?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    idioma_principal?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    regiones?: Prisma.regionUncheckedUpdateManyWithoutPaisNestedInput;
    eps?: Prisma.epsUncheckedUpdateManyWithoutPaisNestedInput;
    rutas?: Prisma.rutaUncheckedUpdateManyWithoutPaisNestedInput;
    ordenTrabajos?: Prisma.orden_trabajoUncheckedUpdateManyWithoutPaisNestedInput;
    indicadors?: Prisma.indicadorUncheckedUpdateManyWithoutPaisNestedInput;
};
export type paisCreateWithoutOrdenTrabajosInput = {
    codigo_iso: string;
    nombre_pais: string;
    moneda_oficial?: string | null;
    zona_horaria?: string | null;
    idioma_principal?: string | null;
    estado?: string | null;
    regiones?: Prisma.regionCreateNestedManyWithoutPaisInput;
    eps?: Prisma.epsCreateNestedManyWithoutPaisInput;
    rutas?: Prisma.rutaCreateNestedManyWithoutPaisInput;
    suministros?: Prisma.suministroCreateNestedManyWithoutPaisInput;
    indicadors?: Prisma.indicadorCreateNestedManyWithoutPaisInput;
};
export type paisUncheckedCreateWithoutOrdenTrabajosInput = {
    id_pais?: number;
    codigo_iso: string;
    nombre_pais: string;
    moneda_oficial?: string | null;
    zona_horaria?: string | null;
    idioma_principal?: string | null;
    estado?: string | null;
    regiones?: Prisma.regionUncheckedCreateNestedManyWithoutPaisInput;
    eps?: Prisma.epsUncheckedCreateNestedManyWithoutPaisInput;
    rutas?: Prisma.rutaUncheckedCreateNestedManyWithoutPaisInput;
    suministros?: Prisma.suministroUncheckedCreateNestedManyWithoutPaisInput;
    indicadors?: Prisma.indicadorUncheckedCreateNestedManyWithoutPaisInput;
};
export type paisCreateOrConnectWithoutOrdenTrabajosInput = {
    where: Prisma.paisWhereUniqueInput;
    create: Prisma.XOR<Prisma.paisCreateWithoutOrdenTrabajosInput, Prisma.paisUncheckedCreateWithoutOrdenTrabajosInput>;
};
export type paisUpsertWithoutOrdenTrabajosInput = {
    update: Prisma.XOR<Prisma.paisUpdateWithoutOrdenTrabajosInput, Prisma.paisUncheckedUpdateWithoutOrdenTrabajosInput>;
    create: Prisma.XOR<Prisma.paisCreateWithoutOrdenTrabajosInput, Prisma.paisUncheckedCreateWithoutOrdenTrabajosInput>;
    where?: Prisma.paisWhereInput;
};
export type paisUpdateToOneWithWhereWithoutOrdenTrabajosInput = {
    where?: Prisma.paisWhereInput;
    data: Prisma.XOR<Prisma.paisUpdateWithoutOrdenTrabajosInput, Prisma.paisUncheckedUpdateWithoutOrdenTrabajosInput>;
};
export type paisUpdateWithoutOrdenTrabajosInput = {
    codigo_iso?: Prisma.StringFieldUpdateOperationsInput | string;
    nombre_pais?: Prisma.StringFieldUpdateOperationsInput | string;
    moneda_oficial?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    zona_horaria?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    idioma_principal?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    regiones?: Prisma.regionUpdateManyWithoutPaisNestedInput;
    eps?: Prisma.epsUpdateManyWithoutPaisNestedInput;
    rutas?: Prisma.rutaUpdateManyWithoutPaisNestedInput;
    suministros?: Prisma.suministroUpdateManyWithoutPaisNestedInput;
    indicadors?: Prisma.indicadorUpdateManyWithoutPaisNestedInput;
};
export type paisUncheckedUpdateWithoutOrdenTrabajosInput = {
    id_pais?: Prisma.IntFieldUpdateOperationsInput | number;
    codigo_iso?: Prisma.StringFieldUpdateOperationsInput | string;
    nombre_pais?: Prisma.StringFieldUpdateOperationsInput | string;
    moneda_oficial?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    zona_horaria?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    idioma_principal?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    regiones?: Prisma.regionUncheckedUpdateManyWithoutPaisNestedInput;
    eps?: Prisma.epsUncheckedUpdateManyWithoutPaisNestedInput;
    rutas?: Prisma.rutaUncheckedUpdateManyWithoutPaisNestedInput;
    suministros?: Prisma.suministroUncheckedUpdateManyWithoutPaisNestedInput;
    indicadors?: Prisma.indicadorUncheckedUpdateManyWithoutPaisNestedInput;
};
export type paisCreateWithoutIndicadorsInput = {
    codigo_iso: string;
    nombre_pais: string;
    moneda_oficial?: string | null;
    zona_horaria?: string | null;
    idioma_principal?: string | null;
    estado?: string | null;
    regiones?: Prisma.regionCreateNestedManyWithoutPaisInput;
    eps?: Prisma.epsCreateNestedManyWithoutPaisInput;
    rutas?: Prisma.rutaCreateNestedManyWithoutPaisInput;
    suministros?: Prisma.suministroCreateNestedManyWithoutPaisInput;
    ordenTrabajos?: Prisma.orden_trabajoCreateNestedManyWithoutPaisInput;
};
export type paisUncheckedCreateWithoutIndicadorsInput = {
    id_pais?: number;
    codigo_iso: string;
    nombre_pais: string;
    moneda_oficial?: string | null;
    zona_horaria?: string | null;
    idioma_principal?: string | null;
    estado?: string | null;
    regiones?: Prisma.regionUncheckedCreateNestedManyWithoutPaisInput;
    eps?: Prisma.epsUncheckedCreateNestedManyWithoutPaisInput;
    rutas?: Prisma.rutaUncheckedCreateNestedManyWithoutPaisInput;
    suministros?: Prisma.suministroUncheckedCreateNestedManyWithoutPaisInput;
    ordenTrabajos?: Prisma.orden_trabajoUncheckedCreateNestedManyWithoutPaisInput;
};
export type paisCreateOrConnectWithoutIndicadorsInput = {
    where: Prisma.paisWhereUniqueInput;
    create: Prisma.XOR<Prisma.paisCreateWithoutIndicadorsInput, Prisma.paisUncheckedCreateWithoutIndicadorsInput>;
};
export type paisUpsertWithoutIndicadorsInput = {
    update: Prisma.XOR<Prisma.paisUpdateWithoutIndicadorsInput, Prisma.paisUncheckedUpdateWithoutIndicadorsInput>;
    create: Prisma.XOR<Prisma.paisCreateWithoutIndicadorsInput, Prisma.paisUncheckedCreateWithoutIndicadorsInput>;
    where?: Prisma.paisWhereInput;
};
export type paisUpdateToOneWithWhereWithoutIndicadorsInput = {
    where?: Prisma.paisWhereInput;
    data: Prisma.XOR<Prisma.paisUpdateWithoutIndicadorsInput, Prisma.paisUncheckedUpdateWithoutIndicadorsInput>;
};
export type paisUpdateWithoutIndicadorsInput = {
    codigo_iso?: Prisma.StringFieldUpdateOperationsInput | string;
    nombre_pais?: Prisma.StringFieldUpdateOperationsInput | string;
    moneda_oficial?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    zona_horaria?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    idioma_principal?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    regiones?: Prisma.regionUpdateManyWithoutPaisNestedInput;
    eps?: Prisma.epsUpdateManyWithoutPaisNestedInput;
    rutas?: Prisma.rutaUpdateManyWithoutPaisNestedInput;
    suministros?: Prisma.suministroUpdateManyWithoutPaisNestedInput;
    ordenTrabajos?: Prisma.orden_trabajoUpdateManyWithoutPaisNestedInput;
};
export type paisUncheckedUpdateWithoutIndicadorsInput = {
    id_pais?: Prisma.IntFieldUpdateOperationsInput | number;
    codigo_iso?: Prisma.StringFieldUpdateOperationsInput | string;
    nombre_pais?: Prisma.StringFieldUpdateOperationsInput | string;
    moneda_oficial?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    zona_horaria?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    idioma_principal?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    regiones?: Prisma.regionUncheckedUpdateManyWithoutPaisNestedInput;
    eps?: Prisma.epsUncheckedUpdateManyWithoutPaisNestedInput;
    rutas?: Prisma.rutaUncheckedUpdateManyWithoutPaisNestedInput;
    suministros?: Prisma.suministroUncheckedUpdateManyWithoutPaisNestedInput;
    ordenTrabajos?: Prisma.orden_trabajoUncheckedUpdateManyWithoutPaisNestedInput;
};
/**
 * Count Type PaisCountOutputType
 */
export type PaisCountOutputType = {
    regiones: number;
    eps: number;
    rutas: number;
    suministros: number;
    ordenTrabajos: number;
    indicadors: number;
};
export type PaisCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    regiones?: boolean | PaisCountOutputTypeCountRegionesArgs;
    eps?: boolean | PaisCountOutputTypeCountEpsArgs;
    rutas?: boolean | PaisCountOutputTypeCountRutasArgs;
    suministros?: boolean | PaisCountOutputTypeCountSuministrosArgs;
    ordenTrabajos?: boolean | PaisCountOutputTypeCountOrdenTrabajosArgs;
    indicadors?: boolean | PaisCountOutputTypeCountIndicadorsArgs;
};
/**
 * PaisCountOutputType without action
 */
export type PaisCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PaisCountOutputType
     */
    select?: Prisma.PaisCountOutputTypeSelect<ExtArgs> | null;
};
/**
 * PaisCountOutputType without action
 */
export type PaisCountOutputTypeCountRegionesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.regionWhereInput;
};
/**
 * PaisCountOutputType without action
 */
export type PaisCountOutputTypeCountEpsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.epsWhereInput;
};
/**
 * PaisCountOutputType without action
 */
export type PaisCountOutputTypeCountRutasArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.rutaWhereInput;
};
/**
 * PaisCountOutputType without action
 */
export type PaisCountOutputTypeCountSuministrosArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.suministroWhereInput;
};
/**
 * PaisCountOutputType without action
 */
export type PaisCountOutputTypeCountOrdenTrabajosArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.orden_trabajoWhereInput;
};
/**
 * PaisCountOutputType without action
 */
export type PaisCountOutputTypeCountIndicadorsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.indicadorWhereInput;
};
export type paisSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id_pais?: boolean;
    codigo_iso?: boolean;
    nombre_pais?: boolean;
    moneda_oficial?: boolean;
    zona_horaria?: boolean;
    idioma_principal?: boolean;
    estado?: boolean;
    regiones?: boolean | Prisma.pais$regionesArgs<ExtArgs>;
    eps?: boolean | Prisma.pais$epsArgs<ExtArgs>;
    rutas?: boolean | Prisma.pais$rutasArgs<ExtArgs>;
    suministros?: boolean | Prisma.pais$suministrosArgs<ExtArgs>;
    ordenTrabajos?: boolean | Prisma.pais$ordenTrabajosArgs<ExtArgs>;
    indicadors?: boolean | Prisma.pais$indicadorsArgs<ExtArgs>;
    _count?: boolean | Prisma.PaisCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["pais"]>;
export type paisSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id_pais?: boolean;
    codigo_iso?: boolean;
    nombre_pais?: boolean;
    moneda_oficial?: boolean;
    zona_horaria?: boolean;
    idioma_principal?: boolean;
    estado?: boolean;
}, ExtArgs["result"]["pais"]>;
export type paisSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id_pais?: boolean;
    codigo_iso?: boolean;
    nombre_pais?: boolean;
    moneda_oficial?: boolean;
    zona_horaria?: boolean;
    idioma_principal?: boolean;
    estado?: boolean;
}, ExtArgs["result"]["pais"]>;
export type paisSelectScalar = {
    id_pais?: boolean;
    codigo_iso?: boolean;
    nombre_pais?: boolean;
    moneda_oficial?: boolean;
    zona_horaria?: boolean;
    idioma_principal?: boolean;
    estado?: boolean;
};
export type paisOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id_pais" | "codigo_iso" | "nombre_pais" | "moneda_oficial" | "zona_horaria" | "idioma_principal" | "estado", ExtArgs["result"]["pais"]>;
export type paisInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    regiones?: boolean | Prisma.pais$regionesArgs<ExtArgs>;
    eps?: boolean | Prisma.pais$epsArgs<ExtArgs>;
    rutas?: boolean | Prisma.pais$rutasArgs<ExtArgs>;
    suministros?: boolean | Prisma.pais$suministrosArgs<ExtArgs>;
    ordenTrabajos?: boolean | Prisma.pais$ordenTrabajosArgs<ExtArgs>;
    indicadors?: boolean | Prisma.pais$indicadorsArgs<ExtArgs>;
    _count?: boolean | Prisma.PaisCountOutputTypeDefaultArgs<ExtArgs>;
};
export type paisIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type paisIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type $paisPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "pais";
    objects: {
        regiones: Prisma.$regionPayload<ExtArgs>[];
        eps: Prisma.$epsPayload<ExtArgs>[];
        rutas: Prisma.$rutaPayload<ExtArgs>[];
        suministros: Prisma.$suministroPayload<ExtArgs>[];
        ordenTrabajos: Prisma.$orden_trabajoPayload<ExtArgs>[];
        indicadors: Prisma.$indicadorPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id_pais: number;
        codigo_iso: string;
        nombre_pais: string;
        moneda_oficial: string | null;
        zona_horaria: string | null;
        idioma_principal: string | null;
        estado: string | null;
    }, ExtArgs["result"]["pais"]>;
    composites: {};
};
export type paisGetPayload<S extends boolean | null | undefined | paisDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$paisPayload, S>;
export type paisCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<paisFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: PaisCountAggregateInputType | true;
};
export interface paisDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['pais'];
        meta: {
            name: 'pais';
        };
    };
    /**
     * Find zero or one Pais that matches the filter.
     * @param {paisFindUniqueArgs} args - Arguments to find a Pais
     * @example
     * // Get one Pais
     * const pais = await prisma.pais.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends paisFindUniqueArgs>(args: Prisma.SelectSubset<T, paisFindUniqueArgs<ExtArgs>>): Prisma.Prisma__paisClient<runtime.Types.Result.GetResult<Prisma.$paisPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one Pais that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {paisFindUniqueOrThrowArgs} args - Arguments to find a Pais
     * @example
     * // Get one Pais
     * const pais = await prisma.pais.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends paisFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, paisFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__paisClient<runtime.Types.Result.GetResult<Prisma.$paisPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Pais that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {paisFindFirstArgs} args - Arguments to find a Pais
     * @example
     * // Get one Pais
     * const pais = await prisma.pais.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends paisFindFirstArgs>(args?: Prisma.SelectSubset<T, paisFindFirstArgs<ExtArgs>>): Prisma.Prisma__paisClient<runtime.Types.Result.GetResult<Prisma.$paisPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Pais that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {paisFindFirstOrThrowArgs} args - Arguments to find a Pais
     * @example
     * // Get one Pais
     * const pais = await prisma.pais.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends paisFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, paisFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__paisClient<runtime.Types.Result.GetResult<Prisma.$paisPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more Pais that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {paisFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Pais
     * const pais = await prisma.pais.findMany()
     *
     * // Get first 10 Pais
     * const pais = await prisma.pais.findMany({ take: 10 })
     *
     * // Only select the `id_pais`
     * const paisWithId_paisOnly = await prisma.pais.findMany({ select: { id_pais: true } })
     *
     */
    findMany<T extends paisFindManyArgs>(args?: Prisma.SelectSubset<T, paisFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$paisPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a Pais.
     * @param {paisCreateArgs} args - Arguments to create a Pais.
     * @example
     * // Create one Pais
     * const Pais = await prisma.pais.create({
     *   data: {
     *     // ... data to create a Pais
     *   }
     * })
     *
     */
    create<T extends paisCreateArgs>(args: Prisma.SelectSubset<T, paisCreateArgs<ExtArgs>>): Prisma.Prisma__paisClient<runtime.Types.Result.GetResult<Prisma.$paisPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many Pais.
     * @param {paisCreateManyArgs} args - Arguments to create many Pais.
     * @example
     * // Create many Pais
     * const pais = await prisma.pais.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends paisCreateManyArgs>(args?: Prisma.SelectSubset<T, paisCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create many Pais and returns the data saved in the database.
     * @param {paisCreateManyAndReturnArgs} args - Arguments to create many Pais.
     * @example
     * // Create many Pais
     * const pais = await prisma.pais.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many Pais and only return the `id_pais`
     * const paisWithId_paisOnly = await prisma.pais.createManyAndReturn({
     *   select: { id_pais: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends paisCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, paisCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$paisPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    /**
     * Delete a Pais.
     * @param {paisDeleteArgs} args - Arguments to delete one Pais.
     * @example
     * // Delete one Pais
     * const Pais = await prisma.pais.delete({
     *   where: {
     *     // ... filter to delete one Pais
     *   }
     * })
     *
     */
    delete<T extends paisDeleteArgs>(args: Prisma.SelectSubset<T, paisDeleteArgs<ExtArgs>>): Prisma.Prisma__paisClient<runtime.Types.Result.GetResult<Prisma.$paisPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one Pais.
     * @param {paisUpdateArgs} args - Arguments to update one Pais.
     * @example
     * // Update one Pais
     * const pais = await prisma.pais.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends paisUpdateArgs>(args: Prisma.SelectSubset<T, paisUpdateArgs<ExtArgs>>): Prisma.Prisma__paisClient<runtime.Types.Result.GetResult<Prisma.$paisPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more Pais.
     * @param {paisDeleteManyArgs} args - Arguments to filter Pais to delete.
     * @example
     * // Delete a few Pais
     * const { count } = await prisma.pais.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends paisDeleteManyArgs>(args?: Prisma.SelectSubset<T, paisDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Pais.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {paisUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Pais
     * const pais = await prisma.pais.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends paisUpdateManyArgs>(args: Prisma.SelectSubset<T, paisUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Pais and returns the data updated in the database.
     * @param {paisUpdateManyAndReturnArgs} args - Arguments to update many Pais.
     * @example
     * // Update many Pais
     * const pais = await prisma.pais.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more Pais and only return the `id_pais`
     * const paisWithId_paisOnly = await prisma.pais.updateManyAndReturn({
     *   select: { id_pais: true },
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
    updateManyAndReturn<T extends paisUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, paisUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$paisPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    /**
     * Create or update one Pais.
     * @param {paisUpsertArgs} args - Arguments to update or create a Pais.
     * @example
     * // Update or create a Pais
     * const pais = await prisma.pais.upsert({
     *   create: {
     *     // ... data to create a Pais
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Pais we want to update
     *   }
     * })
     */
    upsert<T extends paisUpsertArgs>(args: Prisma.SelectSubset<T, paisUpsertArgs<ExtArgs>>): Prisma.Prisma__paisClient<runtime.Types.Result.GetResult<Prisma.$paisPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of Pais.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {paisCountArgs} args - Arguments to filter Pais to count.
     * @example
     * // Count the number of Pais
     * const count = await prisma.pais.count({
     *   where: {
     *     // ... the filter for the Pais we want to count
     *   }
     * })
    **/
    count<T extends paisCountArgs>(args?: Prisma.Subset<T, paisCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], PaisCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a Pais.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PaisAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends PaisAggregateArgs>(args: Prisma.Subset<T, PaisAggregateArgs>): Prisma.PrismaPromise<GetPaisAggregateType<T>>;
    /**
     * Group by Pais.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {paisGroupByArgs} args - Group by arguments.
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
    groupBy<T extends paisGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: paisGroupByArgs['orderBy'];
    } : {
        orderBy?: paisGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, paisGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPaisGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the pais model
     */
    readonly fields: paisFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for pais.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__paisClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    regiones<T extends Prisma.pais$regionesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.pais$regionesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$regionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    eps<T extends Prisma.pais$epsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.pais$epsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$epsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    rutas<T extends Prisma.pais$rutasArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.pais$rutasArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$rutaPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    suministros<T extends Prisma.pais$suministrosArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.pais$suministrosArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$suministroPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    ordenTrabajos<T extends Prisma.pais$ordenTrabajosArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.pais$ordenTrabajosArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$orden_trabajoPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    indicadors<T extends Prisma.pais$indicadorsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.pais$indicadorsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$indicadorPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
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
 * Fields of the pais model
 */
export interface paisFieldRefs {
    readonly id_pais: Prisma.FieldRef<"pais", 'Int'>;
    readonly codigo_iso: Prisma.FieldRef<"pais", 'String'>;
    readonly nombre_pais: Prisma.FieldRef<"pais", 'String'>;
    readonly moneda_oficial: Prisma.FieldRef<"pais", 'String'>;
    readonly zona_horaria: Prisma.FieldRef<"pais", 'String'>;
    readonly idioma_principal: Prisma.FieldRef<"pais", 'String'>;
    readonly estado: Prisma.FieldRef<"pais", 'String'>;
}
/**
 * pais findUnique
 */
export type paisFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which pais to fetch.
     */
    where: Prisma.paisWhereUniqueInput;
};
/**
 * pais findUniqueOrThrow
 */
export type paisFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which pais to fetch.
     */
    where: Prisma.paisWhereUniqueInput;
};
/**
 * pais findFirst
 */
export type paisFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which pais to fetch.
     */
    where?: Prisma.paisWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of pais to fetch.
     */
    orderBy?: Prisma.paisOrderByWithRelationInput | Prisma.paisOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for pais.
     */
    cursor?: Prisma.paisWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` pais from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` pais.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of pais.
     */
    distinct?: Prisma.PaisScalarFieldEnum | Prisma.PaisScalarFieldEnum[];
};
/**
 * pais findFirstOrThrow
 */
export type paisFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which pais to fetch.
     */
    where?: Prisma.paisWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of pais to fetch.
     */
    orderBy?: Prisma.paisOrderByWithRelationInput | Prisma.paisOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for pais.
     */
    cursor?: Prisma.paisWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` pais from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` pais.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of pais.
     */
    distinct?: Prisma.PaisScalarFieldEnum | Prisma.PaisScalarFieldEnum[];
};
/**
 * pais findMany
 */
export type paisFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which pais to fetch.
     */
    where?: Prisma.paisWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of pais to fetch.
     */
    orderBy?: Prisma.paisOrderByWithRelationInput | Prisma.paisOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing pais.
     */
    cursor?: Prisma.paisWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` pais from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` pais.
     */
    skip?: number;
    distinct?: Prisma.PaisScalarFieldEnum | Prisma.PaisScalarFieldEnum[];
};
/**
 * pais create
 */
export type paisCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to create a pais.
     */
    data: Prisma.XOR<Prisma.paisCreateInput, Prisma.paisUncheckedCreateInput>;
};
/**
 * pais createMany
 */
export type paisCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many pais.
     */
    data: Prisma.paisCreateManyInput | Prisma.paisCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * pais createManyAndReturn
 */
export type paisCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the pais
     */
    select?: Prisma.paisSelectCreateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the pais
     */
    omit?: Prisma.paisOmit<ExtArgs> | null;
    /**
     * The data used to create many pais.
     */
    data: Prisma.paisCreateManyInput | Prisma.paisCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * pais update
 */
export type paisUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to update a pais.
     */
    data: Prisma.XOR<Prisma.paisUpdateInput, Prisma.paisUncheckedUpdateInput>;
    /**
     * Choose, which pais to update.
     */
    where: Prisma.paisWhereUniqueInput;
};
/**
 * pais updateMany
 */
export type paisUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update pais.
     */
    data: Prisma.XOR<Prisma.paisUpdateManyMutationInput, Prisma.paisUncheckedUpdateManyInput>;
    /**
     * Filter which pais to update
     */
    where?: Prisma.paisWhereInput;
    /**
     * Limit how many pais to update.
     */
    limit?: number;
};
/**
 * pais updateManyAndReturn
 */
export type paisUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the pais
     */
    select?: Prisma.paisSelectUpdateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the pais
     */
    omit?: Prisma.paisOmit<ExtArgs> | null;
    /**
     * The data used to update pais.
     */
    data: Prisma.XOR<Prisma.paisUpdateManyMutationInput, Prisma.paisUncheckedUpdateManyInput>;
    /**
     * Filter which pais to update
     */
    where?: Prisma.paisWhereInput;
    /**
     * Limit how many pais to update.
     */
    limit?: number;
};
/**
 * pais upsert
 */
export type paisUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The filter to search for the pais to update in case it exists.
     */
    where: Prisma.paisWhereUniqueInput;
    /**
     * In case the pais found by the `where` argument doesn't exist, create a new pais with this data.
     */
    create: Prisma.XOR<Prisma.paisCreateInput, Prisma.paisUncheckedCreateInput>;
    /**
     * In case the pais was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.paisUpdateInput, Prisma.paisUncheckedUpdateInput>;
};
/**
 * pais delete
 */
export type paisDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter which pais to delete.
     */
    where: Prisma.paisWhereUniqueInput;
};
/**
 * pais deleteMany
 */
export type paisDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which pais to delete
     */
    where?: Prisma.paisWhereInput;
    /**
     * Limit how many pais to delete.
     */
    limit?: number;
};
/**
 * pais.regiones
 */
export type pais$regionesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    orderBy?: Prisma.regionOrderByWithRelationInput | Prisma.regionOrderByWithRelationInput[];
    cursor?: Prisma.regionWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.RegionScalarFieldEnum | Prisma.RegionScalarFieldEnum[];
};
/**
 * pais.eps
 */
export type pais$epsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    orderBy?: Prisma.epsOrderByWithRelationInput | Prisma.epsOrderByWithRelationInput[];
    cursor?: Prisma.epsWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.EpsScalarFieldEnum | Prisma.EpsScalarFieldEnum[];
};
/**
 * pais.rutas
 */
export type pais$rutasArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * pais.suministros
 */
export type pais$suministrosArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * pais.ordenTrabajos
 */
export type pais$ordenTrabajosArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * pais.indicadors
 */
export type pais$indicadorsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * pais without action
 */
export type paisDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
};
export {};
//# sourceMappingURL=pais.d.ts.map