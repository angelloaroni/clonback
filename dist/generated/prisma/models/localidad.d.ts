import type * as runtime from "@prisma/client/runtime/library";
import type * as Prisma from "../internal/prismaNamespace.js";
/**
 * Model localidad
 *
 */
export type localidadModel = runtime.Types.Result.DefaultSelection<Prisma.$localidadPayload>;
export type AggregateLocalidad = {
    _count: LocalidadCountAggregateOutputType | null;
    _avg: LocalidadAvgAggregateOutputType | null;
    _sum: LocalidadSumAggregateOutputType | null;
    _min: LocalidadMinAggregateOutputType | null;
    _max: LocalidadMaxAggregateOutputType | null;
};
export type LocalidadAvgAggregateOutputType = {
    id_localidad: number | null;
    id_eps: number | null;
};
export type LocalidadSumAggregateOutputType = {
    id_localidad: number | null;
    id_eps: number | null;
};
export type LocalidadMinAggregateOutputType = {
    id_localidad: number | null;
    id_eps: number | null;
    nombre_localidad: string | null;
    tipo_localidad: string | null;
    estado: string | null;
};
export type LocalidadMaxAggregateOutputType = {
    id_localidad: number | null;
    id_eps: number | null;
    nombre_localidad: string | null;
    tipo_localidad: string | null;
    estado: string | null;
};
export type LocalidadCountAggregateOutputType = {
    id_localidad: number;
    id_eps: number;
    nombre_localidad: number;
    tipo_localidad: number;
    estado: number;
    _all: number;
};
export type LocalidadAvgAggregateInputType = {
    id_localidad?: true;
    id_eps?: true;
};
export type LocalidadSumAggregateInputType = {
    id_localidad?: true;
    id_eps?: true;
};
export type LocalidadMinAggregateInputType = {
    id_localidad?: true;
    id_eps?: true;
    nombre_localidad?: true;
    tipo_localidad?: true;
    estado?: true;
};
export type LocalidadMaxAggregateInputType = {
    id_localidad?: true;
    id_eps?: true;
    nombre_localidad?: true;
    tipo_localidad?: true;
    estado?: true;
};
export type LocalidadCountAggregateInputType = {
    id_localidad?: true;
    id_eps?: true;
    nombre_localidad?: true;
    tipo_localidad?: true;
    estado?: true;
    _all?: true;
};
export type LocalidadAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which localidad to aggregate.
     */
    where?: Prisma.localidadWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of localidads to fetch.
     */
    orderBy?: Prisma.localidadOrderByWithRelationInput | Prisma.localidadOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.localidadWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` localidads from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` localidads.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned localidads
    **/
    _count?: true | LocalidadCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
    **/
    _avg?: LocalidadAvgAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
    **/
    _sum?: LocalidadSumAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: LocalidadMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: LocalidadMaxAggregateInputType;
};
export type GetLocalidadAggregateType<T extends LocalidadAggregateArgs> = {
    [P in keyof T & keyof AggregateLocalidad]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateLocalidad[P]> : Prisma.GetScalarType<T[P], AggregateLocalidad[P]>;
};
export type localidadGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.localidadWhereInput;
    orderBy?: Prisma.localidadOrderByWithAggregationInput | Prisma.localidadOrderByWithAggregationInput[];
    by: Prisma.LocalidadScalarFieldEnum[] | Prisma.LocalidadScalarFieldEnum;
    having?: Prisma.localidadScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: LocalidadCountAggregateInputType | true;
    _avg?: LocalidadAvgAggregateInputType;
    _sum?: LocalidadSumAggregateInputType;
    _min?: LocalidadMinAggregateInputType;
    _max?: LocalidadMaxAggregateInputType;
};
export type LocalidadGroupByOutputType = {
    id_localidad: number;
    id_eps: number | null;
    nombre_localidad: string | null;
    tipo_localidad: string | null;
    estado: string | null;
    _count: LocalidadCountAggregateOutputType | null;
    _avg: LocalidadAvgAggregateOutputType | null;
    _sum: LocalidadSumAggregateOutputType | null;
    _min: LocalidadMinAggregateOutputType | null;
    _max: LocalidadMaxAggregateOutputType | null;
};
type GetLocalidadGroupByPayload<T extends localidadGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<LocalidadGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof LocalidadGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], LocalidadGroupByOutputType[P]> : Prisma.GetScalarType<T[P], LocalidadGroupByOutputType[P]>;
}>>;
export type localidadWhereInput = {
    AND?: Prisma.localidadWhereInput | Prisma.localidadWhereInput[];
    OR?: Prisma.localidadWhereInput[];
    NOT?: Prisma.localidadWhereInput | Prisma.localidadWhereInput[];
    id_localidad?: Prisma.IntFilter<"localidad"> | number;
    id_eps?: Prisma.IntNullableFilter<"localidad"> | number | null;
    nombre_localidad?: Prisma.StringNullableFilter<"localidad"> | string | null;
    tipo_localidad?: Prisma.StringNullableFilter<"localidad"> | string | null;
    estado?: Prisma.StringNullableFilter<"localidad"> | string | null;
    eps?: Prisma.XOR<Prisma.EpsNullableScalarRelationFilter, Prisma.epsWhereInput> | null;
    rutas?: Prisma.RutaListRelationFilter;
};
export type localidadOrderByWithRelationInput = {
    id_localidad?: Prisma.SortOrder;
    id_eps?: Prisma.SortOrderInput | Prisma.SortOrder;
    nombre_localidad?: Prisma.SortOrderInput | Prisma.SortOrder;
    tipo_localidad?: Prisma.SortOrderInput | Prisma.SortOrder;
    estado?: Prisma.SortOrderInput | Prisma.SortOrder;
    eps?: Prisma.epsOrderByWithRelationInput;
    rutas?: Prisma.rutaOrderByRelationAggregateInput;
};
export type localidadWhereUniqueInput = Prisma.AtLeast<{
    id_localidad?: number;
    AND?: Prisma.localidadWhereInput | Prisma.localidadWhereInput[];
    OR?: Prisma.localidadWhereInput[];
    NOT?: Prisma.localidadWhereInput | Prisma.localidadWhereInput[];
    id_eps?: Prisma.IntNullableFilter<"localidad"> | number | null;
    nombre_localidad?: Prisma.StringNullableFilter<"localidad"> | string | null;
    tipo_localidad?: Prisma.StringNullableFilter<"localidad"> | string | null;
    estado?: Prisma.StringNullableFilter<"localidad"> | string | null;
    eps?: Prisma.XOR<Prisma.EpsNullableScalarRelationFilter, Prisma.epsWhereInput> | null;
    rutas?: Prisma.RutaListRelationFilter;
}, "id_localidad">;
export type localidadOrderByWithAggregationInput = {
    id_localidad?: Prisma.SortOrder;
    id_eps?: Prisma.SortOrderInput | Prisma.SortOrder;
    nombre_localidad?: Prisma.SortOrderInput | Prisma.SortOrder;
    tipo_localidad?: Prisma.SortOrderInput | Prisma.SortOrder;
    estado?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.localidadCountOrderByAggregateInput;
    _avg?: Prisma.localidadAvgOrderByAggregateInput;
    _max?: Prisma.localidadMaxOrderByAggregateInput;
    _min?: Prisma.localidadMinOrderByAggregateInput;
    _sum?: Prisma.localidadSumOrderByAggregateInput;
};
export type localidadScalarWhereWithAggregatesInput = {
    AND?: Prisma.localidadScalarWhereWithAggregatesInput | Prisma.localidadScalarWhereWithAggregatesInput[];
    OR?: Prisma.localidadScalarWhereWithAggregatesInput[];
    NOT?: Prisma.localidadScalarWhereWithAggregatesInput | Prisma.localidadScalarWhereWithAggregatesInput[];
    id_localidad?: Prisma.IntWithAggregatesFilter<"localidad"> | number;
    id_eps?: Prisma.IntNullableWithAggregatesFilter<"localidad"> | number | null;
    nombre_localidad?: Prisma.StringNullableWithAggregatesFilter<"localidad"> | string | null;
    tipo_localidad?: Prisma.StringNullableWithAggregatesFilter<"localidad"> | string | null;
    estado?: Prisma.StringNullableWithAggregatesFilter<"localidad"> | string | null;
};
export type localidadCreateInput = {
    nombre_localidad?: string | null;
    tipo_localidad?: string | null;
    estado?: string | null;
    eps?: Prisma.epsCreateNestedOneWithoutLocalidadesInput;
    rutas?: Prisma.rutaCreateNestedManyWithoutLocalidadInput;
};
export type localidadUncheckedCreateInput = {
    id_localidad?: number;
    id_eps?: number | null;
    nombre_localidad?: string | null;
    tipo_localidad?: string | null;
    estado?: string | null;
    rutas?: Prisma.rutaUncheckedCreateNestedManyWithoutLocalidadInput;
};
export type localidadUpdateInput = {
    nombre_localidad?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    tipo_localidad?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    eps?: Prisma.epsUpdateOneWithoutLocalidadesNestedInput;
    rutas?: Prisma.rutaUpdateManyWithoutLocalidadNestedInput;
};
export type localidadUncheckedUpdateInput = {
    id_localidad?: Prisma.IntFieldUpdateOperationsInput | number;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    nombre_localidad?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    tipo_localidad?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    rutas?: Prisma.rutaUncheckedUpdateManyWithoutLocalidadNestedInput;
};
export type localidadCreateManyInput = {
    id_localidad?: number;
    id_eps?: number | null;
    nombre_localidad?: string | null;
    tipo_localidad?: string | null;
    estado?: string | null;
};
export type localidadUpdateManyMutationInput = {
    nombre_localidad?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    tipo_localidad?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type localidadUncheckedUpdateManyInput = {
    id_localidad?: Prisma.IntFieldUpdateOperationsInput | number;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    nombre_localidad?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    tipo_localidad?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type LocalidadListRelationFilter = {
    every?: Prisma.localidadWhereInput;
    some?: Prisma.localidadWhereInput;
    none?: Prisma.localidadWhereInput;
};
export type localidadOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type localidadCountOrderByAggregateInput = {
    id_localidad?: Prisma.SortOrder;
    id_eps?: Prisma.SortOrder;
    nombre_localidad?: Prisma.SortOrder;
    tipo_localidad?: Prisma.SortOrder;
    estado?: Prisma.SortOrder;
};
export type localidadAvgOrderByAggregateInput = {
    id_localidad?: Prisma.SortOrder;
    id_eps?: Prisma.SortOrder;
};
export type localidadMaxOrderByAggregateInput = {
    id_localidad?: Prisma.SortOrder;
    id_eps?: Prisma.SortOrder;
    nombre_localidad?: Prisma.SortOrder;
    tipo_localidad?: Prisma.SortOrder;
    estado?: Prisma.SortOrder;
};
export type localidadMinOrderByAggregateInput = {
    id_localidad?: Prisma.SortOrder;
    id_eps?: Prisma.SortOrder;
    nombre_localidad?: Prisma.SortOrder;
    tipo_localidad?: Prisma.SortOrder;
    estado?: Prisma.SortOrder;
};
export type localidadSumOrderByAggregateInput = {
    id_localidad?: Prisma.SortOrder;
    id_eps?: Prisma.SortOrder;
};
export type LocalidadNullableScalarRelationFilter = {
    is?: Prisma.localidadWhereInput | null;
    isNot?: Prisma.localidadWhereInput | null;
};
export type localidadCreateNestedManyWithoutEpsInput = {
    create?: Prisma.XOR<Prisma.localidadCreateWithoutEpsInput, Prisma.localidadUncheckedCreateWithoutEpsInput> | Prisma.localidadCreateWithoutEpsInput[] | Prisma.localidadUncheckedCreateWithoutEpsInput[];
    connectOrCreate?: Prisma.localidadCreateOrConnectWithoutEpsInput | Prisma.localidadCreateOrConnectWithoutEpsInput[];
    createMany?: Prisma.localidadCreateManyEpsInputEnvelope;
    connect?: Prisma.localidadWhereUniqueInput | Prisma.localidadWhereUniqueInput[];
};
export type localidadUncheckedCreateNestedManyWithoutEpsInput = {
    create?: Prisma.XOR<Prisma.localidadCreateWithoutEpsInput, Prisma.localidadUncheckedCreateWithoutEpsInput> | Prisma.localidadCreateWithoutEpsInput[] | Prisma.localidadUncheckedCreateWithoutEpsInput[];
    connectOrCreate?: Prisma.localidadCreateOrConnectWithoutEpsInput | Prisma.localidadCreateOrConnectWithoutEpsInput[];
    createMany?: Prisma.localidadCreateManyEpsInputEnvelope;
    connect?: Prisma.localidadWhereUniqueInput | Prisma.localidadWhereUniqueInput[];
};
export type localidadUpdateManyWithoutEpsNestedInput = {
    create?: Prisma.XOR<Prisma.localidadCreateWithoutEpsInput, Prisma.localidadUncheckedCreateWithoutEpsInput> | Prisma.localidadCreateWithoutEpsInput[] | Prisma.localidadUncheckedCreateWithoutEpsInput[];
    connectOrCreate?: Prisma.localidadCreateOrConnectWithoutEpsInput | Prisma.localidadCreateOrConnectWithoutEpsInput[];
    upsert?: Prisma.localidadUpsertWithWhereUniqueWithoutEpsInput | Prisma.localidadUpsertWithWhereUniqueWithoutEpsInput[];
    createMany?: Prisma.localidadCreateManyEpsInputEnvelope;
    set?: Prisma.localidadWhereUniqueInput | Prisma.localidadWhereUniqueInput[];
    disconnect?: Prisma.localidadWhereUniqueInput | Prisma.localidadWhereUniqueInput[];
    delete?: Prisma.localidadWhereUniqueInput | Prisma.localidadWhereUniqueInput[];
    connect?: Prisma.localidadWhereUniqueInput | Prisma.localidadWhereUniqueInput[];
    update?: Prisma.localidadUpdateWithWhereUniqueWithoutEpsInput | Prisma.localidadUpdateWithWhereUniqueWithoutEpsInput[];
    updateMany?: Prisma.localidadUpdateManyWithWhereWithoutEpsInput | Prisma.localidadUpdateManyWithWhereWithoutEpsInput[];
    deleteMany?: Prisma.localidadScalarWhereInput | Prisma.localidadScalarWhereInput[];
};
export type localidadUncheckedUpdateManyWithoutEpsNestedInput = {
    create?: Prisma.XOR<Prisma.localidadCreateWithoutEpsInput, Prisma.localidadUncheckedCreateWithoutEpsInput> | Prisma.localidadCreateWithoutEpsInput[] | Prisma.localidadUncheckedCreateWithoutEpsInput[];
    connectOrCreate?: Prisma.localidadCreateOrConnectWithoutEpsInput | Prisma.localidadCreateOrConnectWithoutEpsInput[];
    upsert?: Prisma.localidadUpsertWithWhereUniqueWithoutEpsInput | Prisma.localidadUpsertWithWhereUniqueWithoutEpsInput[];
    createMany?: Prisma.localidadCreateManyEpsInputEnvelope;
    set?: Prisma.localidadWhereUniqueInput | Prisma.localidadWhereUniqueInput[];
    disconnect?: Prisma.localidadWhereUniqueInput | Prisma.localidadWhereUniqueInput[];
    delete?: Prisma.localidadWhereUniqueInput | Prisma.localidadWhereUniqueInput[];
    connect?: Prisma.localidadWhereUniqueInput | Prisma.localidadWhereUniqueInput[];
    update?: Prisma.localidadUpdateWithWhereUniqueWithoutEpsInput | Prisma.localidadUpdateWithWhereUniqueWithoutEpsInput[];
    updateMany?: Prisma.localidadUpdateManyWithWhereWithoutEpsInput | Prisma.localidadUpdateManyWithWhereWithoutEpsInput[];
    deleteMany?: Prisma.localidadScalarWhereInput | Prisma.localidadScalarWhereInput[];
};
export type localidadCreateNestedOneWithoutRutasInput = {
    create?: Prisma.XOR<Prisma.localidadCreateWithoutRutasInput, Prisma.localidadUncheckedCreateWithoutRutasInput>;
    connectOrCreate?: Prisma.localidadCreateOrConnectWithoutRutasInput;
    connect?: Prisma.localidadWhereUniqueInput;
};
export type localidadUpdateOneWithoutRutasNestedInput = {
    create?: Prisma.XOR<Prisma.localidadCreateWithoutRutasInput, Prisma.localidadUncheckedCreateWithoutRutasInput>;
    connectOrCreate?: Prisma.localidadCreateOrConnectWithoutRutasInput;
    upsert?: Prisma.localidadUpsertWithoutRutasInput;
    disconnect?: Prisma.localidadWhereInput | boolean;
    delete?: Prisma.localidadWhereInput | boolean;
    connect?: Prisma.localidadWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.localidadUpdateToOneWithWhereWithoutRutasInput, Prisma.localidadUpdateWithoutRutasInput>, Prisma.localidadUncheckedUpdateWithoutRutasInput>;
};
export type localidadCreateWithoutEpsInput = {
    nombre_localidad?: string | null;
    tipo_localidad?: string | null;
    estado?: string | null;
    rutas?: Prisma.rutaCreateNestedManyWithoutLocalidadInput;
};
export type localidadUncheckedCreateWithoutEpsInput = {
    id_localidad?: number;
    nombre_localidad?: string | null;
    tipo_localidad?: string | null;
    estado?: string | null;
    rutas?: Prisma.rutaUncheckedCreateNestedManyWithoutLocalidadInput;
};
export type localidadCreateOrConnectWithoutEpsInput = {
    where: Prisma.localidadWhereUniqueInput;
    create: Prisma.XOR<Prisma.localidadCreateWithoutEpsInput, Prisma.localidadUncheckedCreateWithoutEpsInput>;
};
export type localidadCreateManyEpsInputEnvelope = {
    data: Prisma.localidadCreateManyEpsInput | Prisma.localidadCreateManyEpsInput[];
    skipDuplicates?: boolean;
};
export type localidadUpsertWithWhereUniqueWithoutEpsInput = {
    where: Prisma.localidadWhereUniqueInput;
    update: Prisma.XOR<Prisma.localidadUpdateWithoutEpsInput, Prisma.localidadUncheckedUpdateWithoutEpsInput>;
    create: Prisma.XOR<Prisma.localidadCreateWithoutEpsInput, Prisma.localidadUncheckedCreateWithoutEpsInput>;
};
export type localidadUpdateWithWhereUniqueWithoutEpsInput = {
    where: Prisma.localidadWhereUniqueInput;
    data: Prisma.XOR<Prisma.localidadUpdateWithoutEpsInput, Prisma.localidadUncheckedUpdateWithoutEpsInput>;
};
export type localidadUpdateManyWithWhereWithoutEpsInput = {
    where: Prisma.localidadScalarWhereInput;
    data: Prisma.XOR<Prisma.localidadUpdateManyMutationInput, Prisma.localidadUncheckedUpdateManyWithoutEpsInput>;
};
export type localidadScalarWhereInput = {
    AND?: Prisma.localidadScalarWhereInput | Prisma.localidadScalarWhereInput[];
    OR?: Prisma.localidadScalarWhereInput[];
    NOT?: Prisma.localidadScalarWhereInput | Prisma.localidadScalarWhereInput[];
    id_localidad?: Prisma.IntFilter<"localidad"> | number;
    id_eps?: Prisma.IntNullableFilter<"localidad"> | number | null;
    nombre_localidad?: Prisma.StringNullableFilter<"localidad"> | string | null;
    tipo_localidad?: Prisma.StringNullableFilter<"localidad"> | string | null;
    estado?: Prisma.StringNullableFilter<"localidad"> | string | null;
};
export type localidadCreateWithoutRutasInput = {
    nombre_localidad?: string | null;
    tipo_localidad?: string | null;
    estado?: string | null;
    eps?: Prisma.epsCreateNestedOneWithoutLocalidadesInput;
};
export type localidadUncheckedCreateWithoutRutasInput = {
    id_localidad?: number;
    id_eps?: number | null;
    nombre_localidad?: string | null;
    tipo_localidad?: string | null;
    estado?: string | null;
};
export type localidadCreateOrConnectWithoutRutasInput = {
    where: Prisma.localidadWhereUniqueInput;
    create: Prisma.XOR<Prisma.localidadCreateWithoutRutasInput, Prisma.localidadUncheckedCreateWithoutRutasInput>;
};
export type localidadUpsertWithoutRutasInput = {
    update: Prisma.XOR<Prisma.localidadUpdateWithoutRutasInput, Prisma.localidadUncheckedUpdateWithoutRutasInput>;
    create: Prisma.XOR<Prisma.localidadCreateWithoutRutasInput, Prisma.localidadUncheckedCreateWithoutRutasInput>;
    where?: Prisma.localidadWhereInput;
};
export type localidadUpdateToOneWithWhereWithoutRutasInput = {
    where?: Prisma.localidadWhereInput;
    data: Prisma.XOR<Prisma.localidadUpdateWithoutRutasInput, Prisma.localidadUncheckedUpdateWithoutRutasInput>;
};
export type localidadUpdateWithoutRutasInput = {
    nombre_localidad?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    tipo_localidad?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    eps?: Prisma.epsUpdateOneWithoutLocalidadesNestedInput;
};
export type localidadUncheckedUpdateWithoutRutasInput = {
    id_localidad?: Prisma.IntFieldUpdateOperationsInput | number;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    nombre_localidad?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    tipo_localidad?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type localidadCreateManyEpsInput = {
    id_localidad?: number;
    nombre_localidad?: string | null;
    tipo_localidad?: string | null;
    estado?: string | null;
};
export type localidadUpdateWithoutEpsInput = {
    nombre_localidad?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    tipo_localidad?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    rutas?: Prisma.rutaUpdateManyWithoutLocalidadNestedInput;
};
export type localidadUncheckedUpdateWithoutEpsInput = {
    id_localidad?: Prisma.IntFieldUpdateOperationsInput | number;
    nombre_localidad?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    tipo_localidad?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    rutas?: Prisma.rutaUncheckedUpdateManyWithoutLocalidadNestedInput;
};
export type localidadUncheckedUpdateManyWithoutEpsInput = {
    id_localidad?: Prisma.IntFieldUpdateOperationsInput | number;
    nombre_localidad?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    tipo_localidad?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
/**
 * Count Type LocalidadCountOutputType
 */
export type LocalidadCountOutputType = {
    rutas: number;
};
export type LocalidadCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    rutas?: boolean | LocalidadCountOutputTypeCountRutasArgs;
};
/**
 * LocalidadCountOutputType without action
 */
export type LocalidadCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LocalidadCountOutputType
     */
    select?: Prisma.LocalidadCountOutputTypeSelect<ExtArgs> | null;
};
/**
 * LocalidadCountOutputType without action
 */
export type LocalidadCountOutputTypeCountRutasArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.rutaWhereInput;
};
export type localidadSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id_localidad?: boolean;
    id_eps?: boolean;
    nombre_localidad?: boolean;
    tipo_localidad?: boolean;
    estado?: boolean;
    eps?: boolean | Prisma.localidad$epsArgs<ExtArgs>;
    rutas?: boolean | Prisma.localidad$rutasArgs<ExtArgs>;
    _count?: boolean | Prisma.LocalidadCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["localidad"]>;
export type localidadSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id_localidad?: boolean;
    id_eps?: boolean;
    nombre_localidad?: boolean;
    tipo_localidad?: boolean;
    estado?: boolean;
    eps?: boolean | Prisma.localidad$epsArgs<ExtArgs>;
}, ExtArgs["result"]["localidad"]>;
export type localidadSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id_localidad?: boolean;
    id_eps?: boolean;
    nombre_localidad?: boolean;
    tipo_localidad?: boolean;
    estado?: boolean;
    eps?: boolean | Prisma.localidad$epsArgs<ExtArgs>;
}, ExtArgs["result"]["localidad"]>;
export type localidadSelectScalar = {
    id_localidad?: boolean;
    id_eps?: boolean;
    nombre_localidad?: boolean;
    tipo_localidad?: boolean;
    estado?: boolean;
};
export type localidadOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id_localidad" | "id_eps" | "nombre_localidad" | "tipo_localidad" | "estado", ExtArgs["result"]["localidad"]>;
export type localidadInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    eps?: boolean | Prisma.localidad$epsArgs<ExtArgs>;
    rutas?: boolean | Prisma.localidad$rutasArgs<ExtArgs>;
    _count?: boolean | Prisma.LocalidadCountOutputTypeDefaultArgs<ExtArgs>;
};
export type localidadIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    eps?: boolean | Prisma.localidad$epsArgs<ExtArgs>;
};
export type localidadIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    eps?: boolean | Prisma.localidad$epsArgs<ExtArgs>;
};
export type $localidadPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "localidad";
    objects: {
        eps: Prisma.$epsPayload<ExtArgs> | null;
        rutas: Prisma.$rutaPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id_localidad: number;
        id_eps: number | null;
        nombre_localidad: string | null;
        tipo_localidad: string | null;
        estado: string | null;
    }, ExtArgs["result"]["localidad"]>;
    composites: {};
};
export type localidadGetPayload<S extends boolean | null | undefined | localidadDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$localidadPayload, S>;
export type localidadCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<localidadFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: LocalidadCountAggregateInputType | true;
};
export interface localidadDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['localidad'];
        meta: {
            name: 'localidad';
        };
    };
    /**
     * Find zero or one Localidad that matches the filter.
     * @param {localidadFindUniqueArgs} args - Arguments to find a Localidad
     * @example
     * // Get one Localidad
     * const localidad = await prisma.localidad.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends localidadFindUniqueArgs>(args: Prisma.SelectSubset<T, localidadFindUniqueArgs<ExtArgs>>): Prisma.Prisma__localidadClient<runtime.Types.Result.GetResult<Prisma.$localidadPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one Localidad that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {localidadFindUniqueOrThrowArgs} args - Arguments to find a Localidad
     * @example
     * // Get one Localidad
     * const localidad = await prisma.localidad.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends localidadFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, localidadFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__localidadClient<runtime.Types.Result.GetResult<Prisma.$localidadPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Localidad that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {localidadFindFirstArgs} args - Arguments to find a Localidad
     * @example
     * // Get one Localidad
     * const localidad = await prisma.localidad.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends localidadFindFirstArgs>(args?: Prisma.SelectSubset<T, localidadFindFirstArgs<ExtArgs>>): Prisma.Prisma__localidadClient<runtime.Types.Result.GetResult<Prisma.$localidadPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Localidad that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {localidadFindFirstOrThrowArgs} args - Arguments to find a Localidad
     * @example
     * // Get one Localidad
     * const localidad = await prisma.localidad.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends localidadFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, localidadFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__localidadClient<runtime.Types.Result.GetResult<Prisma.$localidadPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more Localidads that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {localidadFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Localidads
     * const localidads = await prisma.localidad.findMany()
     *
     * // Get first 10 Localidads
     * const localidads = await prisma.localidad.findMany({ take: 10 })
     *
     * // Only select the `id_localidad`
     * const localidadWithId_localidadOnly = await prisma.localidad.findMany({ select: { id_localidad: true } })
     *
     */
    findMany<T extends localidadFindManyArgs>(args?: Prisma.SelectSubset<T, localidadFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$localidadPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a Localidad.
     * @param {localidadCreateArgs} args - Arguments to create a Localidad.
     * @example
     * // Create one Localidad
     * const Localidad = await prisma.localidad.create({
     *   data: {
     *     // ... data to create a Localidad
     *   }
     * })
     *
     */
    create<T extends localidadCreateArgs>(args: Prisma.SelectSubset<T, localidadCreateArgs<ExtArgs>>): Prisma.Prisma__localidadClient<runtime.Types.Result.GetResult<Prisma.$localidadPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many Localidads.
     * @param {localidadCreateManyArgs} args - Arguments to create many Localidads.
     * @example
     * // Create many Localidads
     * const localidad = await prisma.localidad.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends localidadCreateManyArgs>(args?: Prisma.SelectSubset<T, localidadCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create many Localidads and returns the data saved in the database.
     * @param {localidadCreateManyAndReturnArgs} args - Arguments to create many Localidads.
     * @example
     * // Create many Localidads
     * const localidad = await prisma.localidad.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many Localidads and only return the `id_localidad`
     * const localidadWithId_localidadOnly = await prisma.localidad.createManyAndReturn({
     *   select: { id_localidad: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends localidadCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, localidadCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$localidadPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    /**
     * Delete a Localidad.
     * @param {localidadDeleteArgs} args - Arguments to delete one Localidad.
     * @example
     * // Delete one Localidad
     * const Localidad = await prisma.localidad.delete({
     *   where: {
     *     // ... filter to delete one Localidad
     *   }
     * })
     *
     */
    delete<T extends localidadDeleteArgs>(args: Prisma.SelectSubset<T, localidadDeleteArgs<ExtArgs>>): Prisma.Prisma__localidadClient<runtime.Types.Result.GetResult<Prisma.$localidadPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one Localidad.
     * @param {localidadUpdateArgs} args - Arguments to update one Localidad.
     * @example
     * // Update one Localidad
     * const localidad = await prisma.localidad.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends localidadUpdateArgs>(args: Prisma.SelectSubset<T, localidadUpdateArgs<ExtArgs>>): Prisma.Prisma__localidadClient<runtime.Types.Result.GetResult<Prisma.$localidadPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more Localidads.
     * @param {localidadDeleteManyArgs} args - Arguments to filter Localidads to delete.
     * @example
     * // Delete a few Localidads
     * const { count } = await prisma.localidad.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends localidadDeleteManyArgs>(args?: Prisma.SelectSubset<T, localidadDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Localidads.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {localidadUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Localidads
     * const localidad = await prisma.localidad.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends localidadUpdateManyArgs>(args: Prisma.SelectSubset<T, localidadUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Localidads and returns the data updated in the database.
     * @param {localidadUpdateManyAndReturnArgs} args - Arguments to update many Localidads.
     * @example
     * // Update many Localidads
     * const localidad = await prisma.localidad.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more Localidads and only return the `id_localidad`
     * const localidadWithId_localidadOnly = await prisma.localidad.updateManyAndReturn({
     *   select: { id_localidad: true },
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
    updateManyAndReturn<T extends localidadUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, localidadUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$localidadPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    /**
     * Create or update one Localidad.
     * @param {localidadUpsertArgs} args - Arguments to update or create a Localidad.
     * @example
     * // Update or create a Localidad
     * const localidad = await prisma.localidad.upsert({
     *   create: {
     *     // ... data to create a Localidad
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Localidad we want to update
     *   }
     * })
     */
    upsert<T extends localidadUpsertArgs>(args: Prisma.SelectSubset<T, localidadUpsertArgs<ExtArgs>>): Prisma.Prisma__localidadClient<runtime.Types.Result.GetResult<Prisma.$localidadPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of Localidads.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {localidadCountArgs} args - Arguments to filter Localidads to count.
     * @example
     * // Count the number of Localidads
     * const count = await prisma.localidad.count({
     *   where: {
     *     // ... the filter for the Localidads we want to count
     *   }
     * })
    **/
    count<T extends localidadCountArgs>(args?: Prisma.Subset<T, localidadCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], LocalidadCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a Localidad.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LocalidadAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends LocalidadAggregateArgs>(args: Prisma.Subset<T, LocalidadAggregateArgs>): Prisma.PrismaPromise<GetLocalidadAggregateType<T>>;
    /**
     * Group by Localidad.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {localidadGroupByArgs} args - Group by arguments.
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
    groupBy<T extends localidadGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: localidadGroupByArgs['orderBy'];
    } : {
        orderBy?: localidadGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, localidadGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetLocalidadGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the localidad model
     */
    readonly fields: localidadFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for localidad.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__localidadClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    eps<T extends Prisma.localidad$epsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.localidad$epsArgs<ExtArgs>>): Prisma.Prisma__epsClient<runtime.Types.Result.GetResult<Prisma.$epsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    rutas<T extends Prisma.localidad$rutasArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.localidad$rutasArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$rutaPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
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
 * Fields of the localidad model
 */
export interface localidadFieldRefs {
    readonly id_localidad: Prisma.FieldRef<"localidad", 'Int'>;
    readonly id_eps: Prisma.FieldRef<"localidad", 'Int'>;
    readonly nombre_localidad: Prisma.FieldRef<"localidad", 'String'>;
    readonly tipo_localidad: Prisma.FieldRef<"localidad", 'String'>;
    readonly estado: Prisma.FieldRef<"localidad", 'String'>;
}
/**
 * localidad findUnique
 */
export type localidadFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which localidad to fetch.
     */
    where: Prisma.localidadWhereUniqueInput;
};
/**
 * localidad findUniqueOrThrow
 */
export type localidadFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which localidad to fetch.
     */
    where: Prisma.localidadWhereUniqueInput;
};
/**
 * localidad findFirst
 */
export type localidadFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which localidad to fetch.
     */
    where?: Prisma.localidadWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of localidads to fetch.
     */
    orderBy?: Prisma.localidadOrderByWithRelationInput | Prisma.localidadOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for localidads.
     */
    cursor?: Prisma.localidadWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` localidads from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` localidads.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of localidads.
     */
    distinct?: Prisma.LocalidadScalarFieldEnum | Prisma.LocalidadScalarFieldEnum[];
};
/**
 * localidad findFirstOrThrow
 */
export type localidadFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which localidad to fetch.
     */
    where?: Prisma.localidadWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of localidads to fetch.
     */
    orderBy?: Prisma.localidadOrderByWithRelationInput | Prisma.localidadOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for localidads.
     */
    cursor?: Prisma.localidadWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` localidads from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` localidads.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of localidads.
     */
    distinct?: Prisma.LocalidadScalarFieldEnum | Prisma.LocalidadScalarFieldEnum[];
};
/**
 * localidad findMany
 */
export type localidadFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which localidads to fetch.
     */
    where?: Prisma.localidadWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of localidads to fetch.
     */
    orderBy?: Prisma.localidadOrderByWithRelationInput | Prisma.localidadOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing localidads.
     */
    cursor?: Prisma.localidadWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` localidads from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` localidads.
     */
    skip?: number;
    distinct?: Prisma.LocalidadScalarFieldEnum | Prisma.LocalidadScalarFieldEnum[];
};
/**
 * localidad create
 */
export type localidadCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to create a localidad.
     */
    data?: Prisma.XOR<Prisma.localidadCreateInput, Prisma.localidadUncheckedCreateInput>;
};
/**
 * localidad createMany
 */
export type localidadCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many localidads.
     */
    data: Prisma.localidadCreateManyInput | Prisma.localidadCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * localidad createManyAndReturn
 */
export type localidadCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the localidad
     */
    select?: Prisma.localidadSelectCreateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the localidad
     */
    omit?: Prisma.localidadOmit<ExtArgs> | null;
    /**
     * The data used to create many localidads.
     */
    data: Prisma.localidadCreateManyInput | Prisma.localidadCreateManyInput[];
    skipDuplicates?: boolean;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.localidadIncludeCreateManyAndReturn<ExtArgs> | null;
};
/**
 * localidad update
 */
export type localidadUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to update a localidad.
     */
    data: Prisma.XOR<Prisma.localidadUpdateInput, Prisma.localidadUncheckedUpdateInput>;
    /**
     * Choose, which localidad to update.
     */
    where: Prisma.localidadWhereUniqueInput;
};
/**
 * localidad updateMany
 */
export type localidadUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update localidads.
     */
    data: Prisma.XOR<Prisma.localidadUpdateManyMutationInput, Prisma.localidadUncheckedUpdateManyInput>;
    /**
     * Filter which localidads to update
     */
    where?: Prisma.localidadWhereInput;
    /**
     * Limit how many localidads to update.
     */
    limit?: number;
};
/**
 * localidad updateManyAndReturn
 */
export type localidadUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the localidad
     */
    select?: Prisma.localidadSelectUpdateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the localidad
     */
    omit?: Prisma.localidadOmit<ExtArgs> | null;
    /**
     * The data used to update localidads.
     */
    data: Prisma.XOR<Prisma.localidadUpdateManyMutationInput, Prisma.localidadUncheckedUpdateManyInput>;
    /**
     * Filter which localidads to update
     */
    where?: Prisma.localidadWhereInput;
    /**
     * Limit how many localidads to update.
     */
    limit?: number;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.localidadIncludeUpdateManyAndReturn<ExtArgs> | null;
};
/**
 * localidad upsert
 */
export type localidadUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The filter to search for the localidad to update in case it exists.
     */
    where: Prisma.localidadWhereUniqueInput;
    /**
     * In case the localidad found by the `where` argument doesn't exist, create a new localidad with this data.
     */
    create: Prisma.XOR<Prisma.localidadCreateInput, Prisma.localidadUncheckedCreateInput>;
    /**
     * In case the localidad was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.localidadUpdateInput, Prisma.localidadUncheckedUpdateInput>;
};
/**
 * localidad delete
 */
export type localidadDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter which localidad to delete.
     */
    where: Prisma.localidadWhereUniqueInput;
};
/**
 * localidad deleteMany
 */
export type localidadDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which localidads to delete
     */
    where?: Prisma.localidadWhereInput;
    /**
     * Limit how many localidads to delete.
     */
    limit?: number;
};
/**
 * localidad.eps
 */
export type localidad$epsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * localidad.rutas
 */
export type localidad$rutasArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * localidad without action
 */
export type localidadDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
};
export {};
//# sourceMappingURL=localidad.d.ts.map