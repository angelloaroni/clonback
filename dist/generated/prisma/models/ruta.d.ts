import type * as runtime from "@prisma/client/runtime/library";
import type * as Prisma from "../internal/prismaNamespace.js";
/**
 * Model ruta
 *
 */
export type rutaModel = runtime.Types.Result.DefaultSelection<Prisma.$rutaPayload>;
export type AggregateRuta = {
    _count: RutaCountAggregateOutputType | null;
    _avg: RutaAvgAggregateOutputType | null;
    _sum: RutaSumAggregateOutputType | null;
    _min: RutaMinAggregateOutputType | null;
    _max: RutaMaxAggregateOutputType | null;
};
export type RutaAvgAggregateOutputType = {
    id_ruta: number | null;
    id_pais: number | null;
    id_eps: number | null;
    id_localidad: number | null;
};
export type RutaSumAggregateOutputType = {
    id_ruta: number | null;
    id_pais: number | null;
    id_eps: number | null;
    id_localidad: number | null;
};
export type RutaMinAggregateOutputType = {
    id_ruta: number | null;
    id_pais: number | null;
    id_eps: number | null;
    id_localidad: number | null;
    codigo_ruta: string | null;
    tipo_ruta: string | null;
    zona_operativa: string | null;
    estado: string | null;
};
export type RutaMaxAggregateOutputType = {
    id_ruta: number | null;
    id_pais: number | null;
    id_eps: number | null;
    id_localidad: number | null;
    codigo_ruta: string | null;
    tipo_ruta: string | null;
    zona_operativa: string | null;
    estado: string | null;
};
export type RutaCountAggregateOutputType = {
    id_ruta: number;
    id_pais: number;
    id_eps: number;
    id_localidad: number;
    codigo_ruta: number;
    tipo_ruta: number;
    zona_operativa: number;
    estado: number;
    _all: number;
};
export type RutaAvgAggregateInputType = {
    id_ruta?: true;
    id_pais?: true;
    id_eps?: true;
    id_localidad?: true;
};
export type RutaSumAggregateInputType = {
    id_ruta?: true;
    id_pais?: true;
    id_eps?: true;
    id_localidad?: true;
};
export type RutaMinAggregateInputType = {
    id_ruta?: true;
    id_pais?: true;
    id_eps?: true;
    id_localidad?: true;
    codigo_ruta?: true;
    tipo_ruta?: true;
    zona_operativa?: true;
    estado?: true;
};
export type RutaMaxAggregateInputType = {
    id_ruta?: true;
    id_pais?: true;
    id_eps?: true;
    id_localidad?: true;
    codigo_ruta?: true;
    tipo_ruta?: true;
    zona_operativa?: true;
    estado?: true;
};
export type RutaCountAggregateInputType = {
    id_ruta?: true;
    id_pais?: true;
    id_eps?: true;
    id_localidad?: true;
    codigo_ruta?: true;
    tipo_ruta?: true;
    zona_operativa?: true;
    estado?: true;
    _all?: true;
};
export type RutaAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which ruta to aggregate.
     */
    where?: Prisma.rutaWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of rutas to fetch.
     */
    orderBy?: Prisma.rutaOrderByWithRelationInput | Prisma.rutaOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.rutaWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` rutas from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` rutas.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned rutas
    **/
    _count?: true | RutaCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
    **/
    _avg?: RutaAvgAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
    **/
    _sum?: RutaSumAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: RutaMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: RutaMaxAggregateInputType;
};
export type GetRutaAggregateType<T extends RutaAggregateArgs> = {
    [P in keyof T & keyof AggregateRuta]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateRuta[P]> : Prisma.GetScalarType<T[P], AggregateRuta[P]>;
};
export type rutaGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.rutaWhereInput;
    orderBy?: Prisma.rutaOrderByWithAggregationInput | Prisma.rutaOrderByWithAggregationInput[];
    by: Prisma.RutaScalarFieldEnum[] | Prisma.RutaScalarFieldEnum;
    having?: Prisma.rutaScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: RutaCountAggregateInputType | true;
    _avg?: RutaAvgAggregateInputType;
    _sum?: RutaSumAggregateInputType;
    _min?: RutaMinAggregateInputType;
    _max?: RutaMaxAggregateInputType;
};
export type RutaGroupByOutputType = {
    id_ruta: number;
    id_pais: number | null;
    id_eps: number | null;
    id_localidad: number | null;
    codigo_ruta: string | null;
    tipo_ruta: string | null;
    zona_operativa: string | null;
    estado: string | null;
    _count: RutaCountAggregateOutputType | null;
    _avg: RutaAvgAggregateOutputType | null;
    _sum: RutaSumAggregateOutputType | null;
    _min: RutaMinAggregateOutputType | null;
    _max: RutaMaxAggregateOutputType | null;
};
type GetRutaGroupByPayload<T extends rutaGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<RutaGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof RutaGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], RutaGroupByOutputType[P]> : Prisma.GetScalarType<T[P], RutaGroupByOutputType[P]>;
}>>;
export type rutaWhereInput = {
    AND?: Prisma.rutaWhereInput | Prisma.rutaWhereInput[];
    OR?: Prisma.rutaWhereInput[];
    NOT?: Prisma.rutaWhereInput | Prisma.rutaWhereInput[];
    id_ruta?: Prisma.IntFilter<"ruta"> | number;
    id_pais?: Prisma.IntNullableFilter<"ruta"> | number | null;
    id_eps?: Prisma.IntNullableFilter<"ruta"> | number | null;
    id_localidad?: Prisma.IntNullableFilter<"ruta"> | number | null;
    codigo_ruta?: Prisma.StringNullableFilter<"ruta"> | string | null;
    tipo_ruta?: Prisma.StringNullableFilter<"ruta"> | string | null;
    zona_operativa?: Prisma.StringNullableFilter<"ruta"> | string | null;
    estado?: Prisma.StringNullableFilter<"ruta"> | string | null;
    pais?: Prisma.XOR<Prisma.PaisNullableScalarRelationFilter, Prisma.paisWhereInput> | null;
    eps?: Prisma.XOR<Prisma.EpsNullableScalarRelationFilter, Prisma.epsWhereInput> | null;
    localidad?: Prisma.XOR<Prisma.LocalidadNullableScalarRelationFilter, Prisma.localidadWhereInput> | null;
    suministros?: Prisma.SuministroListRelationFilter;
};
export type rutaOrderByWithRelationInput = {
    id_ruta?: Prisma.SortOrder;
    id_pais?: Prisma.SortOrderInput | Prisma.SortOrder;
    id_eps?: Prisma.SortOrderInput | Prisma.SortOrder;
    id_localidad?: Prisma.SortOrderInput | Prisma.SortOrder;
    codigo_ruta?: Prisma.SortOrderInput | Prisma.SortOrder;
    tipo_ruta?: Prisma.SortOrderInput | Prisma.SortOrder;
    zona_operativa?: Prisma.SortOrderInput | Prisma.SortOrder;
    estado?: Prisma.SortOrderInput | Prisma.SortOrder;
    pais?: Prisma.paisOrderByWithRelationInput;
    eps?: Prisma.epsOrderByWithRelationInput;
    localidad?: Prisma.localidadOrderByWithRelationInput;
    suministros?: Prisma.suministroOrderByRelationAggregateInput;
};
export type rutaWhereUniqueInput = Prisma.AtLeast<{
    id_ruta?: number;
    AND?: Prisma.rutaWhereInput | Prisma.rutaWhereInput[];
    OR?: Prisma.rutaWhereInput[];
    NOT?: Prisma.rutaWhereInput | Prisma.rutaWhereInput[];
    id_pais?: Prisma.IntNullableFilter<"ruta"> | number | null;
    id_eps?: Prisma.IntNullableFilter<"ruta"> | number | null;
    id_localidad?: Prisma.IntNullableFilter<"ruta"> | number | null;
    codigo_ruta?: Prisma.StringNullableFilter<"ruta"> | string | null;
    tipo_ruta?: Prisma.StringNullableFilter<"ruta"> | string | null;
    zona_operativa?: Prisma.StringNullableFilter<"ruta"> | string | null;
    estado?: Prisma.StringNullableFilter<"ruta"> | string | null;
    pais?: Prisma.XOR<Prisma.PaisNullableScalarRelationFilter, Prisma.paisWhereInput> | null;
    eps?: Prisma.XOR<Prisma.EpsNullableScalarRelationFilter, Prisma.epsWhereInput> | null;
    localidad?: Prisma.XOR<Prisma.LocalidadNullableScalarRelationFilter, Prisma.localidadWhereInput> | null;
    suministros?: Prisma.SuministroListRelationFilter;
}, "id_ruta">;
export type rutaOrderByWithAggregationInput = {
    id_ruta?: Prisma.SortOrder;
    id_pais?: Prisma.SortOrderInput | Prisma.SortOrder;
    id_eps?: Prisma.SortOrderInput | Prisma.SortOrder;
    id_localidad?: Prisma.SortOrderInput | Prisma.SortOrder;
    codigo_ruta?: Prisma.SortOrderInput | Prisma.SortOrder;
    tipo_ruta?: Prisma.SortOrderInput | Prisma.SortOrder;
    zona_operativa?: Prisma.SortOrderInput | Prisma.SortOrder;
    estado?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.rutaCountOrderByAggregateInput;
    _avg?: Prisma.rutaAvgOrderByAggregateInput;
    _max?: Prisma.rutaMaxOrderByAggregateInput;
    _min?: Prisma.rutaMinOrderByAggregateInput;
    _sum?: Prisma.rutaSumOrderByAggregateInput;
};
export type rutaScalarWhereWithAggregatesInput = {
    AND?: Prisma.rutaScalarWhereWithAggregatesInput | Prisma.rutaScalarWhereWithAggregatesInput[];
    OR?: Prisma.rutaScalarWhereWithAggregatesInput[];
    NOT?: Prisma.rutaScalarWhereWithAggregatesInput | Prisma.rutaScalarWhereWithAggregatesInput[];
    id_ruta?: Prisma.IntWithAggregatesFilter<"ruta"> | number;
    id_pais?: Prisma.IntNullableWithAggregatesFilter<"ruta"> | number | null;
    id_eps?: Prisma.IntNullableWithAggregatesFilter<"ruta"> | number | null;
    id_localidad?: Prisma.IntNullableWithAggregatesFilter<"ruta"> | number | null;
    codigo_ruta?: Prisma.StringNullableWithAggregatesFilter<"ruta"> | string | null;
    tipo_ruta?: Prisma.StringNullableWithAggregatesFilter<"ruta"> | string | null;
    zona_operativa?: Prisma.StringNullableWithAggregatesFilter<"ruta"> | string | null;
    estado?: Prisma.StringNullableWithAggregatesFilter<"ruta"> | string | null;
};
export type rutaCreateInput = {
    codigo_ruta?: string | null;
    tipo_ruta?: string | null;
    zona_operativa?: string | null;
    estado?: string | null;
    pais?: Prisma.paisCreateNestedOneWithoutRutasInput;
    eps?: Prisma.epsCreateNestedOneWithoutRutasInput;
    localidad?: Prisma.localidadCreateNestedOneWithoutRutasInput;
    suministros?: Prisma.suministroCreateNestedManyWithoutRutaInput;
};
export type rutaUncheckedCreateInput = {
    id_ruta?: number;
    id_pais?: number | null;
    id_eps?: number | null;
    id_localidad?: number | null;
    codigo_ruta?: string | null;
    tipo_ruta?: string | null;
    zona_operativa?: string | null;
    estado?: string | null;
    suministros?: Prisma.suministroUncheckedCreateNestedManyWithoutRutaInput;
};
export type rutaUpdateInput = {
    codigo_ruta?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    tipo_ruta?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    zona_operativa?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pais?: Prisma.paisUpdateOneWithoutRutasNestedInput;
    eps?: Prisma.epsUpdateOneWithoutRutasNestedInput;
    localidad?: Prisma.localidadUpdateOneWithoutRutasNestedInput;
    suministros?: Prisma.suministroUpdateManyWithoutRutaNestedInput;
};
export type rutaUncheckedUpdateInput = {
    id_ruta?: Prisma.IntFieldUpdateOperationsInput | number;
    id_pais?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_localidad?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    codigo_ruta?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    tipo_ruta?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    zona_operativa?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    suministros?: Prisma.suministroUncheckedUpdateManyWithoutRutaNestedInput;
};
export type rutaCreateManyInput = {
    id_ruta?: number;
    id_pais?: number | null;
    id_eps?: number | null;
    id_localidad?: number | null;
    codigo_ruta?: string | null;
    tipo_ruta?: string | null;
    zona_operativa?: string | null;
    estado?: string | null;
};
export type rutaUpdateManyMutationInput = {
    codigo_ruta?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    tipo_ruta?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    zona_operativa?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type rutaUncheckedUpdateManyInput = {
    id_ruta?: Prisma.IntFieldUpdateOperationsInput | number;
    id_pais?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_localidad?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    codigo_ruta?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    tipo_ruta?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    zona_operativa?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type RutaListRelationFilter = {
    every?: Prisma.rutaWhereInput;
    some?: Prisma.rutaWhereInput;
    none?: Prisma.rutaWhereInput;
};
export type rutaOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type rutaCountOrderByAggregateInput = {
    id_ruta?: Prisma.SortOrder;
    id_pais?: Prisma.SortOrder;
    id_eps?: Prisma.SortOrder;
    id_localidad?: Prisma.SortOrder;
    codigo_ruta?: Prisma.SortOrder;
    tipo_ruta?: Prisma.SortOrder;
    zona_operativa?: Prisma.SortOrder;
    estado?: Prisma.SortOrder;
};
export type rutaAvgOrderByAggregateInput = {
    id_ruta?: Prisma.SortOrder;
    id_pais?: Prisma.SortOrder;
    id_eps?: Prisma.SortOrder;
    id_localidad?: Prisma.SortOrder;
};
export type rutaMaxOrderByAggregateInput = {
    id_ruta?: Prisma.SortOrder;
    id_pais?: Prisma.SortOrder;
    id_eps?: Prisma.SortOrder;
    id_localidad?: Prisma.SortOrder;
    codigo_ruta?: Prisma.SortOrder;
    tipo_ruta?: Prisma.SortOrder;
    zona_operativa?: Prisma.SortOrder;
    estado?: Prisma.SortOrder;
};
export type rutaMinOrderByAggregateInput = {
    id_ruta?: Prisma.SortOrder;
    id_pais?: Prisma.SortOrder;
    id_eps?: Prisma.SortOrder;
    id_localidad?: Prisma.SortOrder;
    codigo_ruta?: Prisma.SortOrder;
    tipo_ruta?: Prisma.SortOrder;
    zona_operativa?: Prisma.SortOrder;
    estado?: Prisma.SortOrder;
};
export type rutaSumOrderByAggregateInput = {
    id_ruta?: Prisma.SortOrder;
    id_pais?: Prisma.SortOrder;
    id_eps?: Prisma.SortOrder;
    id_localidad?: Prisma.SortOrder;
};
export type RutaNullableScalarRelationFilter = {
    is?: Prisma.rutaWhereInput | null;
    isNot?: Prisma.rutaWhereInput | null;
};
export type rutaCreateNestedManyWithoutPaisInput = {
    create?: Prisma.XOR<Prisma.rutaCreateWithoutPaisInput, Prisma.rutaUncheckedCreateWithoutPaisInput> | Prisma.rutaCreateWithoutPaisInput[] | Prisma.rutaUncheckedCreateWithoutPaisInput[];
    connectOrCreate?: Prisma.rutaCreateOrConnectWithoutPaisInput | Prisma.rutaCreateOrConnectWithoutPaisInput[];
    createMany?: Prisma.rutaCreateManyPaisInputEnvelope;
    connect?: Prisma.rutaWhereUniqueInput | Prisma.rutaWhereUniqueInput[];
};
export type rutaUncheckedCreateNestedManyWithoutPaisInput = {
    create?: Prisma.XOR<Prisma.rutaCreateWithoutPaisInput, Prisma.rutaUncheckedCreateWithoutPaisInput> | Prisma.rutaCreateWithoutPaisInput[] | Prisma.rutaUncheckedCreateWithoutPaisInput[];
    connectOrCreate?: Prisma.rutaCreateOrConnectWithoutPaisInput | Prisma.rutaCreateOrConnectWithoutPaisInput[];
    createMany?: Prisma.rutaCreateManyPaisInputEnvelope;
    connect?: Prisma.rutaWhereUniqueInput | Prisma.rutaWhereUniqueInput[];
};
export type rutaUpdateManyWithoutPaisNestedInput = {
    create?: Prisma.XOR<Prisma.rutaCreateWithoutPaisInput, Prisma.rutaUncheckedCreateWithoutPaisInput> | Prisma.rutaCreateWithoutPaisInput[] | Prisma.rutaUncheckedCreateWithoutPaisInput[];
    connectOrCreate?: Prisma.rutaCreateOrConnectWithoutPaisInput | Prisma.rutaCreateOrConnectWithoutPaisInput[];
    upsert?: Prisma.rutaUpsertWithWhereUniqueWithoutPaisInput | Prisma.rutaUpsertWithWhereUniqueWithoutPaisInput[];
    createMany?: Prisma.rutaCreateManyPaisInputEnvelope;
    set?: Prisma.rutaWhereUniqueInput | Prisma.rutaWhereUniqueInput[];
    disconnect?: Prisma.rutaWhereUniqueInput | Prisma.rutaWhereUniqueInput[];
    delete?: Prisma.rutaWhereUniqueInput | Prisma.rutaWhereUniqueInput[];
    connect?: Prisma.rutaWhereUniqueInput | Prisma.rutaWhereUniqueInput[];
    update?: Prisma.rutaUpdateWithWhereUniqueWithoutPaisInput | Prisma.rutaUpdateWithWhereUniqueWithoutPaisInput[];
    updateMany?: Prisma.rutaUpdateManyWithWhereWithoutPaisInput | Prisma.rutaUpdateManyWithWhereWithoutPaisInput[];
    deleteMany?: Prisma.rutaScalarWhereInput | Prisma.rutaScalarWhereInput[];
};
export type rutaUncheckedUpdateManyWithoutPaisNestedInput = {
    create?: Prisma.XOR<Prisma.rutaCreateWithoutPaisInput, Prisma.rutaUncheckedCreateWithoutPaisInput> | Prisma.rutaCreateWithoutPaisInput[] | Prisma.rutaUncheckedCreateWithoutPaisInput[];
    connectOrCreate?: Prisma.rutaCreateOrConnectWithoutPaisInput | Prisma.rutaCreateOrConnectWithoutPaisInput[];
    upsert?: Prisma.rutaUpsertWithWhereUniqueWithoutPaisInput | Prisma.rutaUpsertWithWhereUniqueWithoutPaisInput[];
    createMany?: Prisma.rutaCreateManyPaisInputEnvelope;
    set?: Prisma.rutaWhereUniqueInput | Prisma.rutaWhereUniqueInput[];
    disconnect?: Prisma.rutaWhereUniqueInput | Prisma.rutaWhereUniqueInput[];
    delete?: Prisma.rutaWhereUniqueInput | Prisma.rutaWhereUniqueInput[];
    connect?: Prisma.rutaWhereUniqueInput | Prisma.rutaWhereUniqueInput[];
    update?: Prisma.rutaUpdateWithWhereUniqueWithoutPaisInput | Prisma.rutaUpdateWithWhereUniqueWithoutPaisInput[];
    updateMany?: Prisma.rutaUpdateManyWithWhereWithoutPaisInput | Prisma.rutaUpdateManyWithWhereWithoutPaisInput[];
    deleteMany?: Prisma.rutaScalarWhereInput | Prisma.rutaScalarWhereInput[];
};
export type rutaCreateNestedManyWithoutEpsInput = {
    create?: Prisma.XOR<Prisma.rutaCreateWithoutEpsInput, Prisma.rutaUncheckedCreateWithoutEpsInput> | Prisma.rutaCreateWithoutEpsInput[] | Prisma.rutaUncheckedCreateWithoutEpsInput[];
    connectOrCreate?: Prisma.rutaCreateOrConnectWithoutEpsInput | Prisma.rutaCreateOrConnectWithoutEpsInput[];
    createMany?: Prisma.rutaCreateManyEpsInputEnvelope;
    connect?: Prisma.rutaWhereUniqueInput | Prisma.rutaWhereUniqueInput[];
};
export type rutaUncheckedCreateNestedManyWithoutEpsInput = {
    create?: Prisma.XOR<Prisma.rutaCreateWithoutEpsInput, Prisma.rutaUncheckedCreateWithoutEpsInput> | Prisma.rutaCreateWithoutEpsInput[] | Prisma.rutaUncheckedCreateWithoutEpsInput[];
    connectOrCreate?: Prisma.rutaCreateOrConnectWithoutEpsInput | Prisma.rutaCreateOrConnectWithoutEpsInput[];
    createMany?: Prisma.rutaCreateManyEpsInputEnvelope;
    connect?: Prisma.rutaWhereUniqueInput | Prisma.rutaWhereUniqueInput[];
};
export type rutaUpdateManyWithoutEpsNestedInput = {
    create?: Prisma.XOR<Prisma.rutaCreateWithoutEpsInput, Prisma.rutaUncheckedCreateWithoutEpsInput> | Prisma.rutaCreateWithoutEpsInput[] | Prisma.rutaUncheckedCreateWithoutEpsInput[];
    connectOrCreate?: Prisma.rutaCreateOrConnectWithoutEpsInput | Prisma.rutaCreateOrConnectWithoutEpsInput[];
    upsert?: Prisma.rutaUpsertWithWhereUniqueWithoutEpsInput | Prisma.rutaUpsertWithWhereUniqueWithoutEpsInput[];
    createMany?: Prisma.rutaCreateManyEpsInputEnvelope;
    set?: Prisma.rutaWhereUniqueInput | Prisma.rutaWhereUniqueInput[];
    disconnect?: Prisma.rutaWhereUniqueInput | Prisma.rutaWhereUniqueInput[];
    delete?: Prisma.rutaWhereUniqueInput | Prisma.rutaWhereUniqueInput[];
    connect?: Prisma.rutaWhereUniqueInput | Prisma.rutaWhereUniqueInput[];
    update?: Prisma.rutaUpdateWithWhereUniqueWithoutEpsInput | Prisma.rutaUpdateWithWhereUniqueWithoutEpsInput[];
    updateMany?: Prisma.rutaUpdateManyWithWhereWithoutEpsInput | Prisma.rutaUpdateManyWithWhereWithoutEpsInput[];
    deleteMany?: Prisma.rutaScalarWhereInput | Prisma.rutaScalarWhereInput[];
};
export type rutaUncheckedUpdateManyWithoutEpsNestedInput = {
    create?: Prisma.XOR<Prisma.rutaCreateWithoutEpsInput, Prisma.rutaUncheckedCreateWithoutEpsInput> | Prisma.rutaCreateWithoutEpsInput[] | Prisma.rutaUncheckedCreateWithoutEpsInput[];
    connectOrCreate?: Prisma.rutaCreateOrConnectWithoutEpsInput | Prisma.rutaCreateOrConnectWithoutEpsInput[];
    upsert?: Prisma.rutaUpsertWithWhereUniqueWithoutEpsInput | Prisma.rutaUpsertWithWhereUniqueWithoutEpsInput[];
    createMany?: Prisma.rutaCreateManyEpsInputEnvelope;
    set?: Prisma.rutaWhereUniqueInput | Prisma.rutaWhereUniqueInput[];
    disconnect?: Prisma.rutaWhereUniqueInput | Prisma.rutaWhereUniqueInput[];
    delete?: Prisma.rutaWhereUniqueInput | Prisma.rutaWhereUniqueInput[];
    connect?: Prisma.rutaWhereUniqueInput | Prisma.rutaWhereUniqueInput[];
    update?: Prisma.rutaUpdateWithWhereUniqueWithoutEpsInput | Prisma.rutaUpdateWithWhereUniqueWithoutEpsInput[];
    updateMany?: Prisma.rutaUpdateManyWithWhereWithoutEpsInput | Prisma.rutaUpdateManyWithWhereWithoutEpsInput[];
    deleteMany?: Prisma.rutaScalarWhereInput | Prisma.rutaScalarWhereInput[];
};
export type rutaCreateNestedManyWithoutLocalidadInput = {
    create?: Prisma.XOR<Prisma.rutaCreateWithoutLocalidadInput, Prisma.rutaUncheckedCreateWithoutLocalidadInput> | Prisma.rutaCreateWithoutLocalidadInput[] | Prisma.rutaUncheckedCreateWithoutLocalidadInput[];
    connectOrCreate?: Prisma.rutaCreateOrConnectWithoutLocalidadInput | Prisma.rutaCreateOrConnectWithoutLocalidadInput[];
    createMany?: Prisma.rutaCreateManyLocalidadInputEnvelope;
    connect?: Prisma.rutaWhereUniqueInput | Prisma.rutaWhereUniqueInput[];
};
export type rutaUncheckedCreateNestedManyWithoutLocalidadInput = {
    create?: Prisma.XOR<Prisma.rutaCreateWithoutLocalidadInput, Prisma.rutaUncheckedCreateWithoutLocalidadInput> | Prisma.rutaCreateWithoutLocalidadInput[] | Prisma.rutaUncheckedCreateWithoutLocalidadInput[];
    connectOrCreate?: Prisma.rutaCreateOrConnectWithoutLocalidadInput | Prisma.rutaCreateOrConnectWithoutLocalidadInput[];
    createMany?: Prisma.rutaCreateManyLocalidadInputEnvelope;
    connect?: Prisma.rutaWhereUniqueInput | Prisma.rutaWhereUniqueInput[];
};
export type rutaUpdateManyWithoutLocalidadNestedInput = {
    create?: Prisma.XOR<Prisma.rutaCreateWithoutLocalidadInput, Prisma.rutaUncheckedCreateWithoutLocalidadInput> | Prisma.rutaCreateWithoutLocalidadInput[] | Prisma.rutaUncheckedCreateWithoutLocalidadInput[];
    connectOrCreate?: Prisma.rutaCreateOrConnectWithoutLocalidadInput | Prisma.rutaCreateOrConnectWithoutLocalidadInput[];
    upsert?: Prisma.rutaUpsertWithWhereUniqueWithoutLocalidadInput | Prisma.rutaUpsertWithWhereUniqueWithoutLocalidadInput[];
    createMany?: Prisma.rutaCreateManyLocalidadInputEnvelope;
    set?: Prisma.rutaWhereUniqueInput | Prisma.rutaWhereUniqueInput[];
    disconnect?: Prisma.rutaWhereUniqueInput | Prisma.rutaWhereUniqueInput[];
    delete?: Prisma.rutaWhereUniqueInput | Prisma.rutaWhereUniqueInput[];
    connect?: Prisma.rutaWhereUniqueInput | Prisma.rutaWhereUniqueInput[];
    update?: Prisma.rutaUpdateWithWhereUniqueWithoutLocalidadInput | Prisma.rutaUpdateWithWhereUniqueWithoutLocalidadInput[];
    updateMany?: Prisma.rutaUpdateManyWithWhereWithoutLocalidadInput | Prisma.rutaUpdateManyWithWhereWithoutLocalidadInput[];
    deleteMany?: Prisma.rutaScalarWhereInput | Prisma.rutaScalarWhereInput[];
};
export type rutaUncheckedUpdateManyWithoutLocalidadNestedInput = {
    create?: Prisma.XOR<Prisma.rutaCreateWithoutLocalidadInput, Prisma.rutaUncheckedCreateWithoutLocalidadInput> | Prisma.rutaCreateWithoutLocalidadInput[] | Prisma.rutaUncheckedCreateWithoutLocalidadInput[];
    connectOrCreate?: Prisma.rutaCreateOrConnectWithoutLocalidadInput | Prisma.rutaCreateOrConnectWithoutLocalidadInput[];
    upsert?: Prisma.rutaUpsertWithWhereUniqueWithoutLocalidadInput | Prisma.rutaUpsertWithWhereUniqueWithoutLocalidadInput[];
    createMany?: Prisma.rutaCreateManyLocalidadInputEnvelope;
    set?: Prisma.rutaWhereUniqueInput | Prisma.rutaWhereUniqueInput[];
    disconnect?: Prisma.rutaWhereUniqueInput | Prisma.rutaWhereUniqueInput[];
    delete?: Prisma.rutaWhereUniqueInput | Prisma.rutaWhereUniqueInput[];
    connect?: Prisma.rutaWhereUniqueInput | Prisma.rutaWhereUniqueInput[];
    update?: Prisma.rutaUpdateWithWhereUniqueWithoutLocalidadInput | Prisma.rutaUpdateWithWhereUniqueWithoutLocalidadInput[];
    updateMany?: Prisma.rutaUpdateManyWithWhereWithoutLocalidadInput | Prisma.rutaUpdateManyWithWhereWithoutLocalidadInput[];
    deleteMany?: Prisma.rutaScalarWhereInput | Prisma.rutaScalarWhereInput[];
};
export type rutaCreateNestedOneWithoutSuministrosInput = {
    create?: Prisma.XOR<Prisma.rutaCreateWithoutSuministrosInput, Prisma.rutaUncheckedCreateWithoutSuministrosInput>;
    connectOrCreate?: Prisma.rutaCreateOrConnectWithoutSuministrosInput;
    connect?: Prisma.rutaWhereUniqueInput;
};
export type rutaUpdateOneWithoutSuministrosNestedInput = {
    create?: Prisma.XOR<Prisma.rutaCreateWithoutSuministrosInput, Prisma.rutaUncheckedCreateWithoutSuministrosInput>;
    connectOrCreate?: Prisma.rutaCreateOrConnectWithoutSuministrosInput;
    upsert?: Prisma.rutaUpsertWithoutSuministrosInput;
    disconnect?: Prisma.rutaWhereInput | boolean;
    delete?: Prisma.rutaWhereInput | boolean;
    connect?: Prisma.rutaWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.rutaUpdateToOneWithWhereWithoutSuministrosInput, Prisma.rutaUpdateWithoutSuministrosInput>, Prisma.rutaUncheckedUpdateWithoutSuministrosInput>;
};
export type rutaCreateWithoutPaisInput = {
    codigo_ruta?: string | null;
    tipo_ruta?: string | null;
    zona_operativa?: string | null;
    estado?: string | null;
    eps?: Prisma.epsCreateNestedOneWithoutRutasInput;
    localidad?: Prisma.localidadCreateNestedOneWithoutRutasInput;
    suministros?: Prisma.suministroCreateNestedManyWithoutRutaInput;
};
export type rutaUncheckedCreateWithoutPaisInput = {
    id_ruta?: number;
    id_eps?: number | null;
    id_localidad?: number | null;
    codigo_ruta?: string | null;
    tipo_ruta?: string | null;
    zona_operativa?: string | null;
    estado?: string | null;
    suministros?: Prisma.suministroUncheckedCreateNestedManyWithoutRutaInput;
};
export type rutaCreateOrConnectWithoutPaisInput = {
    where: Prisma.rutaWhereUniqueInput;
    create: Prisma.XOR<Prisma.rutaCreateWithoutPaisInput, Prisma.rutaUncheckedCreateWithoutPaisInput>;
};
export type rutaCreateManyPaisInputEnvelope = {
    data: Prisma.rutaCreateManyPaisInput | Prisma.rutaCreateManyPaisInput[];
    skipDuplicates?: boolean;
};
export type rutaUpsertWithWhereUniqueWithoutPaisInput = {
    where: Prisma.rutaWhereUniqueInput;
    update: Prisma.XOR<Prisma.rutaUpdateWithoutPaisInput, Prisma.rutaUncheckedUpdateWithoutPaisInput>;
    create: Prisma.XOR<Prisma.rutaCreateWithoutPaisInput, Prisma.rutaUncheckedCreateWithoutPaisInput>;
};
export type rutaUpdateWithWhereUniqueWithoutPaisInput = {
    where: Prisma.rutaWhereUniqueInput;
    data: Prisma.XOR<Prisma.rutaUpdateWithoutPaisInput, Prisma.rutaUncheckedUpdateWithoutPaisInput>;
};
export type rutaUpdateManyWithWhereWithoutPaisInput = {
    where: Prisma.rutaScalarWhereInput;
    data: Prisma.XOR<Prisma.rutaUpdateManyMutationInput, Prisma.rutaUncheckedUpdateManyWithoutPaisInput>;
};
export type rutaScalarWhereInput = {
    AND?: Prisma.rutaScalarWhereInput | Prisma.rutaScalarWhereInput[];
    OR?: Prisma.rutaScalarWhereInput[];
    NOT?: Prisma.rutaScalarWhereInput | Prisma.rutaScalarWhereInput[];
    id_ruta?: Prisma.IntFilter<"ruta"> | number;
    id_pais?: Prisma.IntNullableFilter<"ruta"> | number | null;
    id_eps?: Prisma.IntNullableFilter<"ruta"> | number | null;
    id_localidad?: Prisma.IntNullableFilter<"ruta"> | number | null;
    codigo_ruta?: Prisma.StringNullableFilter<"ruta"> | string | null;
    tipo_ruta?: Prisma.StringNullableFilter<"ruta"> | string | null;
    zona_operativa?: Prisma.StringNullableFilter<"ruta"> | string | null;
    estado?: Prisma.StringNullableFilter<"ruta"> | string | null;
};
export type rutaCreateWithoutEpsInput = {
    codigo_ruta?: string | null;
    tipo_ruta?: string | null;
    zona_operativa?: string | null;
    estado?: string | null;
    pais?: Prisma.paisCreateNestedOneWithoutRutasInput;
    localidad?: Prisma.localidadCreateNestedOneWithoutRutasInput;
    suministros?: Prisma.suministroCreateNestedManyWithoutRutaInput;
};
export type rutaUncheckedCreateWithoutEpsInput = {
    id_ruta?: number;
    id_pais?: number | null;
    id_localidad?: number | null;
    codigo_ruta?: string | null;
    tipo_ruta?: string | null;
    zona_operativa?: string | null;
    estado?: string | null;
    suministros?: Prisma.suministroUncheckedCreateNestedManyWithoutRutaInput;
};
export type rutaCreateOrConnectWithoutEpsInput = {
    where: Prisma.rutaWhereUniqueInput;
    create: Prisma.XOR<Prisma.rutaCreateWithoutEpsInput, Prisma.rutaUncheckedCreateWithoutEpsInput>;
};
export type rutaCreateManyEpsInputEnvelope = {
    data: Prisma.rutaCreateManyEpsInput | Prisma.rutaCreateManyEpsInput[];
    skipDuplicates?: boolean;
};
export type rutaUpsertWithWhereUniqueWithoutEpsInput = {
    where: Prisma.rutaWhereUniqueInput;
    update: Prisma.XOR<Prisma.rutaUpdateWithoutEpsInput, Prisma.rutaUncheckedUpdateWithoutEpsInput>;
    create: Prisma.XOR<Prisma.rutaCreateWithoutEpsInput, Prisma.rutaUncheckedCreateWithoutEpsInput>;
};
export type rutaUpdateWithWhereUniqueWithoutEpsInput = {
    where: Prisma.rutaWhereUniqueInput;
    data: Prisma.XOR<Prisma.rutaUpdateWithoutEpsInput, Prisma.rutaUncheckedUpdateWithoutEpsInput>;
};
export type rutaUpdateManyWithWhereWithoutEpsInput = {
    where: Prisma.rutaScalarWhereInput;
    data: Prisma.XOR<Prisma.rutaUpdateManyMutationInput, Prisma.rutaUncheckedUpdateManyWithoutEpsInput>;
};
export type rutaCreateWithoutLocalidadInput = {
    codigo_ruta?: string | null;
    tipo_ruta?: string | null;
    zona_operativa?: string | null;
    estado?: string | null;
    pais?: Prisma.paisCreateNestedOneWithoutRutasInput;
    eps?: Prisma.epsCreateNestedOneWithoutRutasInput;
    suministros?: Prisma.suministroCreateNestedManyWithoutRutaInput;
};
export type rutaUncheckedCreateWithoutLocalidadInput = {
    id_ruta?: number;
    id_pais?: number | null;
    id_eps?: number | null;
    codigo_ruta?: string | null;
    tipo_ruta?: string | null;
    zona_operativa?: string | null;
    estado?: string | null;
    suministros?: Prisma.suministroUncheckedCreateNestedManyWithoutRutaInput;
};
export type rutaCreateOrConnectWithoutLocalidadInput = {
    where: Prisma.rutaWhereUniqueInput;
    create: Prisma.XOR<Prisma.rutaCreateWithoutLocalidadInput, Prisma.rutaUncheckedCreateWithoutLocalidadInput>;
};
export type rutaCreateManyLocalidadInputEnvelope = {
    data: Prisma.rutaCreateManyLocalidadInput | Prisma.rutaCreateManyLocalidadInput[];
    skipDuplicates?: boolean;
};
export type rutaUpsertWithWhereUniqueWithoutLocalidadInput = {
    where: Prisma.rutaWhereUniqueInput;
    update: Prisma.XOR<Prisma.rutaUpdateWithoutLocalidadInput, Prisma.rutaUncheckedUpdateWithoutLocalidadInput>;
    create: Prisma.XOR<Prisma.rutaCreateWithoutLocalidadInput, Prisma.rutaUncheckedCreateWithoutLocalidadInput>;
};
export type rutaUpdateWithWhereUniqueWithoutLocalidadInput = {
    where: Prisma.rutaWhereUniqueInput;
    data: Prisma.XOR<Prisma.rutaUpdateWithoutLocalidadInput, Prisma.rutaUncheckedUpdateWithoutLocalidadInput>;
};
export type rutaUpdateManyWithWhereWithoutLocalidadInput = {
    where: Prisma.rutaScalarWhereInput;
    data: Prisma.XOR<Prisma.rutaUpdateManyMutationInput, Prisma.rutaUncheckedUpdateManyWithoutLocalidadInput>;
};
export type rutaCreateWithoutSuministrosInput = {
    codigo_ruta?: string | null;
    tipo_ruta?: string | null;
    zona_operativa?: string | null;
    estado?: string | null;
    pais?: Prisma.paisCreateNestedOneWithoutRutasInput;
    eps?: Prisma.epsCreateNestedOneWithoutRutasInput;
    localidad?: Prisma.localidadCreateNestedOneWithoutRutasInput;
};
export type rutaUncheckedCreateWithoutSuministrosInput = {
    id_ruta?: number;
    id_pais?: number | null;
    id_eps?: number | null;
    id_localidad?: number | null;
    codigo_ruta?: string | null;
    tipo_ruta?: string | null;
    zona_operativa?: string | null;
    estado?: string | null;
};
export type rutaCreateOrConnectWithoutSuministrosInput = {
    where: Prisma.rutaWhereUniqueInput;
    create: Prisma.XOR<Prisma.rutaCreateWithoutSuministrosInput, Prisma.rutaUncheckedCreateWithoutSuministrosInput>;
};
export type rutaUpsertWithoutSuministrosInput = {
    update: Prisma.XOR<Prisma.rutaUpdateWithoutSuministrosInput, Prisma.rutaUncheckedUpdateWithoutSuministrosInput>;
    create: Prisma.XOR<Prisma.rutaCreateWithoutSuministrosInput, Prisma.rutaUncheckedCreateWithoutSuministrosInput>;
    where?: Prisma.rutaWhereInput;
};
export type rutaUpdateToOneWithWhereWithoutSuministrosInput = {
    where?: Prisma.rutaWhereInput;
    data: Prisma.XOR<Prisma.rutaUpdateWithoutSuministrosInput, Prisma.rutaUncheckedUpdateWithoutSuministrosInput>;
};
export type rutaUpdateWithoutSuministrosInput = {
    codigo_ruta?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    tipo_ruta?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    zona_operativa?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pais?: Prisma.paisUpdateOneWithoutRutasNestedInput;
    eps?: Prisma.epsUpdateOneWithoutRutasNestedInput;
    localidad?: Prisma.localidadUpdateOneWithoutRutasNestedInput;
};
export type rutaUncheckedUpdateWithoutSuministrosInput = {
    id_ruta?: Prisma.IntFieldUpdateOperationsInput | number;
    id_pais?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_localidad?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    codigo_ruta?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    tipo_ruta?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    zona_operativa?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type rutaCreateManyPaisInput = {
    id_ruta?: number;
    id_eps?: number | null;
    id_localidad?: number | null;
    codigo_ruta?: string | null;
    tipo_ruta?: string | null;
    zona_operativa?: string | null;
    estado?: string | null;
};
export type rutaUpdateWithoutPaisInput = {
    codigo_ruta?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    tipo_ruta?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    zona_operativa?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    eps?: Prisma.epsUpdateOneWithoutRutasNestedInput;
    localidad?: Prisma.localidadUpdateOneWithoutRutasNestedInput;
    suministros?: Prisma.suministroUpdateManyWithoutRutaNestedInput;
};
export type rutaUncheckedUpdateWithoutPaisInput = {
    id_ruta?: Prisma.IntFieldUpdateOperationsInput | number;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_localidad?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    codigo_ruta?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    tipo_ruta?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    zona_operativa?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    suministros?: Prisma.suministroUncheckedUpdateManyWithoutRutaNestedInput;
};
export type rutaUncheckedUpdateManyWithoutPaisInput = {
    id_ruta?: Prisma.IntFieldUpdateOperationsInput | number;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_localidad?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    codigo_ruta?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    tipo_ruta?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    zona_operativa?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type rutaCreateManyEpsInput = {
    id_ruta?: number;
    id_pais?: number | null;
    id_localidad?: number | null;
    codigo_ruta?: string | null;
    tipo_ruta?: string | null;
    zona_operativa?: string | null;
    estado?: string | null;
};
export type rutaUpdateWithoutEpsInput = {
    codigo_ruta?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    tipo_ruta?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    zona_operativa?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pais?: Prisma.paisUpdateOneWithoutRutasNestedInput;
    localidad?: Prisma.localidadUpdateOneWithoutRutasNestedInput;
    suministros?: Prisma.suministroUpdateManyWithoutRutaNestedInput;
};
export type rutaUncheckedUpdateWithoutEpsInput = {
    id_ruta?: Prisma.IntFieldUpdateOperationsInput | number;
    id_pais?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_localidad?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    codigo_ruta?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    tipo_ruta?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    zona_operativa?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    suministros?: Prisma.suministroUncheckedUpdateManyWithoutRutaNestedInput;
};
export type rutaUncheckedUpdateManyWithoutEpsInput = {
    id_ruta?: Prisma.IntFieldUpdateOperationsInput | number;
    id_pais?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_localidad?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    codigo_ruta?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    tipo_ruta?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    zona_operativa?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type rutaCreateManyLocalidadInput = {
    id_ruta?: number;
    id_pais?: number | null;
    id_eps?: number | null;
    codigo_ruta?: string | null;
    tipo_ruta?: string | null;
    zona_operativa?: string | null;
    estado?: string | null;
};
export type rutaUpdateWithoutLocalidadInput = {
    codigo_ruta?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    tipo_ruta?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    zona_operativa?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pais?: Prisma.paisUpdateOneWithoutRutasNestedInput;
    eps?: Prisma.epsUpdateOneWithoutRutasNestedInput;
    suministros?: Prisma.suministroUpdateManyWithoutRutaNestedInput;
};
export type rutaUncheckedUpdateWithoutLocalidadInput = {
    id_ruta?: Prisma.IntFieldUpdateOperationsInput | number;
    id_pais?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    codigo_ruta?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    tipo_ruta?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    zona_operativa?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    suministros?: Prisma.suministroUncheckedUpdateManyWithoutRutaNestedInput;
};
export type rutaUncheckedUpdateManyWithoutLocalidadInput = {
    id_ruta?: Prisma.IntFieldUpdateOperationsInput | number;
    id_pais?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    codigo_ruta?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    tipo_ruta?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    zona_operativa?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
/**
 * Count Type RutaCountOutputType
 */
export type RutaCountOutputType = {
    suministros: number;
};
export type RutaCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    suministros?: boolean | RutaCountOutputTypeCountSuministrosArgs;
};
/**
 * RutaCountOutputType without action
 */
export type RutaCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RutaCountOutputType
     */
    select?: Prisma.RutaCountOutputTypeSelect<ExtArgs> | null;
};
/**
 * RutaCountOutputType without action
 */
export type RutaCountOutputTypeCountSuministrosArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.suministroWhereInput;
};
export type rutaSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id_ruta?: boolean;
    id_pais?: boolean;
    id_eps?: boolean;
    id_localidad?: boolean;
    codigo_ruta?: boolean;
    tipo_ruta?: boolean;
    zona_operativa?: boolean;
    estado?: boolean;
    pais?: boolean | Prisma.ruta$paisArgs<ExtArgs>;
    eps?: boolean | Prisma.ruta$epsArgs<ExtArgs>;
    localidad?: boolean | Prisma.ruta$localidadArgs<ExtArgs>;
    suministros?: boolean | Prisma.ruta$suministrosArgs<ExtArgs>;
    _count?: boolean | Prisma.RutaCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["ruta"]>;
export type rutaSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id_ruta?: boolean;
    id_pais?: boolean;
    id_eps?: boolean;
    id_localidad?: boolean;
    codigo_ruta?: boolean;
    tipo_ruta?: boolean;
    zona_operativa?: boolean;
    estado?: boolean;
    pais?: boolean | Prisma.ruta$paisArgs<ExtArgs>;
    eps?: boolean | Prisma.ruta$epsArgs<ExtArgs>;
    localidad?: boolean | Prisma.ruta$localidadArgs<ExtArgs>;
}, ExtArgs["result"]["ruta"]>;
export type rutaSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id_ruta?: boolean;
    id_pais?: boolean;
    id_eps?: boolean;
    id_localidad?: boolean;
    codigo_ruta?: boolean;
    tipo_ruta?: boolean;
    zona_operativa?: boolean;
    estado?: boolean;
    pais?: boolean | Prisma.ruta$paisArgs<ExtArgs>;
    eps?: boolean | Prisma.ruta$epsArgs<ExtArgs>;
    localidad?: boolean | Prisma.ruta$localidadArgs<ExtArgs>;
}, ExtArgs["result"]["ruta"]>;
export type rutaSelectScalar = {
    id_ruta?: boolean;
    id_pais?: boolean;
    id_eps?: boolean;
    id_localidad?: boolean;
    codigo_ruta?: boolean;
    tipo_ruta?: boolean;
    zona_operativa?: boolean;
    estado?: boolean;
};
export type rutaOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id_ruta" | "id_pais" | "id_eps" | "id_localidad" | "codigo_ruta" | "tipo_ruta" | "zona_operativa" | "estado", ExtArgs["result"]["ruta"]>;
export type rutaInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    pais?: boolean | Prisma.ruta$paisArgs<ExtArgs>;
    eps?: boolean | Prisma.ruta$epsArgs<ExtArgs>;
    localidad?: boolean | Prisma.ruta$localidadArgs<ExtArgs>;
    suministros?: boolean | Prisma.ruta$suministrosArgs<ExtArgs>;
    _count?: boolean | Prisma.RutaCountOutputTypeDefaultArgs<ExtArgs>;
};
export type rutaIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    pais?: boolean | Prisma.ruta$paisArgs<ExtArgs>;
    eps?: boolean | Prisma.ruta$epsArgs<ExtArgs>;
    localidad?: boolean | Prisma.ruta$localidadArgs<ExtArgs>;
};
export type rutaIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    pais?: boolean | Prisma.ruta$paisArgs<ExtArgs>;
    eps?: boolean | Prisma.ruta$epsArgs<ExtArgs>;
    localidad?: boolean | Prisma.ruta$localidadArgs<ExtArgs>;
};
export type $rutaPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "ruta";
    objects: {
        pais: Prisma.$paisPayload<ExtArgs> | null;
        eps: Prisma.$epsPayload<ExtArgs> | null;
        localidad: Prisma.$localidadPayload<ExtArgs> | null;
        suministros: Prisma.$suministroPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id_ruta: number;
        id_pais: number | null;
        id_eps: number | null;
        id_localidad: number | null;
        codigo_ruta: string | null;
        tipo_ruta: string | null;
        zona_operativa: string | null;
        estado: string | null;
    }, ExtArgs["result"]["ruta"]>;
    composites: {};
};
export type rutaGetPayload<S extends boolean | null | undefined | rutaDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$rutaPayload, S>;
export type rutaCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<rutaFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: RutaCountAggregateInputType | true;
};
export interface rutaDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['ruta'];
        meta: {
            name: 'ruta';
        };
    };
    /**
     * Find zero or one Ruta that matches the filter.
     * @param {rutaFindUniqueArgs} args - Arguments to find a Ruta
     * @example
     * // Get one Ruta
     * const ruta = await prisma.ruta.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends rutaFindUniqueArgs>(args: Prisma.SelectSubset<T, rutaFindUniqueArgs<ExtArgs>>): Prisma.Prisma__rutaClient<runtime.Types.Result.GetResult<Prisma.$rutaPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one Ruta that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {rutaFindUniqueOrThrowArgs} args - Arguments to find a Ruta
     * @example
     * // Get one Ruta
     * const ruta = await prisma.ruta.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends rutaFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, rutaFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__rutaClient<runtime.Types.Result.GetResult<Prisma.$rutaPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Ruta that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {rutaFindFirstArgs} args - Arguments to find a Ruta
     * @example
     * // Get one Ruta
     * const ruta = await prisma.ruta.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends rutaFindFirstArgs>(args?: Prisma.SelectSubset<T, rutaFindFirstArgs<ExtArgs>>): Prisma.Prisma__rutaClient<runtime.Types.Result.GetResult<Prisma.$rutaPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Ruta that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {rutaFindFirstOrThrowArgs} args - Arguments to find a Ruta
     * @example
     * // Get one Ruta
     * const ruta = await prisma.ruta.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends rutaFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, rutaFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__rutaClient<runtime.Types.Result.GetResult<Prisma.$rutaPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more Rutas that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {rutaFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Rutas
     * const rutas = await prisma.ruta.findMany()
     *
     * // Get first 10 Rutas
     * const rutas = await prisma.ruta.findMany({ take: 10 })
     *
     * // Only select the `id_ruta`
     * const rutaWithId_rutaOnly = await prisma.ruta.findMany({ select: { id_ruta: true } })
     *
     */
    findMany<T extends rutaFindManyArgs>(args?: Prisma.SelectSubset<T, rutaFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$rutaPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a Ruta.
     * @param {rutaCreateArgs} args - Arguments to create a Ruta.
     * @example
     * // Create one Ruta
     * const Ruta = await prisma.ruta.create({
     *   data: {
     *     // ... data to create a Ruta
     *   }
     * })
     *
     */
    create<T extends rutaCreateArgs>(args: Prisma.SelectSubset<T, rutaCreateArgs<ExtArgs>>): Prisma.Prisma__rutaClient<runtime.Types.Result.GetResult<Prisma.$rutaPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many Rutas.
     * @param {rutaCreateManyArgs} args - Arguments to create many Rutas.
     * @example
     * // Create many Rutas
     * const ruta = await prisma.ruta.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends rutaCreateManyArgs>(args?: Prisma.SelectSubset<T, rutaCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create many Rutas and returns the data saved in the database.
     * @param {rutaCreateManyAndReturnArgs} args - Arguments to create many Rutas.
     * @example
     * // Create many Rutas
     * const ruta = await prisma.ruta.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many Rutas and only return the `id_ruta`
     * const rutaWithId_rutaOnly = await prisma.ruta.createManyAndReturn({
     *   select: { id_ruta: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends rutaCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, rutaCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$rutaPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    /**
     * Delete a Ruta.
     * @param {rutaDeleteArgs} args - Arguments to delete one Ruta.
     * @example
     * // Delete one Ruta
     * const Ruta = await prisma.ruta.delete({
     *   where: {
     *     // ... filter to delete one Ruta
     *   }
     * })
     *
     */
    delete<T extends rutaDeleteArgs>(args: Prisma.SelectSubset<T, rutaDeleteArgs<ExtArgs>>): Prisma.Prisma__rutaClient<runtime.Types.Result.GetResult<Prisma.$rutaPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one Ruta.
     * @param {rutaUpdateArgs} args - Arguments to update one Ruta.
     * @example
     * // Update one Ruta
     * const ruta = await prisma.ruta.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends rutaUpdateArgs>(args: Prisma.SelectSubset<T, rutaUpdateArgs<ExtArgs>>): Prisma.Prisma__rutaClient<runtime.Types.Result.GetResult<Prisma.$rutaPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more Rutas.
     * @param {rutaDeleteManyArgs} args - Arguments to filter Rutas to delete.
     * @example
     * // Delete a few Rutas
     * const { count } = await prisma.ruta.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends rutaDeleteManyArgs>(args?: Prisma.SelectSubset<T, rutaDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Rutas.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {rutaUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Rutas
     * const ruta = await prisma.ruta.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends rutaUpdateManyArgs>(args: Prisma.SelectSubset<T, rutaUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Rutas and returns the data updated in the database.
     * @param {rutaUpdateManyAndReturnArgs} args - Arguments to update many Rutas.
     * @example
     * // Update many Rutas
     * const ruta = await prisma.ruta.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more Rutas and only return the `id_ruta`
     * const rutaWithId_rutaOnly = await prisma.ruta.updateManyAndReturn({
     *   select: { id_ruta: true },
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
    updateManyAndReturn<T extends rutaUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, rutaUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$rutaPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    /**
     * Create or update one Ruta.
     * @param {rutaUpsertArgs} args - Arguments to update or create a Ruta.
     * @example
     * // Update or create a Ruta
     * const ruta = await prisma.ruta.upsert({
     *   create: {
     *     // ... data to create a Ruta
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Ruta we want to update
     *   }
     * })
     */
    upsert<T extends rutaUpsertArgs>(args: Prisma.SelectSubset<T, rutaUpsertArgs<ExtArgs>>): Prisma.Prisma__rutaClient<runtime.Types.Result.GetResult<Prisma.$rutaPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of Rutas.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {rutaCountArgs} args - Arguments to filter Rutas to count.
     * @example
     * // Count the number of Rutas
     * const count = await prisma.ruta.count({
     *   where: {
     *     // ... the filter for the Rutas we want to count
     *   }
     * })
    **/
    count<T extends rutaCountArgs>(args?: Prisma.Subset<T, rutaCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], RutaCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a Ruta.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RutaAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends RutaAggregateArgs>(args: Prisma.Subset<T, RutaAggregateArgs>): Prisma.PrismaPromise<GetRutaAggregateType<T>>;
    /**
     * Group by Ruta.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {rutaGroupByArgs} args - Group by arguments.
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
    groupBy<T extends rutaGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: rutaGroupByArgs['orderBy'];
    } : {
        orderBy?: rutaGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, rutaGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetRutaGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the ruta model
     */
    readonly fields: rutaFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for ruta.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__rutaClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    pais<T extends Prisma.ruta$paisArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.ruta$paisArgs<ExtArgs>>): Prisma.Prisma__paisClient<runtime.Types.Result.GetResult<Prisma.$paisPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    eps<T extends Prisma.ruta$epsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.ruta$epsArgs<ExtArgs>>): Prisma.Prisma__epsClient<runtime.Types.Result.GetResult<Prisma.$epsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    localidad<T extends Prisma.ruta$localidadArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.ruta$localidadArgs<ExtArgs>>): Prisma.Prisma__localidadClient<runtime.Types.Result.GetResult<Prisma.$localidadPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    suministros<T extends Prisma.ruta$suministrosArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.ruta$suministrosArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$suministroPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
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
 * Fields of the ruta model
 */
export interface rutaFieldRefs {
    readonly id_ruta: Prisma.FieldRef<"ruta", 'Int'>;
    readonly id_pais: Prisma.FieldRef<"ruta", 'Int'>;
    readonly id_eps: Prisma.FieldRef<"ruta", 'Int'>;
    readonly id_localidad: Prisma.FieldRef<"ruta", 'Int'>;
    readonly codigo_ruta: Prisma.FieldRef<"ruta", 'String'>;
    readonly tipo_ruta: Prisma.FieldRef<"ruta", 'String'>;
    readonly zona_operativa: Prisma.FieldRef<"ruta", 'String'>;
    readonly estado: Prisma.FieldRef<"ruta", 'String'>;
}
/**
 * ruta findUnique
 */
export type rutaFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which ruta to fetch.
     */
    where: Prisma.rutaWhereUniqueInput;
};
/**
 * ruta findUniqueOrThrow
 */
export type rutaFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which ruta to fetch.
     */
    where: Prisma.rutaWhereUniqueInput;
};
/**
 * ruta findFirst
 */
export type rutaFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which ruta to fetch.
     */
    where?: Prisma.rutaWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of rutas to fetch.
     */
    orderBy?: Prisma.rutaOrderByWithRelationInput | Prisma.rutaOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for rutas.
     */
    cursor?: Prisma.rutaWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` rutas from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` rutas.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of rutas.
     */
    distinct?: Prisma.RutaScalarFieldEnum | Prisma.RutaScalarFieldEnum[];
};
/**
 * ruta findFirstOrThrow
 */
export type rutaFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which ruta to fetch.
     */
    where?: Prisma.rutaWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of rutas to fetch.
     */
    orderBy?: Prisma.rutaOrderByWithRelationInput | Prisma.rutaOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for rutas.
     */
    cursor?: Prisma.rutaWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` rutas from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` rutas.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of rutas.
     */
    distinct?: Prisma.RutaScalarFieldEnum | Prisma.RutaScalarFieldEnum[];
};
/**
 * ruta findMany
 */
export type rutaFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which rutas to fetch.
     */
    where?: Prisma.rutaWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of rutas to fetch.
     */
    orderBy?: Prisma.rutaOrderByWithRelationInput | Prisma.rutaOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing rutas.
     */
    cursor?: Prisma.rutaWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` rutas from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` rutas.
     */
    skip?: number;
    distinct?: Prisma.RutaScalarFieldEnum | Prisma.RutaScalarFieldEnum[];
};
/**
 * ruta create
 */
export type rutaCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to create a ruta.
     */
    data?: Prisma.XOR<Prisma.rutaCreateInput, Prisma.rutaUncheckedCreateInput>;
};
/**
 * ruta createMany
 */
export type rutaCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many rutas.
     */
    data: Prisma.rutaCreateManyInput | Prisma.rutaCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * ruta createManyAndReturn
 */
export type rutaCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ruta
     */
    select?: Prisma.rutaSelectCreateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the ruta
     */
    omit?: Prisma.rutaOmit<ExtArgs> | null;
    /**
     * The data used to create many rutas.
     */
    data: Prisma.rutaCreateManyInput | Prisma.rutaCreateManyInput[];
    skipDuplicates?: boolean;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.rutaIncludeCreateManyAndReturn<ExtArgs> | null;
};
/**
 * ruta update
 */
export type rutaUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to update a ruta.
     */
    data: Prisma.XOR<Prisma.rutaUpdateInput, Prisma.rutaUncheckedUpdateInput>;
    /**
     * Choose, which ruta to update.
     */
    where: Prisma.rutaWhereUniqueInput;
};
/**
 * ruta updateMany
 */
export type rutaUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update rutas.
     */
    data: Prisma.XOR<Prisma.rutaUpdateManyMutationInput, Prisma.rutaUncheckedUpdateManyInput>;
    /**
     * Filter which rutas to update
     */
    where?: Prisma.rutaWhereInput;
    /**
     * Limit how many rutas to update.
     */
    limit?: number;
};
/**
 * ruta updateManyAndReturn
 */
export type rutaUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ruta
     */
    select?: Prisma.rutaSelectUpdateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the ruta
     */
    omit?: Prisma.rutaOmit<ExtArgs> | null;
    /**
     * The data used to update rutas.
     */
    data: Prisma.XOR<Prisma.rutaUpdateManyMutationInput, Prisma.rutaUncheckedUpdateManyInput>;
    /**
     * Filter which rutas to update
     */
    where?: Prisma.rutaWhereInput;
    /**
     * Limit how many rutas to update.
     */
    limit?: number;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.rutaIncludeUpdateManyAndReturn<ExtArgs> | null;
};
/**
 * ruta upsert
 */
export type rutaUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The filter to search for the ruta to update in case it exists.
     */
    where: Prisma.rutaWhereUniqueInput;
    /**
     * In case the ruta found by the `where` argument doesn't exist, create a new ruta with this data.
     */
    create: Prisma.XOR<Prisma.rutaCreateInput, Prisma.rutaUncheckedCreateInput>;
    /**
     * In case the ruta was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.rutaUpdateInput, Prisma.rutaUncheckedUpdateInput>;
};
/**
 * ruta delete
 */
export type rutaDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter which ruta to delete.
     */
    where: Prisma.rutaWhereUniqueInput;
};
/**
 * ruta deleteMany
 */
export type rutaDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which rutas to delete
     */
    where?: Prisma.rutaWhereInput;
    /**
     * Limit how many rutas to delete.
     */
    limit?: number;
};
/**
 * ruta.pais
 */
export type ruta$paisArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * ruta.eps
 */
export type ruta$epsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * ruta.localidad
 */
export type ruta$localidadArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
};
/**
 * ruta.suministros
 */
export type ruta$suministrosArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * ruta without action
 */
export type rutaDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
};
export {};
//# sourceMappingURL=ruta.d.ts.map