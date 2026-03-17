import type * as runtime from "@prisma/client/runtime/library";
import type * as Prisma from "../internal/prismaNamespace.js";
/**
 * Model ficha
 *
 */
export type fichaModel = runtime.Types.Result.DefaultSelection<Prisma.$fichaPayload>;
export type AggregateFicha = {
    _count: FichaCountAggregateOutputType | null;
    _avg: FichaAvgAggregateOutputType | null;
    _sum: FichaSumAggregateOutputType | null;
    _min: FichaMinAggregateOutputType | null;
    _max: FichaMaxAggregateOutputType | null;
};
export type FichaAvgAggregateOutputType = {
    id_ficha: number | null;
    id_inspector: number | null;
    id_eps: number | null;
};
export type FichaSumAggregateOutputType = {
    id_ficha: number | null;
    id_inspector: number | null;
    id_eps: number | null;
};
export type FichaMinAggregateOutputType = {
    id_ficha: number | null;
    nombre_inspector: string | null;
    id_inspector: number | null;
    DNI_inspector: string | null;
    firma_inspector: string | null;
    id_eps: number | null;
    esCorrecto: boolean | null;
};
export type FichaMaxAggregateOutputType = {
    id_ficha: number | null;
    nombre_inspector: string | null;
    id_inspector: number | null;
    DNI_inspector: string | null;
    firma_inspector: string | null;
    id_eps: number | null;
    esCorrecto: boolean | null;
};
export type FichaCountAggregateOutputType = {
    id_ficha: number;
    nombre_inspector: number;
    id_inspector: number;
    DNI_inspector: number;
    firma_inspector: number;
    id_eps: number;
    esCorrecto: number;
    _all: number;
};
export type FichaAvgAggregateInputType = {
    id_ficha?: true;
    id_inspector?: true;
    id_eps?: true;
};
export type FichaSumAggregateInputType = {
    id_ficha?: true;
    id_inspector?: true;
    id_eps?: true;
};
export type FichaMinAggregateInputType = {
    id_ficha?: true;
    nombre_inspector?: true;
    id_inspector?: true;
    DNI_inspector?: true;
    firma_inspector?: true;
    id_eps?: true;
    esCorrecto?: true;
};
export type FichaMaxAggregateInputType = {
    id_ficha?: true;
    nombre_inspector?: true;
    id_inspector?: true;
    DNI_inspector?: true;
    firma_inspector?: true;
    id_eps?: true;
    esCorrecto?: true;
};
export type FichaCountAggregateInputType = {
    id_ficha?: true;
    nombre_inspector?: true;
    id_inspector?: true;
    DNI_inspector?: true;
    firma_inspector?: true;
    id_eps?: true;
    esCorrecto?: true;
    _all?: true;
};
export type FichaAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which ficha to aggregate.
     */
    where?: Prisma.fichaWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of fichas to fetch.
     */
    orderBy?: Prisma.fichaOrderByWithRelationInput | Prisma.fichaOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.fichaWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` fichas from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` fichas.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned fichas
    **/
    _count?: true | FichaCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
    **/
    _avg?: FichaAvgAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
    **/
    _sum?: FichaSumAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: FichaMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: FichaMaxAggregateInputType;
};
export type GetFichaAggregateType<T extends FichaAggregateArgs> = {
    [P in keyof T & keyof AggregateFicha]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateFicha[P]> : Prisma.GetScalarType<T[P], AggregateFicha[P]>;
};
export type fichaGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.fichaWhereInput;
    orderBy?: Prisma.fichaOrderByWithAggregationInput | Prisma.fichaOrderByWithAggregationInput[];
    by: Prisma.FichaScalarFieldEnum[] | Prisma.FichaScalarFieldEnum;
    having?: Prisma.fichaScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: FichaCountAggregateInputType | true;
    _avg?: FichaAvgAggregateInputType;
    _sum?: FichaSumAggregateInputType;
    _min?: FichaMinAggregateInputType;
    _max?: FichaMaxAggregateInputType;
};
export type FichaGroupByOutputType = {
    id_ficha: number;
    nombre_inspector: string | null;
    id_inspector: number | null;
    DNI_inspector: string | null;
    firma_inspector: string | null;
    id_eps: number | null;
    esCorrecto: boolean | null;
    _count: FichaCountAggregateOutputType | null;
    _avg: FichaAvgAggregateOutputType | null;
    _sum: FichaSumAggregateOutputType | null;
    _min: FichaMinAggregateOutputType | null;
    _max: FichaMaxAggregateOutputType | null;
};
type GetFichaGroupByPayload<T extends fichaGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<FichaGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof FichaGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], FichaGroupByOutputType[P]> : Prisma.GetScalarType<T[P], FichaGroupByOutputType[P]>;
}>>;
export type fichaWhereInput = {
    AND?: Prisma.fichaWhereInput | Prisma.fichaWhereInput[];
    OR?: Prisma.fichaWhereInput[];
    NOT?: Prisma.fichaWhereInput | Prisma.fichaWhereInput[];
    id_ficha?: Prisma.IntFilter<"ficha"> | number;
    nombre_inspector?: Prisma.StringNullableFilter<"ficha"> | string | null;
    id_inspector?: Prisma.IntNullableFilter<"ficha"> | number | null;
    DNI_inspector?: Prisma.StringNullableFilter<"ficha"> | string | null;
    firma_inspector?: Prisma.StringNullableFilter<"ficha"> | string | null;
    id_eps?: Prisma.IntNullableFilter<"ficha"> | number | null;
    esCorrecto?: Prisma.BoolNullableFilter<"ficha"> | boolean | null;
    eps?: Prisma.XOR<Prisma.EpsNullableScalarRelationFilter, Prisma.epsWhereInput> | null;
    condiciones_predio?: Prisma.Condicion_del_predioListRelationFilter;
    conexiones_agua?: Prisma.Conexion_agua_predioListRelationFilter;
    inspecciones_desague?: Prisma.Inspeccion_desagueListRelationFilter;
    verificados?: Prisma.VerificadoListRelationFilter;
};
export type fichaOrderByWithRelationInput = {
    id_ficha?: Prisma.SortOrder;
    nombre_inspector?: Prisma.SortOrderInput | Prisma.SortOrder;
    id_inspector?: Prisma.SortOrderInput | Prisma.SortOrder;
    DNI_inspector?: Prisma.SortOrderInput | Prisma.SortOrder;
    firma_inspector?: Prisma.SortOrderInput | Prisma.SortOrder;
    id_eps?: Prisma.SortOrderInput | Prisma.SortOrder;
    esCorrecto?: Prisma.SortOrderInput | Prisma.SortOrder;
    eps?: Prisma.epsOrderByWithRelationInput;
    condiciones_predio?: Prisma.condicion_del_predioOrderByRelationAggregateInput;
    conexiones_agua?: Prisma.conexion_agua_predioOrderByRelationAggregateInput;
    inspecciones_desague?: Prisma.inspeccion_desagueOrderByRelationAggregateInput;
    verificados?: Prisma.verificadoOrderByRelationAggregateInput;
};
export type fichaWhereUniqueInput = Prisma.AtLeast<{
    id_ficha?: number;
    AND?: Prisma.fichaWhereInput | Prisma.fichaWhereInput[];
    OR?: Prisma.fichaWhereInput[];
    NOT?: Prisma.fichaWhereInput | Prisma.fichaWhereInput[];
    nombre_inspector?: Prisma.StringNullableFilter<"ficha"> | string | null;
    id_inspector?: Prisma.IntNullableFilter<"ficha"> | number | null;
    DNI_inspector?: Prisma.StringNullableFilter<"ficha"> | string | null;
    firma_inspector?: Prisma.StringNullableFilter<"ficha"> | string | null;
    id_eps?: Prisma.IntNullableFilter<"ficha"> | number | null;
    esCorrecto?: Prisma.BoolNullableFilter<"ficha"> | boolean | null;
    eps?: Prisma.XOR<Prisma.EpsNullableScalarRelationFilter, Prisma.epsWhereInput> | null;
    condiciones_predio?: Prisma.Condicion_del_predioListRelationFilter;
    conexiones_agua?: Prisma.Conexion_agua_predioListRelationFilter;
    inspecciones_desague?: Prisma.Inspeccion_desagueListRelationFilter;
    verificados?: Prisma.VerificadoListRelationFilter;
}, "id_ficha">;
export type fichaOrderByWithAggregationInput = {
    id_ficha?: Prisma.SortOrder;
    nombre_inspector?: Prisma.SortOrderInput | Prisma.SortOrder;
    id_inspector?: Prisma.SortOrderInput | Prisma.SortOrder;
    DNI_inspector?: Prisma.SortOrderInput | Prisma.SortOrder;
    firma_inspector?: Prisma.SortOrderInput | Prisma.SortOrder;
    id_eps?: Prisma.SortOrderInput | Prisma.SortOrder;
    esCorrecto?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.fichaCountOrderByAggregateInput;
    _avg?: Prisma.fichaAvgOrderByAggregateInput;
    _max?: Prisma.fichaMaxOrderByAggregateInput;
    _min?: Prisma.fichaMinOrderByAggregateInput;
    _sum?: Prisma.fichaSumOrderByAggregateInput;
};
export type fichaScalarWhereWithAggregatesInput = {
    AND?: Prisma.fichaScalarWhereWithAggregatesInput | Prisma.fichaScalarWhereWithAggregatesInput[];
    OR?: Prisma.fichaScalarWhereWithAggregatesInput[];
    NOT?: Prisma.fichaScalarWhereWithAggregatesInput | Prisma.fichaScalarWhereWithAggregatesInput[];
    id_ficha?: Prisma.IntWithAggregatesFilter<"ficha"> | number;
    nombre_inspector?: Prisma.StringNullableWithAggregatesFilter<"ficha"> | string | null;
    id_inspector?: Prisma.IntNullableWithAggregatesFilter<"ficha"> | number | null;
    DNI_inspector?: Prisma.StringNullableWithAggregatesFilter<"ficha"> | string | null;
    firma_inspector?: Prisma.StringNullableWithAggregatesFilter<"ficha"> | string | null;
    id_eps?: Prisma.IntNullableWithAggregatesFilter<"ficha"> | number | null;
    esCorrecto?: Prisma.BoolNullableWithAggregatesFilter<"ficha"> | boolean | null;
};
export type fichaCreateInput = {
    nombre_inspector?: string | null;
    id_inspector?: number | null;
    DNI_inspector?: string | null;
    firma_inspector?: string | null;
    esCorrecto?: boolean | null;
    eps?: Prisma.epsCreateNestedOneWithoutFichasInput;
    condiciones_predio?: Prisma.condicion_del_predioCreateNestedManyWithoutFichaInput;
    conexiones_agua?: Prisma.conexion_agua_predioCreateNestedManyWithoutFichaInput;
    inspecciones_desague?: Prisma.inspeccion_desagueCreateNestedManyWithoutFichaInput;
    verificados?: Prisma.verificadoCreateNestedManyWithoutFichaInput;
};
export type fichaUncheckedCreateInput = {
    id_ficha?: number;
    nombre_inspector?: string | null;
    id_inspector?: number | null;
    DNI_inspector?: string | null;
    firma_inspector?: string | null;
    id_eps?: number | null;
    esCorrecto?: boolean | null;
    condiciones_predio?: Prisma.condicion_del_predioUncheckedCreateNestedManyWithoutFichaInput;
    conexiones_agua?: Prisma.conexion_agua_predioUncheckedCreateNestedManyWithoutFichaInput;
    inspecciones_desague?: Prisma.inspeccion_desagueUncheckedCreateNestedManyWithoutFichaInput;
    verificados?: Prisma.verificadoUncheckedCreateNestedManyWithoutFichaInput;
};
export type fichaUpdateInput = {
    nombre_inspector?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    id_inspector?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    DNI_inspector?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    firma_inspector?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    esCorrecto?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    eps?: Prisma.epsUpdateOneWithoutFichasNestedInput;
    condiciones_predio?: Prisma.condicion_del_predioUpdateManyWithoutFichaNestedInput;
    conexiones_agua?: Prisma.conexion_agua_predioUpdateManyWithoutFichaNestedInput;
    inspecciones_desague?: Prisma.inspeccion_desagueUpdateManyWithoutFichaNestedInput;
    verificados?: Prisma.verificadoUpdateManyWithoutFichaNestedInput;
};
export type fichaUncheckedUpdateInput = {
    id_ficha?: Prisma.IntFieldUpdateOperationsInput | number;
    nombre_inspector?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    id_inspector?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    DNI_inspector?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    firma_inspector?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    esCorrecto?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    condiciones_predio?: Prisma.condicion_del_predioUncheckedUpdateManyWithoutFichaNestedInput;
    conexiones_agua?: Prisma.conexion_agua_predioUncheckedUpdateManyWithoutFichaNestedInput;
    inspecciones_desague?: Prisma.inspeccion_desagueUncheckedUpdateManyWithoutFichaNestedInput;
    verificados?: Prisma.verificadoUncheckedUpdateManyWithoutFichaNestedInput;
};
export type fichaCreateManyInput = {
    id_ficha?: number;
    nombre_inspector?: string | null;
    id_inspector?: number | null;
    DNI_inspector?: string | null;
    firma_inspector?: string | null;
    id_eps?: number | null;
    esCorrecto?: boolean | null;
};
export type fichaUpdateManyMutationInput = {
    nombre_inspector?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    id_inspector?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    DNI_inspector?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    firma_inspector?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    esCorrecto?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
};
export type fichaUncheckedUpdateManyInput = {
    id_ficha?: Prisma.IntFieldUpdateOperationsInput | number;
    nombre_inspector?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    id_inspector?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    DNI_inspector?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    firma_inspector?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    esCorrecto?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
};
export type FichaListRelationFilter = {
    every?: Prisma.fichaWhereInput;
    some?: Prisma.fichaWhereInput;
    none?: Prisma.fichaWhereInput;
};
export type fichaOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type fichaCountOrderByAggregateInput = {
    id_ficha?: Prisma.SortOrder;
    nombre_inspector?: Prisma.SortOrder;
    id_inspector?: Prisma.SortOrder;
    DNI_inspector?: Prisma.SortOrder;
    firma_inspector?: Prisma.SortOrder;
    id_eps?: Prisma.SortOrder;
    esCorrecto?: Prisma.SortOrder;
};
export type fichaAvgOrderByAggregateInput = {
    id_ficha?: Prisma.SortOrder;
    id_inspector?: Prisma.SortOrder;
    id_eps?: Prisma.SortOrder;
};
export type fichaMaxOrderByAggregateInput = {
    id_ficha?: Prisma.SortOrder;
    nombre_inspector?: Prisma.SortOrder;
    id_inspector?: Prisma.SortOrder;
    DNI_inspector?: Prisma.SortOrder;
    firma_inspector?: Prisma.SortOrder;
    id_eps?: Prisma.SortOrder;
    esCorrecto?: Prisma.SortOrder;
};
export type fichaMinOrderByAggregateInput = {
    id_ficha?: Prisma.SortOrder;
    nombre_inspector?: Prisma.SortOrder;
    id_inspector?: Prisma.SortOrder;
    DNI_inspector?: Prisma.SortOrder;
    firma_inspector?: Prisma.SortOrder;
    id_eps?: Prisma.SortOrder;
    esCorrecto?: Prisma.SortOrder;
};
export type fichaSumOrderByAggregateInput = {
    id_ficha?: Prisma.SortOrder;
    id_inspector?: Prisma.SortOrder;
    id_eps?: Prisma.SortOrder;
};
export type FichaNullableScalarRelationFilter = {
    is?: Prisma.fichaWhereInput | null;
    isNot?: Prisma.fichaWhereInput | null;
};
export type fichaCreateNestedManyWithoutEpsInput = {
    create?: Prisma.XOR<Prisma.fichaCreateWithoutEpsInput, Prisma.fichaUncheckedCreateWithoutEpsInput> | Prisma.fichaCreateWithoutEpsInput[] | Prisma.fichaUncheckedCreateWithoutEpsInput[];
    connectOrCreate?: Prisma.fichaCreateOrConnectWithoutEpsInput | Prisma.fichaCreateOrConnectWithoutEpsInput[];
    createMany?: Prisma.fichaCreateManyEpsInputEnvelope;
    connect?: Prisma.fichaWhereUniqueInput | Prisma.fichaWhereUniqueInput[];
};
export type fichaUncheckedCreateNestedManyWithoutEpsInput = {
    create?: Prisma.XOR<Prisma.fichaCreateWithoutEpsInput, Prisma.fichaUncheckedCreateWithoutEpsInput> | Prisma.fichaCreateWithoutEpsInput[] | Prisma.fichaUncheckedCreateWithoutEpsInput[];
    connectOrCreate?: Prisma.fichaCreateOrConnectWithoutEpsInput | Prisma.fichaCreateOrConnectWithoutEpsInput[];
    createMany?: Prisma.fichaCreateManyEpsInputEnvelope;
    connect?: Prisma.fichaWhereUniqueInput | Prisma.fichaWhereUniqueInput[];
};
export type fichaUpdateManyWithoutEpsNestedInput = {
    create?: Prisma.XOR<Prisma.fichaCreateWithoutEpsInput, Prisma.fichaUncheckedCreateWithoutEpsInput> | Prisma.fichaCreateWithoutEpsInput[] | Prisma.fichaUncheckedCreateWithoutEpsInput[];
    connectOrCreate?: Prisma.fichaCreateOrConnectWithoutEpsInput | Prisma.fichaCreateOrConnectWithoutEpsInput[];
    upsert?: Prisma.fichaUpsertWithWhereUniqueWithoutEpsInput | Prisma.fichaUpsertWithWhereUniqueWithoutEpsInput[];
    createMany?: Prisma.fichaCreateManyEpsInputEnvelope;
    set?: Prisma.fichaWhereUniqueInput | Prisma.fichaWhereUniqueInput[];
    disconnect?: Prisma.fichaWhereUniqueInput | Prisma.fichaWhereUniqueInput[];
    delete?: Prisma.fichaWhereUniqueInput | Prisma.fichaWhereUniqueInput[];
    connect?: Prisma.fichaWhereUniqueInput | Prisma.fichaWhereUniqueInput[];
    update?: Prisma.fichaUpdateWithWhereUniqueWithoutEpsInput | Prisma.fichaUpdateWithWhereUniqueWithoutEpsInput[];
    updateMany?: Prisma.fichaUpdateManyWithWhereWithoutEpsInput | Prisma.fichaUpdateManyWithWhereWithoutEpsInput[];
    deleteMany?: Prisma.fichaScalarWhereInput | Prisma.fichaScalarWhereInput[];
};
export type fichaUncheckedUpdateManyWithoutEpsNestedInput = {
    create?: Prisma.XOR<Prisma.fichaCreateWithoutEpsInput, Prisma.fichaUncheckedCreateWithoutEpsInput> | Prisma.fichaCreateWithoutEpsInput[] | Prisma.fichaUncheckedCreateWithoutEpsInput[];
    connectOrCreate?: Prisma.fichaCreateOrConnectWithoutEpsInput | Prisma.fichaCreateOrConnectWithoutEpsInput[];
    upsert?: Prisma.fichaUpsertWithWhereUniqueWithoutEpsInput | Prisma.fichaUpsertWithWhereUniqueWithoutEpsInput[];
    createMany?: Prisma.fichaCreateManyEpsInputEnvelope;
    set?: Prisma.fichaWhereUniqueInput | Prisma.fichaWhereUniqueInput[];
    disconnect?: Prisma.fichaWhereUniqueInput | Prisma.fichaWhereUniqueInput[];
    delete?: Prisma.fichaWhereUniqueInput | Prisma.fichaWhereUniqueInput[];
    connect?: Prisma.fichaWhereUniqueInput | Prisma.fichaWhereUniqueInput[];
    update?: Prisma.fichaUpdateWithWhereUniqueWithoutEpsInput | Prisma.fichaUpdateWithWhereUniqueWithoutEpsInput[];
    updateMany?: Prisma.fichaUpdateManyWithWhereWithoutEpsInput | Prisma.fichaUpdateManyWithWhereWithoutEpsInput[];
    deleteMany?: Prisma.fichaScalarWhereInput | Prisma.fichaScalarWhereInput[];
};
export type fichaCreateNestedOneWithoutCondiciones_predioInput = {
    create?: Prisma.XOR<Prisma.fichaCreateWithoutCondiciones_predioInput, Prisma.fichaUncheckedCreateWithoutCondiciones_predioInput>;
    connectOrCreate?: Prisma.fichaCreateOrConnectWithoutCondiciones_predioInput;
    connect?: Prisma.fichaWhereUniqueInput;
};
export type fichaUpdateOneWithoutCondiciones_predioNestedInput = {
    create?: Prisma.XOR<Prisma.fichaCreateWithoutCondiciones_predioInput, Prisma.fichaUncheckedCreateWithoutCondiciones_predioInput>;
    connectOrCreate?: Prisma.fichaCreateOrConnectWithoutCondiciones_predioInput;
    upsert?: Prisma.fichaUpsertWithoutCondiciones_predioInput;
    disconnect?: Prisma.fichaWhereInput | boolean;
    delete?: Prisma.fichaWhereInput | boolean;
    connect?: Prisma.fichaWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.fichaUpdateToOneWithWhereWithoutCondiciones_predioInput, Prisma.fichaUpdateWithoutCondiciones_predioInput>, Prisma.fichaUncheckedUpdateWithoutCondiciones_predioInput>;
};
export type fichaCreateNestedOneWithoutConexiones_aguaInput = {
    create?: Prisma.XOR<Prisma.fichaCreateWithoutConexiones_aguaInput, Prisma.fichaUncheckedCreateWithoutConexiones_aguaInput>;
    connectOrCreate?: Prisma.fichaCreateOrConnectWithoutConexiones_aguaInput;
    connect?: Prisma.fichaWhereUniqueInput;
};
export type fichaUpdateOneWithoutConexiones_aguaNestedInput = {
    create?: Prisma.XOR<Prisma.fichaCreateWithoutConexiones_aguaInput, Prisma.fichaUncheckedCreateWithoutConexiones_aguaInput>;
    connectOrCreate?: Prisma.fichaCreateOrConnectWithoutConexiones_aguaInput;
    upsert?: Prisma.fichaUpsertWithoutConexiones_aguaInput;
    disconnect?: Prisma.fichaWhereInput | boolean;
    delete?: Prisma.fichaWhereInput | boolean;
    connect?: Prisma.fichaWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.fichaUpdateToOneWithWhereWithoutConexiones_aguaInput, Prisma.fichaUpdateWithoutConexiones_aguaInput>, Prisma.fichaUncheckedUpdateWithoutConexiones_aguaInput>;
};
export type fichaCreateNestedOneWithoutInspecciones_desagueInput = {
    create?: Prisma.XOR<Prisma.fichaCreateWithoutInspecciones_desagueInput, Prisma.fichaUncheckedCreateWithoutInspecciones_desagueInput>;
    connectOrCreate?: Prisma.fichaCreateOrConnectWithoutInspecciones_desagueInput;
    connect?: Prisma.fichaWhereUniqueInput;
};
export type fichaUpdateOneWithoutInspecciones_desagueNestedInput = {
    create?: Prisma.XOR<Prisma.fichaCreateWithoutInspecciones_desagueInput, Prisma.fichaUncheckedCreateWithoutInspecciones_desagueInput>;
    connectOrCreate?: Prisma.fichaCreateOrConnectWithoutInspecciones_desagueInput;
    upsert?: Prisma.fichaUpsertWithoutInspecciones_desagueInput;
    disconnect?: Prisma.fichaWhereInput | boolean;
    delete?: Prisma.fichaWhereInput | boolean;
    connect?: Prisma.fichaWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.fichaUpdateToOneWithWhereWithoutInspecciones_desagueInput, Prisma.fichaUpdateWithoutInspecciones_desagueInput>, Prisma.fichaUncheckedUpdateWithoutInspecciones_desagueInput>;
};
export type fichaCreateNestedOneWithoutVerificadosInput = {
    create?: Prisma.XOR<Prisma.fichaCreateWithoutVerificadosInput, Prisma.fichaUncheckedCreateWithoutVerificadosInput>;
    connectOrCreate?: Prisma.fichaCreateOrConnectWithoutVerificadosInput;
    connect?: Prisma.fichaWhereUniqueInput;
};
export type fichaUpdateOneWithoutVerificadosNestedInput = {
    create?: Prisma.XOR<Prisma.fichaCreateWithoutVerificadosInput, Prisma.fichaUncheckedCreateWithoutVerificadosInput>;
    connectOrCreate?: Prisma.fichaCreateOrConnectWithoutVerificadosInput;
    upsert?: Prisma.fichaUpsertWithoutVerificadosInput;
    disconnect?: Prisma.fichaWhereInput | boolean;
    delete?: Prisma.fichaWhereInput | boolean;
    connect?: Prisma.fichaWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.fichaUpdateToOneWithWhereWithoutVerificadosInput, Prisma.fichaUpdateWithoutVerificadosInput>, Prisma.fichaUncheckedUpdateWithoutVerificadosInput>;
};
export type fichaCreateWithoutEpsInput = {
    nombre_inspector?: string | null;
    id_inspector?: number | null;
    DNI_inspector?: string | null;
    firma_inspector?: string | null;
    esCorrecto?: boolean | null;
    condiciones_predio?: Prisma.condicion_del_predioCreateNestedManyWithoutFichaInput;
    conexiones_agua?: Prisma.conexion_agua_predioCreateNestedManyWithoutFichaInput;
    inspecciones_desague?: Prisma.inspeccion_desagueCreateNestedManyWithoutFichaInput;
    verificados?: Prisma.verificadoCreateNestedManyWithoutFichaInput;
};
export type fichaUncheckedCreateWithoutEpsInput = {
    id_ficha?: number;
    nombre_inspector?: string | null;
    id_inspector?: number | null;
    DNI_inspector?: string | null;
    firma_inspector?: string | null;
    esCorrecto?: boolean | null;
    condiciones_predio?: Prisma.condicion_del_predioUncheckedCreateNestedManyWithoutFichaInput;
    conexiones_agua?: Prisma.conexion_agua_predioUncheckedCreateNestedManyWithoutFichaInput;
    inspecciones_desague?: Prisma.inspeccion_desagueUncheckedCreateNestedManyWithoutFichaInput;
    verificados?: Prisma.verificadoUncheckedCreateNestedManyWithoutFichaInput;
};
export type fichaCreateOrConnectWithoutEpsInput = {
    where: Prisma.fichaWhereUniqueInput;
    create: Prisma.XOR<Prisma.fichaCreateWithoutEpsInput, Prisma.fichaUncheckedCreateWithoutEpsInput>;
};
export type fichaCreateManyEpsInputEnvelope = {
    data: Prisma.fichaCreateManyEpsInput | Prisma.fichaCreateManyEpsInput[];
    skipDuplicates?: boolean;
};
export type fichaUpsertWithWhereUniqueWithoutEpsInput = {
    where: Prisma.fichaWhereUniqueInput;
    update: Prisma.XOR<Prisma.fichaUpdateWithoutEpsInput, Prisma.fichaUncheckedUpdateWithoutEpsInput>;
    create: Prisma.XOR<Prisma.fichaCreateWithoutEpsInput, Prisma.fichaUncheckedCreateWithoutEpsInput>;
};
export type fichaUpdateWithWhereUniqueWithoutEpsInput = {
    where: Prisma.fichaWhereUniqueInput;
    data: Prisma.XOR<Prisma.fichaUpdateWithoutEpsInput, Prisma.fichaUncheckedUpdateWithoutEpsInput>;
};
export type fichaUpdateManyWithWhereWithoutEpsInput = {
    where: Prisma.fichaScalarWhereInput;
    data: Prisma.XOR<Prisma.fichaUpdateManyMutationInput, Prisma.fichaUncheckedUpdateManyWithoutEpsInput>;
};
export type fichaScalarWhereInput = {
    AND?: Prisma.fichaScalarWhereInput | Prisma.fichaScalarWhereInput[];
    OR?: Prisma.fichaScalarWhereInput[];
    NOT?: Prisma.fichaScalarWhereInput | Prisma.fichaScalarWhereInput[];
    id_ficha?: Prisma.IntFilter<"ficha"> | number;
    nombre_inspector?: Prisma.StringNullableFilter<"ficha"> | string | null;
    id_inspector?: Prisma.IntNullableFilter<"ficha"> | number | null;
    DNI_inspector?: Prisma.StringNullableFilter<"ficha"> | string | null;
    firma_inspector?: Prisma.StringNullableFilter<"ficha"> | string | null;
    id_eps?: Prisma.IntNullableFilter<"ficha"> | number | null;
    esCorrecto?: Prisma.BoolNullableFilter<"ficha"> | boolean | null;
};
export type fichaCreateWithoutCondiciones_predioInput = {
    nombre_inspector?: string | null;
    id_inspector?: number | null;
    DNI_inspector?: string | null;
    firma_inspector?: string | null;
    esCorrecto?: boolean | null;
    eps?: Prisma.epsCreateNestedOneWithoutFichasInput;
    conexiones_agua?: Prisma.conexion_agua_predioCreateNestedManyWithoutFichaInput;
    inspecciones_desague?: Prisma.inspeccion_desagueCreateNestedManyWithoutFichaInput;
    verificados?: Prisma.verificadoCreateNestedManyWithoutFichaInput;
};
export type fichaUncheckedCreateWithoutCondiciones_predioInput = {
    id_ficha?: number;
    nombre_inspector?: string | null;
    id_inspector?: number | null;
    DNI_inspector?: string | null;
    firma_inspector?: string | null;
    id_eps?: number | null;
    esCorrecto?: boolean | null;
    conexiones_agua?: Prisma.conexion_agua_predioUncheckedCreateNestedManyWithoutFichaInput;
    inspecciones_desague?: Prisma.inspeccion_desagueUncheckedCreateNestedManyWithoutFichaInput;
    verificados?: Prisma.verificadoUncheckedCreateNestedManyWithoutFichaInput;
};
export type fichaCreateOrConnectWithoutCondiciones_predioInput = {
    where: Prisma.fichaWhereUniqueInput;
    create: Prisma.XOR<Prisma.fichaCreateWithoutCondiciones_predioInput, Prisma.fichaUncheckedCreateWithoutCondiciones_predioInput>;
};
export type fichaUpsertWithoutCondiciones_predioInput = {
    update: Prisma.XOR<Prisma.fichaUpdateWithoutCondiciones_predioInput, Prisma.fichaUncheckedUpdateWithoutCondiciones_predioInput>;
    create: Prisma.XOR<Prisma.fichaCreateWithoutCondiciones_predioInput, Prisma.fichaUncheckedCreateWithoutCondiciones_predioInput>;
    where?: Prisma.fichaWhereInput;
};
export type fichaUpdateToOneWithWhereWithoutCondiciones_predioInput = {
    where?: Prisma.fichaWhereInput;
    data: Prisma.XOR<Prisma.fichaUpdateWithoutCondiciones_predioInput, Prisma.fichaUncheckedUpdateWithoutCondiciones_predioInput>;
};
export type fichaUpdateWithoutCondiciones_predioInput = {
    nombre_inspector?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    id_inspector?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    DNI_inspector?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    firma_inspector?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    esCorrecto?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    eps?: Prisma.epsUpdateOneWithoutFichasNestedInput;
    conexiones_agua?: Prisma.conexion_agua_predioUpdateManyWithoutFichaNestedInput;
    inspecciones_desague?: Prisma.inspeccion_desagueUpdateManyWithoutFichaNestedInput;
    verificados?: Prisma.verificadoUpdateManyWithoutFichaNestedInput;
};
export type fichaUncheckedUpdateWithoutCondiciones_predioInput = {
    id_ficha?: Prisma.IntFieldUpdateOperationsInput | number;
    nombre_inspector?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    id_inspector?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    DNI_inspector?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    firma_inspector?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    esCorrecto?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    conexiones_agua?: Prisma.conexion_agua_predioUncheckedUpdateManyWithoutFichaNestedInput;
    inspecciones_desague?: Prisma.inspeccion_desagueUncheckedUpdateManyWithoutFichaNestedInput;
    verificados?: Prisma.verificadoUncheckedUpdateManyWithoutFichaNestedInput;
};
export type fichaCreateWithoutConexiones_aguaInput = {
    nombre_inspector?: string | null;
    id_inspector?: number | null;
    DNI_inspector?: string | null;
    firma_inspector?: string | null;
    esCorrecto?: boolean | null;
    eps?: Prisma.epsCreateNestedOneWithoutFichasInput;
    condiciones_predio?: Prisma.condicion_del_predioCreateNestedManyWithoutFichaInput;
    inspecciones_desague?: Prisma.inspeccion_desagueCreateNestedManyWithoutFichaInput;
    verificados?: Prisma.verificadoCreateNestedManyWithoutFichaInput;
};
export type fichaUncheckedCreateWithoutConexiones_aguaInput = {
    id_ficha?: number;
    nombre_inspector?: string | null;
    id_inspector?: number | null;
    DNI_inspector?: string | null;
    firma_inspector?: string | null;
    id_eps?: number | null;
    esCorrecto?: boolean | null;
    condiciones_predio?: Prisma.condicion_del_predioUncheckedCreateNestedManyWithoutFichaInput;
    inspecciones_desague?: Prisma.inspeccion_desagueUncheckedCreateNestedManyWithoutFichaInput;
    verificados?: Prisma.verificadoUncheckedCreateNestedManyWithoutFichaInput;
};
export type fichaCreateOrConnectWithoutConexiones_aguaInput = {
    where: Prisma.fichaWhereUniqueInput;
    create: Prisma.XOR<Prisma.fichaCreateWithoutConexiones_aguaInput, Prisma.fichaUncheckedCreateWithoutConexiones_aguaInput>;
};
export type fichaUpsertWithoutConexiones_aguaInput = {
    update: Prisma.XOR<Prisma.fichaUpdateWithoutConexiones_aguaInput, Prisma.fichaUncheckedUpdateWithoutConexiones_aguaInput>;
    create: Prisma.XOR<Prisma.fichaCreateWithoutConexiones_aguaInput, Prisma.fichaUncheckedCreateWithoutConexiones_aguaInput>;
    where?: Prisma.fichaWhereInput;
};
export type fichaUpdateToOneWithWhereWithoutConexiones_aguaInput = {
    where?: Prisma.fichaWhereInput;
    data: Prisma.XOR<Prisma.fichaUpdateWithoutConexiones_aguaInput, Prisma.fichaUncheckedUpdateWithoutConexiones_aguaInput>;
};
export type fichaUpdateWithoutConexiones_aguaInput = {
    nombre_inspector?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    id_inspector?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    DNI_inspector?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    firma_inspector?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    esCorrecto?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    eps?: Prisma.epsUpdateOneWithoutFichasNestedInput;
    condiciones_predio?: Prisma.condicion_del_predioUpdateManyWithoutFichaNestedInput;
    inspecciones_desague?: Prisma.inspeccion_desagueUpdateManyWithoutFichaNestedInput;
    verificados?: Prisma.verificadoUpdateManyWithoutFichaNestedInput;
};
export type fichaUncheckedUpdateWithoutConexiones_aguaInput = {
    id_ficha?: Prisma.IntFieldUpdateOperationsInput | number;
    nombre_inspector?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    id_inspector?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    DNI_inspector?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    firma_inspector?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    esCorrecto?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    condiciones_predio?: Prisma.condicion_del_predioUncheckedUpdateManyWithoutFichaNestedInput;
    inspecciones_desague?: Prisma.inspeccion_desagueUncheckedUpdateManyWithoutFichaNestedInput;
    verificados?: Prisma.verificadoUncheckedUpdateManyWithoutFichaNestedInput;
};
export type fichaCreateWithoutInspecciones_desagueInput = {
    nombre_inspector?: string | null;
    id_inspector?: number | null;
    DNI_inspector?: string | null;
    firma_inspector?: string | null;
    esCorrecto?: boolean | null;
    eps?: Prisma.epsCreateNestedOneWithoutFichasInput;
    condiciones_predio?: Prisma.condicion_del_predioCreateNestedManyWithoutFichaInput;
    conexiones_agua?: Prisma.conexion_agua_predioCreateNestedManyWithoutFichaInput;
    verificados?: Prisma.verificadoCreateNestedManyWithoutFichaInput;
};
export type fichaUncheckedCreateWithoutInspecciones_desagueInput = {
    id_ficha?: number;
    nombre_inspector?: string | null;
    id_inspector?: number | null;
    DNI_inspector?: string | null;
    firma_inspector?: string | null;
    id_eps?: number | null;
    esCorrecto?: boolean | null;
    condiciones_predio?: Prisma.condicion_del_predioUncheckedCreateNestedManyWithoutFichaInput;
    conexiones_agua?: Prisma.conexion_agua_predioUncheckedCreateNestedManyWithoutFichaInput;
    verificados?: Prisma.verificadoUncheckedCreateNestedManyWithoutFichaInput;
};
export type fichaCreateOrConnectWithoutInspecciones_desagueInput = {
    where: Prisma.fichaWhereUniqueInput;
    create: Prisma.XOR<Prisma.fichaCreateWithoutInspecciones_desagueInput, Prisma.fichaUncheckedCreateWithoutInspecciones_desagueInput>;
};
export type fichaUpsertWithoutInspecciones_desagueInput = {
    update: Prisma.XOR<Prisma.fichaUpdateWithoutInspecciones_desagueInput, Prisma.fichaUncheckedUpdateWithoutInspecciones_desagueInput>;
    create: Prisma.XOR<Prisma.fichaCreateWithoutInspecciones_desagueInput, Prisma.fichaUncheckedCreateWithoutInspecciones_desagueInput>;
    where?: Prisma.fichaWhereInput;
};
export type fichaUpdateToOneWithWhereWithoutInspecciones_desagueInput = {
    where?: Prisma.fichaWhereInput;
    data: Prisma.XOR<Prisma.fichaUpdateWithoutInspecciones_desagueInput, Prisma.fichaUncheckedUpdateWithoutInspecciones_desagueInput>;
};
export type fichaUpdateWithoutInspecciones_desagueInput = {
    nombre_inspector?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    id_inspector?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    DNI_inspector?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    firma_inspector?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    esCorrecto?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    eps?: Prisma.epsUpdateOneWithoutFichasNestedInput;
    condiciones_predio?: Prisma.condicion_del_predioUpdateManyWithoutFichaNestedInput;
    conexiones_agua?: Prisma.conexion_agua_predioUpdateManyWithoutFichaNestedInput;
    verificados?: Prisma.verificadoUpdateManyWithoutFichaNestedInput;
};
export type fichaUncheckedUpdateWithoutInspecciones_desagueInput = {
    id_ficha?: Prisma.IntFieldUpdateOperationsInput | number;
    nombre_inspector?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    id_inspector?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    DNI_inspector?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    firma_inspector?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    esCorrecto?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    condiciones_predio?: Prisma.condicion_del_predioUncheckedUpdateManyWithoutFichaNestedInput;
    conexiones_agua?: Prisma.conexion_agua_predioUncheckedUpdateManyWithoutFichaNestedInput;
    verificados?: Prisma.verificadoUncheckedUpdateManyWithoutFichaNestedInput;
};
export type fichaCreateWithoutVerificadosInput = {
    nombre_inspector?: string | null;
    id_inspector?: number | null;
    DNI_inspector?: string | null;
    firma_inspector?: string | null;
    esCorrecto?: boolean | null;
    eps?: Prisma.epsCreateNestedOneWithoutFichasInput;
    condiciones_predio?: Prisma.condicion_del_predioCreateNestedManyWithoutFichaInput;
    conexiones_agua?: Prisma.conexion_agua_predioCreateNestedManyWithoutFichaInput;
    inspecciones_desague?: Prisma.inspeccion_desagueCreateNestedManyWithoutFichaInput;
};
export type fichaUncheckedCreateWithoutVerificadosInput = {
    id_ficha?: number;
    nombre_inspector?: string | null;
    id_inspector?: number | null;
    DNI_inspector?: string | null;
    firma_inspector?: string | null;
    id_eps?: number | null;
    esCorrecto?: boolean | null;
    condiciones_predio?: Prisma.condicion_del_predioUncheckedCreateNestedManyWithoutFichaInput;
    conexiones_agua?: Prisma.conexion_agua_predioUncheckedCreateNestedManyWithoutFichaInput;
    inspecciones_desague?: Prisma.inspeccion_desagueUncheckedCreateNestedManyWithoutFichaInput;
};
export type fichaCreateOrConnectWithoutVerificadosInput = {
    where: Prisma.fichaWhereUniqueInput;
    create: Prisma.XOR<Prisma.fichaCreateWithoutVerificadosInput, Prisma.fichaUncheckedCreateWithoutVerificadosInput>;
};
export type fichaUpsertWithoutVerificadosInput = {
    update: Prisma.XOR<Prisma.fichaUpdateWithoutVerificadosInput, Prisma.fichaUncheckedUpdateWithoutVerificadosInput>;
    create: Prisma.XOR<Prisma.fichaCreateWithoutVerificadosInput, Prisma.fichaUncheckedCreateWithoutVerificadosInput>;
    where?: Prisma.fichaWhereInput;
};
export type fichaUpdateToOneWithWhereWithoutVerificadosInput = {
    where?: Prisma.fichaWhereInput;
    data: Prisma.XOR<Prisma.fichaUpdateWithoutVerificadosInput, Prisma.fichaUncheckedUpdateWithoutVerificadosInput>;
};
export type fichaUpdateWithoutVerificadosInput = {
    nombre_inspector?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    id_inspector?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    DNI_inspector?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    firma_inspector?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    esCorrecto?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    eps?: Prisma.epsUpdateOneWithoutFichasNestedInput;
    condiciones_predio?: Prisma.condicion_del_predioUpdateManyWithoutFichaNestedInput;
    conexiones_agua?: Prisma.conexion_agua_predioUpdateManyWithoutFichaNestedInput;
    inspecciones_desague?: Prisma.inspeccion_desagueUpdateManyWithoutFichaNestedInput;
};
export type fichaUncheckedUpdateWithoutVerificadosInput = {
    id_ficha?: Prisma.IntFieldUpdateOperationsInput | number;
    nombre_inspector?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    id_inspector?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    DNI_inspector?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    firma_inspector?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    id_eps?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    esCorrecto?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    condiciones_predio?: Prisma.condicion_del_predioUncheckedUpdateManyWithoutFichaNestedInput;
    conexiones_agua?: Prisma.conexion_agua_predioUncheckedUpdateManyWithoutFichaNestedInput;
    inspecciones_desague?: Prisma.inspeccion_desagueUncheckedUpdateManyWithoutFichaNestedInput;
};
export type fichaCreateManyEpsInput = {
    id_ficha?: number;
    nombre_inspector?: string | null;
    id_inspector?: number | null;
    DNI_inspector?: string | null;
    firma_inspector?: string | null;
    esCorrecto?: boolean | null;
};
export type fichaUpdateWithoutEpsInput = {
    nombre_inspector?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    id_inspector?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    DNI_inspector?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    firma_inspector?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    esCorrecto?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    condiciones_predio?: Prisma.condicion_del_predioUpdateManyWithoutFichaNestedInput;
    conexiones_agua?: Prisma.conexion_agua_predioUpdateManyWithoutFichaNestedInput;
    inspecciones_desague?: Prisma.inspeccion_desagueUpdateManyWithoutFichaNestedInput;
    verificados?: Prisma.verificadoUpdateManyWithoutFichaNestedInput;
};
export type fichaUncheckedUpdateWithoutEpsInput = {
    id_ficha?: Prisma.IntFieldUpdateOperationsInput | number;
    nombre_inspector?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    id_inspector?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    DNI_inspector?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    firma_inspector?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    esCorrecto?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    condiciones_predio?: Prisma.condicion_del_predioUncheckedUpdateManyWithoutFichaNestedInput;
    conexiones_agua?: Prisma.conexion_agua_predioUncheckedUpdateManyWithoutFichaNestedInput;
    inspecciones_desague?: Prisma.inspeccion_desagueUncheckedUpdateManyWithoutFichaNestedInput;
    verificados?: Prisma.verificadoUncheckedUpdateManyWithoutFichaNestedInput;
};
export type fichaUncheckedUpdateManyWithoutEpsInput = {
    id_ficha?: Prisma.IntFieldUpdateOperationsInput | number;
    nombre_inspector?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    id_inspector?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    DNI_inspector?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    firma_inspector?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    esCorrecto?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
};
/**
 * Count Type FichaCountOutputType
 */
export type FichaCountOutputType = {
    condiciones_predio: number;
    conexiones_agua: number;
    inspecciones_desague: number;
    verificados: number;
};
export type FichaCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    condiciones_predio?: boolean | FichaCountOutputTypeCountCondiciones_predioArgs;
    conexiones_agua?: boolean | FichaCountOutputTypeCountConexiones_aguaArgs;
    inspecciones_desague?: boolean | FichaCountOutputTypeCountInspecciones_desagueArgs;
    verificados?: boolean | FichaCountOutputTypeCountVerificadosArgs;
};
/**
 * FichaCountOutputType without action
 */
export type FichaCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FichaCountOutputType
     */
    select?: Prisma.FichaCountOutputTypeSelect<ExtArgs> | null;
};
/**
 * FichaCountOutputType without action
 */
export type FichaCountOutputTypeCountCondiciones_predioArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.condicion_del_predioWhereInput;
};
/**
 * FichaCountOutputType without action
 */
export type FichaCountOutputTypeCountConexiones_aguaArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.conexion_agua_predioWhereInput;
};
/**
 * FichaCountOutputType without action
 */
export type FichaCountOutputTypeCountInspecciones_desagueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.inspeccion_desagueWhereInput;
};
/**
 * FichaCountOutputType without action
 */
export type FichaCountOutputTypeCountVerificadosArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.verificadoWhereInput;
};
export type fichaSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id_ficha?: boolean;
    nombre_inspector?: boolean;
    id_inspector?: boolean;
    DNI_inspector?: boolean;
    firma_inspector?: boolean;
    id_eps?: boolean;
    esCorrecto?: boolean;
    eps?: boolean | Prisma.ficha$epsArgs<ExtArgs>;
    condiciones_predio?: boolean | Prisma.ficha$condiciones_predioArgs<ExtArgs>;
    conexiones_agua?: boolean | Prisma.ficha$conexiones_aguaArgs<ExtArgs>;
    inspecciones_desague?: boolean | Prisma.ficha$inspecciones_desagueArgs<ExtArgs>;
    verificados?: boolean | Prisma.ficha$verificadosArgs<ExtArgs>;
    _count?: boolean | Prisma.FichaCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["ficha"]>;
export type fichaSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id_ficha?: boolean;
    nombre_inspector?: boolean;
    id_inspector?: boolean;
    DNI_inspector?: boolean;
    firma_inspector?: boolean;
    id_eps?: boolean;
    esCorrecto?: boolean;
    eps?: boolean | Prisma.ficha$epsArgs<ExtArgs>;
}, ExtArgs["result"]["ficha"]>;
export type fichaSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id_ficha?: boolean;
    nombre_inspector?: boolean;
    id_inspector?: boolean;
    DNI_inspector?: boolean;
    firma_inspector?: boolean;
    id_eps?: boolean;
    esCorrecto?: boolean;
    eps?: boolean | Prisma.ficha$epsArgs<ExtArgs>;
}, ExtArgs["result"]["ficha"]>;
export type fichaSelectScalar = {
    id_ficha?: boolean;
    nombre_inspector?: boolean;
    id_inspector?: boolean;
    DNI_inspector?: boolean;
    firma_inspector?: boolean;
    id_eps?: boolean;
    esCorrecto?: boolean;
};
export type fichaOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id_ficha" | "nombre_inspector" | "id_inspector" | "DNI_inspector" | "firma_inspector" | "id_eps" | "esCorrecto", ExtArgs["result"]["ficha"]>;
export type fichaInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    eps?: boolean | Prisma.ficha$epsArgs<ExtArgs>;
    condiciones_predio?: boolean | Prisma.ficha$condiciones_predioArgs<ExtArgs>;
    conexiones_agua?: boolean | Prisma.ficha$conexiones_aguaArgs<ExtArgs>;
    inspecciones_desague?: boolean | Prisma.ficha$inspecciones_desagueArgs<ExtArgs>;
    verificados?: boolean | Prisma.ficha$verificadosArgs<ExtArgs>;
    _count?: boolean | Prisma.FichaCountOutputTypeDefaultArgs<ExtArgs>;
};
export type fichaIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    eps?: boolean | Prisma.ficha$epsArgs<ExtArgs>;
};
export type fichaIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    eps?: boolean | Prisma.ficha$epsArgs<ExtArgs>;
};
export type $fichaPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "ficha";
    objects: {
        eps: Prisma.$epsPayload<ExtArgs> | null;
        condiciones_predio: Prisma.$condicion_del_predioPayload<ExtArgs>[];
        conexiones_agua: Prisma.$conexion_agua_predioPayload<ExtArgs>[];
        inspecciones_desague: Prisma.$inspeccion_desaguePayload<ExtArgs>[];
        verificados: Prisma.$verificadoPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id_ficha: number;
        nombre_inspector: string | null;
        id_inspector: number | null;
        DNI_inspector: string | null;
        firma_inspector: string | null;
        id_eps: number | null;
        esCorrecto: boolean | null;
    }, ExtArgs["result"]["ficha"]>;
    composites: {};
};
export type fichaGetPayload<S extends boolean | null | undefined | fichaDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$fichaPayload, S>;
export type fichaCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<fichaFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: FichaCountAggregateInputType | true;
};
export interface fichaDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['ficha'];
        meta: {
            name: 'ficha';
        };
    };
    /**
     * Find zero or one Ficha that matches the filter.
     * @param {fichaFindUniqueArgs} args - Arguments to find a Ficha
     * @example
     * // Get one Ficha
     * const ficha = await prisma.ficha.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends fichaFindUniqueArgs>(args: Prisma.SelectSubset<T, fichaFindUniqueArgs<ExtArgs>>): Prisma.Prisma__fichaClient<runtime.Types.Result.GetResult<Prisma.$fichaPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one Ficha that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {fichaFindUniqueOrThrowArgs} args - Arguments to find a Ficha
     * @example
     * // Get one Ficha
     * const ficha = await prisma.ficha.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends fichaFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, fichaFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__fichaClient<runtime.Types.Result.GetResult<Prisma.$fichaPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Ficha that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {fichaFindFirstArgs} args - Arguments to find a Ficha
     * @example
     * // Get one Ficha
     * const ficha = await prisma.ficha.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends fichaFindFirstArgs>(args?: Prisma.SelectSubset<T, fichaFindFirstArgs<ExtArgs>>): Prisma.Prisma__fichaClient<runtime.Types.Result.GetResult<Prisma.$fichaPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Ficha that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {fichaFindFirstOrThrowArgs} args - Arguments to find a Ficha
     * @example
     * // Get one Ficha
     * const ficha = await prisma.ficha.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends fichaFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, fichaFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__fichaClient<runtime.Types.Result.GetResult<Prisma.$fichaPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more Fichas that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {fichaFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Fichas
     * const fichas = await prisma.ficha.findMany()
     *
     * // Get first 10 Fichas
     * const fichas = await prisma.ficha.findMany({ take: 10 })
     *
     * // Only select the `id_ficha`
     * const fichaWithId_fichaOnly = await prisma.ficha.findMany({ select: { id_ficha: true } })
     *
     */
    findMany<T extends fichaFindManyArgs>(args?: Prisma.SelectSubset<T, fichaFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$fichaPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a Ficha.
     * @param {fichaCreateArgs} args - Arguments to create a Ficha.
     * @example
     * // Create one Ficha
     * const Ficha = await prisma.ficha.create({
     *   data: {
     *     // ... data to create a Ficha
     *   }
     * })
     *
     */
    create<T extends fichaCreateArgs>(args: Prisma.SelectSubset<T, fichaCreateArgs<ExtArgs>>): Prisma.Prisma__fichaClient<runtime.Types.Result.GetResult<Prisma.$fichaPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many Fichas.
     * @param {fichaCreateManyArgs} args - Arguments to create many Fichas.
     * @example
     * // Create many Fichas
     * const ficha = await prisma.ficha.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends fichaCreateManyArgs>(args?: Prisma.SelectSubset<T, fichaCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create many Fichas and returns the data saved in the database.
     * @param {fichaCreateManyAndReturnArgs} args - Arguments to create many Fichas.
     * @example
     * // Create many Fichas
     * const ficha = await prisma.ficha.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many Fichas and only return the `id_ficha`
     * const fichaWithId_fichaOnly = await prisma.ficha.createManyAndReturn({
     *   select: { id_ficha: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends fichaCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, fichaCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$fichaPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    /**
     * Delete a Ficha.
     * @param {fichaDeleteArgs} args - Arguments to delete one Ficha.
     * @example
     * // Delete one Ficha
     * const Ficha = await prisma.ficha.delete({
     *   where: {
     *     // ... filter to delete one Ficha
     *   }
     * })
     *
     */
    delete<T extends fichaDeleteArgs>(args: Prisma.SelectSubset<T, fichaDeleteArgs<ExtArgs>>): Prisma.Prisma__fichaClient<runtime.Types.Result.GetResult<Prisma.$fichaPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one Ficha.
     * @param {fichaUpdateArgs} args - Arguments to update one Ficha.
     * @example
     * // Update one Ficha
     * const ficha = await prisma.ficha.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends fichaUpdateArgs>(args: Prisma.SelectSubset<T, fichaUpdateArgs<ExtArgs>>): Prisma.Prisma__fichaClient<runtime.Types.Result.GetResult<Prisma.$fichaPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more Fichas.
     * @param {fichaDeleteManyArgs} args - Arguments to filter Fichas to delete.
     * @example
     * // Delete a few Fichas
     * const { count } = await prisma.ficha.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends fichaDeleteManyArgs>(args?: Prisma.SelectSubset<T, fichaDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Fichas.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {fichaUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Fichas
     * const ficha = await prisma.ficha.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends fichaUpdateManyArgs>(args: Prisma.SelectSubset<T, fichaUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Fichas and returns the data updated in the database.
     * @param {fichaUpdateManyAndReturnArgs} args - Arguments to update many Fichas.
     * @example
     * // Update many Fichas
     * const ficha = await prisma.ficha.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more Fichas and only return the `id_ficha`
     * const fichaWithId_fichaOnly = await prisma.ficha.updateManyAndReturn({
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
    updateManyAndReturn<T extends fichaUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, fichaUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$fichaPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    /**
     * Create or update one Ficha.
     * @param {fichaUpsertArgs} args - Arguments to update or create a Ficha.
     * @example
     * // Update or create a Ficha
     * const ficha = await prisma.ficha.upsert({
     *   create: {
     *     // ... data to create a Ficha
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Ficha we want to update
     *   }
     * })
     */
    upsert<T extends fichaUpsertArgs>(args: Prisma.SelectSubset<T, fichaUpsertArgs<ExtArgs>>): Prisma.Prisma__fichaClient<runtime.Types.Result.GetResult<Prisma.$fichaPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of Fichas.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {fichaCountArgs} args - Arguments to filter Fichas to count.
     * @example
     * // Count the number of Fichas
     * const count = await prisma.ficha.count({
     *   where: {
     *     // ... the filter for the Fichas we want to count
     *   }
     * })
    **/
    count<T extends fichaCountArgs>(args?: Prisma.Subset<T, fichaCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], FichaCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a Ficha.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FichaAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends FichaAggregateArgs>(args: Prisma.Subset<T, FichaAggregateArgs>): Prisma.PrismaPromise<GetFichaAggregateType<T>>;
    /**
     * Group by Ficha.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {fichaGroupByArgs} args - Group by arguments.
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
    groupBy<T extends fichaGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: fichaGroupByArgs['orderBy'];
    } : {
        orderBy?: fichaGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, fichaGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetFichaGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the ficha model
     */
    readonly fields: fichaFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for ficha.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__fichaClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    eps<T extends Prisma.ficha$epsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.ficha$epsArgs<ExtArgs>>): Prisma.Prisma__epsClient<runtime.Types.Result.GetResult<Prisma.$epsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    condiciones_predio<T extends Prisma.ficha$condiciones_predioArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.ficha$condiciones_predioArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$condicion_del_predioPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    conexiones_agua<T extends Prisma.ficha$conexiones_aguaArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.ficha$conexiones_aguaArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$conexion_agua_predioPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    inspecciones_desague<T extends Prisma.ficha$inspecciones_desagueArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.ficha$inspecciones_desagueArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$inspeccion_desaguePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    verificados<T extends Prisma.ficha$verificadosArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.ficha$verificadosArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$verificadoPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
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
 * Fields of the ficha model
 */
export interface fichaFieldRefs {
    readonly id_ficha: Prisma.FieldRef<"ficha", 'Int'>;
    readonly nombre_inspector: Prisma.FieldRef<"ficha", 'String'>;
    readonly id_inspector: Prisma.FieldRef<"ficha", 'Int'>;
    readonly DNI_inspector: Prisma.FieldRef<"ficha", 'String'>;
    readonly firma_inspector: Prisma.FieldRef<"ficha", 'String'>;
    readonly id_eps: Prisma.FieldRef<"ficha", 'Int'>;
    readonly esCorrecto: Prisma.FieldRef<"ficha", 'Boolean'>;
}
/**
 * ficha findUnique
 */
export type fichaFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which ficha to fetch.
     */
    where: Prisma.fichaWhereUniqueInput;
};
/**
 * ficha findUniqueOrThrow
 */
export type fichaFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which ficha to fetch.
     */
    where: Prisma.fichaWhereUniqueInput;
};
/**
 * ficha findFirst
 */
export type fichaFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which ficha to fetch.
     */
    where?: Prisma.fichaWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of fichas to fetch.
     */
    orderBy?: Prisma.fichaOrderByWithRelationInput | Prisma.fichaOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for fichas.
     */
    cursor?: Prisma.fichaWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` fichas from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` fichas.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of fichas.
     */
    distinct?: Prisma.FichaScalarFieldEnum | Prisma.FichaScalarFieldEnum[];
};
/**
 * ficha findFirstOrThrow
 */
export type fichaFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which ficha to fetch.
     */
    where?: Prisma.fichaWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of fichas to fetch.
     */
    orderBy?: Prisma.fichaOrderByWithRelationInput | Prisma.fichaOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for fichas.
     */
    cursor?: Prisma.fichaWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` fichas from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` fichas.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of fichas.
     */
    distinct?: Prisma.FichaScalarFieldEnum | Prisma.FichaScalarFieldEnum[];
};
/**
 * ficha findMany
 */
export type fichaFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which fichas to fetch.
     */
    where?: Prisma.fichaWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of fichas to fetch.
     */
    orderBy?: Prisma.fichaOrderByWithRelationInput | Prisma.fichaOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing fichas.
     */
    cursor?: Prisma.fichaWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` fichas from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` fichas.
     */
    skip?: number;
    distinct?: Prisma.FichaScalarFieldEnum | Prisma.FichaScalarFieldEnum[];
};
/**
 * ficha create
 */
export type fichaCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to create a ficha.
     */
    data?: Prisma.XOR<Prisma.fichaCreateInput, Prisma.fichaUncheckedCreateInput>;
};
/**
 * ficha createMany
 */
export type fichaCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many fichas.
     */
    data: Prisma.fichaCreateManyInput | Prisma.fichaCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * ficha createManyAndReturn
 */
export type fichaCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ficha
     */
    select?: Prisma.fichaSelectCreateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the ficha
     */
    omit?: Prisma.fichaOmit<ExtArgs> | null;
    /**
     * The data used to create many fichas.
     */
    data: Prisma.fichaCreateManyInput | Prisma.fichaCreateManyInput[];
    skipDuplicates?: boolean;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.fichaIncludeCreateManyAndReturn<ExtArgs> | null;
};
/**
 * ficha update
 */
export type fichaUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to update a ficha.
     */
    data: Prisma.XOR<Prisma.fichaUpdateInput, Prisma.fichaUncheckedUpdateInput>;
    /**
     * Choose, which ficha to update.
     */
    where: Prisma.fichaWhereUniqueInput;
};
/**
 * ficha updateMany
 */
export type fichaUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update fichas.
     */
    data: Prisma.XOR<Prisma.fichaUpdateManyMutationInput, Prisma.fichaUncheckedUpdateManyInput>;
    /**
     * Filter which fichas to update
     */
    where?: Prisma.fichaWhereInput;
    /**
     * Limit how many fichas to update.
     */
    limit?: number;
};
/**
 * ficha updateManyAndReturn
 */
export type fichaUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ficha
     */
    select?: Prisma.fichaSelectUpdateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the ficha
     */
    omit?: Prisma.fichaOmit<ExtArgs> | null;
    /**
     * The data used to update fichas.
     */
    data: Prisma.XOR<Prisma.fichaUpdateManyMutationInput, Prisma.fichaUncheckedUpdateManyInput>;
    /**
     * Filter which fichas to update
     */
    where?: Prisma.fichaWhereInput;
    /**
     * Limit how many fichas to update.
     */
    limit?: number;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.fichaIncludeUpdateManyAndReturn<ExtArgs> | null;
};
/**
 * ficha upsert
 */
export type fichaUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The filter to search for the ficha to update in case it exists.
     */
    where: Prisma.fichaWhereUniqueInput;
    /**
     * In case the ficha found by the `where` argument doesn't exist, create a new ficha with this data.
     */
    create: Prisma.XOR<Prisma.fichaCreateInput, Prisma.fichaUncheckedCreateInput>;
    /**
     * In case the ficha was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.fichaUpdateInput, Prisma.fichaUncheckedUpdateInput>;
};
/**
 * ficha delete
 */
export type fichaDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter which ficha to delete.
     */
    where: Prisma.fichaWhereUniqueInput;
};
/**
 * ficha deleteMany
 */
export type fichaDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which fichas to delete
     */
    where?: Prisma.fichaWhereInput;
    /**
     * Limit how many fichas to delete.
     */
    limit?: number;
};
/**
 * ficha.eps
 */
export type ficha$epsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * ficha.condiciones_predio
 */
export type ficha$condiciones_predioArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * ficha.conexiones_agua
 */
export type ficha$conexiones_aguaArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * ficha.inspecciones_desague
 */
export type ficha$inspecciones_desagueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * ficha.verificados
 */
export type ficha$verificadosArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * ficha without action
 */
export type fichaDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
};
export {};
//# sourceMappingURL=ficha.d.ts.map