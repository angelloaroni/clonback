import type * as runtime from "@prisma/client/runtime/library";
import type * as Prisma from "../internal/prismaNamespace.js";
/**
 * Model estado_caja
 *
 */
export type estado_cajaModel = runtime.Types.Result.DefaultSelection<Prisma.$estado_cajaPayload>;
export type AggregateEstado_caja = {
    _count: Estado_cajaCountAggregateOutputType | null;
    _avg: Estado_cajaAvgAggregateOutputType | null;
    _sum: Estado_cajaSumAggregateOutputType | null;
    _min: Estado_cajaMinAggregateOutputType | null;
    _max: Estado_cajaMaxAggregateOutputType | null;
};
export type Estado_cajaAvgAggregateOutputType = {
    id_estado_caja: number | null;
    id_eps: number | null;
};
export type Estado_cajaSumAggregateOutputType = {
    id_estado_caja: number | null;
    id_eps: number | null;
};
export type Estado_cajaMinAggregateOutputType = {
    id_estado_caja: number | null;
    caja: string | null;
    marco_tapa: string | null;
    id_eps: number | null;
};
export type Estado_cajaMaxAggregateOutputType = {
    id_estado_caja: number | null;
    caja: string | null;
    marco_tapa: string | null;
    id_eps: number | null;
};
export type Estado_cajaCountAggregateOutputType = {
    id_estado_caja: number;
    caja: number;
    marco_tapa: number;
    id_eps: number;
    _all: number;
};
export type Estado_cajaAvgAggregateInputType = {
    id_estado_caja?: true;
    id_eps?: true;
};
export type Estado_cajaSumAggregateInputType = {
    id_estado_caja?: true;
    id_eps?: true;
};
export type Estado_cajaMinAggregateInputType = {
    id_estado_caja?: true;
    caja?: true;
    marco_tapa?: true;
    id_eps?: true;
};
export type Estado_cajaMaxAggregateInputType = {
    id_estado_caja?: true;
    caja?: true;
    marco_tapa?: true;
    id_eps?: true;
};
export type Estado_cajaCountAggregateInputType = {
    id_estado_caja?: true;
    caja?: true;
    marco_tapa?: true;
    id_eps?: true;
    _all?: true;
};
export type Estado_cajaAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which estado_caja to aggregate.
     */
    where?: Prisma.estado_cajaWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of estado_cajas to fetch.
     */
    orderBy?: Prisma.estado_cajaOrderByWithRelationInput | Prisma.estado_cajaOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.estado_cajaWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` estado_cajas from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` estado_cajas.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned estado_cajas
    **/
    _count?: true | Estado_cajaCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
    **/
    _avg?: Estado_cajaAvgAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
    **/
    _sum?: Estado_cajaSumAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: Estado_cajaMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: Estado_cajaMaxAggregateInputType;
};
export type GetEstado_cajaAggregateType<T extends Estado_cajaAggregateArgs> = {
    [P in keyof T & keyof AggregateEstado_caja]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateEstado_caja[P]> : Prisma.GetScalarType<T[P], AggregateEstado_caja[P]>;
};
export type estado_cajaGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.estado_cajaWhereInput;
    orderBy?: Prisma.estado_cajaOrderByWithAggregationInput | Prisma.estado_cajaOrderByWithAggregationInput[];
    by: Prisma.Estado_cajaScalarFieldEnum[] | Prisma.Estado_cajaScalarFieldEnum;
    having?: Prisma.estado_cajaScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: Estado_cajaCountAggregateInputType | true;
    _avg?: Estado_cajaAvgAggregateInputType;
    _sum?: Estado_cajaSumAggregateInputType;
    _min?: Estado_cajaMinAggregateInputType;
    _max?: Estado_cajaMaxAggregateInputType;
};
export type Estado_cajaGroupByOutputType = {
    id_estado_caja: number;
    caja: string | null;
    marco_tapa: string | null;
    id_eps: number | null;
    _count: Estado_cajaCountAggregateOutputType | null;
    _avg: Estado_cajaAvgAggregateOutputType | null;
    _sum: Estado_cajaSumAggregateOutputType | null;
    _min: Estado_cajaMinAggregateOutputType | null;
    _max: Estado_cajaMaxAggregateOutputType | null;
};
type GetEstado_cajaGroupByPayload<T extends estado_cajaGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<Estado_cajaGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof Estado_cajaGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], Estado_cajaGroupByOutputType[P]> : Prisma.GetScalarType<T[P], Estado_cajaGroupByOutputType[P]>;
}>>;
export type estado_cajaWhereInput = {
    AND?: Prisma.estado_cajaWhereInput | Prisma.estado_cajaWhereInput[];
    OR?: Prisma.estado_cajaWhereInput[];
    NOT?: Prisma.estado_cajaWhereInput | Prisma.estado_cajaWhereInput[];
    id_estado_caja?: Prisma.IntFilter<"estado_caja"> | number;
    caja?: Prisma.StringNullableFilter<"estado_caja"> | string | null;
    marco_tapa?: Prisma.StringNullableFilter<"estado_caja"> | string | null;
    id_eps?: Prisma.IntNullableFilter<"estado_caja"> | number | null;
    eps?: Prisma.XOR<Prisma.EpsNullableScalarRelationFilter, Prisma.epsWhereInput> | null;
    conexiones?: Prisma.Conexion_agua_predioListRelationFilter;
};
export type estado_cajaOrderByWithRelationInput = {
    id_estado_caja?: Prisma.SortOrder;
    caja?: Prisma.SortOrderInput | Prisma.SortOrder;
    marco_tapa?: Prisma.SortOrderInput | Prisma.SortOrder;
    id_eps?: Prisma.SortOrderInput | Prisma.SortOrder;
    eps?: Prisma.epsOrderByWithRelationInput;
    conexiones?: Prisma.conexion_agua_predioOrderByRelationAggregateInput;
};
export type estado_cajaWhereUniqueInput = Prisma.AtLeast<{
    id_estado_caja?: number;
    AND?: Prisma.estado_cajaWhereInput | Prisma.estado_cajaWhereInput[];
    OR?: Prisma.estado_cajaWhereInput[];
    NOT?: Prisma.estado_cajaWhereInput | Prisma.estado_cajaWhereInput[];
    caja?: Prisma.StringNullableFilter<"estado_caja"> | string | null;
    marco_tapa?: Prisma.StringNullableFilter<"estado_caja"> | string | null;
    id_eps?: Prisma.IntNullableFilter<"estado_caja"> | number | null;
    eps?: Prisma.XOR<Prisma.EpsNullableScalarRelationFilter, Prisma.epsWhereInput> | null;
    conexiones?: Prisma.Conexion_agua_predioListRelationFilter;
}, "id_estado_caja">;
export type estado_cajaOrderByWithAggregationInput = {
    id_estado_caja?: Prisma.SortOrder;
    caja?: Prisma.SortOrderInput | Prisma.SortOrder;
    marco_tapa?: Prisma.SortOrderInput | Prisma.SortOrder;
    id_eps?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.estado_cajaCountOrderByAggregateInput;
    _avg?: Prisma.estado_cajaAvgOrderByAggregateInput;
    _max?: Prisma.estado_cajaMaxOrderByAggregateInput;
    _min?: Prisma.estado_cajaMinOrderByAggregateInput;
    _sum?: Prisma.estado_cajaSumOrderByAggregateInput;
};
export type estado_cajaScalarWhereWithAggregatesInput = {
    AND?: Prisma.estado_cajaScalarWhereWithAggregatesInput | Prisma.estado_cajaScalarWhereWithAggregatesInput[];
    OR?: Prisma.estado_cajaScalarWhereWithAggregatesInput[];
    NOT?: Prisma.estado_cajaScalarWhereWithAggregatesInput | Prisma.estado_cajaScalarWhereWithAggregatesInput[];
    id_estado_caja?: Prisma.IntWithAggregatesFilter<"estado_caja"> | number;
    caja?: Prisma.StringNullableWithAggregatesFilter<"estado_caja"> | string | null;
    marco_tapa?: Prisma.StringNullableWithAggregatesFilter<"estado_caja"> | string | null;
    id_eps?: Prisma.IntNullableWithAggregatesFilter<"estado_caja"> | number | null;
};
export type estado_cajaCreateInput = {
    caja?: string | null;
    marco_tapa?: string | null;
    eps?: Prisma.epsCreateNestedOneWithoutEstadoCajasInput;
    conexiones?: Prisma.conexion_agua_predioCreateNestedManyWithoutEstadoInput;
};
export type estado_cajaUncheckedCreateInput = {
    id_estado_caja?: number;
    caja?: string | null;
    marco_tapa?: string | null;
    id_eps?: number | null;
    conexiones?: Prisma.conexion_agua_predioUncheckedCreateNestedManyWithoutEstadoInput;
};
export type estado_cajaUpdateInput = {
    caja?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    marco_tapa?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    eps?: Prisma.epsUpdateOneWithoutEstadoCajasNestedInput;
    conexiones?: Prisma.conexion_agua_predioUpdateManyWithoutEstadoNestedInput;
};
export type estado_cajaUncheckedUpdateInput = {
    id_estado_caja?: Prisma.IntFieldUpdateOperationsInput | number;
    caja?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    marco_tapa?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    conexiones?: Prisma.conexion_agua_predioUncheckedUpdateManyWithoutEstadoNestedInput;
};
export type estado_cajaCreateManyInput = {
    id_estado_caja?: number;
    caja?: string | null;
    marco_tapa?: string | null;
    id_eps?: number | null;
};
export type estado_cajaUpdateManyMutationInput = {
    caja?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    marco_tapa?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type estado_cajaUncheckedUpdateManyInput = {
    id_estado_caja?: Prisma.IntFieldUpdateOperationsInput | number;
    caja?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    marco_tapa?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type Estado_cajaListRelationFilter = {
    every?: Prisma.estado_cajaWhereInput;
    some?: Prisma.estado_cajaWhereInput;
    none?: Prisma.estado_cajaWhereInput;
};
export type estado_cajaOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type estado_cajaCountOrderByAggregateInput = {
    id_estado_caja?: Prisma.SortOrder;
    caja?: Prisma.SortOrder;
    marco_tapa?: Prisma.SortOrder;
    id_eps?: Prisma.SortOrder;
};
export type estado_cajaAvgOrderByAggregateInput = {
    id_estado_caja?: Prisma.SortOrder;
    id_eps?: Prisma.SortOrder;
};
export type estado_cajaMaxOrderByAggregateInput = {
    id_estado_caja?: Prisma.SortOrder;
    caja?: Prisma.SortOrder;
    marco_tapa?: Prisma.SortOrder;
    id_eps?: Prisma.SortOrder;
};
export type estado_cajaMinOrderByAggregateInput = {
    id_estado_caja?: Prisma.SortOrder;
    caja?: Prisma.SortOrder;
    marco_tapa?: Prisma.SortOrder;
    id_eps?: Prisma.SortOrder;
};
export type estado_cajaSumOrderByAggregateInput = {
    id_estado_caja?: Prisma.SortOrder;
    id_eps?: Prisma.SortOrder;
};
export type Estado_cajaNullableScalarRelationFilter = {
    is?: Prisma.estado_cajaWhereInput | null;
    isNot?: Prisma.estado_cajaWhereInput | null;
};
export type estado_cajaCreateNestedManyWithoutEpsInput = {
    create?: Prisma.XOR<Prisma.estado_cajaCreateWithoutEpsInput, Prisma.estado_cajaUncheckedCreateWithoutEpsInput> | Prisma.estado_cajaCreateWithoutEpsInput[] | Prisma.estado_cajaUncheckedCreateWithoutEpsInput[];
    connectOrCreate?: Prisma.estado_cajaCreateOrConnectWithoutEpsInput | Prisma.estado_cajaCreateOrConnectWithoutEpsInput[];
    createMany?: Prisma.estado_cajaCreateManyEpsInputEnvelope;
    connect?: Prisma.estado_cajaWhereUniqueInput | Prisma.estado_cajaWhereUniqueInput[];
};
export type estado_cajaUncheckedCreateNestedManyWithoutEpsInput = {
    create?: Prisma.XOR<Prisma.estado_cajaCreateWithoutEpsInput, Prisma.estado_cajaUncheckedCreateWithoutEpsInput> | Prisma.estado_cajaCreateWithoutEpsInput[] | Prisma.estado_cajaUncheckedCreateWithoutEpsInput[];
    connectOrCreate?: Prisma.estado_cajaCreateOrConnectWithoutEpsInput | Prisma.estado_cajaCreateOrConnectWithoutEpsInput[];
    createMany?: Prisma.estado_cajaCreateManyEpsInputEnvelope;
    connect?: Prisma.estado_cajaWhereUniqueInput | Prisma.estado_cajaWhereUniqueInput[];
};
export type estado_cajaUpdateManyWithoutEpsNestedInput = {
    create?: Prisma.XOR<Prisma.estado_cajaCreateWithoutEpsInput, Prisma.estado_cajaUncheckedCreateWithoutEpsInput> | Prisma.estado_cajaCreateWithoutEpsInput[] | Prisma.estado_cajaUncheckedCreateWithoutEpsInput[];
    connectOrCreate?: Prisma.estado_cajaCreateOrConnectWithoutEpsInput | Prisma.estado_cajaCreateOrConnectWithoutEpsInput[];
    upsert?: Prisma.estado_cajaUpsertWithWhereUniqueWithoutEpsInput | Prisma.estado_cajaUpsertWithWhereUniqueWithoutEpsInput[];
    createMany?: Prisma.estado_cajaCreateManyEpsInputEnvelope;
    set?: Prisma.estado_cajaWhereUniqueInput | Prisma.estado_cajaWhereUniqueInput[];
    disconnect?: Prisma.estado_cajaWhereUniqueInput | Prisma.estado_cajaWhereUniqueInput[];
    delete?: Prisma.estado_cajaWhereUniqueInput | Prisma.estado_cajaWhereUniqueInput[];
    connect?: Prisma.estado_cajaWhereUniqueInput | Prisma.estado_cajaWhereUniqueInput[];
    update?: Prisma.estado_cajaUpdateWithWhereUniqueWithoutEpsInput | Prisma.estado_cajaUpdateWithWhereUniqueWithoutEpsInput[];
    updateMany?: Prisma.estado_cajaUpdateManyWithWhereWithoutEpsInput | Prisma.estado_cajaUpdateManyWithWhereWithoutEpsInput[];
    deleteMany?: Prisma.estado_cajaScalarWhereInput | Prisma.estado_cajaScalarWhereInput[];
};
export type estado_cajaUncheckedUpdateManyWithoutEpsNestedInput = {
    create?: Prisma.XOR<Prisma.estado_cajaCreateWithoutEpsInput, Prisma.estado_cajaUncheckedCreateWithoutEpsInput> | Prisma.estado_cajaCreateWithoutEpsInput[] | Prisma.estado_cajaUncheckedCreateWithoutEpsInput[];
    connectOrCreate?: Prisma.estado_cajaCreateOrConnectWithoutEpsInput | Prisma.estado_cajaCreateOrConnectWithoutEpsInput[];
    upsert?: Prisma.estado_cajaUpsertWithWhereUniqueWithoutEpsInput | Prisma.estado_cajaUpsertWithWhereUniqueWithoutEpsInput[];
    createMany?: Prisma.estado_cajaCreateManyEpsInputEnvelope;
    set?: Prisma.estado_cajaWhereUniqueInput | Prisma.estado_cajaWhereUniqueInput[];
    disconnect?: Prisma.estado_cajaWhereUniqueInput | Prisma.estado_cajaWhereUniqueInput[];
    delete?: Prisma.estado_cajaWhereUniqueInput | Prisma.estado_cajaWhereUniqueInput[];
    connect?: Prisma.estado_cajaWhereUniqueInput | Prisma.estado_cajaWhereUniqueInput[];
    update?: Prisma.estado_cajaUpdateWithWhereUniqueWithoutEpsInput | Prisma.estado_cajaUpdateWithWhereUniqueWithoutEpsInput[];
    updateMany?: Prisma.estado_cajaUpdateManyWithWhereWithoutEpsInput | Prisma.estado_cajaUpdateManyWithWhereWithoutEpsInput[];
    deleteMany?: Prisma.estado_cajaScalarWhereInput | Prisma.estado_cajaScalarWhereInput[];
};
export type estado_cajaCreateNestedOneWithoutConexionesInput = {
    create?: Prisma.XOR<Prisma.estado_cajaCreateWithoutConexionesInput, Prisma.estado_cajaUncheckedCreateWithoutConexionesInput>;
    connectOrCreate?: Prisma.estado_cajaCreateOrConnectWithoutConexionesInput;
    connect?: Prisma.estado_cajaWhereUniqueInput;
};
export type estado_cajaUpdateOneWithoutConexionesNestedInput = {
    create?: Prisma.XOR<Prisma.estado_cajaCreateWithoutConexionesInput, Prisma.estado_cajaUncheckedCreateWithoutConexionesInput>;
    connectOrCreate?: Prisma.estado_cajaCreateOrConnectWithoutConexionesInput;
    upsert?: Prisma.estado_cajaUpsertWithoutConexionesInput;
    disconnect?: Prisma.estado_cajaWhereInput | boolean;
    delete?: Prisma.estado_cajaWhereInput | boolean;
    connect?: Prisma.estado_cajaWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.estado_cajaUpdateToOneWithWhereWithoutConexionesInput, Prisma.estado_cajaUpdateWithoutConexionesInput>, Prisma.estado_cajaUncheckedUpdateWithoutConexionesInput>;
};
export type estado_cajaCreateWithoutEpsInput = {
    caja?: string | null;
    marco_tapa?: string | null;
    conexiones?: Prisma.conexion_agua_predioCreateNestedManyWithoutEstadoInput;
};
export type estado_cajaUncheckedCreateWithoutEpsInput = {
    id_estado_caja?: number;
    caja?: string | null;
    marco_tapa?: string | null;
    conexiones?: Prisma.conexion_agua_predioUncheckedCreateNestedManyWithoutEstadoInput;
};
export type estado_cajaCreateOrConnectWithoutEpsInput = {
    where: Prisma.estado_cajaWhereUniqueInput;
    create: Prisma.XOR<Prisma.estado_cajaCreateWithoutEpsInput, Prisma.estado_cajaUncheckedCreateWithoutEpsInput>;
};
export type estado_cajaCreateManyEpsInputEnvelope = {
    data: Prisma.estado_cajaCreateManyEpsInput | Prisma.estado_cajaCreateManyEpsInput[];
    skipDuplicates?: boolean;
};
export type estado_cajaUpsertWithWhereUniqueWithoutEpsInput = {
    where: Prisma.estado_cajaWhereUniqueInput;
    update: Prisma.XOR<Prisma.estado_cajaUpdateWithoutEpsInput, Prisma.estado_cajaUncheckedUpdateWithoutEpsInput>;
    create: Prisma.XOR<Prisma.estado_cajaCreateWithoutEpsInput, Prisma.estado_cajaUncheckedCreateWithoutEpsInput>;
};
export type estado_cajaUpdateWithWhereUniqueWithoutEpsInput = {
    where: Prisma.estado_cajaWhereUniqueInput;
    data: Prisma.XOR<Prisma.estado_cajaUpdateWithoutEpsInput, Prisma.estado_cajaUncheckedUpdateWithoutEpsInput>;
};
export type estado_cajaUpdateManyWithWhereWithoutEpsInput = {
    where: Prisma.estado_cajaScalarWhereInput;
    data: Prisma.XOR<Prisma.estado_cajaUpdateManyMutationInput, Prisma.estado_cajaUncheckedUpdateManyWithoutEpsInput>;
};
export type estado_cajaScalarWhereInput = {
    AND?: Prisma.estado_cajaScalarWhereInput | Prisma.estado_cajaScalarWhereInput[];
    OR?: Prisma.estado_cajaScalarWhereInput[];
    NOT?: Prisma.estado_cajaScalarWhereInput | Prisma.estado_cajaScalarWhereInput[];
    id_estado_caja?: Prisma.IntFilter<"estado_caja"> | number;
    caja?: Prisma.StringNullableFilter<"estado_caja"> | string | null;
    marco_tapa?: Prisma.StringNullableFilter<"estado_caja"> | string | null;
    id_eps?: Prisma.IntNullableFilter<"estado_caja"> | number | null;
};
export type estado_cajaCreateWithoutConexionesInput = {
    caja?: string | null;
    marco_tapa?: string | null;
    eps?: Prisma.epsCreateNestedOneWithoutEstadoCajasInput;
};
export type estado_cajaUncheckedCreateWithoutConexionesInput = {
    id_estado_caja?: number;
    caja?: string | null;
    marco_tapa?: string | null;
    id_eps?: number | null;
};
export type estado_cajaCreateOrConnectWithoutConexionesInput = {
    where: Prisma.estado_cajaWhereUniqueInput;
    create: Prisma.XOR<Prisma.estado_cajaCreateWithoutConexionesInput, Prisma.estado_cajaUncheckedCreateWithoutConexionesInput>;
};
export type estado_cajaUpsertWithoutConexionesInput = {
    update: Prisma.XOR<Prisma.estado_cajaUpdateWithoutConexionesInput, Prisma.estado_cajaUncheckedUpdateWithoutConexionesInput>;
    create: Prisma.XOR<Prisma.estado_cajaCreateWithoutConexionesInput, Prisma.estado_cajaUncheckedCreateWithoutConexionesInput>;
    where?: Prisma.estado_cajaWhereInput;
};
export type estado_cajaUpdateToOneWithWhereWithoutConexionesInput = {
    where?: Prisma.estado_cajaWhereInput;
    data: Prisma.XOR<Prisma.estado_cajaUpdateWithoutConexionesInput, Prisma.estado_cajaUncheckedUpdateWithoutConexionesInput>;
};
export type estado_cajaUpdateWithoutConexionesInput = {
    caja?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    marco_tapa?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    eps?: Prisma.epsUpdateOneWithoutEstadoCajasNestedInput;
};
export type estado_cajaUncheckedUpdateWithoutConexionesInput = {
    id_estado_caja?: Prisma.IntFieldUpdateOperationsInput | number;
    caja?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    marco_tapa?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type estado_cajaCreateManyEpsInput = {
    id_estado_caja?: number;
    caja?: string | null;
    marco_tapa?: string | null;
};
export type estado_cajaUpdateWithoutEpsInput = {
    caja?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    marco_tapa?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    conexiones?: Prisma.conexion_agua_predioUpdateManyWithoutEstadoNestedInput;
};
export type estado_cajaUncheckedUpdateWithoutEpsInput = {
    id_estado_caja?: Prisma.IntFieldUpdateOperationsInput | number;
    caja?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    marco_tapa?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    conexiones?: Prisma.conexion_agua_predioUncheckedUpdateManyWithoutEstadoNestedInput;
};
export type estado_cajaUncheckedUpdateManyWithoutEpsInput = {
    id_estado_caja?: Prisma.IntFieldUpdateOperationsInput | number;
    caja?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    marco_tapa?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
/**
 * Count Type Estado_cajaCountOutputType
 */
export type Estado_cajaCountOutputType = {
    conexiones: number;
};
export type Estado_cajaCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    conexiones?: boolean | Estado_cajaCountOutputTypeCountConexionesArgs;
};
/**
 * Estado_cajaCountOutputType without action
 */
export type Estado_cajaCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Estado_cajaCountOutputType
     */
    select?: Prisma.Estado_cajaCountOutputTypeSelect<ExtArgs> | null;
};
/**
 * Estado_cajaCountOutputType without action
 */
export type Estado_cajaCountOutputTypeCountConexionesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.conexion_agua_predioWhereInput;
};
export type estado_cajaSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id_estado_caja?: boolean;
    caja?: boolean;
    marco_tapa?: boolean;
    id_eps?: boolean;
    eps?: boolean | Prisma.estado_caja$epsArgs<ExtArgs>;
    conexiones?: boolean | Prisma.estado_caja$conexionesArgs<ExtArgs>;
    _count?: boolean | Prisma.Estado_cajaCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["estado_caja"]>;
export type estado_cajaSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id_estado_caja?: boolean;
    caja?: boolean;
    marco_tapa?: boolean;
    id_eps?: boolean;
    eps?: boolean | Prisma.estado_caja$epsArgs<ExtArgs>;
}, ExtArgs["result"]["estado_caja"]>;
export type estado_cajaSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id_estado_caja?: boolean;
    caja?: boolean;
    marco_tapa?: boolean;
    id_eps?: boolean;
    eps?: boolean | Prisma.estado_caja$epsArgs<ExtArgs>;
}, ExtArgs["result"]["estado_caja"]>;
export type estado_cajaSelectScalar = {
    id_estado_caja?: boolean;
    caja?: boolean;
    marco_tapa?: boolean;
    id_eps?: boolean;
};
export type estado_cajaOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id_estado_caja" | "caja" | "marco_tapa" | "id_eps", ExtArgs["result"]["estado_caja"]>;
export type estado_cajaInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    eps?: boolean | Prisma.estado_caja$epsArgs<ExtArgs>;
    conexiones?: boolean | Prisma.estado_caja$conexionesArgs<ExtArgs>;
    _count?: boolean | Prisma.Estado_cajaCountOutputTypeDefaultArgs<ExtArgs>;
};
export type estado_cajaIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    eps?: boolean | Prisma.estado_caja$epsArgs<ExtArgs>;
};
export type estado_cajaIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    eps?: boolean | Prisma.estado_caja$epsArgs<ExtArgs>;
};
export type $estado_cajaPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "estado_caja";
    objects: {
        eps: Prisma.$epsPayload<ExtArgs> | null;
        conexiones: Prisma.$conexion_agua_predioPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id_estado_caja: number;
        caja: string | null;
        marco_tapa: string | null;
        id_eps: number | null;
    }, ExtArgs["result"]["estado_caja"]>;
    composites: {};
};
export type estado_cajaGetPayload<S extends boolean | null | undefined | estado_cajaDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$estado_cajaPayload, S>;
export type estado_cajaCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<estado_cajaFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: Estado_cajaCountAggregateInputType | true;
};
export interface estado_cajaDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['estado_caja'];
        meta: {
            name: 'estado_caja';
        };
    };
    /**
     * Find zero or one Estado_caja that matches the filter.
     * @param {estado_cajaFindUniqueArgs} args - Arguments to find a Estado_caja
     * @example
     * // Get one Estado_caja
     * const estado_caja = await prisma.estado_caja.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends estado_cajaFindUniqueArgs>(args: Prisma.SelectSubset<T, estado_cajaFindUniqueArgs<ExtArgs>>): Prisma.Prisma__estado_cajaClient<runtime.Types.Result.GetResult<Prisma.$estado_cajaPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one Estado_caja that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {estado_cajaFindUniqueOrThrowArgs} args - Arguments to find a Estado_caja
     * @example
     * // Get one Estado_caja
     * const estado_caja = await prisma.estado_caja.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends estado_cajaFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, estado_cajaFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__estado_cajaClient<runtime.Types.Result.GetResult<Prisma.$estado_cajaPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Estado_caja that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {estado_cajaFindFirstArgs} args - Arguments to find a Estado_caja
     * @example
     * // Get one Estado_caja
     * const estado_caja = await prisma.estado_caja.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends estado_cajaFindFirstArgs>(args?: Prisma.SelectSubset<T, estado_cajaFindFirstArgs<ExtArgs>>): Prisma.Prisma__estado_cajaClient<runtime.Types.Result.GetResult<Prisma.$estado_cajaPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Estado_caja that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {estado_cajaFindFirstOrThrowArgs} args - Arguments to find a Estado_caja
     * @example
     * // Get one Estado_caja
     * const estado_caja = await prisma.estado_caja.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends estado_cajaFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, estado_cajaFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__estado_cajaClient<runtime.Types.Result.GetResult<Prisma.$estado_cajaPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more Estado_cajas that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {estado_cajaFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Estado_cajas
     * const estado_cajas = await prisma.estado_caja.findMany()
     *
     * // Get first 10 Estado_cajas
     * const estado_cajas = await prisma.estado_caja.findMany({ take: 10 })
     *
     * // Only select the `id_estado_caja`
     * const estado_cajaWithId_estado_cajaOnly = await prisma.estado_caja.findMany({ select: { id_estado_caja: true } })
     *
     */
    findMany<T extends estado_cajaFindManyArgs>(args?: Prisma.SelectSubset<T, estado_cajaFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$estado_cajaPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a Estado_caja.
     * @param {estado_cajaCreateArgs} args - Arguments to create a Estado_caja.
     * @example
     * // Create one Estado_caja
     * const Estado_caja = await prisma.estado_caja.create({
     *   data: {
     *     // ... data to create a Estado_caja
     *   }
     * })
     *
     */
    create<T extends estado_cajaCreateArgs>(args: Prisma.SelectSubset<T, estado_cajaCreateArgs<ExtArgs>>): Prisma.Prisma__estado_cajaClient<runtime.Types.Result.GetResult<Prisma.$estado_cajaPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many Estado_cajas.
     * @param {estado_cajaCreateManyArgs} args - Arguments to create many Estado_cajas.
     * @example
     * // Create many Estado_cajas
     * const estado_caja = await prisma.estado_caja.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends estado_cajaCreateManyArgs>(args?: Prisma.SelectSubset<T, estado_cajaCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create many Estado_cajas and returns the data saved in the database.
     * @param {estado_cajaCreateManyAndReturnArgs} args - Arguments to create many Estado_cajas.
     * @example
     * // Create many Estado_cajas
     * const estado_caja = await prisma.estado_caja.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many Estado_cajas and only return the `id_estado_caja`
     * const estado_cajaWithId_estado_cajaOnly = await prisma.estado_caja.createManyAndReturn({
     *   select: { id_estado_caja: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends estado_cajaCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, estado_cajaCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$estado_cajaPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    /**
     * Delete a Estado_caja.
     * @param {estado_cajaDeleteArgs} args - Arguments to delete one Estado_caja.
     * @example
     * // Delete one Estado_caja
     * const Estado_caja = await prisma.estado_caja.delete({
     *   where: {
     *     // ... filter to delete one Estado_caja
     *   }
     * })
     *
     */
    delete<T extends estado_cajaDeleteArgs>(args: Prisma.SelectSubset<T, estado_cajaDeleteArgs<ExtArgs>>): Prisma.Prisma__estado_cajaClient<runtime.Types.Result.GetResult<Prisma.$estado_cajaPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one Estado_caja.
     * @param {estado_cajaUpdateArgs} args - Arguments to update one Estado_caja.
     * @example
     * // Update one Estado_caja
     * const estado_caja = await prisma.estado_caja.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends estado_cajaUpdateArgs>(args: Prisma.SelectSubset<T, estado_cajaUpdateArgs<ExtArgs>>): Prisma.Prisma__estado_cajaClient<runtime.Types.Result.GetResult<Prisma.$estado_cajaPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more Estado_cajas.
     * @param {estado_cajaDeleteManyArgs} args - Arguments to filter Estado_cajas to delete.
     * @example
     * // Delete a few Estado_cajas
     * const { count } = await prisma.estado_caja.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends estado_cajaDeleteManyArgs>(args?: Prisma.SelectSubset<T, estado_cajaDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Estado_cajas.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {estado_cajaUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Estado_cajas
     * const estado_caja = await prisma.estado_caja.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends estado_cajaUpdateManyArgs>(args: Prisma.SelectSubset<T, estado_cajaUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Estado_cajas and returns the data updated in the database.
     * @param {estado_cajaUpdateManyAndReturnArgs} args - Arguments to update many Estado_cajas.
     * @example
     * // Update many Estado_cajas
     * const estado_caja = await prisma.estado_caja.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more Estado_cajas and only return the `id_estado_caja`
     * const estado_cajaWithId_estado_cajaOnly = await prisma.estado_caja.updateManyAndReturn({
     *   select: { id_estado_caja: true },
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
    updateManyAndReturn<T extends estado_cajaUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, estado_cajaUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$estado_cajaPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    /**
     * Create or update one Estado_caja.
     * @param {estado_cajaUpsertArgs} args - Arguments to update or create a Estado_caja.
     * @example
     * // Update or create a Estado_caja
     * const estado_caja = await prisma.estado_caja.upsert({
     *   create: {
     *     // ... data to create a Estado_caja
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Estado_caja we want to update
     *   }
     * })
     */
    upsert<T extends estado_cajaUpsertArgs>(args: Prisma.SelectSubset<T, estado_cajaUpsertArgs<ExtArgs>>): Prisma.Prisma__estado_cajaClient<runtime.Types.Result.GetResult<Prisma.$estado_cajaPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of Estado_cajas.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {estado_cajaCountArgs} args - Arguments to filter Estado_cajas to count.
     * @example
     * // Count the number of Estado_cajas
     * const count = await prisma.estado_caja.count({
     *   where: {
     *     // ... the filter for the Estado_cajas we want to count
     *   }
     * })
    **/
    count<T extends estado_cajaCountArgs>(args?: Prisma.Subset<T, estado_cajaCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], Estado_cajaCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a Estado_caja.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Estado_cajaAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends Estado_cajaAggregateArgs>(args: Prisma.Subset<T, Estado_cajaAggregateArgs>): Prisma.PrismaPromise<GetEstado_cajaAggregateType<T>>;
    /**
     * Group by Estado_caja.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {estado_cajaGroupByArgs} args - Group by arguments.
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
    groupBy<T extends estado_cajaGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: estado_cajaGroupByArgs['orderBy'];
    } : {
        orderBy?: estado_cajaGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, estado_cajaGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetEstado_cajaGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the estado_caja model
     */
    readonly fields: estado_cajaFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for estado_caja.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__estado_cajaClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    eps<T extends Prisma.estado_caja$epsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.estado_caja$epsArgs<ExtArgs>>): Prisma.Prisma__epsClient<runtime.Types.Result.GetResult<Prisma.$epsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    conexiones<T extends Prisma.estado_caja$conexionesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.estado_caja$conexionesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$conexion_agua_predioPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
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
 * Fields of the estado_caja model
 */
export interface estado_cajaFieldRefs {
    readonly id_estado_caja: Prisma.FieldRef<"estado_caja", 'Int'>;
    readonly caja: Prisma.FieldRef<"estado_caja", 'String'>;
    readonly marco_tapa: Prisma.FieldRef<"estado_caja", 'String'>;
    readonly id_eps: Prisma.FieldRef<"estado_caja", 'Int'>;
}
/**
 * estado_caja findUnique
 */
export type estado_cajaFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which estado_caja to fetch.
     */
    where: Prisma.estado_cajaWhereUniqueInput;
};
/**
 * estado_caja findUniqueOrThrow
 */
export type estado_cajaFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which estado_caja to fetch.
     */
    where: Prisma.estado_cajaWhereUniqueInput;
};
/**
 * estado_caja findFirst
 */
export type estado_cajaFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which estado_caja to fetch.
     */
    where?: Prisma.estado_cajaWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of estado_cajas to fetch.
     */
    orderBy?: Prisma.estado_cajaOrderByWithRelationInput | Prisma.estado_cajaOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for estado_cajas.
     */
    cursor?: Prisma.estado_cajaWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` estado_cajas from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` estado_cajas.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of estado_cajas.
     */
    distinct?: Prisma.Estado_cajaScalarFieldEnum | Prisma.Estado_cajaScalarFieldEnum[];
};
/**
 * estado_caja findFirstOrThrow
 */
export type estado_cajaFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which estado_caja to fetch.
     */
    where?: Prisma.estado_cajaWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of estado_cajas to fetch.
     */
    orderBy?: Prisma.estado_cajaOrderByWithRelationInput | Prisma.estado_cajaOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for estado_cajas.
     */
    cursor?: Prisma.estado_cajaWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` estado_cajas from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` estado_cajas.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of estado_cajas.
     */
    distinct?: Prisma.Estado_cajaScalarFieldEnum | Prisma.Estado_cajaScalarFieldEnum[];
};
/**
 * estado_caja findMany
 */
export type estado_cajaFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which estado_cajas to fetch.
     */
    where?: Prisma.estado_cajaWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of estado_cajas to fetch.
     */
    orderBy?: Prisma.estado_cajaOrderByWithRelationInput | Prisma.estado_cajaOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing estado_cajas.
     */
    cursor?: Prisma.estado_cajaWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` estado_cajas from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` estado_cajas.
     */
    skip?: number;
    distinct?: Prisma.Estado_cajaScalarFieldEnum | Prisma.Estado_cajaScalarFieldEnum[];
};
/**
 * estado_caja create
 */
export type estado_cajaCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to create a estado_caja.
     */
    data?: Prisma.XOR<Prisma.estado_cajaCreateInput, Prisma.estado_cajaUncheckedCreateInput>;
};
/**
 * estado_caja createMany
 */
export type estado_cajaCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many estado_cajas.
     */
    data: Prisma.estado_cajaCreateManyInput | Prisma.estado_cajaCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * estado_caja createManyAndReturn
 */
export type estado_cajaCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the estado_caja
     */
    select?: Prisma.estado_cajaSelectCreateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the estado_caja
     */
    omit?: Prisma.estado_cajaOmit<ExtArgs> | null;
    /**
     * The data used to create many estado_cajas.
     */
    data: Prisma.estado_cajaCreateManyInput | Prisma.estado_cajaCreateManyInput[];
    skipDuplicates?: boolean;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.estado_cajaIncludeCreateManyAndReturn<ExtArgs> | null;
};
/**
 * estado_caja update
 */
export type estado_cajaUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to update a estado_caja.
     */
    data: Prisma.XOR<Prisma.estado_cajaUpdateInput, Prisma.estado_cajaUncheckedUpdateInput>;
    /**
     * Choose, which estado_caja to update.
     */
    where: Prisma.estado_cajaWhereUniqueInput;
};
/**
 * estado_caja updateMany
 */
export type estado_cajaUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update estado_cajas.
     */
    data: Prisma.XOR<Prisma.estado_cajaUpdateManyMutationInput, Prisma.estado_cajaUncheckedUpdateManyInput>;
    /**
     * Filter which estado_cajas to update
     */
    where?: Prisma.estado_cajaWhereInput;
    /**
     * Limit how many estado_cajas to update.
     */
    limit?: number;
};
/**
 * estado_caja updateManyAndReturn
 */
export type estado_cajaUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the estado_caja
     */
    select?: Prisma.estado_cajaSelectUpdateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the estado_caja
     */
    omit?: Prisma.estado_cajaOmit<ExtArgs> | null;
    /**
     * The data used to update estado_cajas.
     */
    data: Prisma.XOR<Prisma.estado_cajaUpdateManyMutationInput, Prisma.estado_cajaUncheckedUpdateManyInput>;
    /**
     * Filter which estado_cajas to update
     */
    where?: Prisma.estado_cajaWhereInput;
    /**
     * Limit how many estado_cajas to update.
     */
    limit?: number;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.estado_cajaIncludeUpdateManyAndReturn<ExtArgs> | null;
};
/**
 * estado_caja upsert
 */
export type estado_cajaUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The filter to search for the estado_caja to update in case it exists.
     */
    where: Prisma.estado_cajaWhereUniqueInput;
    /**
     * In case the estado_caja found by the `where` argument doesn't exist, create a new estado_caja with this data.
     */
    create: Prisma.XOR<Prisma.estado_cajaCreateInput, Prisma.estado_cajaUncheckedCreateInput>;
    /**
     * In case the estado_caja was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.estado_cajaUpdateInput, Prisma.estado_cajaUncheckedUpdateInput>;
};
/**
 * estado_caja delete
 */
export type estado_cajaDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter which estado_caja to delete.
     */
    where: Prisma.estado_cajaWhereUniqueInput;
};
/**
 * estado_caja deleteMany
 */
export type estado_cajaDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which estado_cajas to delete
     */
    where?: Prisma.estado_cajaWhereInput;
    /**
     * Limit how many estado_cajas to delete.
     */
    limit?: number;
};
/**
 * estado_caja.eps
 */
export type estado_caja$epsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * estado_caja.conexiones
 */
export type estado_caja$conexionesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * estado_caja without action
 */
export type estado_cajaDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
};
export {};
//# sourceMappingURL=estado_caja.d.ts.map