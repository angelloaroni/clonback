import type * as runtime from "@prisma/client/runtime/library";
import type * as Prisma from "../internal/prismaNamespace.js";
/**
 * Model region
 *
 */
export type regionModel = runtime.Types.Result.DefaultSelection<Prisma.$regionPayload>;
export type AggregateRegion = {
    _count: RegionCountAggregateOutputType | null;
    _avg: RegionAvgAggregateOutputType | null;
    _sum: RegionSumAggregateOutputType | null;
    _min: RegionMinAggregateOutputType | null;
    _max: RegionMaxAggregateOutputType | null;
};
export type RegionAvgAggregateOutputType = {
    id_region: number | null;
    id_pais: number | null;
};
export type RegionSumAggregateOutputType = {
    id_region: number | null;
    id_pais: number | null;
};
export type RegionMinAggregateOutputType = {
    id_region: number | null;
    id_pais: number | null;
    nombre_region: string | null;
    codigo_region: string | null;
    estado: string | null;
};
export type RegionMaxAggregateOutputType = {
    id_region: number | null;
    id_pais: number | null;
    nombre_region: string | null;
    codigo_region: string | null;
    estado: string | null;
};
export type RegionCountAggregateOutputType = {
    id_region: number;
    id_pais: number;
    nombre_region: number;
    codigo_region: number;
    estado: number;
    _all: number;
};
export type RegionAvgAggregateInputType = {
    id_region?: true;
    id_pais?: true;
};
export type RegionSumAggregateInputType = {
    id_region?: true;
    id_pais?: true;
};
export type RegionMinAggregateInputType = {
    id_region?: true;
    id_pais?: true;
    nombre_region?: true;
    codigo_region?: true;
    estado?: true;
};
export type RegionMaxAggregateInputType = {
    id_region?: true;
    id_pais?: true;
    nombre_region?: true;
    codigo_region?: true;
    estado?: true;
};
export type RegionCountAggregateInputType = {
    id_region?: true;
    id_pais?: true;
    nombre_region?: true;
    codigo_region?: true;
    estado?: true;
    _all?: true;
};
export type RegionAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which region to aggregate.
     */
    where?: Prisma.regionWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of regions to fetch.
     */
    orderBy?: Prisma.regionOrderByWithRelationInput | Prisma.regionOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.regionWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` regions from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` regions.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned regions
    **/
    _count?: true | RegionCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
    **/
    _avg?: RegionAvgAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
    **/
    _sum?: RegionSumAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: RegionMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: RegionMaxAggregateInputType;
};
export type GetRegionAggregateType<T extends RegionAggregateArgs> = {
    [P in keyof T & keyof AggregateRegion]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateRegion[P]> : Prisma.GetScalarType<T[P], AggregateRegion[P]>;
};
export type regionGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.regionWhereInput;
    orderBy?: Prisma.regionOrderByWithAggregationInput | Prisma.regionOrderByWithAggregationInput[];
    by: Prisma.RegionScalarFieldEnum[] | Prisma.RegionScalarFieldEnum;
    having?: Prisma.regionScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: RegionCountAggregateInputType | true;
    _avg?: RegionAvgAggregateInputType;
    _sum?: RegionSumAggregateInputType;
    _min?: RegionMinAggregateInputType;
    _max?: RegionMaxAggregateInputType;
};
export type RegionGroupByOutputType = {
    id_region: number;
    id_pais: number | null;
    nombre_region: string | null;
    codigo_region: string | null;
    estado: string | null;
    _count: RegionCountAggregateOutputType | null;
    _avg: RegionAvgAggregateOutputType | null;
    _sum: RegionSumAggregateOutputType | null;
    _min: RegionMinAggregateOutputType | null;
    _max: RegionMaxAggregateOutputType | null;
};
type GetRegionGroupByPayload<T extends regionGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<RegionGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof RegionGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], RegionGroupByOutputType[P]> : Prisma.GetScalarType<T[P], RegionGroupByOutputType[P]>;
}>>;
export type regionWhereInput = {
    AND?: Prisma.regionWhereInput | Prisma.regionWhereInput[];
    OR?: Prisma.regionWhereInput[];
    NOT?: Prisma.regionWhereInput | Prisma.regionWhereInput[];
    id_region?: Prisma.IntFilter<"region"> | number;
    id_pais?: Prisma.IntNullableFilter<"region"> | number | null;
    nombre_region?: Prisma.StringNullableFilter<"region"> | string | null;
    codigo_region?: Prisma.StringNullableFilter<"region"> | string | null;
    estado?: Prisma.StringNullableFilter<"region"> | string | null;
    pais?: Prisma.XOR<Prisma.PaisNullableScalarRelationFilter, Prisma.paisWhereInput> | null;
    eps?: Prisma.EpsListRelationFilter;
};
export type regionOrderByWithRelationInput = {
    id_region?: Prisma.SortOrder;
    id_pais?: Prisma.SortOrderInput | Prisma.SortOrder;
    nombre_region?: Prisma.SortOrderInput | Prisma.SortOrder;
    codigo_region?: Prisma.SortOrderInput | Prisma.SortOrder;
    estado?: Prisma.SortOrderInput | Prisma.SortOrder;
    pais?: Prisma.paisOrderByWithRelationInput;
    eps?: Prisma.epsOrderByRelationAggregateInput;
};
export type regionWhereUniqueInput = Prisma.AtLeast<{
    id_region?: number;
    AND?: Prisma.regionWhereInput | Prisma.regionWhereInput[];
    OR?: Prisma.regionWhereInput[];
    NOT?: Prisma.regionWhereInput | Prisma.regionWhereInput[];
    id_pais?: Prisma.IntNullableFilter<"region"> | number | null;
    nombre_region?: Prisma.StringNullableFilter<"region"> | string | null;
    codigo_region?: Prisma.StringNullableFilter<"region"> | string | null;
    estado?: Prisma.StringNullableFilter<"region"> | string | null;
    pais?: Prisma.XOR<Prisma.PaisNullableScalarRelationFilter, Prisma.paisWhereInput> | null;
    eps?: Prisma.EpsListRelationFilter;
}, "id_region">;
export type regionOrderByWithAggregationInput = {
    id_region?: Prisma.SortOrder;
    id_pais?: Prisma.SortOrderInput | Prisma.SortOrder;
    nombre_region?: Prisma.SortOrderInput | Prisma.SortOrder;
    codigo_region?: Prisma.SortOrderInput | Prisma.SortOrder;
    estado?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.regionCountOrderByAggregateInput;
    _avg?: Prisma.regionAvgOrderByAggregateInput;
    _max?: Prisma.regionMaxOrderByAggregateInput;
    _min?: Prisma.regionMinOrderByAggregateInput;
    _sum?: Prisma.regionSumOrderByAggregateInput;
};
export type regionScalarWhereWithAggregatesInput = {
    AND?: Prisma.regionScalarWhereWithAggregatesInput | Prisma.regionScalarWhereWithAggregatesInput[];
    OR?: Prisma.regionScalarWhereWithAggregatesInput[];
    NOT?: Prisma.regionScalarWhereWithAggregatesInput | Prisma.regionScalarWhereWithAggregatesInput[];
    id_region?: Prisma.IntWithAggregatesFilter<"region"> | number;
    id_pais?: Prisma.IntNullableWithAggregatesFilter<"region"> | number | null;
    nombre_region?: Prisma.StringNullableWithAggregatesFilter<"region"> | string | null;
    codigo_region?: Prisma.StringNullableWithAggregatesFilter<"region"> | string | null;
    estado?: Prisma.StringNullableWithAggregatesFilter<"region"> | string | null;
};
export type regionCreateInput = {
    nombre_region?: string | null;
    codigo_region?: string | null;
    estado?: string | null;
    pais?: Prisma.paisCreateNestedOneWithoutRegionesInput;
    eps?: Prisma.epsCreateNestedManyWithoutRegionInput;
};
export type regionUncheckedCreateInput = {
    id_region?: number;
    id_pais?: number | null;
    nombre_region?: string | null;
    codigo_region?: string | null;
    estado?: string | null;
    eps?: Prisma.epsUncheckedCreateNestedManyWithoutRegionInput;
};
export type regionUpdateInput = {
    nombre_region?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    codigo_region?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pais?: Prisma.paisUpdateOneWithoutRegionesNestedInput;
    eps?: Prisma.epsUpdateManyWithoutRegionNestedInput;
};
export type regionUncheckedUpdateInput = {
    id_region?: Prisma.IntFieldUpdateOperationsInput | number;
    id_pais?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    nombre_region?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    codigo_region?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    eps?: Prisma.epsUncheckedUpdateManyWithoutRegionNestedInput;
};
export type regionCreateManyInput = {
    id_region?: number;
    id_pais?: number | null;
    nombre_region?: string | null;
    codigo_region?: string | null;
    estado?: string | null;
};
export type regionUpdateManyMutationInput = {
    nombre_region?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    codigo_region?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type regionUncheckedUpdateManyInput = {
    id_region?: Prisma.IntFieldUpdateOperationsInput | number;
    id_pais?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    nombre_region?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    codigo_region?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type RegionListRelationFilter = {
    every?: Prisma.regionWhereInput;
    some?: Prisma.regionWhereInput;
    none?: Prisma.regionWhereInput;
};
export type regionOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type regionCountOrderByAggregateInput = {
    id_region?: Prisma.SortOrder;
    id_pais?: Prisma.SortOrder;
    nombre_region?: Prisma.SortOrder;
    codigo_region?: Prisma.SortOrder;
    estado?: Prisma.SortOrder;
};
export type regionAvgOrderByAggregateInput = {
    id_region?: Prisma.SortOrder;
    id_pais?: Prisma.SortOrder;
};
export type regionMaxOrderByAggregateInput = {
    id_region?: Prisma.SortOrder;
    id_pais?: Prisma.SortOrder;
    nombre_region?: Prisma.SortOrder;
    codigo_region?: Prisma.SortOrder;
    estado?: Prisma.SortOrder;
};
export type regionMinOrderByAggregateInput = {
    id_region?: Prisma.SortOrder;
    id_pais?: Prisma.SortOrder;
    nombre_region?: Prisma.SortOrder;
    codigo_region?: Prisma.SortOrder;
    estado?: Prisma.SortOrder;
};
export type regionSumOrderByAggregateInput = {
    id_region?: Prisma.SortOrder;
    id_pais?: Prisma.SortOrder;
};
export type RegionNullableScalarRelationFilter = {
    is?: Prisma.regionWhereInput | null;
    isNot?: Prisma.regionWhereInput | null;
};
export type regionCreateNestedManyWithoutPaisInput = {
    create?: Prisma.XOR<Prisma.regionCreateWithoutPaisInput, Prisma.regionUncheckedCreateWithoutPaisInput> | Prisma.regionCreateWithoutPaisInput[] | Prisma.regionUncheckedCreateWithoutPaisInput[];
    connectOrCreate?: Prisma.regionCreateOrConnectWithoutPaisInput | Prisma.regionCreateOrConnectWithoutPaisInput[];
    createMany?: Prisma.regionCreateManyPaisInputEnvelope;
    connect?: Prisma.regionWhereUniqueInput | Prisma.regionWhereUniqueInput[];
};
export type regionUncheckedCreateNestedManyWithoutPaisInput = {
    create?: Prisma.XOR<Prisma.regionCreateWithoutPaisInput, Prisma.regionUncheckedCreateWithoutPaisInput> | Prisma.regionCreateWithoutPaisInput[] | Prisma.regionUncheckedCreateWithoutPaisInput[];
    connectOrCreate?: Prisma.regionCreateOrConnectWithoutPaisInput | Prisma.regionCreateOrConnectWithoutPaisInput[];
    createMany?: Prisma.regionCreateManyPaisInputEnvelope;
    connect?: Prisma.regionWhereUniqueInput | Prisma.regionWhereUniqueInput[];
};
export type regionUpdateManyWithoutPaisNestedInput = {
    create?: Prisma.XOR<Prisma.regionCreateWithoutPaisInput, Prisma.regionUncheckedCreateWithoutPaisInput> | Prisma.regionCreateWithoutPaisInput[] | Prisma.regionUncheckedCreateWithoutPaisInput[];
    connectOrCreate?: Prisma.regionCreateOrConnectWithoutPaisInput | Prisma.regionCreateOrConnectWithoutPaisInput[];
    upsert?: Prisma.regionUpsertWithWhereUniqueWithoutPaisInput | Prisma.regionUpsertWithWhereUniqueWithoutPaisInput[];
    createMany?: Prisma.regionCreateManyPaisInputEnvelope;
    set?: Prisma.regionWhereUniqueInput | Prisma.regionWhereUniqueInput[];
    disconnect?: Prisma.regionWhereUniqueInput | Prisma.regionWhereUniqueInput[];
    delete?: Prisma.regionWhereUniqueInput | Prisma.regionWhereUniqueInput[];
    connect?: Prisma.regionWhereUniqueInput | Prisma.regionWhereUniqueInput[];
    update?: Prisma.regionUpdateWithWhereUniqueWithoutPaisInput | Prisma.regionUpdateWithWhereUniqueWithoutPaisInput[];
    updateMany?: Prisma.regionUpdateManyWithWhereWithoutPaisInput | Prisma.regionUpdateManyWithWhereWithoutPaisInput[];
    deleteMany?: Prisma.regionScalarWhereInput | Prisma.regionScalarWhereInput[];
};
export type regionUncheckedUpdateManyWithoutPaisNestedInput = {
    create?: Prisma.XOR<Prisma.regionCreateWithoutPaisInput, Prisma.regionUncheckedCreateWithoutPaisInput> | Prisma.regionCreateWithoutPaisInput[] | Prisma.regionUncheckedCreateWithoutPaisInput[];
    connectOrCreate?: Prisma.regionCreateOrConnectWithoutPaisInput | Prisma.regionCreateOrConnectWithoutPaisInput[];
    upsert?: Prisma.regionUpsertWithWhereUniqueWithoutPaisInput | Prisma.regionUpsertWithWhereUniqueWithoutPaisInput[];
    createMany?: Prisma.regionCreateManyPaisInputEnvelope;
    set?: Prisma.regionWhereUniqueInput | Prisma.regionWhereUniqueInput[];
    disconnect?: Prisma.regionWhereUniqueInput | Prisma.regionWhereUniqueInput[];
    delete?: Prisma.regionWhereUniqueInput | Prisma.regionWhereUniqueInput[];
    connect?: Prisma.regionWhereUniqueInput | Prisma.regionWhereUniqueInput[];
    update?: Prisma.regionUpdateWithWhereUniqueWithoutPaisInput | Prisma.regionUpdateWithWhereUniqueWithoutPaisInput[];
    updateMany?: Prisma.regionUpdateManyWithWhereWithoutPaisInput | Prisma.regionUpdateManyWithWhereWithoutPaisInput[];
    deleteMany?: Prisma.regionScalarWhereInput | Prisma.regionScalarWhereInput[];
};
export type NullableIntFieldUpdateOperationsInput = {
    set?: number | null;
    increment?: number;
    decrement?: number;
    multiply?: number;
    divide?: number;
};
export type regionCreateNestedOneWithoutEpsInput = {
    create?: Prisma.XOR<Prisma.regionCreateWithoutEpsInput, Prisma.regionUncheckedCreateWithoutEpsInput>;
    connectOrCreate?: Prisma.regionCreateOrConnectWithoutEpsInput;
    connect?: Prisma.regionWhereUniqueInput;
};
export type regionUpdateOneWithoutEpsNestedInput = {
    create?: Prisma.XOR<Prisma.regionCreateWithoutEpsInput, Prisma.regionUncheckedCreateWithoutEpsInput>;
    connectOrCreate?: Prisma.regionCreateOrConnectWithoutEpsInput;
    upsert?: Prisma.regionUpsertWithoutEpsInput;
    disconnect?: Prisma.regionWhereInput | boolean;
    delete?: Prisma.regionWhereInput | boolean;
    connect?: Prisma.regionWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.regionUpdateToOneWithWhereWithoutEpsInput, Prisma.regionUpdateWithoutEpsInput>, Prisma.regionUncheckedUpdateWithoutEpsInput>;
};
export type regionCreateWithoutPaisInput = {
    nombre_region?: string | null;
    codigo_region?: string | null;
    estado?: string | null;
    eps?: Prisma.epsCreateNestedManyWithoutRegionInput;
};
export type regionUncheckedCreateWithoutPaisInput = {
    id_region?: number;
    nombre_region?: string | null;
    codigo_region?: string | null;
    estado?: string | null;
    eps?: Prisma.epsUncheckedCreateNestedManyWithoutRegionInput;
};
export type regionCreateOrConnectWithoutPaisInput = {
    where: Prisma.regionWhereUniqueInput;
    create: Prisma.XOR<Prisma.regionCreateWithoutPaisInput, Prisma.regionUncheckedCreateWithoutPaisInput>;
};
export type regionCreateManyPaisInputEnvelope = {
    data: Prisma.regionCreateManyPaisInput | Prisma.regionCreateManyPaisInput[];
    skipDuplicates?: boolean;
};
export type regionUpsertWithWhereUniqueWithoutPaisInput = {
    where: Prisma.regionWhereUniqueInput;
    update: Prisma.XOR<Prisma.regionUpdateWithoutPaisInput, Prisma.regionUncheckedUpdateWithoutPaisInput>;
    create: Prisma.XOR<Prisma.regionCreateWithoutPaisInput, Prisma.regionUncheckedCreateWithoutPaisInput>;
};
export type regionUpdateWithWhereUniqueWithoutPaisInput = {
    where: Prisma.regionWhereUniqueInput;
    data: Prisma.XOR<Prisma.regionUpdateWithoutPaisInput, Prisma.regionUncheckedUpdateWithoutPaisInput>;
};
export type regionUpdateManyWithWhereWithoutPaisInput = {
    where: Prisma.regionScalarWhereInput;
    data: Prisma.XOR<Prisma.regionUpdateManyMutationInput, Prisma.regionUncheckedUpdateManyWithoutPaisInput>;
};
export type regionScalarWhereInput = {
    AND?: Prisma.regionScalarWhereInput | Prisma.regionScalarWhereInput[];
    OR?: Prisma.regionScalarWhereInput[];
    NOT?: Prisma.regionScalarWhereInput | Prisma.regionScalarWhereInput[];
    id_region?: Prisma.IntFilter<"region"> | number;
    id_pais?: Prisma.IntNullableFilter<"region"> | number | null;
    nombre_region?: Prisma.StringNullableFilter<"region"> | string | null;
    codigo_region?: Prisma.StringNullableFilter<"region"> | string | null;
    estado?: Prisma.StringNullableFilter<"region"> | string | null;
};
export type regionCreateWithoutEpsInput = {
    nombre_region?: string | null;
    codigo_region?: string | null;
    estado?: string | null;
    pais?: Prisma.paisCreateNestedOneWithoutRegionesInput;
};
export type regionUncheckedCreateWithoutEpsInput = {
    id_region?: number;
    id_pais?: number | null;
    nombre_region?: string | null;
    codigo_region?: string | null;
    estado?: string | null;
};
export type regionCreateOrConnectWithoutEpsInput = {
    where: Prisma.regionWhereUniqueInput;
    create: Prisma.XOR<Prisma.regionCreateWithoutEpsInput, Prisma.regionUncheckedCreateWithoutEpsInput>;
};
export type regionUpsertWithoutEpsInput = {
    update: Prisma.XOR<Prisma.regionUpdateWithoutEpsInput, Prisma.regionUncheckedUpdateWithoutEpsInput>;
    create: Prisma.XOR<Prisma.regionCreateWithoutEpsInput, Prisma.regionUncheckedCreateWithoutEpsInput>;
    where?: Prisma.regionWhereInput;
};
export type regionUpdateToOneWithWhereWithoutEpsInput = {
    where?: Prisma.regionWhereInput;
    data: Prisma.XOR<Prisma.regionUpdateWithoutEpsInput, Prisma.regionUncheckedUpdateWithoutEpsInput>;
};
export type regionUpdateWithoutEpsInput = {
    nombre_region?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    codigo_region?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    pais?: Prisma.paisUpdateOneWithoutRegionesNestedInput;
};
export type regionUncheckedUpdateWithoutEpsInput = {
    id_region?: Prisma.IntFieldUpdateOperationsInput | number;
    id_pais?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    nombre_region?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    codigo_region?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type regionCreateManyPaisInput = {
    id_region?: number;
    nombre_region?: string | null;
    codigo_region?: string | null;
    estado?: string | null;
};
export type regionUpdateWithoutPaisInput = {
    nombre_region?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    codigo_region?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    eps?: Prisma.epsUpdateManyWithoutRegionNestedInput;
};
export type regionUncheckedUpdateWithoutPaisInput = {
    id_region?: Prisma.IntFieldUpdateOperationsInput | number;
    nombre_region?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    codigo_region?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    eps?: Prisma.epsUncheckedUpdateManyWithoutRegionNestedInput;
};
export type regionUncheckedUpdateManyWithoutPaisInput = {
    id_region?: Prisma.IntFieldUpdateOperationsInput | number;
    nombre_region?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    codigo_region?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estado?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
/**
 * Count Type RegionCountOutputType
 */
export type RegionCountOutputType = {
    eps: number;
};
export type RegionCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    eps?: boolean | RegionCountOutputTypeCountEpsArgs;
};
/**
 * RegionCountOutputType without action
 */
export type RegionCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RegionCountOutputType
     */
    select?: Prisma.RegionCountOutputTypeSelect<ExtArgs> | null;
};
/**
 * RegionCountOutputType without action
 */
export type RegionCountOutputTypeCountEpsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.epsWhereInput;
};
export type regionSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id_region?: boolean;
    id_pais?: boolean;
    nombre_region?: boolean;
    codigo_region?: boolean;
    estado?: boolean;
    pais?: boolean | Prisma.region$paisArgs<ExtArgs>;
    eps?: boolean | Prisma.region$epsArgs<ExtArgs>;
    _count?: boolean | Prisma.RegionCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["region"]>;
export type regionSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id_region?: boolean;
    id_pais?: boolean;
    nombre_region?: boolean;
    codigo_region?: boolean;
    estado?: boolean;
    pais?: boolean | Prisma.region$paisArgs<ExtArgs>;
}, ExtArgs["result"]["region"]>;
export type regionSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id_region?: boolean;
    id_pais?: boolean;
    nombre_region?: boolean;
    codigo_region?: boolean;
    estado?: boolean;
    pais?: boolean | Prisma.region$paisArgs<ExtArgs>;
}, ExtArgs["result"]["region"]>;
export type regionSelectScalar = {
    id_region?: boolean;
    id_pais?: boolean;
    nombre_region?: boolean;
    codigo_region?: boolean;
    estado?: boolean;
};
export type regionOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id_region" | "id_pais" | "nombre_region" | "codigo_region" | "estado", ExtArgs["result"]["region"]>;
export type regionInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    pais?: boolean | Prisma.region$paisArgs<ExtArgs>;
    eps?: boolean | Prisma.region$epsArgs<ExtArgs>;
    _count?: boolean | Prisma.RegionCountOutputTypeDefaultArgs<ExtArgs>;
};
export type regionIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    pais?: boolean | Prisma.region$paisArgs<ExtArgs>;
};
export type regionIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    pais?: boolean | Prisma.region$paisArgs<ExtArgs>;
};
export type $regionPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "region";
    objects: {
        pais: Prisma.$paisPayload<ExtArgs> | null;
        eps: Prisma.$epsPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id_region: number;
        id_pais: number | null;
        nombre_region: string | null;
        codigo_region: string | null;
        estado: string | null;
    }, ExtArgs["result"]["region"]>;
    composites: {};
};
export type regionGetPayload<S extends boolean | null | undefined | regionDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$regionPayload, S>;
export type regionCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<regionFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: RegionCountAggregateInputType | true;
};
export interface regionDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['region'];
        meta: {
            name: 'region';
        };
    };
    /**
     * Find zero or one Region that matches the filter.
     * @param {regionFindUniqueArgs} args - Arguments to find a Region
     * @example
     * // Get one Region
     * const region = await prisma.region.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends regionFindUniqueArgs>(args: Prisma.SelectSubset<T, regionFindUniqueArgs<ExtArgs>>): Prisma.Prisma__regionClient<runtime.Types.Result.GetResult<Prisma.$regionPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one Region that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {regionFindUniqueOrThrowArgs} args - Arguments to find a Region
     * @example
     * // Get one Region
     * const region = await prisma.region.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends regionFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, regionFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__regionClient<runtime.Types.Result.GetResult<Prisma.$regionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Region that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {regionFindFirstArgs} args - Arguments to find a Region
     * @example
     * // Get one Region
     * const region = await prisma.region.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends regionFindFirstArgs>(args?: Prisma.SelectSubset<T, regionFindFirstArgs<ExtArgs>>): Prisma.Prisma__regionClient<runtime.Types.Result.GetResult<Prisma.$regionPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Region that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {regionFindFirstOrThrowArgs} args - Arguments to find a Region
     * @example
     * // Get one Region
     * const region = await prisma.region.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends regionFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, regionFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__regionClient<runtime.Types.Result.GetResult<Prisma.$regionPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more Regions that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {regionFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Regions
     * const regions = await prisma.region.findMany()
     *
     * // Get first 10 Regions
     * const regions = await prisma.region.findMany({ take: 10 })
     *
     * // Only select the `id_region`
     * const regionWithId_regionOnly = await prisma.region.findMany({ select: { id_region: true } })
     *
     */
    findMany<T extends regionFindManyArgs>(args?: Prisma.SelectSubset<T, regionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$regionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a Region.
     * @param {regionCreateArgs} args - Arguments to create a Region.
     * @example
     * // Create one Region
     * const Region = await prisma.region.create({
     *   data: {
     *     // ... data to create a Region
     *   }
     * })
     *
     */
    create<T extends regionCreateArgs>(args: Prisma.SelectSubset<T, regionCreateArgs<ExtArgs>>): Prisma.Prisma__regionClient<runtime.Types.Result.GetResult<Prisma.$regionPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many Regions.
     * @param {regionCreateManyArgs} args - Arguments to create many Regions.
     * @example
     * // Create many Regions
     * const region = await prisma.region.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends regionCreateManyArgs>(args?: Prisma.SelectSubset<T, regionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create many Regions and returns the data saved in the database.
     * @param {regionCreateManyAndReturnArgs} args - Arguments to create many Regions.
     * @example
     * // Create many Regions
     * const region = await prisma.region.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many Regions and only return the `id_region`
     * const regionWithId_regionOnly = await prisma.region.createManyAndReturn({
     *   select: { id_region: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends regionCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, regionCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$regionPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    /**
     * Delete a Region.
     * @param {regionDeleteArgs} args - Arguments to delete one Region.
     * @example
     * // Delete one Region
     * const Region = await prisma.region.delete({
     *   where: {
     *     // ... filter to delete one Region
     *   }
     * })
     *
     */
    delete<T extends regionDeleteArgs>(args: Prisma.SelectSubset<T, regionDeleteArgs<ExtArgs>>): Prisma.Prisma__regionClient<runtime.Types.Result.GetResult<Prisma.$regionPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one Region.
     * @param {regionUpdateArgs} args - Arguments to update one Region.
     * @example
     * // Update one Region
     * const region = await prisma.region.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends regionUpdateArgs>(args: Prisma.SelectSubset<T, regionUpdateArgs<ExtArgs>>): Prisma.Prisma__regionClient<runtime.Types.Result.GetResult<Prisma.$regionPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more Regions.
     * @param {regionDeleteManyArgs} args - Arguments to filter Regions to delete.
     * @example
     * // Delete a few Regions
     * const { count } = await prisma.region.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends regionDeleteManyArgs>(args?: Prisma.SelectSubset<T, regionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Regions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {regionUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Regions
     * const region = await prisma.region.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends regionUpdateManyArgs>(args: Prisma.SelectSubset<T, regionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Regions and returns the data updated in the database.
     * @param {regionUpdateManyAndReturnArgs} args - Arguments to update many Regions.
     * @example
     * // Update many Regions
     * const region = await prisma.region.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more Regions and only return the `id_region`
     * const regionWithId_regionOnly = await prisma.region.updateManyAndReturn({
     *   select: { id_region: true },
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
    updateManyAndReturn<T extends regionUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, regionUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$regionPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    /**
     * Create or update one Region.
     * @param {regionUpsertArgs} args - Arguments to update or create a Region.
     * @example
     * // Update or create a Region
     * const region = await prisma.region.upsert({
     *   create: {
     *     // ... data to create a Region
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Region we want to update
     *   }
     * })
     */
    upsert<T extends regionUpsertArgs>(args: Prisma.SelectSubset<T, regionUpsertArgs<ExtArgs>>): Prisma.Prisma__regionClient<runtime.Types.Result.GetResult<Prisma.$regionPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of Regions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {regionCountArgs} args - Arguments to filter Regions to count.
     * @example
     * // Count the number of Regions
     * const count = await prisma.region.count({
     *   where: {
     *     // ... the filter for the Regions we want to count
     *   }
     * })
    **/
    count<T extends regionCountArgs>(args?: Prisma.Subset<T, regionCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], RegionCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a Region.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RegionAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends RegionAggregateArgs>(args: Prisma.Subset<T, RegionAggregateArgs>): Prisma.PrismaPromise<GetRegionAggregateType<T>>;
    /**
     * Group by Region.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {regionGroupByArgs} args - Group by arguments.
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
    groupBy<T extends regionGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: regionGroupByArgs['orderBy'];
    } : {
        orderBy?: regionGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, regionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetRegionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the region model
     */
    readonly fields: regionFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for region.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__regionClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    pais<T extends Prisma.region$paisArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.region$paisArgs<ExtArgs>>): Prisma.Prisma__paisClient<runtime.Types.Result.GetResult<Prisma.$paisPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    eps<T extends Prisma.region$epsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.region$epsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$epsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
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
 * Fields of the region model
 */
export interface regionFieldRefs {
    readonly id_region: Prisma.FieldRef<"region", 'Int'>;
    readonly id_pais: Prisma.FieldRef<"region", 'Int'>;
    readonly nombre_region: Prisma.FieldRef<"region", 'String'>;
    readonly codigo_region: Prisma.FieldRef<"region", 'String'>;
    readonly estado: Prisma.FieldRef<"region", 'String'>;
}
/**
 * region findUnique
 */
export type regionFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which region to fetch.
     */
    where: Prisma.regionWhereUniqueInput;
};
/**
 * region findUniqueOrThrow
 */
export type regionFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which region to fetch.
     */
    where: Prisma.regionWhereUniqueInput;
};
/**
 * region findFirst
 */
export type regionFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which region to fetch.
     */
    where?: Prisma.regionWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of regions to fetch.
     */
    orderBy?: Prisma.regionOrderByWithRelationInput | Prisma.regionOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for regions.
     */
    cursor?: Prisma.regionWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` regions from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` regions.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of regions.
     */
    distinct?: Prisma.RegionScalarFieldEnum | Prisma.RegionScalarFieldEnum[];
};
/**
 * region findFirstOrThrow
 */
export type regionFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which region to fetch.
     */
    where?: Prisma.regionWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of regions to fetch.
     */
    orderBy?: Prisma.regionOrderByWithRelationInput | Prisma.regionOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for regions.
     */
    cursor?: Prisma.regionWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` regions from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` regions.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of regions.
     */
    distinct?: Prisma.RegionScalarFieldEnum | Prisma.RegionScalarFieldEnum[];
};
/**
 * region findMany
 */
export type regionFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which regions to fetch.
     */
    where?: Prisma.regionWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of regions to fetch.
     */
    orderBy?: Prisma.regionOrderByWithRelationInput | Prisma.regionOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing regions.
     */
    cursor?: Prisma.regionWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` regions from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` regions.
     */
    skip?: number;
    distinct?: Prisma.RegionScalarFieldEnum | Prisma.RegionScalarFieldEnum[];
};
/**
 * region create
 */
export type regionCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to create a region.
     */
    data?: Prisma.XOR<Prisma.regionCreateInput, Prisma.regionUncheckedCreateInput>;
};
/**
 * region createMany
 */
export type regionCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many regions.
     */
    data: Prisma.regionCreateManyInput | Prisma.regionCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * region createManyAndReturn
 */
export type regionCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the region
     */
    select?: Prisma.regionSelectCreateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the region
     */
    omit?: Prisma.regionOmit<ExtArgs> | null;
    /**
     * The data used to create many regions.
     */
    data: Prisma.regionCreateManyInput | Prisma.regionCreateManyInput[];
    skipDuplicates?: boolean;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.regionIncludeCreateManyAndReturn<ExtArgs> | null;
};
/**
 * region update
 */
export type regionUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to update a region.
     */
    data: Prisma.XOR<Prisma.regionUpdateInput, Prisma.regionUncheckedUpdateInput>;
    /**
     * Choose, which region to update.
     */
    where: Prisma.regionWhereUniqueInput;
};
/**
 * region updateMany
 */
export type regionUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update regions.
     */
    data: Prisma.XOR<Prisma.regionUpdateManyMutationInput, Prisma.regionUncheckedUpdateManyInput>;
    /**
     * Filter which regions to update
     */
    where?: Prisma.regionWhereInput;
    /**
     * Limit how many regions to update.
     */
    limit?: number;
};
/**
 * region updateManyAndReturn
 */
export type regionUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the region
     */
    select?: Prisma.regionSelectUpdateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the region
     */
    omit?: Prisma.regionOmit<ExtArgs> | null;
    /**
     * The data used to update regions.
     */
    data: Prisma.XOR<Prisma.regionUpdateManyMutationInput, Prisma.regionUncheckedUpdateManyInput>;
    /**
     * Filter which regions to update
     */
    where?: Prisma.regionWhereInput;
    /**
     * Limit how many regions to update.
     */
    limit?: number;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.regionIncludeUpdateManyAndReturn<ExtArgs> | null;
};
/**
 * region upsert
 */
export type regionUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The filter to search for the region to update in case it exists.
     */
    where: Prisma.regionWhereUniqueInput;
    /**
     * In case the region found by the `where` argument doesn't exist, create a new region with this data.
     */
    create: Prisma.XOR<Prisma.regionCreateInput, Prisma.regionUncheckedCreateInput>;
    /**
     * In case the region was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.regionUpdateInput, Prisma.regionUncheckedUpdateInput>;
};
/**
 * region delete
 */
export type regionDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter which region to delete.
     */
    where: Prisma.regionWhereUniqueInput;
};
/**
 * region deleteMany
 */
export type regionDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which regions to delete
     */
    where?: Prisma.regionWhereInput;
    /**
     * Limit how many regions to delete.
     */
    limit?: number;
};
/**
 * region.pais
 */
export type region$paisArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * region.eps
 */
export type region$epsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * region without action
 */
export type regionDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
};
export {};
//# sourceMappingURL=region.d.ts.map