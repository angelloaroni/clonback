import type * as runtime from "@prisma/client/runtime/library";
import type * as Prisma from "../internal/prismaNamespace.js";
/**
 * Model verificado
 *
 */
export type verificadoModel = runtime.Types.Result.DefaultSelection<Prisma.$verificadoPayload>;
export type AggregateVerificado = {
    _count: VerificadoCountAggregateOutputType | null;
    _avg: VerificadoAvgAggregateOutputType | null;
    _sum: VerificadoSumAggregateOutputType | null;
    _min: VerificadoMinAggregateOutputType | null;
    _max: VerificadoMaxAggregateOutputType | null;
};
export type VerificadoAvgAggregateOutputType = {
    id_ficha: number | null;
    id_usuario: number | null;
    id_eps: number | null;
};
export type VerificadoSumAggregateOutputType = {
    id_ficha: number | null;
    id_usuario: number | null;
    id_eps: number | null;
};
export type VerificadoMinAggregateOutputType = {
    id_ficha: number | null;
    id_usuario: number | null;
    id_eps: number | null;
    informacion: string | null;
};
export type VerificadoMaxAggregateOutputType = {
    id_ficha: number | null;
    id_usuario: number | null;
    id_eps: number | null;
    informacion: string | null;
};
export type VerificadoCountAggregateOutputType = {
    id_ficha: number;
    id_usuario: number;
    id_eps: number;
    informacion: number;
    _all: number;
};
export type VerificadoAvgAggregateInputType = {
    id_ficha?: true;
    id_usuario?: true;
    id_eps?: true;
};
export type VerificadoSumAggregateInputType = {
    id_ficha?: true;
    id_usuario?: true;
    id_eps?: true;
};
export type VerificadoMinAggregateInputType = {
    id_ficha?: true;
    id_usuario?: true;
    id_eps?: true;
    informacion?: true;
};
export type VerificadoMaxAggregateInputType = {
    id_ficha?: true;
    id_usuario?: true;
    id_eps?: true;
    informacion?: true;
};
export type VerificadoCountAggregateInputType = {
    id_ficha?: true;
    id_usuario?: true;
    id_eps?: true;
    informacion?: true;
    _all?: true;
};
export type VerificadoAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which verificado to aggregate.
     */
    where?: Prisma.verificadoWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of verificados to fetch.
     */
    orderBy?: Prisma.verificadoOrderByWithRelationInput | Prisma.verificadoOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.verificadoWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` verificados from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` verificados.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned verificados
    **/
    _count?: true | VerificadoCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
    **/
    _avg?: VerificadoAvgAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
    **/
    _sum?: VerificadoSumAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: VerificadoMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: VerificadoMaxAggregateInputType;
};
export type GetVerificadoAggregateType<T extends VerificadoAggregateArgs> = {
    [P in keyof T & keyof AggregateVerificado]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateVerificado[P]> : Prisma.GetScalarType<T[P], AggregateVerificado[P]>;
};
export type verificadoGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.verificadoWhereInput;
    orderBy?: Prisma.verificadoOrderByWithAggregationInput | Prisma.verificadoOrderByWithAggregationInput[];
    by: Prisma.VerificadoScalarFieldEnum[] | Prisma.VerificadoScalarFieldEnum;
    having?: Prisma.verificadoScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: VerificadoCountAggregateInputType | true;
    _avg?: VerificadoAvgAggregateInputType;
    _sum?: VerificadoSumAggregateInputType;
    _min?: VerificadoMinAggregateInputType;
    _max?: VerificadoMaxAggregateInputType;
};
export type VerificadoGroupByOutputType = {
    id_ficha: number;
    id_usuario: number | null;
    id_eps: number | null;
    informacion: string | null;
    _count: VerificadoCountAggregateOutputType | null;
    _avg: VerificadoAvgAggregateOutputType | null;
    _sum: VerificadoSumAggregateOutputType | null;
    _min: VerificadoMinAggregateOutputType | null;
    _max: VerificadoMaxAggregateOutputType | null;
};
type GetVerificadoGroupByPayload<T extends verificadoGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<VerificadoGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof VerificadoGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], VerificadoGroupByOutputType[P]> : Prisma.GetScalarType<T[P], VerificadoGroupByOutputType[P]>;
}>>;
export type verificadoWhereInput = {
    AND?: Prisma.verificadoWhereInput | Prisma.verificadoWhereInput[];
    OR?: Prisma.verificadoWhereInput[];
    NOT?: Prisma.verificadoWhereInput | Prisma.verificadoWhereInput[];
    id_ficha?: Prisma.IntFilter<"verificado"> | number;
    id_usuario?: Prisma.IntNullableFilter<"verificado"> | number | null;
    id_eps?: Prisma.IntNullableFilter<"verificado"> | number | null;
    informacion?: Prisma.StringNullableFilter<"verificado"> | string | null;
    ficha?: Prisma.XOR<Prisma.FichaNullableScalarRelationFilter, Prisma.fichaWhereInput> | null;
    usuario?: Prisma.XOR<Prisma.UsuarioNullableScalarRelationFilter, Prisma.usuarioWhereInput> | null;
    eps?: Prisma.XOR<Prisma.EpsNullableScalarRelationFilter, Prisma.epsWhereInput> | null;
};
export type verificadoOrderByWithRelationInput = {
    id_ficha?: Prisma.SortOrder;
    id_usuario?: Prisma.SortOrderInput | Prisma.SortOrder;
    id_eps?: Prisma.SortOrderInput | Prisma.SortOrder;
    informacion?: Prisma.SortOrderInput | Prisma.SortOrder;
    ficha?: Prisma.fichaOrderByWithRelationInput;
    usuario?: Prisma.usuarioOrderByWithRelationInput;
    eps?: Prisma.epsOrderByWithRelationInput;
};
export type verificadoWhereUniqueInput = Prisma.AtLeast<{
    id_ficha?: number;
    AND?: Prisma.verificadoWhereInput | Prisma.verificadoWhereInput[];
    OR?: Prisma.verificadoWhereInput[];
    NOT?: Prisma.verificadoWhereInput | Prisma.verificadoWhereInput[];
    id_usuario?: Prisma.IntNullableFilter<"verificado"> | number | null;
    id_eps?: Prisma.IntNullableFilter<"verificado"> | number | null;
    informacion?: Prisma.StringNullableFilter<"verificado"> | string | null;
    ficha?: Prisma.XOR<Prisma.FichaNullableScalarRelationFilter, Prisma.fichaWhereInput> | null;
    usuario?: Prisma.XOR<Prisma.UsuarioNullableScalarRelationFilter, Prisma.usuarioWhereInput> | null;
    eps?: Prisma.XOR<Prisma.EpsNullableScalarRelationFilter, Prisma.epsWhereInput> | null;
}, "id_ficha">;
export type verificadoOrderByWithAggregationInput = {
    id_ficha?: Prisma.SortOrder;
    id_usuario?: Prisma.SortOrderInput | Prisma.SortOrder;
    id_eps?: Prisma.SortOrderInput | Prisma.SortOrder;
    informacion?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.verificadoCountOrderByAggregateInput;
    _avg?: Prisma.verificadoAvgOrderByAggregateInput;
    _max?: Prisma.verificadoMaxOrderByAggregateInput;
    _min?: Prisma.verificadoMinOrderByAggregateInput;
    _sum?: Prisma.verificadoSumOrderByAggregateInput;
};
export type verificadoScalarWhereWithAggregatesInput = {
    AND?: Prisma.verificadoScalarWhereWithAggregatesInput | Prisma.verificadoScalarWhereWithAggregatesInput[];
    OR?: Prisma.verificadoScalarWhereWithAggregatesInput[];
    NOT?: Prisma.verificadoScalarWhereWithAggregatesInput | Prisma.verificadoScalarWhereWithAggregatesInput[];
    id_ficha?: Prisma.IntWithAggregatesFilter<"verificado"> | number;
    id_usuario?: Prisma.IntNullableWithAggregatesFilter<"verificado"> | number | null;
    id_eps?: Prisma.IntNullableWithAggregatesFilter<"verificado"> | number | null;
    informacion?: Prisma.StringNullableWithAggregatesFilter<"verificado"> | string | null;
};
export type verificadoCreateInput = {
    informacion?: string | null;
    ficha?: Prisma.fichaCreateNestedOneWithoutVerificadosInput;
    usuario?: Prisma.usuarioCreateNestedOneWithoutVerificadosInput;
    eps?: Prisma.epsCreateNestedOneWithoutVerificadosInput;
};
export type verificadoUncheckedCreateInput = {
    id_ficha?: number;
    id_usuario?: number | null;
    id_eps?: number | null;
    informacion?: string | null;
};
export type verificadoUpdateInput = {
    informacion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ficha?: Prisma.fichaUpdateOneWithoutVerificadosNestedInput;
    usuario?: Prisma.usuarioUpdateOneWithoutVerificadosNestedInput;
    eps?: Prisma.epsUpdateOneWithoutVerificadosNestedInput;
};
export type verificadoUncheckedUpdateInput = {
    id_ficha?: Prisma.IntFieldUpdateOperationsInput | number;
    id_usuario?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    informacion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type verificadoCreateManyInput = {
    id_ficha?: number;
    id_usuario?: number | null;
    id_eps?: number | null;
    informacion?: string | null;
};
export type verificadoUpdateManyMutationInput = {
    informacion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type verificadoUncheckedUpdateManyInput = {
    id_ficha?: Prisma.IntFieldUpdateOperationsInput | number;
    id_usuario?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    informacion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type VerificadoListRelationFilter = {
    every?: Prisma.verificadoWhereInput;
    some?: Prisma.verificadoWhereInput;
    none?: Prisma.verificadoWhereInput;
};
export type verificadoOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type verificadoCountOrderByAggregateInput = {
    id_ficha?: Prisma.SortOrder;
    id_usuario?: Prisma.SortOrder;
    id_eps?: Prisma.SortOrder;
    informacion?: Prisma.SortOrder;
};
export type verificadoAvgOrderByAggregateInput = {
    id_ficha?: Prisma.SortOrder;
    id_usuario?: Prisma.SortOrder;
    id_eps?: Prisma.SortOrder;
};
export type verificadoMaxOrderByAggregateInput = {
    id_ficha?: Prisma.SortOrder;
    id_usuario?: Prisma.SortOrder;
    id_eps?: Prisma.SortOrder;
    informacion?: Prisma.SortOrder;
};
export type verificadoMinOrderByAggregateInput = {
    id_ficha?: Prisma.SortOrder;
    id_usuario?: Prisma.SortOrder;
    id_eps?: Prisma.SortOrder;
    informacion?: Prisma.SortOrder;
};
export type verificadoSumOrderByAggregateInput = {
    id_ficha?: Prisma.SortOrder;
    id_usuario?: Prisma.SortOrder;
    id_eps?: Prisma.SortOrder;
};
export type verificadoCreateNestedManyWithoutEpsInput = {
    create?: Prisma.XOR<Prisma.verificadoCreateWithoutEpsInput, Prisma.verificadoUncheckedCreateWithoutEpsInput> | Prisma.verificadoCreateWithoutEpsInput[] | Prisma.verificadoUncheckedCreateWithoutEpsInput[];
    connectOrCreate?: Prisma.verificadoCreateOrConnectWithoutEpsInput | Prisma.verificadoCreateOrConnectWithoutEpsInput[];
    createMany?: Prisma.verificadoCreateManyEpsInputEnvelope;
    connect?: Prisma.verificadoWhereUniqueInput | Prisma.verificadoWhereUniqueInput[];
};
export type verificadoUncheckedCreateNestedManyWithoutEpsInput = {
    create?: Prisma.XOR<Prisma.verificadoCreateWithoutEpsInput, Prisma.verificadoUncheckedCreateWithoutEpsInput> | Prisma.verificadoCreateWithoutEpsInput[] | Prisma.verificadoUncheckedCreateWithoutEpsInput[];
    connectOrCreate?: Prisma.verificadoCreateOrConnectWithoutEpsInput | Prisma.verificadoCreateOrConnectWithoutEpsInput[];
    createMany?: Prisma.verificadoCreateManyEpsInputEnvelope;
    connect?: Prisma.verificadoWhereUniqueInput | Prisma.verificadoWhereUniqueInput[];
};
export type verificadoUpdateManyWithoutEpsNestedInput = {
    create?: Prisma.XOR<Prisma.verificadoCreateWithoutEpsInput, Prisma.verificadoUncheckedCreateWithoutEpsInput> | Prisma.verificadoCreateWithoutEpsInput[] | Prisma.verificadoUncheckedCreateWithoutEpsInput[];
    connectOrCreate?: Prisma.verificadoCreateOrConnectWithoutEpsInput | Prisma.verificadoCreateOrConnectWithoutEpsInput[];
    upsert?: Prisma.verificadoUpsertWithWhereUniqueWithoutEpsInput | Prisma.verificadoUpsertWithWhereUniqueWithoutEpsInput[];
    createMany?: Prisma.verificadoCreateManyEpsInputEnvelope;
    set?: Prisma.verificadoWhereUniqueInput | Prisma.verificadoWhereUniqueInput[];
    disconnect?: Prisma.verificadoWhereUniqueInput | Prisma.verificadoWhereUniqueInput[];
    delete?: Prisma.verificadoWhereUniqueInput | Prisma.verificadoWhereUniqueInput[];
    connect?: Prisma.verificadoWhereUniqueInput | Prisma.verificadoWhereUniqueInput[];
    update?: Prisma.verificadoUpdateWithWhereUniqueWithoutEpsInput | Prisma.verificadoUpdateWithWhereUniqueWithoutEpsInput[];
    updateMany?: Prisma.verificadoUpdateManyWithWhereWithoutEpsInput | Prisma.verificadoUpdateManyWithWhereWithoutEpsInput[];
    deleteMany?: Prisma.verificadoScalarWhereInput | Prisma.verificadoScalarWhereInput[];
};
export type verificadoUncheckedUpdateManyWithoutEpsNestedInput = {
    create?: Prisma.XOR<Prisma.verificadoCreateWithoutEpsInput, Prisma.verificadoUncheckedCreateWithoutEpsInput> | Prisma.verificadoCreateWithoutEpsInput[] | Prisma.verificadoUncheckedCreateWithoutEpsInput[];
    connectOrCreate?: Prisma.verificadoCreateOrConnectWithoutEpsInput | Prisma.verificadoCreateOrConnectWithoutEpsInput[];
    upsert?: Prisma.verificadoUpsertWithWhereUniqueWithoutEpsInput | Prisma.verificadoUpsertWithWhereUniqueWithoutEpsInput[];
    createMany?: Prisma.verificadoCreateManyEpsInputEnvelope;
    set?: Prisma.verificadoWhereUniqueInput | Prisma.verificadoWhereUniqueInput[];
    disconnect?: Prisma.verificadoWhereUniqueInput | Prisma.verificadoWhereUniqueInput[];
    delete?: Prisma.verificadoWhereUniqueInput | Prisma.verificadoWhereUniqueInput[];
    connect?: Prisma.verificadoWhereUniqueInput | Prisma.verificadoWhereUniqueInput[];
    update?: Prisma.verificadoUpdateWithWhereUniqueWithoutEpsInput | Prisma.verificadoUpdateWithWhereUniqueWithoutEpsInput[];
    updateMany?: Prisma.verificadoUpdateManyWithWhereWithoutEpsInput | Prisma.verificadoUpdateManyWithWhereWithoutEpsInput[];
    deleteMany?: Prisma.verificadoScalarWhereInput | Prisma.verificadoScalarWhereInput[];
};
export type verificadoCreateNestedManyWithoutUsuarioInput = {
    create?: Prisma.XOR<Prisma.verificadoCreateWithoutUsuarioInput, Prisma.verificadoUncheckedCreateWithoutUsuarioInput> | Prisma.verificadoCreateWithoutUsuarioInput[] | Prisma.verificadoUncheckedCreateWithoutUsuarioInput[];
    connectOrCreate?: Prisma.verificadoCreateOrConnectWithoutUsuarioInput | Prisma.verificadoCreateOrConnectWithoutUsuarioInput[];
    createMany?: Prisma.verificadoCreateManyUsuarioInputEnvelope;
    connect?: Prisma.verificadoWhereUniqueInput | Prisma.verificadoWhereUniqueInput[];
};
export type verificadoUncheckedCreateNestedManyWithoutUsuarioInput = {
    create?: Prisma.XOR<Prisma.verificadoCreateWithoutUsuarioInput, Prisma.verificadoUncheckedCreateWithoutUsuarioInput> | Prisma.verificadoCreateWithoutUsuarioInput[] | Prisma.verificadoUncheckedCreateWithoutUsuarioInput[];
    connectOrCreate?: Prisma.verificadoCreateOrConnectWithoutUsuarioInput | Prisma.verificadoCreateOrConnectWithoutUsuarioInput[];
    createMany?: Prisma.verificadoCreateManyUsuarioInputEnvelope;
    connect?: Prisma.verificadoWhereUniqueInput | Prisma.verificadoWhereUniqueInput[];
};
export type verificadoUpdateManyWithoutUsuarioNestedInput = {
    create?: Prisma.XOR<Prisma.verificadoCreateWithoutUsuarioInput, Prisma.verificadoUncheckedCreateWithoutUsuarioInput> | Prisma.verificadoCreateWithoutUsuarioInput[] | Prisma.verificadoUncheckedCreateWithoutUsuarioInput[];
    connectOrCreate?: Prisma.verificadoCreateOrConnectWithoutUsuarioInput | Prisma.verificadoCreateOrConnectWithoutUsuarioInput[];
    upsert?: Prisma.verificadoUpsertWithWhereUniqueWithoutUsuarioInput | Prisma.verificadoUpsertWithWhereUniqueWithoutUsuarioInput[];
    createMany?: Prisma.verificadoCreateManyUsuarioInputEnvelope;
    set?: Prisma.verificadoWhereUniqueInput | Prisma.verificadoWhereUniqueInput[];
    disconnect?: Prisma.verificadoWhereUniqueInput | Prisma.verificadoWhereUniqueInput[];
    delete?: Prisma.verificadoWhereUniqueInput | Prisma.verificadoWhereUniqueInput[];
    connect?: Prisma.verificadoWhereUniqueInput | Prisma.verificadoWhereUniqueInput[];
    update?: Prisma.verificadoUpdateWithWhereUniqueWithoutUsuarioInput | Prisma.verificadoUpdateWithWhereUniqueWithoutUsuarioInput[];
    updateMany?: Prisma.verificadoUpdateManyWithWhereWithoutUsuarioInput | Prisma.verificadoUpdateManyWithWhereWithoutUsuarioInput[];
    deleteMany?: Prisma.verificadoScalarWhereInput | Prisma.verificadoScalarWhereInput[];
};
export type verificadoUncheckedUpdateManyWithoutUsuarioNestedInput = {
    create?: Prisma.XOR<Prisma.verificadoCreateWithoutUsuarioInput, Prisma.verificadoUncheckedCreateWithoutUsuarioInput> | Prisma.verificadoCreateWithoutUsuarioInput[] | Prisma.verificadoUncheckedCreateWithoutUsuarioInput[];
    connectOrCreate?: Prisma.verificadoCreateOrConnectWithoutUsuarioInput | Prisma.verificadoCreateOrConnectWithoutUsuarioInput[];
    upsert?: Prisma.verificadoUpsertWithWhereUniqueWithoutUsuarioInput | Prisma.verificadoUpsertWithWhereUniqueWithoutUsuarioInput[];
    createMany?: Prisma.verificadoCreateManyUsuarioInputEnvelope;
    set?: Prisma.verificadoWhereUniqueInput | Prisma.verificadoWhereUniqueInput[];
    disconnect?: Prisma.verificadoWhereUniqueInput | Prisma.verificadoWhereUniqueInput[];
    delete?: Prisma.verificadoWhereUniqueInput | Prisma.verificadoWhereUniqueInput[];
    connect?: Prisma.verificadoWhereUniqueInput | Prisma.verificadoWhereUniqueInput[];
    update?: Prisma.verificadoUpdateWithWhereUniqueWithoutUsuarioInput | Prisma.verificadoUpdateWithWhereUniqueWithoutUsuarioInput[];
    updateMany?: Prisma.verificadoUpdateManyWithWhereWithoutUsuarioInput | Prisma.verificadoUpdateManyWithWhereWithoutUsuarioInput[];
    deleteMany?: Prisma.verificadoScalarWhereInput | Prisma.verificadoScalarWhereInput[];
};
export type verificadoCreateNestedManyWithoutFichaInput = {
    create?: Prisma.XOR<Prisma.verificadoCreateWithoutFichaInput, Prisma.verificadoUncheckedCreateWithoutFichaInput> | Prisma.verificadoCreateWithoutFichaInput[] | Prisma.verificadoUncheckedCreateWithoutFichaInput[];
    connectOrCreate?: Prisma.verificadoCreateOrConnectWithoutFichaInput | Prisma.verificadoCreateOrConnectWithoutFichaInput[];
    createMany?: Prisma.verificadoCreateManyFichaInputEnvelope;
    connect?: Prisma.verificadoWhereUniqueInput | Prisma.verificadoWhereUniqueInput[];
};
export type verificadoUncheckedCreateNestedManyWithoutFichaInput = {
    create?: Prisma.XOR<Prisma.verificadoCreateWithoutFichaInput, Prisma.verificadoUncheckedCreateWithoutFichaInput> | Prisma.verificadoCreateWithoutFichaInput[] | Prisma.verificadoUncheckedCreateWithoutFichaInput[];
    connectOrCreate?: Prisma.verificadoCreateOrConnectWithoutFichaInput | Prisma.verificadoCreateOrConnectWithoutFichaInput[];
    createMany?: Prisma.verificadoCreateManyFichaInputEnvelope;
    connect?: Prisma.verificadoWhereUniqueInput | Prisma.verificadoWhereUniqueInput[];
};
export type verificadoUpdateManyWithoutFichaNestedInput = {
    create?: Prisma.XOR<Prisma.verificadoCreateWithoutFichaInput, Prisma.verificadoUncheckedCreateWithoutFichaInput> | Prisma.verificadoCreateWithoutFichaInput[] | Prisma.verificadoUncheckedCreateWithoutFichaInput[];
    connectOrCreate?: Prisma.verificadoCreateOrConnectWithoutFichaInput | Prisma.verificadoCreateOrConnectWithoutFichaInput[];
    upsert?: Prisma.verificadoUpsertWithWhereUniqueWithoutFichaInput | Prisma.verificadoUpsertWithWhereUniqueWithoutFichaInput[];
    createMany?: Prisma.verificadoCreateManyFichaInputEnvelope;
    set?: Prisma.verificadoWhereUniqueInput | Prisma.verificadoWhereUniqueInput[];
    disconnect?: Prisma.verificadoWhereUniqueInput | Prisma.verificadoWhereUniqueInput[];
    delete?: Prisma.verificadoWhereUniqueInput | Prisma.verificadoWhereUniqueInput[];
    connect?: Prisma.verificadoWhereUniqueInput | Prisma.verificadoWhereUniqueInput[];
    update?: Prisma.verificadoUpdateWithWhereUniqueWithoutFichaInput | Prisma.verificadoUpdateWithWhereUniqueWithoutFichaInput[];
    updateMany?: Prisma.verificadoUpdateManyWithWhereWithoutFichaInput | Prisma.verificadoUpdateManyWithWhereWithoutFichaInput[];
    deleteMany?: Prisma.verificadoScalarWhereInput | Prisma.verificadoScalarWhereInput[];
};
export type verificadoUncheckedUpdateManyWithoutFichaNestedInput = {
    create?: Prisma.XOR<Prisma.verificadoCreateWithoutFichaInput, Prisma.verificadoUncheckedCreateWithoutFichaInput> | Prisma.verificadoCreateWithoutFichaInput[] | Prisma.verificadoUncheckedCreateWithoutFichaInput[];
    connectOrCreate?: Prisma.verificadoCreateOrConnectWithoutFichaInput | Prisma.verificadoCreateOrConnectWithoutFichaInput[];
    upsert?: Prisma.verificadoUpsertWithWhereUniqueWithoutFichaInput | Prisma.verificadoUpsertWithWhereUniqueWithoutFichaInput[];
    createMany?: Prisma.verificadoCreateManyFichaInputEnvelope;
    set?: Prisma.verificadoWhereUniqueInput | Prisma.verificadoWhereUniqueInput[];
    disconnect?: Prisma.verificadoWhereUniqueInput | Prisma.verificadoWhereUniqueInput[];
    delete?: Prisma.verificadoWhereUniqueInput | Prisma.verificadoWhereUniqueInput[];
    connect?: Prisma.verificadoWhereUniqueInput | Prisma.verificadoWhereUniqueInput[];
    update?: Prisma.verificadoUpdateWithWhereUniqueWithoutFichaInput | Prisma.verificadoUpdateWithWhereUniqueWithoutFichaInput[];
    updateMany?: Prisma.verificadoUpdateManyWithWhereWithoutFichaInput | Prisma.verificadoUpdateManyWithWhereWithoutFichaInput[];
    deleteMany?: Prisma.verificadoScalarWhereInput | Prisma.verificadoScalarWhereInput[];
};
export type verificadoCreateWithoutEpsInput = {
    informacion?: string | null;
    ficha?: Prisma.fichaCreateNestedOneWithoutVerificadosInput;
    usuario?: Prisma.usuarioCreateNestedOneWithoutVerificadosInput;
};
export type verificadoUncheckedCreateWithoutEpsInput = {
    id_ficha?: number;
    id_usuario?: number | null;
    informacion?: string | null;
};
export type verificadoCreateOrConnectWithoutEpsInput = {
    where: Prisma.verificadoWhereUniqueInput;
    create: Prisma.XOR<Prisma.verificadoCreateWithoutEpsInput, Prisma.verificadoUncheckedCreateWithoutEpsInput>;
};
export type verificadoCreateManyEpsInputEnvelope = {
    data: Prisma.verificadoCreateManyEpsInput | Prisma.verificadoCreateManyEpsInput[];
    skipDuplicates?: boolean;
};
export type verificadoUpsertWithWhereUniqueWithoutEpsInput = {
    where: Prisma.verificadoWhereUniqueInput;
    update: Prisma.XOR<Prisma.verificadoUpdateWithoutEpsInput, Prisma.verificadoUncheckedUpdateWithoutEpsInput>;
    create: Prisma.XOR<Prisma.verificadoCreateWithoutEpsInput, Prisma.verificadoUncheckedCreateWithoutEpsInput>;
};
export type verificadoUpdateWithWhereUniqueWithoutEpsInput = {
    where: Prisma.verificadoWhereUniqueInput;
    data: Prisma.XOR<Prisma.verificadoUpdateWithoutEpsInput, Prisma.verificadoUncheckedUpdateWithoutEpsInput>;
};
export type verificadoUpdateManyWithWhereWithoutEpsInput = {
    where: Prisma.verificadoScalarWhereInput;
    data: Prisma.XOR<Prisma.verificadoUpdateManyMutationInput, Prisma.verificadoUncheckedUpdateManyWithoutEpsInput>;
};
export type verificadoScalarWhereInput = {
    AND?: Prisma.verificadoScalarWhereInput | Prisma.verificadoScalarWhereInput[];
    OR?: Prisma.verificadoScalarWhereInput[];
    NOT?: Prisma.verificadoScalarWhereInput | Prisma.verificadoScalarWhereInput[];
    id_ficha?: Prisma.IntFilter<"verificado"> | number;
    id_usuario?: Prisma.IntNullableFilter<"verificado"> | number | null;
    id_eps?: Prisma.IntNullableFilter<"verificado"> | number | null;
    informacion?: Prisma.StringNullableFilter<"verificado"> | string | null;
};
export type verificadoCreateWithoutUsuarioInput = {
    informacion?: string | null;
    ficha?: Prisma.fichaCreateNestedOneWithoutVerificadosInput;
    eps?: Prisma.epsCreateNestedOneWithoutVerificadosInput;
};
export type verificadoUncheckedCreateWithoutUsuarioInput = {
    id_ficha?: number;
    id_eps?: number | null;
    informacion?: string | null;
};
export type verificadoCreateOrConnectWithoutUsuarioInput = {
    where: Prisma.verificadoWhereUniqueInput;
    create: Prisma.XOR<Prisma.verificadoCreateWithoutUsuarioInput, Prisma.verificadoUncheckedCreateWithoutUsuarioInput>;
};
export type verificadoCreateManyUsuarioInputEnvelope = {
    data: Prisma.verificadoCreateManyUsuarioInput | Prisma.verificadoCreateManyUsuarioInput[];
    skipDuplicates?: boolean;
};
export type verificadoUpsertWithWhereUniqueWithoutUsuarioInput = {
    where: Prisma.verificadoWhereUniqueInput;
    update: Prisma.XOR<Prisma.verificadoUpdateWithoutUsuarioInput, Prisma.verificadoUncheckedUpdateWithoutUsuarioInput>;
    create: Prisma.XOR<Prisma.verificadoCreateWithoutUsuarioInput, Prisma.verificadoUncheckedCreateWithoutUsuarioInput>;
};
export type verificadoUpdateWithWhereUniqueWithoutUsuarioInput = {
    where: Prisma.verificadoWhereUniqueInput;
    data: Prisma.XOR<Prisma.verificadoUpdateWithoutUsuarioInput, Prisma.verificadoUncheckedUpdateWithoutUsuarioInput>;
};
export type verificadoUpdateManyWithWhereWithoutUsuarioInput = {
    where: Prisma.verificadoScalarWhereInput;
    data: Prisma.XOR<Prisma.verificadoUpdateManyMutationInput, Prisma.verificadoUncheckedUpdateManyWithoutUsuarioInput>;
};
export type verificadoCreateWithoutFichaInput = {
    informacion?: string | null;
    usuario?: Prisma.usuarioCreateNestedOneWithoutVerificadosInput;
    eps?: Prisma.epsCreateNestedOneWithoutVerificadosInput;
};
export type verificadoUncheckedCreateWithoutFichaInput = {
    id_usuario?: number | null;
    id_eps?: number | null;
    informacion?: string | null;
};
export type verificadoCreateOrConnectWithoutFichaInput = {
    where: Prisma.verificadoWhereUniqueInput;
    create: Prisma.XOR<Prisma.verificadoCreateWithoutFichaInput, Prisma.verificadoUncheckedCreateWithoutFichaInput>;
};
export type verificadoCreateManyFichaInputEnvelope = {
    data: Prisma.verificadoCreateManyFichaInput | Prisma.verificadoCreateManyFichaInput[];
    skipDuplicates?: boolean;
};
export type verificadoUpsertWithWhereUniqueWithoutFichaInput = {
    where: Prisma.verificadoWhereUniqueInput;
    update: Prisma.XOR<Prisma.verificadoUpdateWithoutFichaInput, Prisma.verificadoUncheckedUpdateWithoutFichaInput>;
    create: Prisma.XOR<Prisma.verificadoCreateWithoutFichaInput, Prisma.verificadoUncheckedCreateWithoutFichaInput>;
};
export type verificadoUpdateWithWhereUniqueWithoutFichaInput = {
    where: Prisma.verificadoWhereUniqueInput;
    data: Prisma.XOR<Prisma.verificadoUpdateWithoutFichaInput, Prisma.verificadoUncheckedUpdateWithoutFichaInput>;
};
export type verificadoUpdateManyWithWhereWithoutFichaInput = {
    where: Prisma.verificadoScalarWhereInput;
    data: Prisma.XOR<Prisma.verificadoUpdateManyMutationInput, Prisma.verificadoUncheckedUpdateManyWithoutFichaInput>;
};
export type verificadoCreateManyEpsInput = {
    id_ficha?: number;
    id_usuario?: number | null;
    informacion?: string | null;
};
export type verificadoUpdateWithoutEpsInput = {
    informacion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ficha?: Prisma.fichaUpdateOneWithoutVerificadosNestedInput;
    usuario?: Prisma.usuarioUpdateOneWithoutVerificadosNestedInput;
};
export type verificadoUncheckedUpdateWithoutEpsInput = {
    id_ficha?: Prisma.IntFieldUpdateOperationsInput | number;
    id_usuario?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    informacion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type verificadoUncheckedUpdateManyWithoutEpsInput = {
    id_ficha?: Prisma.IntFieldUpdateOperationsInput | number;
    id_usuario?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    informacion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type verificadoCreateManyUsuarioInput = {
    id_ficha?: number;
    id_eps?: number | null;
    informacion?: string | null;
};
export type verificadoUpdateWithoutUsuarioInput = {
    informacion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ficha?: Prisma.fichaUpdateOneWithoutVerificadosNestedInput;
    eps?: Prisma.epsUpdateOneWithoutVerificadosNestedInput;
};
export type verificadoUncheckedUpdateWithoutUsuarioInput = {
    id_ficha?: Prisma.IntFieldUpdateOperationsInput | number;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    informacion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type verificadoUncheckedUpdateManyWithoutUsuarioInput = {
    id_ficha?: Prisma.IntFieldUpdateOperationsInput | number;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    informacion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type verificadoCreateManyFichaInput = {
    id_usuario?: number | null;
    id_eps?: number | null;
    informacion?: string | null;
};
export type verificadoUpdateWithoutFichaInput = {
    informacion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    usuario?: Prisma.usuarioUpdateOneWithoutVerificadosNestedInput;
    eps?: Prisma.epsUpdateOneWithoutVerificadosNestedInput;
};
export type verificadoUncheckedUpdateWithoutFichaInput = {
    id_usuario?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    informacion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type verificadoUncheckedUpdateManyWithoutFichaInput = {
    id_usuario?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    informacion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type verificadoSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id_ficha?: boolean;
    id_usuario?: boolean;
    id_eps?: boolean;
    informacion?: boolean;
    ficha?: boolean | Prisma.verificado$fichaArgs<ExtArgs>;
    usuario?: boolean | Prisma.verificado$usuarioArgs<ExtArgs>;
    eps?: boolean | Prisma.verificado$epsArgs<ExtArgs>;
}, ExtArgs["result"]["verificado"]>;
export type verificadoSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id_ficha?: boolean;
    id_usuario?: boolean;
    id_eps?: boolean;
    informacion?: boolean;
    ficha?: boolean | Prisma.verificado$fichaArgs<ExtArgs>;
    usuario?: boolean | Prisma.verificado$usuarioArgs<ExtArgs>;
    eps?: boolean | Prisma.verificado$epsArgs<ExtArgs>;
}, ExtArgs["result"]["verificado"]>;
export type verificadoSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id_ficha?: boolean;
    id_usuario?: boolean;
    id_eps?: boolean;
    informacion?: boolean;
    ficha?: boolean | Prisma.verificado$fichaArgs<ExtArgs>;
    usuario?: boolean | Prisma.verificado$usuarioArgs<ExtArgs>;
    eps?: boolean | Prisma.verificado$epsArgs<ExtArgs>;
}, ExtArgs["result"]["verificado"]>;
export type verificadoSelectScalar = {
    id_ficha?: boolean;
    id_usuario?: boolean;
    id_eps?: boolean;
    informacion?: boolean;
};
export type verificadoOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id_ficha" | "id_usuario" | "id_eps" | "informacion", ExtArgs["result"]["verificado"]>;
export type verificadoInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    ficha?: boolean | Prisma.verificado$fichaArgs<ExtArgs>;
    usuario?: boolean | Prisma.verificado$usuarioArgs<ExtArgs>;
    eps?: boolean | Prisma.verificado$epsArgs<ExtArgs>;
};
export type verificadoIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    ficha?: boolean | Prisma.verificado$fichaArgs<ExtArgs>;
    usuario?: boolean | Prisma.verificado$usuarioArgs<ExtArgs>;
    eps?: boolean | Prisma.verificado$epsArgs<ExtArgs>;
};
export type verificadoIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    ficha?: boolean | Prisma.verificado$fichaArgs<ExtArgs>;
    usuario?: boolean | Prisma.verificado$usuarioArgs<ExtArgs>;
    eps?: boolean | Prisma.verificado$epsArgs<ExtArgs>;
};
export type $verificadoPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "verificado";
    objects: {
        ficha: Prisma.$fichaPayload<ExtArgs> | null;
        usuario: Prisma.$usuarioPayload<ExtArgs> | null;
        eps: Prisma.$epsPayload<ExtArgs> | null;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id_ficha: number;
        id_usuario: number | null;
        id_eps: number | null;
        informacion: string | null;
    }, ExtArgs["result"]["verificado"]>;
    composites: {};
};
export type verificadoGetPayload<S extends boolean | null | undefined | verificadoDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$verificadoPayload, S>;
export type verificadoCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<verificadoFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: VerificadoCountAggregateInputType | true;
};
export interface verificadoDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['verificado'];
        meta: {
            name: 'verificado';
        };
    };
    /**
     * Find zero or one Verificado that matches the filter.
     * @param {verificadoFindUniqueArgs} args - Arguments to find a Verificado
     * @example
     * // Get one Verificado
     * const verificado = await prisma.verificado.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends verificadoFindUniqueArgs>(args: Prisma.SelectSubset<T, verificadoFindUniqueArgs<ExtArgs>>): Prisma.Prisma__verificadoClient<runtime.Types.Result.GetResult<Prisma.$verificadoPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one Verificado that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {verificadoFindUniqueOrThrowArgs} args - Arguments to find a Verificado
     * @example
     * // Get one Verificado
     * const verificado = await prisma.verificado.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends verificadoFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, verificadoFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__verificadoClient<runtime.Types.Result.GetResult<Prisma.$verificadoPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Verificado that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {verificadoFindFirstArgs} args - Arguments to find a Verificado
     * @example
     * // Get one Verificado
     * const verificado = await prisma.verificado.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends verificadoFindFirstArgs>(args?: Prisma.SelectSubset<T, verificadoFindFirstArgs<ExtArgs>>): Prisma.Prisma__verificadoClient<runtime.Types.Result.GetResult<Prisma.$verificadoPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Verificado that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {verificadoFindFirstOrThrowArgs} args - Arguments to find a Verificado
     * @example
     * // Get one Verificado
     * const verificado = await prisma.verificado.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends verificadoFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, verificadoFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__verificadoClient<runtime.Types.Result.GetResult<Prisma.$verificadoPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more Verificados that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {verificadoFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Verificados
     * const verificados = await prisma.verificado.findMany()
     *
     * // Get first 10 Verificados
     * const verificados = await prisma.verificado.findMany({ take: 10 })
     *
     * // Only select the `id_ficha`
     * const verificadoWithId_fichaOnly = await prisma.verificado.findMany({ select: { id_ficha: true } })
     *
     */
    findMany<T extends verificadoFindManyArgs>(args?: Prisma.SelectSubset<T, verificadoFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$verificadoPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a Verificado.
     * @param {verificadoCreateArgs} args - Arguments to create a Verificado.
     * @example
     * // Create one Verificado
     * const Verificado = await prisma.verificado.create({
     *   data: {
     *     // ... data to create a Verificado
     *   }
     * })
     *
     */
    create<T extends verificadoCreateArgs>(args: Prisma.SelectSubset<T, verificadoCreateArgs<ExtArgs>>): Prisma.Prisma__verificadoClient<runtime.Types.Result.GetResult<Prisma.$verificadoPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many Verificados.
     * @param {verificadoCreateManyArgs} args - Arguments to create many Verificados.
     * @example
     * // Create many Verificados
     * const verificado = await prisma.verificado.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends verificadoCreateManyArgs>(args?: Prisma.SelectSubset<T, verificadoCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create many Verificados and returns the data saved in the database.
     * @param {verificadoCreateManyAndReturnArgs} args - Arguments to create many Verificados.
     * @example
     * // Create many Verificados
     * const verificado = await prisma.verificado.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many Verificados and only return the `id_ficha`
     * const verificadoWithId_fichaOnly = await prisma.verificado.createManyAndReturn({
     *   select: { id_ficha: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends verificadoCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, verificadoCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$verificadoPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    /**
     * Delete a Verificado.
     * @param {verificadoDeleteArgs} args - Arguments to delete one Verificado.
     * @example
     * // Delete one Verificado
     * const Verificado = await prisma.verificado.delete({
     *   where: {
     *     // ... filter to delete one Verificado
     *   }
     * })
     *
     */
    delete<T extends verificadoDeleteArgs>(args: Prisma.SelectSubset<T, verificadoDeleteArgs<ExtArgs>>): Prisma.Prisma__verificadoClient<runtime.Types.Result.GetResult<Prisma.$verificadoPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one Verificado.
     * @param {verificadoUpdateArgs} args - Arguments to update one Verificado.
     * @example
     * // Update one Verificado
     * const verificado = await prisma.verificado.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends verificadoUpdateArgs>(args: Prisma.SelectSubset<T, verificadoUpdateArgs<ExtArgs>>): Prisma.Prisma__verificadoClient<runtime.Types.Result.GetResult<Prisma.$verificadoPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more Verificados.
     * @param {verificadoDeleteManyArgs} args - Arguments to filter Verificados to delete.
     * @example
     * // Delete a few Verificados
     * const { count } = await prisma.verificado.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends verificadoDeleteManyArgs>(args?: Prisma.SelectSubset<T, verificadoDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Verificados.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {verificadoUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Verificados
     * const verificado = await prisma.verificado.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends verificadoUpdateManyArgs>(args: Prisma.SelectSubset<T, verificadoUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Verificados and returns the data updated in the database.
     * @param {verificadoUpdateManyAndReturnArgs} args - Arguments to update many Verificados.
     * @example
     * // Update many Verificados
     * const verificado = await prisma.verificado.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more Verificados and only return the `id_ficha`
     * const verificadoWithId_fichaOnly = await prisma.verificado.updateManyAndReturn({
     *   select: { id_ficha: true },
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
    updateManyAndReturn<T extends verificadoUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, verificadoUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$verificadoPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    /**
     * Create or update one Verificado.
     * @param {verificadoUpsertArgs} args - Arguments to update or create a Verificado.
     * @example
     * // Update or create a Verificado
     * const verificado = await prisma.verificado.upsert({
     *   create: {
     *     // ... data to create a Verificado
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Verificado we want to update
     *   }
     * })
     */
    upsert<T extends verificadoUpsertArgs>(args: Prisma.SelectSubset<T, verificadoUpsertArgs<ExtArgs>>): Prisma.Prisma__verificadoClient<runtime.Types.Result.GetResult<Prisma.$verificadoPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of Verificados.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {verificadoCountArgs} args - Arguments to filter Verificados to count.
     * @example
     * // Count the number of Verificados
     * const count = await prisma.verificado.count({
     *   where: {
     *     // ... the filter for the Verificados we want to count
     *   }
     * })
    **/
    count<T extends verificadoCountArgs>(args?: Prisma.Subset<T, verificadoCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], VerificadoCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a Verificado.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VerificadoAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends VerificadoAggregateArgs>(args: Prisma.Subset<T, VerificadoAggregateArgs>): Prisma.PrismaPromise<GetVerificadoAggregateType<T>>;
    /**
     * Group by Verificado.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {verificadoGroupByArgs} args - Group by arguments.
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
    groupBy<T extends verificadoGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: verificadoGroupByArgs['orderBy'];
    } : {
        orderBy?: verificadoGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, verificadoGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetVerificadoGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the verificado model
     */
    readonly fields: verificadoFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for verificado.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__verificadoClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    ficha<T extends Prisma.verificado$fichaArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.verificado$fichaArgs<ExtArgs>>): Prisma.Prisma__fichaClient<runtime.Types.Result.GetResult<Prisma.$fichaPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    usuario<T extends Prisma.verificado$usuarioArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.verificado$usuarioArgs<ExtArgs>>): Prisma.Prisma__usuarioClient<runtime.Types.Result.GetResult<Prisma.$usuarioPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    eps<T extends Prisma.verificado$epsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.verificado$epsArgs<ExtArgs>>): Prisma.Prisma__epsClient<runtime.Types.Result.GetResult<Prisma.$epsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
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
 * Fields of the verificado model
 */
export interface verificadoFieldRefs {
    readonly id_ficha: Prisma.FieldRef<"verificado", 'Int'>;
    readonly id_usuario: Prisma.FieldRef<"verificado", 'Int'>;
    readonly id_eps: Prisma.FieldRef<"verificado", 'Int'>;
    readonly informacion: Prisma.FieldRef<"verificado", 'String'>;
}
/**
 * verificado findUnique
 */
export type verificadoFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which verificado to fetch.
     */
    where: Prisma.verificadoWhereUniqueInput;
};
/**
 * verificado findUniqueOrThrow
 */
export type verificadoFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which verificado to fetch.
     */
    where: Prisma.verificadoWhereUniqueInput;
};
/**
 * verificado findFirst
 */
export type verificadoFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which verificado to fetch.
     */
    where?: Prisma.verificadoWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of verificados to fetch.
     */
    orderBy?: Prisma.verificadoOrderByWithRelationInput | Prisma.verificadoOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for verificados.
     */
    cursor?: Prisma.verificadoWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` verificados from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` verificados.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of verificados.
     */
    distinct?: Prisma.VerificadoScalarFieldEnum | Prisma.VerificadoScalarFieldEnum[];
};
/**
 * verificado findFirstOrThrow
 */
export type verificadoFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which verificado to fetch.
     */
    where?: Prisma.verificadoWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of verificados to fetch.
     */
    orderBy?: Prisma.verificadoOrderByWithRelationInput | Prisma.verificadoOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for verificados.
     */
    cursor?: Prisma.verificadoWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` verificados from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` verificados.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of verificados.
     */
    distinct?: Prisma.VerificadoScalarFieldEnum | Prisma.VerificadoScalarFieldEnum[];
};
/**
 * verificado findMany
 */
export type verificadoFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which verificados to fetch.
     */
    where?: Prisma.verificadoWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of verificados to fetch.
     */
    orderBy?: Prisma.verificadoOrderByWithRelationInput | Prisma.verificadoOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing verificados.
     */
    cursor?: Prisma.verificadoWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` verificados from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` verificados.
     */
    skip?: number;
    distinct?: Prisma.VerificadoScalarFieldEnum | Prisma.VerificadoScalarFieldEnum[];
};
/**
 * verificado create
 */
export type verificadoCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to create a verificado.
     */
    data?: Prisma.XOR<Prisma.verificadoCreateInput, Prisma.verificadoUncheckedCreateInput>;
};
/**
 * verificado createMany
 */
export type verificadoCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many verificados.
     */
    data: Prisma.verificadoCreateManyInput | Prisma.verificadoCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * verificado createManyAndReturn
 */
export type verificadoCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the verificado
     */
    select?: Prisma.verificadoSelectCreateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the verificado
     */
    omit?: Prisma.verificadoOmit<ExtArgs> | null;
    /**
     * The data used to create many verificados.
     */
    data: Prisma.verificadoCreateManyInput | Prisma.verificadoCreateManyInput[];
    skipDuplicates?: boolean;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.verificadoIncludeCreateManyAndReturn<ExtArgs> | null;
};
/**
 * verificado update
 */
export type verificadoUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to update a verificado.
     */
    data: Prisma.XOR<Prisma.verificadoUpdateInput, Prisma.verificadoUncheckedUpdateInput>;
    /**
     * Choose, which verificado to update.
     */
    where: Prisma.verificadoWhereUniqueInput;
};
/**
 * verificado updateMany
 */
export type verificadoUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update verificados.
     */
    data: Prisma.XOR<Prisma.verificadoUpdateManyMutationInput, Prisma.verificadoUncheckedUpdateManyInput>;
    /**
     * Filter which verificados to update
     */
    where?: Prisma.verificadoWhereInput;
    /**
     * Limit how many verificados to update.
     */
    limit?: number;
};
/**
 * verificado updateManyAndReturn
 */
export type verificadoUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the verificado
     */
    select?: Prisma.verificadoSelectUpdateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the verificado
     */
    omit?: Prisma.verificadoOmit<ExtArgs> | null;
    /**
     * The data used to update verificados.
     */
    data: Prisma.XOR<Prisma.verificadoUpdateManyMutationInput, Prisma.verificadoUncheckedUpdateManyInput>;
    /**
     * Filter which verificados to update
     */
    where?: Prisma.verificadoWhereInput;
    /**
     * Limit how many verificados to update.
     */
    limit?: number;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.verificadoIncludeUpdateManyAndReturn<ExtArgs> | null;
};
/**
 * verificado upsert
 */
export type verificadoUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The filter to search for the verificado to update in case it exists.
     */
    where: Prisma.verificadoWhereUniqueInput;
    /**
     * In case the verificado found by the `where` argument doesn't exist, create a new verificado with this data.
     */
    create: Prisma.XOR<Prisma.verificadoCreateInput, Prisma.verificadoUncheckedCreateInput>;
    /**
     * In case the verificado was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.verificadoUpdateInput, Prisma.verificadoUncheckedUpdateInput>;
};
/**
 * verificado delete
 */
export type verificadoDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter which verificado to delete.
     */
    where: Prisma.verificadoWhereUniqueInput;
};
/**
 * verificado deleteMany
 */
export type verificadoDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which verificados to delete
     */
    where?: Prisma.verificadoWhereInput;
    /**
     * Limit how many verificados to delete.
     */
    limit?: number;
};
/**
 * verificado.ficha
 */
export type verificado$fichaArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * verificado.usuario
 */
export type verificado$usuarioArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
};
/**
 * verificado.eps
 */
export type verificado$epsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * verificado without action
 */
export type verificadoDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
};
export {};
//# sourceMappingURL=verificado.d.ts.map