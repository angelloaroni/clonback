import type * as runtime from "@prisma/client/runtime/library";
import type * as Prisma from "../internal/prismaNamespace.js";
/**
 * Model datos_conexion_impedimentos
 *
 */
export type datos_conexion_impedimentosModel = runtime.Types.Result.DefaultSelection<Prisma.$datos_conexion_impedimentosPayload>;
export type AggregateDatos_conexion_impedimentos = {
    _count: Datos_conexion_impedimentosCountAggregateOutputType | null;
    _avg: Datos_conexion_impedimentosAvgAggregateOutputType | null;
    _sum: Datos_conexion_impedimentosSumAggregateOutputType | null;
    _min: Datos_conexion_impedimentosMinAggregateOutputType | null;
    _max: Datos_conexion_impedimentosMaxAggregateOutputType | null;
};
export type Datos_conexion_impedimentosAvgAggregateOutputType = {
    id_Dconexion: number | null;
    id_eps: number | null;
};
export type Datos_conexion_impedimentosSumAggregateOutputType = {
    id_Dconexion: number | null;
    id_eps: number | null;
};
export type Datos_conexion_impedimentosMinAggregateOutputType = {
    id_Dconexion: number | null;
    nombre_Dconexion: string | null;
    evidencia_Dconexion: string | null;
    id_eps: number | null;
};
export type Datos_conexion_impedimentosMaxAggregateOutputType = {
    id_Dconexion: number | null;
    nombre_Dconexion: string | null;
    evidencia_Dconexion: string | null;
    id_eps: number | null;
};
export type Datos_conexion_impedimentosCountAggregateOutputType = {
    id_Dconexion: number;
    nombre_Dconexion: number;
    evidencia_Dconexion: number;
    id_eps: number;
    _all: number;
};
export type Datos_conexion_impedimentosAvgAggregateInputType = {
    id_Dconexion?: true;
    id_eps?: true;
};
export type Datos_conexion_impedimentosSumAggregateInputType = {
    id_Dconexion?: true;
    id_eps?: true;
};
export type Datos_conexion_impedimentosMinAggregateInputType = {
    id_Dconexion?: true;
    nombre_Dconexion?: true;
    evidencia_Dconexion?: true;
    id_eps?: true;
};
export type Datos_conexion_impedimentosMaxAggregateInputType = {
    id_Dconexion?: true;
    nombre_Dconexion?: true;
    evidencia_Dconexion?: true;
    id_eps?: true;
};
export type Datos_conexion_impedimentosCountAggregateInputType = {
    id_Dconexion?: true;
    nombre_Dconexion?: true;
    evidencia_Dconexion?: true;
    id_eps?: true;
    _all?: true;
};
export type Datos_conexion_impedimentosAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which datos_conexion_impedimentos to aggregate.
     */
    where?: Prisma.datos_conexion_impedimentosWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of datos_conexion_impedimentos to fetch.
     */
    orderBy?: Prisma.datos_conexion_impedimentosOrderByWithRelationInput | Prisma.datos_conexion_impedimentosOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.datos_conexion_impedimentosWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` datos_conexion_impedimentos from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` datos_conexion_impedimentos.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned datos_conexion_impedimentos
    **/
    _count?: true | Datos_conexion_impedimentosCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
    **/
    _avg?: Datos_conexion_impedimentosAvgAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
    **/
    _sum?: Datos_conexion_impedimentosSumAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: Datos_conexion_impedimentosMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: Datos_conexion_impedimentosMaxAggregateInputType;
};
export type GetDatos_conexion_impedimentosAggregateType<T extends Datos_conexion_impedimentosAggregateArgs> = {
    [P in keyof T & keyof AggregateDatos_conexion_impedimentos]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateDatos_conexion_impedimentos[P]> : Prisma.GetScalarType<T[P], AggregateDatos_conexion_impedimentos[P]>;
};
export type datos_conexion_impedimentosGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.datos_conexion_impedimentosWhereInput;
    orderBy?: Prisma.datos_conexion_impedimentosOrderByWithAggregationInput | Prisma.datos_conexion_impedimentosOrderByWithAggregationInput[];
    by: Prisma.Datos_conexion_impedimentosScalarFieldEnum[] | Prisma.Datos_conexion_impedimentosScalarFieldEnum;
    having?: Prisma.datos_conexion_impedimentosScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: Datos_conexion_impedimentosCountAggregateInputType | true;
    _avg?: Datos_conexion_impedimentosAvgAggregateInputType;
    _sum?: Datos_conexion_impedimentosSumAggregateInputType;
    _min?: Datos_conexion_impedimentosMinAggregateInputType;
    _max?: Datos_conexion_impedimentosMaxAggregateInputType;
};
export type Datos_conexion_impedimentosGroupByOutputType = {
    id_Dconexion: number;
    nombre_Dconexion: string | null;
    evidencia_Dconexion: string | null;
    id_eps: number | null;
    _count: Datos_conexion_impedimentosCountAggregateOutputType | null;
    _avg: Datos_conexion_impedimentosAvgAggregateOutputType | null;
    _sum: Datos_conexion_impedimentosSumAggregateOutputType | null;
    _min: Datos_conexion_impedimentosMinAggregateOutputType | null;
    _max: Datos_conexion_impedimentosMaxAggregateOutputType | null;
};
type GetDatos_conexion_impedimentosGroupByPayload<T extends datos_conexion_impedimentosGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<Datos_conexion_impedimentosGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof Datos_conexion_impedimentosGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], Datos_conexion_impedimentosGroupByOutputType[P]> : Prisma.GetScalarType<T[P], Datos_conexion_impedimentosGroupByOutputType[P]>;
}>>;
export type datos_conexion_impedimentosWhereInput = {
    AND?: Prisma.datos_conexion_impedimentosWhereInput | Prisma.datos_conexion_impedimentosWhereInput[];
    OR?: Prisma.datos_conexion_impedimentosWhereInput[];
    NOT?: Prisma.datos_conexion_impedimentosWhereInput | Prisma.datos_conexion_impedimentosWhereInput[];
    id_Dconexion?: Prisma.IntFilter<"datos_conexion_impedimentos"> | number;
    nombre_Dconexion?: Prisma.StringNullableFilter<"datos_conexion_impedimentos"> | string | null;
    evidencia_Dconexion?: Prisma.StringNullableFilter<"datos_conexion_impedimentos"> | string | null;
    id_eps?: Prisma.IntNullableFilter<"datos_conexion_impedimentos"> | number | null;
    eps?: Prisma.XOR<Prisma.EpsNullableScalarRelationFilter, Prisma.epsWhereInput> | null;
    conexiones?: Prisma.Conexion_agua_predioListRelationFilter;
};
export type datos_conexion_impedimentosOrderByWithRelationInput = {
    id_Dconexion?: Prisma.SortOrder;
    nombre_Dconexion?: Prisma.SortOrderInput | Prisma.SortOrder;
    evidencia_Dconexion?: Prisma.SortOrderInput | Prisma.SortOrder;
    id_eps?: Prisma.SortOrderInput | Prisma.SortOrder;
    eps?: Prisma.epsOrderByWithRelationInput;
    conexiones?: Prisma.conexion_agua_predioOrderByRelationAggregateInput;
};
export type datos_conexion_impedimentosWhereUniqueInput = Prisma.AtLeast<{
    id_Dconexion?: number;
    AND?: Prisma.datos_conexion_impedimentosWhereInput | Prisma.datos_conexion_impedimentosWhereInput[];
    OR?: Prisma.datos_conexion_impedimentosWhereInput[];
    NOT?: Prisma.datos_conexion_impedimentosWhereInput | Prisma.datos_conexion_impedimentosWhereInput[];
    nombre_Dconexion?: Prisma.StringNullableFilter<"datos_conexion_impedimentos"> | string | null;
    evidencia_Dconexion?: Prisma.StringNullableFilter<"datos_conexion_impedimentos"> | string | null;
    id_eps?: Prisma.IntNullableFilter<"datos_conexion_impedimentos"> | number | null;
    eps?: Prisma.XOR<Prisma.EpsNullableScalarRelationFilter, Prisma.epsWhereInput> | null;
    conexiones?: Prisma.Conexion_agua_predioListRelationFilter;
}, "id_Dconexion">;
export type datos_conexion_impedimentosOrderByWithAggregationInput = {
    id_Dconexion?: Prisma.SortOrder;
    nombre_Dconexion?: Prisma.SortOrderInput | Prisma.SortOrder;
    evidencia_Dconexion?: Prisma.SortOrderInput | Prisma.SortOrder;
    id_eps?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.datos_conexion_impedimentosCountOrderByAggregateInput;
    _avg?: Prisma.datos_conexion_impedimentosAvgOrderByAggregateInput;
    _max?: Prisma.datos_conexion_impedimentosMaxOrderByAggregateInput;
    _min?: Prisma.datos_conexion_impedimentosMinOrderByAggregateInput;
    _sum?: Prisma.datos_conexion_impedimentosSumOrderByAggregateInput;
};
export type datos_conexion_impedimentosScalarWhereWithAggregatesInput = {
    AND?: Prisma.datos_conexion_impedimentosScalarWhereWithAggregatesInput | Prisma.datos_conexion_impedimentosScalarWhereWithAggregatesInput[];
    OR?: Prisma.datos_conexion_impedimentosScalarWhereWithAggregatesInput[];
    NOT?: Prisma.datos_conexion_impedimentosScalarWhereWithAggregatesInput | Prisma.datos_conexion_impedimentosScalarWhereWithAggregatesInput[];
    id_Dconexion?: Prisma.IntWithAggregatesFilter<"datos_conexion_impedimentos"> | number;
    nombre_Dconexion?: Prisma.StringNullableWithAggregatesFilter<"datos_conexion_impedimentos"> | string | null;
    evidencia_Dconexion?: Prisma.StringNullableWithAggregatesFilter<"datos_conexion_impedimentos"> | string | null;
    id_eps?: Prisma.IntNullableWithAggregatesFilter<"datos_conexion_impedimentos"> | number | null;
};
export type datos_conexion_impedimentosCreateInput = {
    nombre_Dconexion?: string | null;
    evidencia_Dconexion?: string | null;
    eps?: Prisma.epsCreateNestedOneWithoutDatosConexionImpedimentosInput;
    conexiones?: Prisma.conexion_agua_predioCreateNestedManyWithoutDatosInput;
};
export type datos_conexion_impedimentosUncheckedCreateInput = {
    id_Dconexion?: number;
    nombre_Dconexion?: string | null;
    evidencia_Dconexion?: string | null;
    id_eps?: number | null;
    conexiones?: Prisma.conexion_agua_predioUncheckedCreateNestedManyWithoutDatosInput;
};
export type datos_conexion_impedimentosUpdateInput = {
    nombre_Dconexion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    evidencia_Dconexion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    eps?: Prisma.epsUpdateOneWithoutDatosConexionImpedimentosNestedInput;
    conexiones?: Prisma.conexion_agua_predioUpdateManyWithoutDatosNestedInput;
};
export type datos_conexion_impedimentosUncheckedUpdateInput = {
    id_Dconexion?: Prisma.IntFieldUpdateOperationsInput | number;
    nombre_Dconexion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    evidencia_Dconexion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    conexiones?: Prisma.conexion_agua_predioUncheckedUpdateManyWithoutDatosNestedInput;
};
export type datos_conexion_impedimentosCreateManyInput = {
    id_Dconexion?: number;
    nombre_Dconexion?: string | null;
    evidencia_Dconexion?: string | null;
    id_eps?: number | null;
};
export type datos_conexion_impedimentosUpdateManyMutationInput = {
    nombre_Dconexion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    evidencia_Dconexion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type datos_conexion_impedimentosUncheckedUpdateManyInput = {
    id_Dconexion?: Prisma.IntFieldUpdateOperationsInput | number;
    nombre_Dconexion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    evidencia_Dconexion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type Datos_conexion_impedimentosListRelationFilter = {
    every?: Prisma.datos_conexion_impedimentosWhereInput;
    some?: Prisma.datos_conexion_impedimentosWhereInput;
    none?: Prisma.datos_conexion_impedimentosWhereInput;
};
export type datos_conexion_impedimentosOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type datos_conexion_impedimentosCountOrderByAggregateInput = {
    id_Dconexion?: Prisma.SortOrder;
    nombre_Dconexion?: Prisma.SortOrder;
    evidencia_Dconexion?: Prisma.SortOrder;
    id_eps?: Prisma.SortOrder;
};
export type datos_conexion_impedimentosAvgOrderByAggregateInput = {
    id_Dconexion?: Prisma.SortOrder;
    id_eps?: Prisma.SortOrder;
};
export type datos_conexion_impedimentosMaxOrderByAggregateInput = {
    id_Dconexion?: Prisma.SortOrder;
    nombre_Dconexion?: Prisma.SortOrder;
    evidencia_Dconexion?: Prisma.SortOrder;
    id_eps?: Prisma.SortOrder;
};
export type datos_conexion_impedimentosMinOrderByAggregateInput = {
    id_Dconexion?: Prisma.SortOrder;
    nombre_Dconexion?: Prisma.SortOrder;
    evidencia_Dconexion?: Prisma.SortOrder;
    id_eps?: Prisma.SortOrder;
};
export type datos_conexion_impedimentosSumOrderByAggregateInput = {
    id_Dconexion?: Prisma.SortOrder;
    id_eps?: Prisma.SortOrder;
};
export type Datos_conexion_impedimentosNullableScalarRelationFilter = {
    is?: Prisma.datos_conexion_impedimentosWhereInput | null;
    isNot?: Prisma.datos_conexion_impedimentosWhereInput | null;
};
export type datos_conexion_impedimentosCreateNestedManyWithoutEpsInput = {
    create?: Prisma.XOR<Prisma.datos_conexion_impedimentosCreateWithoutEpsInput, Prisma.datos_conexion_impedimentosUncheckedCreateWithoutEpsInput> | Prisma.datos_conexion_impedimentosCreateWithoutEpsInput[] | Prisma.datos_conexion_impedimentosUncheckedCreateWithoutEpsInput[];
    connectOrCreate?: Prisma.datos_conexion_impedimentosCreateOrConnectWithoutEpsInput | Prisma.datos_conexion_impedimentosCreateOrConnectWithoutEpsInput[];
    createMany?: Prisma.datos_conexion_impedimentosCreateManyEpsInputEnvelope;
    connect?: Prisma.datos_conexion_impedimentosWhereUniqueInput | Prisma.datos_conexion_impedimentosWhereUniqueInput[];
};
export type datos_conexion_impedimentosUncheckedCreateNestedManyWithoutEpsInput = {
    create?: Prisma.XOR<Prisma.datos_conexion_impedimentosCreateWithoutEpsInput, Prisma.datos_conexion_impedimentosUncheckedCreateWithoutEpsInput> | Prisma.datos_conexion_impedimentosCreateWithoutEpsInput[] | Prisma.datos_conexion_impedimentosUncheckedCreateWithoutEpsInput[];
    connectOrCreate?: Prisma.datos_conexion_impedimentosCreateOrConnectWithoutEpsInput | Prisma.datos_conexion_impedimentosCreateOrConnectWithoutEpsInput[];
    createMany?: Prisma.datos_conexion_impedimentosCreateManyEpsInputEnvelope;
    connect?: Prisma.datos_conexion_impedimentosWhereUniqueInput | Prisma.datos_conexion_impedimentosWhereUniqueInput[];
};
export type datos_conexion_impedimentosUpdateManyWithoutEpsNestedInput = {
    create?: Prisma.XOR<Prisma.datos_conexion_impedimentosCreateWithoutEpsInput, Prisma.datos_conexion_impedimentosUncheckedCreateWithoutEpsInput> | Prisma.datos_conexion_impedimentosCreateWithoutEpsInput[] | Prisma.datos_conexion_impedimentosUncheckedCreateWithoutEpsInput[];
    connectOrCreate?: Prisma.datos_conexion_impedimentosCreateOrConnectWithoutEpsInput | Prisma.datos_conexion_impedimentosCreateOrConnectWithoutEpsInput[];
    upsert?: Prisma.datos_conexion_impedimentosUpsertWithWhereUniqueWithoutEpsInput | Prisma.datos_conexion_impedimentosUpsertWithWhereUniqueWithoutEpsInput[];
    createMany?: Prisma.datos_conexion_impedimentosCreateManyEpsInputEnvelope;
    set?: Prisma.datos_conexion_impedimentosWhereUniqueInput | Prisma.datos_conexion_impedimentosWhereUniqueInput[];
    disconnect?: Prisma.datos_conexion_impedimentosWhereUniqueInput | Prisma.datos_conexion_impedimentosWhereUniqueInput[];
    delete?: Prisma.datos_conexion_impedimentosWhereUniqueInput | Prisma.datos_conexion_impedimentosWhereUniqueInput[];
    connect?: Prisma.datos_conexion_impedimentosWhereUniqueInput | Prisma.datos_conexion_impedimentosWhereUniqueInput[];
    update?: Prisma.datos_conexion_impedimentosUpdateWithWhereUniqueWithoutEpsInput | Prisma.datos_conexion_impedimentosUpdateWithWhereUniqueWithoutEpsInput[];
    updateMany?: Prisma.datos_conexion_impedimentosUpdateManyWithWhereWithoutEpsInput | Prisma.datos_conexion_impedimentosUpdateManyWithWhereWithoutEpsInput[];
    deleteMany?: Prisma.datos_conexion_impedimentosScalarWhereInput | Prisma.datos_conexion_impedimentosScalarWhereInput[];
};
export type datos_conexion_impedimentosUncheckedUpdateManyWithoutEpsNestedInput = {
    create?: Prisma.XOR<Prisma.datos_conexion_impedimentosCreateWithoutEpsInput, Prisma.datos_conexion_impedimentosUncheckedCreateWithoutEpsInput> | Prisma.datos_conexion_impedimentosCreateWithoutEpsInput[] | Prisma.datos_conexion_impedimentosUncheckedCreateWithoutEpsInput[];
    connectOrCreate?: Prisma.datos_conexion_impedimentosCreateOrConnectWithoutEpsInput | Prisma.datos_conexion_impedimentosCreateOrConnectWithoutEpsInput[];
    upsert?: Prisma.datos_conexion_impedimentosUpsertWithWhereUniqueWithoutEpsInput | Prisma.datos_conexion_impedimentosUpsertWithWhereUniqueWithoutEpsInput[];
    createMany?: Prisma.datos_conexion_impedimentosCreateManyEpsInputEnvelope;
    set?: Prisma.datos_conexion_impedimentosWhereUniqueInput | Prisma.datos_conexion_impedimentosWhereUniqueInput[];
    disconnect?: Prisma.datos_conexion_impedimentosWhereUniqueInput | Prisma.datos_conexion_impedimentosWhereUniqueInput[];
    delete?: Prisma.datos_conexion_impedimentosWhereUniqueInput | Prisma.datos_conexion_impedimentosWhereUniqueInput[];
    connect?: Prisma.datos_conexion_impedimentosWhereUniqueInput | Prisma.datos_conexion_impedimentosWhereUniqueInput[];
    update?: Prisma.datos_conexion_impedimentosUpdateWithWhereUniqueWithoutEpsInput | Prisma.datos_conexion_impedimentosUpdateWithWhereUniqueWithoutEpsInput[];
    updateMany?: Prisma.datos_conexion_impedimentosUpdateManyWithWhereWithoutEpsInput | Prisma.datos_conexion_impedimentosUpdateManyWithWhereWithoutEpsInput[];
    deleteMany?: Prisma.datos_conexion_impedimentosScalarWhereInput | Prisma.datos_conexion_impedimentosScalarWhereInput[];
};
export type datos_conexion_impedimentosCreateNestedOneWithoutConexionesInput = {
    create?: Prisma.XOR<Prisma.datos_conexion_impedimentosCreateWithoutConexionesInput, Prisma.datos_conexion_impedimentosUncheckedCreateWithoutConexionesInput>;
    connectOrCreate?: Prisma.datos_conexion_impedimentosCreateOrConnectWithoutConexionesInput;
    connect?: Prisma.datos_conexion_impedimentosWhereUniqueInput;
};
export type datos_conexion_impedimentosUpdateOneWithoutConexionesNestedInput = {
    create?: Prisma.XOR<Prisma.datos_conexion_impedimentosCreateWithoutConexionesInput, Prisma.datos_conexion_impedimentosUncheckedCreateWithoutConexionesInput>;
    connectOrCreate?: Prisma.datos_conexion_impedimentosCreateOrConnectWithoutConexionesInput;
    upsert?: Prisma.datos_conexion_impedimentosUpsertWithoutConexionesInput;
    disconnect?: Prisma.datos_conexion_impedimentosWhereInput | boolean;
    delete?: Prisma.datos_conexion_impedimentosWhereInput | boolean;
    connect?: Prisma.datos_conexion_impedimentosWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.datos_conexion_impedimentosUpdateToOneWithWhereWithoutConexionesInput, Prisma.datos_conexion_impedimentosUpdateWithoutConexionesInput>, Prisma.datos_conexion_impedimentosUncheckedUpdateWithoutConexionesInput>;
};
export type datos_conexion_impedimentosCreateWithoutEpsInput = {
    nombre_Dconexion?: string | null;
    evidencia_Dconexion?: string | null;
    conexiones?: Prisma.conexion_agua_predioCreateNestedManyWithoutDatosInput;
};
export type datos_conexion_impedimentosUncheckedCreateWithoutEpsInput = {
    id_Dconexion?: number;
    nombre_Dconexion?: string | null;
    evidencia_Dconexion?: string | null;
    conexiones?: Prisma.conexion_agua_predioUncheckedCreateNestedManyWithoutDatosInput;
};
export type datos_conexion_impedimentosCreateOrConnectWithoutEpsInput = {
    where: Prisma.datos_conexion_impedimentosWhereUniqueInput;
    create: Prisma.XOR<Prisma.datos_conexion_impedimentosCreateWithoutEpsInput, Prisma.datos_conexion_impedimentosUncheckedCreateWithoutEpsInput>;
};
export type datos_conexion_impedimentosCreateManyEpsInputEnvelope = {
    data: Prisma.datos_conexion_impedimentosCreateManyEpsInput | Prisma.datos_conexion_impedimentosCreateManyEpsInput[];
    skipDuplicates?: boolean;
};
export type datos_conexion_impedimentosUpsertWithWhereUniqueWithoutEpsInput = {
    where: Prisma.datos_conexion_impedimentosWhereUniqueInput;
    update: Prisma.XOR<Prisma.datos_conexion_impedimentosUpdateWithoutEpsInput, Prisma.datos_conexion_impedimentosUncheckedUpdateWithoutEpsInput>;
    create: Prisma.XOR<Prisma.datos_conexion_impedimentosCreateWithoutEpsInput, Prisma.datos_conexion_impedimentosUncheckedCreateWithoutEpsInput>;
};
export type datos_conexion_impedimentosUpdateWithWhereUniqueWithoutEpsInput = {
    where: Prisma.datos_conexion_impedimentosWhereUniqueInput;
    data: Prisma.XOR<Prisma.datos_conexion_impedimentosUpdateWithoutEpsInput, Prisma.datos_conexion_impedimentosUncheckedUpdateWithoutEpsInput>;
};
export type datos_conexion_impedimentosUpdateManyWithWhereWithoutEpsInput = {
    where: Prisma.datos_conexion_impedimentosScalarWhereInput;
    data: Prisma.XOR<Prisma.datos_conexion_impedimentosUpdateManyMutationInput, Prisma.datos_conexion_impedimentosUncheckedUpdateManyWithoutEpsInput>;
};
export type datos_conexion_impedimentosScalarWhereInput = {
    AND?: Prisma.datos_conexion_impedimentosScalarWhereInput | Prisma.datos_conexion_impedimentosScalarWhereInput[];
    OR?: Prisma.datos_conexion_impedimentosScalarWhereInput[];
    NOT?: Prisma.datos_conexion_impedimentosScalarWhereInput | Prisma.datos_conexion_impedimentosScalarWhereInput[];
    id_Dconexion?: Prisma.IntFilter<"datos_conexion_impedimentos"> | number;
    nombre_Dconexion?: Prisma.StringNullableFilter<"datos_conexion_impedimentos"> | string | null;
    evidencia_Dconexion?: Prisma.StringNullableFilter<"datos_conexion_impedimentos"> | string | null;
    id_eps?: Prisma.IntNullableFilter<"datos_conexion_impedimentos"> | number | null;
};
export type datos_conexion_impedimentosCreateWithoutConexionesInput = {
    nombre_Dconexion?: string | null;
    evidencia_Dconexion?: string | null;
    eps?: Prisma.epsCreateNestedOneWithoutDatosConexionImpedimentosInput;
};
export type datos_conexion_impedimentosUncheckedCreateWithoutConexionesInput = {
    id_Dconexion?: number;
    nombre_Dconexion?: string | null;
    evidencia_Dconexion?: string | null;
    id_eps?: number | null;
};
export type datos_conexion_impedimentosCreateOrConnectWithoutConexionesInput = {
    where: Prisma.datos_conexion_impedimentosWhereUniqueInput;
    create: Prisma.XOR<Prisma.datos_conexion_impedimentosCreateWithoutConexionesInput, Prisma.datos_conexion_impedimentosUncheckedCreateWithoutConexionesInput>;
};
export type datos_conexion_impedimentosUpsertWithoutConexionesInput = {
    update: Prisma.XOR<Prisma.datos_conexion_impedimentosUpdateWithoutConexionesInput, Prisma.datos_conexion_impedimentosUncheckedUpdateWithoutConexionesInput>;
    create: Prisma.XOR<Prisma.datos_conexion_impedimentosCreateWithoutConexionesInput, Prisma.datos_conexion_impedimentosUncheckedCreateWithoutConexionesInput>;
    where?: Prisma.datos_conexion_impedimentosWhereInput;
};
export type datos_conexion_impedimentosUpdateToOneWithWhereWithoutConexionesInput = {
    where?: Prisma.datos_conexion_impedimentosWhereInput;
    data: Prisma.XOR<Prisma.datos_conexion_impedimentosUpdateWithoutConexionesInput, Prisma.datos_conexion_impedimentosUncheckedUpdateWithoutConexionesInput>;
};
export type datos_conexion_impedimentosUpdateWithoutConexionesInput = {
    nombre_Dconexion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    evidencia_Dconexion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    eps?: Prisma.epsUpdateOneWithoutDatosConexionImpedimentosNestedInput;
};
export type datos_conexion_impedimentosUncheckedUpdateWithoutConexionesInput = {
    id_Dconexion?: Prisma.IntFieldUpdateOperationsInput | number;
    nombre_Dconexion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    evidencia_Dconexion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
};
export type datos_conexion_impedimentosCreateManyEpsInput = {
    id_Dconexion?: number;
    nombre_Dconexion?: string | null;
    evidencia_Dconexion?: string | null;
};
export type datos_conexion_impedimentosUpdateWithoutEpsInput = {
    nombre_Dconexion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    evidencia_Dconexion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    conexiones?: Prisma.conexion_agua_predioUpdateManyWithoutDatosNestedInput;
};
export type datos_conexion_impedimentosUncheckedUpdateWithoutEpsInput = {
    id_Dconexion?: Prisma.IntFieldUpdateOperationsInput | number;
    nombre_Dconexion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    evidencia_Dconexion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    conexiones?: Prisma.conexion_agua_predioUncheckedUpdateManyWithoutDatosNestedInput;
};
export type datos_conexion_impedimentosUncheckedUpdateManyWithoutEpsInput = {
    id_Dconexion?: Prisma.IntFieldUpdateOperationsInput | number;
    nombre_Dconexion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    evidencia_Dconexion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
/**
 * Count Type Datos_conexion_impedimentosCountOutputType
 */
export type Datos_conexion_impedimentosCountOutputType = {
    conexiones: number;
};
export type Datos_conexion_impedimentosCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    conexiones?: boolean | Datos_conexion_impedimentosCountOutputTypeCountConexionesArgs;
};
/**
 * Datos_conexion_impedimentosCountOutputType without action
 */
export type Datos_conexion_impedimentosCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Datos_conexion_impedimentosCountOutputType
     */
    select?: Prisma.Datos_conexion_impedimentosCountOutputTypeSelect<ExtArgs> | null;
};
/**
 * Datos_conexion_impedimentosCountOutputType without action
 */
export type Datos_conexion_impedimentosCountOutputTypeCountConexionesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.conexion_agua_predioWhereInput;
};
export type datos_conexion_impedimentosSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id_Dconexion?: boolean;
    nombre_Dconexion?: boolean;
    evidencia_Dconexion?: boolean;
    id_eps?: boolean;
    eps?: boolean | Prisma.datos_conexion_impedimentos$epsArgs<ExtArgs>;
    conexiones?: boolean | Prisma.datos_conexion_impedimentos$conexionesArgs<ExtArgs>;
    _count?: boolean | Prisma.Datos_conexion_impedimentosCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["datos_conexion_impedimentos"]>;
export type datos_conexion_impedimentosSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id_Dconexion?: boolean;
    nombre_Dconexion?: boolean;
    evidencia_Dconexion?: boolean;
    id_eps?: boolean;
    eps?: boolean | Prisma.datos_conexion_impedimentos$epsArgs<ExtArgs>;
}, ExtArgs["result"]["datos_conexion_impedimentos"]>;
export type datos_conexion_impedimentosSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id_Dconexion?: boolean;
    nombre_Dconexion?: boolean;
    evidencia_Dconexion?: boolean;
    id_eps?: boolean;
    eps?: boolean | Prisma.datos_conexion_impedimentos$epsArgs<ExtArgs>;
}, ExtArgs["result"]["datos_conexion_impedimentos"]>;
export type datos_conexion_impedimentosSelectScalar = {
    id_Dconexion?: boolean;
    nombre_Dconexion?: boolean;
    evidencia_Dconexion?: boolean;
    id_eps?: boolean;
};
export type datos_conexion_impedimentosOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id_Dconexion" | "nombre_Dconexion" | "evidencia_Dconexion" | "id_eps", ExtArgs["result"]["datos_conexion_impedimentos"]>;
export type datos_conexion_impedimentosInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    eps?: boolean | Prisma.datos_conexion_impedimentos$epsArgs<ExtArgs>;
    conexiones?: boolean | Prisma.datos_conexion_impedimentos$conexionesArgs<ExtArgs>;
    _count?: boolean | Prisma.Datos_conexion_impedimentosCountOutputTypeDefaultArgs<ExtArgs>;
};
export type datos_conexion_impedimentosIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    eps?: boolean | Prisma.datos_conexion_impedimentos$epsArgs<ExtArgs>;
};
export type datos_conexion_impedimentosIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    eps?: boolean | Prisma.datos_conexion_impedimentos$epsArgs<ExtArgs>;
};
export type $datos_conexion_impedimentosPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "datos_conexion_impedimentos";
    objects: {
        eps: Prisma.$epsPayload<ExtArgs> | null;
        conexiones: Prisma.$conexion_agua_predioPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id_Dconexion: number;
        nombre_Dconexion: string | null;
        evidencia_Dconexion: string | null;
        id_eps: number | null;
    }, ExtArgs["result"]["datos_conexion_impedimentos"]>;
    composites: {};
};
export type datos_conexion_impedimentosGetPayload<S extends boolean | null | undefined | datos_conexion_impedimentosDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$datos_conexion_impedimentosPayload, S>;
export type datos_conexion_impedimentosCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<datos_conexion_impedimentosFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: Datos_conexion_impedimentosCountAggregateInputType | true;
};
export interface datos_conexion_impedimentosDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['datos_conexion_impedimentos'];
        meta: {
            name: 'datos_conexion_impedimentos';
        };
    };
    /**
     * Find zero or one Datos_conexion_impedimentos that matches the filter.
     * @param {datos_conexion_impedimentosFindUniqueArgs} args - Arguments to find a Datos_conexion_impedimentos
     * @example
     * // Get one Datos_conexion_impedimentos
     * const datos_conexion_impedimentos = await prisma.datos_conexion_impedimentos.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends datos_conexion_impedimentosFindUniqueArgs>(args: Prisma.SelectSubset<T, datos_conexion_impedimentosFindUniqueArgs<ExtArgs>>): Prisma.Prisma__datos_conexion_impedimentosClient<runtime.Types.Result.GetResult<Prisma.$datos_conexion_impedimentosPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one Datos_conexion_impedimentos that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {datos_conexion_impedimentosFindUniqueOrThrowArgs} args - Arguments to find a Datos_conexion_impedimentos
     * @example
     * // Get one Datos_conexion_impedimentos
     * const datos_conexion_impedimentos = await prisma.datos_conexion_impedimentos.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends datos_conexion_impedimentosFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, datos_conexion_impedimentosFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__datos_conexion_impedimentosClient<runtime.Types.Result.GetResult<Prisma.$datos_conexion_impedimentosPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Datos_conexion_impedimentos that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {datos_conexion_impedimentosFindFirstArgs} args - Arguments to find a Datos_conexion_impedimentos
     * @example
     * // Get one Datos_conexion_impedimentos
     * const datos_conexion_impedimentos = await prisma.datos_conexion_impedimentos.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends datos_conexion_impedimentosFindFirstArgs>(args?: Prisma.SelectSubset<T, datos_conexion_impedimentosFindFirstArgs<ExtArgs>>): Prisma.Prisma__datos_conexion_impedimentosClient<runtime.Types.Result.GetResult<Prisma.$datos_conexion_impedimentosPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Datos_conexion_impedimentos that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {datos_conexion_impedimentosFindFirstOrThrowArgs} args - Arguments to find a Datos_conexion_impedimentos
     * @example
     * // Get one Datos_conexion_impedimentos
     * const datos_conexion_impedimentos = await prisma.datos_conexion_impedimentos.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends datos_conexion_impedimentosFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, datos_conexion_impedimentosFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__datos_conexion_impedimentosClient<runtime.Types.Result.GetResult<Prisma.$datos_conexion_impedimentosPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more Datos_conexion_impedimentos that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {datos_conexion_impedimentosFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Datos_conexion_impedimentos
     * const datos_conexion_impedimentos = await prisma.datos_conexion_impedimentos.findMany()
     *
     * // Get first 10 Datos_conexion_impedimentos
     * const datos_conexion_impedimentos = await prisma.datos_conexion_impedimentos.findMany({ take: 10 })
     *
     * // Only select the `id_Dconexion`
     * const datos_conexion_impedimentosWithId_DconexionOnly = await prisma.datos_conexion_impedimentos.findMany({ select: { id_Dconexion: true } })
     *
     */
    findMany<T extends datos_conexion_impedimentosFindManyArgs>(args?: Prisma.SelectSubset<T, datos_conexion_impedimentosFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$datos_conexion_impedimentosPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a Datos_conexion_impedimentos.
     * @param {datos_conexion_impedimentosCreateArgs} args - Arguments to create a Datos_conexion_impedimentos.
     * @example
     * // Create one Datos_conexion_impedimentos
     * const Datos_conexion_impedimentos = await prisma.datos_conexion_impedimentos.create({
     *   data: {
     *     // ... data to create a Datos_conexion_impedimentos
     *   }
     * })
     *
     */
    create<T extends datos_conexion_impedimentosCreateArgs>(args: Prisma.SelectSubset<T, datos_conexion_impedimentosCreateArgs<ExtArgs>>): Prisma.Prisma__datos_conexion_impedimentosClient<runtime.Types.Result.GetResult<Prisma.$datos_conexion_impedimentosPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many Datos_conexion_impedimentos.
     * @param {datos_conexion_impedimentosCreateManyArgs} args - Arguments to create many Datos_conexion_impedimentos.
     * @example
     * // Create many Datos_conexion_impedimentos
     * const datos_conexion_impedimentos = await prisma.datos_conexion_impedimentos.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends datos_conexion_impedimentosCreateManyArgs>(args?: Prisma.SelectSubset<T, datos_conexion_impedimentosCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create many Datos_conexion_impedimentos and returns the data saved in the database.
     * @param {datos_conexion_impedimentosCreateManyAndReturnArgs} args - Arguments to create many Datos_conexion_impedimentos.
     * @example
     * // Create many Datos_conexion_impedimentos
     * const datos_conexion_impedimentos = await prisma.datos_conexion_impedimentos.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many Datos_conexion_impedimentos and only return the `id_Dconexion`
     * const datos_conexion_impedimentosWithId_DconexionOnly = await prisma.datos_conexion_impedimentos.createManyAndReturn({
     *   select: { id_Dconexion: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends datos_conexion_impedimentosCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, datos_conexion_impedimentosCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$datos_conexion_impedimentosPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    /**
     * Delete a Datos_conexion_impedimentos.
     * @param {datos_conexion_impedimentosDeleteArgs} args - Arguments to delete one Datos_conexion_impedimentos.
     * @example
     * // Delete one Datos_conexion_impedimentos
     * const Datos_conexion_impedimentos = await prisma.datos_conexion_impedimentos.delete({
     *   where: {
     *     // ... filter to delete one Datos_conexion_impedimentos
     *   }
     * })
     *
     */
    delete<T extends datos_conexion_impedimentosDeleteArgs>(args: Prisma.SelectSubset<T, datos_conexion_impedimentosDeleteArgs<ExtArgs>>): Prisma.Prisma__datos_conexion_impedimentosClient<runtime.Types.Result.GetResult<Prisma.$datos_conexion_impedimentosPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one Datos_conexion_impedimentos.
     * @param {datos_conexion_impedimentosUpdateArgs} args - Arguments to update one Datos_conexion_impedimentos.
     * @example
     * // Update one Datos_conexion_impedimentos
     * const datos_conexion_impedimentos = await prisma.datos_conexion_impedimentos.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends datos_conexion_impedimentosUpdateArgs>(args: Prisma.SelectSubset<T, datos_conexion_impedimentosUpdateArgs<ExtArgs>>): Prisma.Prisma__datos_conexion_impedimentosClient<runtime.Types.Result.GetResult<Prisma.$datos_conexion_impedimentosPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more Datos_conexion_impedimentos.
     * @param {datos_conexion_impedimentosDeleteManyArgs} args - Arguments to filter Datos_conexion_impedimentos to delete.
     * @example
     * // Delete a few Datos_conexion_impedimentos
     * const { count } = await prisma.datos_conexion_impedimentos.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends datos_conexion_impedimentosDeleteManyArgs>(args?: Prisma.SelectSubset<T, datos_conexion_impedimentosDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Datos_conexion_impedimentos.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {datos_conexion_impedimentosUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Datos_conexion_impedimentos
     * const datos_conexion_impedimentos = await prisma.datos_conexion_impedimentos.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends datos_conexion_impedimentosUpdateManyArgs>(args: Prisma.SelectSubset<T, datos_conexion_impedimentosUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Datos_conexion_impedimentos and returns the data updated in the database.
     * @param {datos_conexion_impedimentosUpdateManyAndReturnArgs} args - Arguments to update many Datos_conexion_impedimentos.
     * @example
     * // Update many Datos_conexion_impedimentos
     * const datos_conexion_impedimentos = await prisma.datos_conexion_impedimentos.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more Datos_conexion_impedimentos and only return the `id_Dconexion`
     * const datos_conexion_impedimentosWithId_DconexionOnly = await prisma.datos_conexion_impedimentos.updateManyAndReturn({
     *   select: { id_Dconexion: true },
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
    updateManyAndReturn<T extends datos_conexion_impedimentosUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, datos_conexion_impedimentosUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$datos_conexion_impedimentosPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    /**
     * Create or update one Datos_conexion_impedimentos.
     * @param {datos_conexion_impedimentosUpsertArgs} args - Arguments to update or create a Datos_conexion_impedimentos.
     * @example
     * // Update or create a Datos_conexion_impedimentos
     * const datos_conexion_impedimentos = await prisma.datos_conexion_impedimentos.upsert({
     *   create: {
     *     // ... data to create a Datos_conexion_impedimentos
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Datos_conexion_impedimentos we want to update
     *   }
     * })
     */
    upsert<T extends datos_conexion_impedimentosUpsertArgs>(args: Prisma.SelectSubset<T, datos_conexion_impedimentosUpsertArgs<ExtArgs>>): Prisma.Prisma__datos_conexion_impedimentosClient<runtime.Types.Result.GetResult<Prisma.$datos_conexion_impedimentosPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of Datos_conexion_impedimentos.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {datos_conexion_impedimentosCountArgs} args - Arguments to filter Datos_conexion_impedimentos to count.
     * @example
     * // Count the number of Datos_conexion_impedimentos
     * const count = await prisma.datos_conexion_impedimentos.count({
     *   where: {
     *     // ... the filter for the Datos_conexion_impedimentos we want to count
     *   }
     * })
    **/
    count<T extends datos_conexion_impedimentosCountArgs>(args?: Prisma.Subset<T, datos_conexion_impedimentosCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], Datos_conexion_impedimentosCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a Datos_conexion_impedimentos.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Datos_conexion_impedimentosAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends Datos_conexion_impedimentosAggregateArgs>(args: Prisma.Subset<T, Datos_conexion_impedimentosAggregateArgs>): Prisma.PrismaPromise<GetDatos_conexion_impedimentosAggregateType<T>>;
    /**
     * Group by Datos_conexion_impedimentos.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {datos_conexion_impedimentosGroupByArgs} args - Group by arguments.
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
    groupBy<T extends datos_conexion_impedimentosGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: datos_conexion_impedimentosGroupByArgs['orderBy'];
    } : {
        orderBy?: datos_conexion_impedimentosGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, datos_conexion_impedimentosGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetDatos_conexion_impedimentosGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the datos_conexion_impedimentos model
     */
    readonly fields: datos_conexion_impedimentosFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for datos_conexion_impedimentos.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__datos_conexion_impedimentosClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    eps<T extends Prisma.datos_conexion_impedimentos$epsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.datos_conexion_impedimentos$epsArgs<ExtArgs>>): Prisma.Prisma__epsClient<runtime.Types.Result.GetResult<Prisma.$epsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    conexiones<T extends Prisma.datos_conexion_impedimentos$conexionesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.datos_conexion_impedimentos$conexionesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$conexion_agua_predioPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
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
 * Fields of the datos_conexion_impedimentos model
 */
export interface datos_conexion_impedimentosFieldRefs {
    readonly id_Dconexion: Prisma.FieldRef<"datos_conexion_impedimentos", 'Int'>;
    readonly nombre_Dconexion: Prisma.FieldRef<"datos_conexion_impedimentos", 'String'>;
    readonly evidencia_Dconexion: Prisma.FieldRef<"datos_conexion_impedimentos", 'String'>;
    readonly id_eps: Prisma.FieldRef<"datos_conexion_impedimentos", 'Int'>;
}
/**
 * datos_conexion_impedimentos findUnique
 */
export type datos_conexion_impedimentosFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which datos_conexion_impedimentos to fetch.
     */
    where: Prisma.datos_conexion_impedimentosWhereUniqueInput;
};
/**
 * datos_conexion_impedimentos findUniqueOrThrow
 */
export type datos_conexion_impedimentosFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which datos_conexion_impedimentos to fetch.
     */
    where: Prisma.datos_conexion_impedimentosWhereUniqueInput;
};
/**
 * datos_conexion_impedimentos findFirst
 */
export type datos_conexion_impedimentosFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which datos_conexion_impedimentos to fetch.
     */
    where?: Prisma.datos_conexion_impedimentosWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of datos_conexion_impedimentos to fetch.
     */
    orderBy?: Prisma.datos_conexion_impedimentosOrderByWithRelationInput | Prisma.datos_conexion_impedimentosOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for datos_conexion_impedimentos.
     */
    cursor?: Prisma.datos_conexion_impedimentosWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` datos_conexion_impedimentos from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` datos_conexion_impedimentos.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of datos_conexion_impedimentos.
     */
    distinct?: Prisma.Datos_conexion_impedimentosScalarFieldEnum | Prisma.Datos_conexion_impedimentosScalarFieldEnum[];
};
/**
 * datos_conexion_impedimentos findFirstOrThrow
 */
export type datos_conexion_impedimentosFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which datos_conexion_impedimentos to fetch.
     */
    where?: Prisma.datos_conexion_impedimentosWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of datos_conexion_impedimentos to fetch.
     */
    orderBy?: Prisma.datos_conexion_impedimentosOrderByWithRelationInput | Prisma.datos_conexion_impedimentosOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for datos_conexion_impedimentos.
     */
    cursor?: Prisma.datos_conexion_impedimentosWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` datos_conexion_impedimentos from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` datos_conexion_impedimentos.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of datos_conexion_impedimentos.
     */
    distinct?: Prisma.Datos_conexion_impedimentosScalarFieldEnum | Prisma.Datos_conexion_impedimentosScalarFieldEnum[];
};
/**
 * datos_conexion_impedimentos findMany
 */
export type datos_conexion_impedimentosFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which datos_conexion_impedimentos to fetch.
     */
    where?: Prisma.datos_conexion_impedimentosWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of datos_conexion_impedimentos to fetch.
     */
    orderBy?: Prisma.datos_conexion_impedimentosOrderByWithRelationInput | Prisma.datos_conexion_impedimentosOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing datos_conexion_impedimentos.
     */
    cursor?: Prisma.datos_conexion_impedimentosWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` datos_conexion_impedimentos from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` datos_conexion_impedimentos.
     */
    skip?: number;
    distinct?: Prisma.Datos_conexion_impedimentosScalarFieldEnum | Prisma.Datos_conexion_impedimentosScalarFieldEnum[];
};
/**
 * datos_conexion_impedimentos create
 */
export type datos_conexion_impedimentosCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to create a datos_conexion_impedimentos.
     */
    data?: Prisma.XOR<Prisma.datos_conexion_impedimentosCreateInput, Prisma.datos_conexion_impedimentosUncheckedCreateInput>;
};
/**
 * datos_conexion_impedimentos createMany
 */
export type datos_conexion_impedimentosCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many datos_conexion_impedimentos.
     */
    data: Prisma.datos_conexion_impedimentosCreateManyInput | Prisma.datos_conexion_impedimentosCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * datos_conexion_impedimentos createManyAndReturn
 */
export type datos_conexion_impedimentosCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the datos_conexion_impedimentos
     */
    select?: Prisma.datos_conexion_impedimentosSelectCreateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the datos_conexion_impedimentos
     */
    omit?: Prisma.datos_conexion_impedimentosOmit<ExtArgs> | null;
    /**
     * The data used to create many datos_conexion_impedimentos.
     */
    data: Prisma.datos_conexion_impedimentosCreateManyInput | Prisma.datos_conexion_impedimentosCreateManyInput[];
    skipDuplicates?: boolean;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.datos_conexion_impedimentosIncludeCreateManyAndReturn<ExtArgs> | null;
};
/**
 * datos_conexion_impedimentos update
 */
export type datos_conexion_impedimentosUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to update a datos_conexion_impedimentos.
     */
    data: Prisma.XOR<Prisma.datos_conexion_impedimentosUpdateInput, Prisma.datos_conexion_impedimentosUncheckedUpdateInput>;
    /**
     * Choose, which datos_conexion_impedimentos to update.
     */
    where: Prisma.datos_conexion_impedimentosWhereUniqueInput;
};
/**
 * datos_conexion_impedimentos updateMany
 */
export type datos_conexion_impedimentosUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update datos_conexion_impedimentos.
     */
    data: Prisma.XOR<Prisma.datos_conexion_impedimentosUpdateManyMutationInput, Prisma.datos_conexion_impedimentosUncheckedUpdateManyInput>;
    /**
     * Filter which datos_conexion_impedimentos to update
     */
    where?: Prisma.datos_conexion_impedimentosWhereInput;
    /**
     * Limit how many datos_conexion_impedimentos to update.
     */
    limit?: number;
};
/**
 * datos_conexion_impedimentos updateManyAndReturn
 */
export type datos_conexion_impedimentosUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the datos_conexion_impedimentos
     */
    select?: Prisma.datos_conexion_impedimentosSelectUpdateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the datos_conexion_impedimentos
     */
    omit?: Prisma.datos_conexion_impedimentosOmit<ExtArgs> | null;
    /**
     * The data used to update datos_conexion_impedimentos.
     */
    data: Prisma.XOR<Prisma.datos_conexion_impedimentosUpdateManyMutationInput, Prisma.datos_conexion_impedimentosUncheckedUpdateManyInput>;
    /**
     * Filter which datos_conexion_impedimentos to update
     */
    where?: Prisma.datos_conexion_impedimentosWhereInput;
    /**
     * Limit how many datos_conexion_impedimentos to update.
     */
    limit?: number;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.datos_conexion_impedimentosIncludeUpdateManyAndReturn<ExtArgs> | null;
};
/**
 * datos_conexion_impedimentos upsert
 */
export type datos_conexion_impedimentosUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The filter to search for the datos_conexion_impedimentos to update in case it exists.
     */
    where: Prisma.datos_conexion_impedimentosWhereUniqueInput;
    /**
     * In case the datos_conexion_impedimentos found by the `where` argument doesn't exist, create a new datos_conexion_impedimentos with this data.
     */
    create: Prisma.XOR<Prisma.datos_conexion_impedimentosCreateInput, Prisma.datos_conexion_impedimentosUncheckedCreateInput>;
    /**
     * In case the datos_conexion_impedimentos was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.datos_conexion_impedimentosUpdateInput, Prisma.datos_conexion_impedimentosUncheckedUpdateInput>;
};
/**
 * datos_conexion_impedimentos delete
 */
export type datos_conexion_impedimentosDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter which datos_conexion_impedimentos to delete.
     */
    where: Prisma.datos_conexion_impedimentosWhereUniqueInput;
};
/**
 * datos_conexion_impedimentos deleteMany
 */
export type datos_conexion_impedimentosDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which datos_conexion_impedimentos to delete
     */
    where?: Prisma.datos_conexion_impedimentosWhereInput;
    /**
     * Limit how many datos_conexion_impedimentos to delete.
     */
    limit?: number;
};
/**
 * datos_conexion_impedimentos.eps
 */
export type datos_conexion_impedimentos$epsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * datos_conexion_impedimentos.conexiones
 */
export type datos_conexion_impedimentos$conexionesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * datos_conexion_impedimentos without action
 */
export type datos_conexion_impedimentosDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
};
export {};
//# sourceMappingURL=datos_conexion_impedimentos.d.ts.map