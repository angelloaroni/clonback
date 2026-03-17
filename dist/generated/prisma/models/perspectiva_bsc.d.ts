import type * as runtime from "@prisma/client/runtime/library";
import type * as Prisma from "../internal/prismaNamespace.js";
/**
 * Model perspectiva_bsc
 *
 */
export type perspectiva_bscModel = runtime.Types.Result.DefaultSelection<Prisma.$perspectiva_bscPayload>;
export type AggregatePerspectiva_bsc = {
    _count: Perspectiva_bscCountAggregateOutputType | null;
    _avg: Perspectiva_bscAvgAggregateOutputType | null;
    _sum: Perspectiva_bscSumAggregateOutputType | null;
    _min: Perspectiva_bscMinAggregateOutputType | null;
    _max: Perspectiva_bscMaxAggregateOutputType | null;
};
export type Perspectiva_bscAvgAggregateOutputType = {
    id_perspectiva: number | null;
};
export type Perspectiva_bscSumAggregateOutputType = {
    id_perspectiva: number | null;
};
export type Perspectiva_bscMinAggregateOutputType = {
    id_perspectiva: number | null;
    nombre_perspectiva: string | null;
    descripcion: string | null;
};
export type Perspectiva_bscMaxAggregateOutputType = {
    id_perspectiva: number | null;
    nombre_perspectiva: string | null;
    descripcion: string | null;
};
export type Perspectiva_bscCountAggregateOutputType = {
    id_perspectiva: number;
    nombre_perspectiva: number;
    descripcion: number;
    _all: number;
};
export type Perspectiva_bscAvgAggregateInputType = {
    id_perspectiva?: true;
};
export type Perspectiva_bscSumAggregateInputType = {
    id_perspectiva?: true;
};
export type Perspectiva_bscMinAggregateInputType = {
    id_perspectiva?: true;
    nombre_perspectiva?: true;
    descripcion?: true;
};
export type Perspectiva_bscMaxAggregateInputType = {
    id_perspectiva?: true;
    nombre_perspectiva?: true;
    descripcion?: true;
};
export type Perspectiva_bscCountAggregateInputType = {
    id_perspectiva?: true;
    nombre_perspectiva?: true;
    descripcion?: true;
    _all?: true;
};
export type Perspectiva_bscAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which perspectiva_bsc to aggregate.
     */
    where?: Prisma.perspectiva_bscWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of perspectiva_bscs to fetch.
     */
    orderBy?: Prisma.perspectiva_bscOrderByWithRelationInput | Prisma.perspectiva_bscOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.perspectiva_bscWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` perspectiva_bscs from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` perspectiva_bscs.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned perspectiva_bscs
    **/
    _count?: true | Perspectiva_bscCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
    **/
    _avg?: Perspectiva_bscAvgAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
    **/
    _sum?: Perspectiva_bscSumAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: Perspectiva_bscMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: Perspectiva_bscMaxAggregateInputType;
};
export type GetPerspectiva_bscAggregateType<T extends Perspectiva_bscAggregateArgs> = {
    [P in keyof T & keyof AggregatePerspectiva_bsc]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregatePerspectiva_bsc[P]> : Prisma.GetScalarType<T[P], AggregatePerspectiva_bsc[P]>;
};
export type perspectiva_bscGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.perspectiva_bscWhereInput;
    orderBy?: Prisma.perspectiva_bscOrderByWithAggregationInput | Prisma.perspectiva_bscOrderByWithAggregationInput[];
    by: Prisma.Perspectiva_bscScalarFieldEnum[] | Prisma.Perspectiva_bscScalarFieldEnum;
    having?: Prisma.perspectiva_bscScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: Perspectiva_bscCountAggregateInputType | true;
    _avg?: Perspectiva_bscAvgAggregateInputType;
    _sum?: Perspectiva_bscSumAggregateInputType;
    _min?: Perspectiva_bscMinAggregateInputType;
    _max?: Perspectiva_bscMaxAggregateInputType;
};
export type Perspectiva_bscGroupByOutputType = {
    id_perspectiva: number;
    nombre_perspectiva: string | null;
    descripcion: string | null;
    _count: Perspectiva_bscCountAggregateOutputType | null;
    _avg: Perspectiva_bscAvgAggregateOutputType | null;
    _sum: Perspectiva_bscSumAggregateOutputType | null;
    _min: Perspectiva_bscMinAggregateOutputType | null;
    _max: Perspectiva_bscMaxAggregateOutputType | null;
};
type GetPerspectiva_bscGroupByPayload<T extends perspectiva_bscGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<Perspectiva_bscGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof Perspectiva_bscGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], Perspectiva_bscGroupByOutputType[P]> : Prisma.GetScalarType<T[P], Perspectiva_bscGroupByOutputType[P]>;
}>>;
export type perspectiva_bscWhereInput = {
    AND?: Prisma.perspectiva_bscWhereInput | Prisma.perspectiva_bscWhereInput[];
    OR?: Prisma.perspectiva_bscWhereInput[];
    NOT?: Prisma.perspectiva_bscWhereInput | Prisma.perspectiva_bscWhereInput[];
    id_perspectiva?: Prisma.IntFilter<"perspectiva_bsc"> | number;
    nombre_perspectiva?: Prisma.StringNullableFilter<"perspectiva_bsc"> | string | null;
    descripcion?: Prisma.StringNullableFilter<"perspectiva_bsc"> | string | null;
    indicadores?: Prisma.IndicadorListRelationFilter;
};
export type perspectiva_bscOrderByWithRelationInput = {
    id_perspectiva?: Prisma.SortOrder;
    nombre_perspectiva?: Prisma.SortOrderInput | Prisma.SortOrder;
    descripcion?: Prisma.SortOrderInput | Prisma.SortOrder;
    indicadores?: Prisma.indicadorOrderByRelationAggregateInput;
};
export type perspectiva_bscWhereUniqueInput = Prisma.AtLeast<{
    id_perspectiva?: number;
    AND?: Prisma.perspectiva_bscWhereInput | Prisma.perspectiva_bscWhereInput[];
    OR?: Prisma.perspectiva_bscWhereInput[];
    NOT?: Prisma.perspectiva_bscWhereInput | Prisma.perspectiva_bscWhereInput[];
    nombre_perspectiva?: Prisma.StringNullableFilter<"perspectiva_bsc"> | string | null;
    descripcion?: Prisma.StringNullableFilter<"perspectiva_bsc"> | string | null;
    indicadores?: Prisma.IndicadorListRelationFilter;
}, "id_perspectiva">;
export type perspectiva_bscOrderByWithAggregationInput = {
    id_perspectiva?: Prisma.SortOrder;
    nombre_perspectiva?: Prisma.SortOrderInput | Prisma.SortOrder;
    descripcion?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.perspectiva_bscCountOrderByAggregateInput;
    _avg?: Prisma.perspectiva_bscAvgOrderByAggregateInput;
    _max?: Prisma.perspectiva_bscMaxOrderByAggregateInput;
    _min?: Prisma.perspectiva_bscMinOrderByAggregateInput;
    _sum?: Prisma.perspectiva_bscSumOrderByAggregateInput;
};
export type perspectiva_bscScalarWhereWithAggregatesInput = {
    AND?: Prisma.perspectiva_bscScalarWhereWithAggregatesInput | Prisma.perspectiva_bscScalarWhereWithAggregatesInput[];
    OR?: Prisma.perspectiva_bscScalarWhereWithAggregatesInput[];
    NOT?: Prisma.perspectiva_bscScalarWhereWithAggregatesInput | Prisma.perspectiva_bscScalarWhereWithAggregatesInput[];
    id_perspectiva?: Prisma.IntWithAggregatesFilter<"perspectiva_bsc"> | number;
    nombre_perspectiva?: Prisma.StringNullableWithAggregatesFilter<"perspectiva_bsc"> | string | null;
    descripcion?: Prisma.StringNullableWithAggregatesFilter<"perspectiva_bsc"> | string | null;
};
export type perspectiva_bscCreateInput = {
    nombre_perspectiva?: string | null;
    descripcion?: string | null;
    indicadores?: Prisma.indicadorCreateNestedManyWithoutPerspectivaInput;
};
export type perspectiva_bscUncheckedCreateInput = {
    id_perspectiva?: number;
    nombre_perspectiva?: string | null;
    descripcion?: string | null;
    indicadores?: Prisma.indicadorUncheckedCreateNestedManyWithoutPerspectivaInput;
};
export type perspectiva_bscUpdateInput = {
    nombre_perspectiva?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    descripcion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    indicadores?: Prisma.indicadorUpdateManyWithoutPerspectivaNestedInput;
};
export type perspectiva_bscUncheckedUpdateInput = {
    id_perspectiva?: Prisma.IntFieldUpdateOperationsInput | number;
    nombre_perspectiva?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    descripcion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    indicadores?: Prisma.indicadorUncheckedUpdateManyWithoutPerspectivaNestedInput;
};
export type perspectiva_bscCreateManyInput = {
    id_perspectiva?: number;
    nombre_perspectiva?: string | null;
    descripcion?: string | null;
};
export type perspectiva_bscUpdateManyMutationInput = {
    nombre_perspectiva?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    descripcion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type perspectiva_bscUncheckedUpdateManyInput = {
    id_perspectiva?: Prisma.IntFieldUpdateOperationsInput | number;
    nombre_perspectiva?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    descripcion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type perspectiva_bscCountOrderByAggregateInput = {
    id_perspectiva?: Prisma.SortOrder;
    nombre_perspectiva?: Prisma.SortOrder;
    descripcion?: Prisma.SortOrder;
};
export type perspectiva_bscAvgOrderByAggregateInput = {
    id_perspectiva?: Prisma.SortOrder;
};
export type perspectiva_bscMaxOrderByAggregateInput = {
    id_perspectiva?: Prisma.SortOrder;
    nombre_perspectiva?: Prisma.SortOrder;
    descripcion?: Prisma.SortOrder;
};
export type perspectiva_bscMinOrderByAggregateInput = {
    id_perspectiva?: Prisma.SortOrder;
    nombre_perspectiva?: Prisma.SortOrder;
    descripcion?: Prisma.SortOrder;
};
export type perspectiva_bscSumOrderByAggregateInput = {
    id_perspectiva?: Prisma.SortOrder;
};
export type Perspectiva_bscNullableScalarRelationFilter = {
    is?: Prisma.perspectiva_bscWhereInput | null;
    isNot?: Prisma.perspectiva_bscWhereInput | null;
};
export type perspectiva_bscCreateNestedOneWithoutIndicadoresInput = {
    create?: Prisma.XOR<Prisma.perspectiva_bscCreateWithoutIndicadoresInput, Prisma.perspectiva_bscUncheckedCreateWithoutIndicadoresInput>;
    connectOrCreate?: Prisma.perspectiva_bscCreateOrConnectWithoutIndicadoresInput;
    connect?: Prisma.perspectiva_bscWhereUniqueInput;
};
export type perspectiva_bscUpdateOneWithoutIndicadoresNestedInput = {
    create?: Prisma.XOR<Prisma.perspectiva_bscCreateWithoutIndicadoresInput, Prisma.perspectiva_bscUncheckedCreateWithoutIndicadoresInput>;
    connectOrCreate?: Prisma.perspectiva_bscCreateOrConnectWithoutIndicadoresInput;
    upsert?: Prisma.perspectiva_bscUpsertWithoutIndicadoresInput;
    disconnect?: Prisma.perspectiva_bscWhereInput | boolean;
    delete?: Prisma.perspectiva_bscWhereInput | boolean;
    connect?: Prisma.perspectiva_bscWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.perspectiva_bscUpdateToOneWithWhereWithoutIndicadoresInput, Prisma.perspectiva_bscUpdateWithoutIndicadoresInput>, Prisma.perspectiva_bscUncheckedUpdateWithoutIndicadoresInput>;
};
export type perspectiva_bscCreateWithoutIndicadoresInput = {
    nombre_perspectiva?: string | null;
    descripcion?: string | null;
};
export type perspectiva_bscUncheckedCreateWithoutIndicadoresInput = {
    id_perspectiva?: number;
    nombre_perspectiva?: string | null;
    descripcion?: string | null;
};
export type perspectiva_bscCreateOrConnectWithoutIndicadoresInput = {
    where: Prisma.perspectiva_bscWhereUniqueInput;
    create: Prisma.XOR<Prisma.perspectiva_bscCreateWithoutIndicadoresInput, Prisma.perspectiva_bscUncheckedCreateWithoutIndicadoresInput>;
};
export type perspectiva_bscUpsertWithoutIndicadoresInput = {
    update: Prisma.XOR<Prisma.perspectiva_bscUpdateWithoutIndicadoresInput, Prisma.perspectiva_bscUncheckedUpdateWithoutIndicadoresInput>;
    create: Prisma.XOR<Prisma.perspectiva_bscCreateWithoutIndicadoresInput, Prisma.perspectiva_bscUncheckedCreateWithoutIndicadoresInput>;
    where?: Prisma.perspectiva_bscWhereInput;
};
export type perspectiva_bscUpdateToOneWithWhereWithoutIndicadoresInput = {
    where?: Prisma.perspectiva_bscWhereInput;
    data: Prisma.XOR<Prisma.perspectiva_bscUpdateWithoutIndicadoresInput, Prisma.perspectiva_bscUncheckedUpdateWithoutIndicadoresInput>;
};
export type perspectiva_bscUpdateWithoutIndicadoresInput = {
    nombre_perspectiva?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    descripcion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type perspectiva_bscUncheckedUpdateWithoutIndicadoresInput = {
    id_perspectiva?: Prisma.IntFieldUpdateOperationsInput | number;
    nombre_perspectiva?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    descripcion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
/**
 * Count Type Perspectiva_bscCountOutputType
 */
export type Perspectiva_bscCountOutputType = {
    indicadores: number;
};
export type Perspectiva_bscCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    indicadores?: boolean | Perspectiva_bscCountOutputTypeCountIndicadoresArgs;
};
/**
 * Perspectiva_bscCountOutputType without action
 */
export type Perspectiva_bscCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Perspectiva_bscCountOutputType
     */
    select?: Prisma.Perspectiva_bscCountOutputTypeSelect<ExtArgs> | null;
};
/**
 * Perspectiva_bscCountOutputType without action
 */
export type Perspectiva_bscCountOutputTypeCountIndicadoresArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.indicadorWhereInput;
};
export type perspectiva_bscSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id_perspectiva?: boolean;
    nombre_perspectiva?: boolean;
    descripcion?: boolean;
    indicadores?: boolean | Prisma.perspectiva_bsc$indicadoresArgs<ExtArgs>;
    _count?: boolean | Prisma.Perspectiva_bscCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["perspectiva_bsc"]>;
export type perspectiva_bscSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id_perspectiva?: boolean;
    nombre_perspectiva?: boolean;
    descripcion?: boolean;
}, ExtArgs["result"]["perspectiva_bsc"]>;
export type perspectiva_bscSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id_perspectiva?: boolean;
    nombre_perspectiva?: boolean;
    descripcion?: boolean;
}, ExtArgs["result"]["perspectiva_bsc"]>;
export type perspectiva_bscSelectScalar = {
    id_perspectiva?: boolean;
    nombre_perspectiva?: boolean;
    descripcion?: boolean;
};
export type perspectiva_bscOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id_perspectiva" | "nombre_perspectiva" | "descripcion", ExtArgs["result"]["perspectiva_bsc"]>;
export type perspectiva_bscInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    indicadores?: boolean | Prisma.perspectiva_bsc$indicadoresArgs<ExtArgs>;
    _count?: boolean | Prisma.Perspectiva_bscCountOutputTypeDefaultArgs<ExtArgs>;
};
export type perspectiva_bscIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type perspectiva_bscIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type $perspectiva_bscPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "perspectiva_bsc";
    objects: {
        indicadores: Prisma.$indicadorPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id_perspectiva: number;
        nombre_perspectiva: string | null;
        descripcion: string | null;
    }, ExtArgs["result"]["perspectiva_bsc"]>;
    composites: {};
};
export type perspectiva_bscGetPayload<S extends boolean | null | undefined | perspectiva_bscDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$perspectiva_bscPayload, S>;
export type perspectiva_bscCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<perspectiva_bscFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: Perspectiva_bscCountAggregateInputType | true;
};
export interface perspectiva_bscDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['perspectiva_bsc'];
        meta: {
            name: 'perspectiva_bsc';
        };
    };
    /**
     * Find zero or one Perspectiva_bsc that matches the filter.
     * @param {perspectiva_bscFindUniqueArgs} args - Arguments to find a Perspectiva_bsc
     * @example
     * // Get one Perspectiva_bsc
     * const perspectiva_bsc = await prisma.perspectiva_bsc.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends perspectiva_bscFindUniqueArgs>(args: Prisma.SelectSubset<T, perspectiva_bscFindUniqueArgs<ExtArgs>>): Prisma.Prisma__perspectiva_bscClient<runtime.Types.Result.GetResult<Prisma.$perspectiva_bscPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one Perspectiva_bsc that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {perspectiva_bscFindUniqueOrThrowArgs} args - Arguments to find a Perspectiva_bsc
     * @example
     * // Get one Perspectiva_bsc
     * const perspectiva_bsc = await prisma.perspectiva_bsc.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends perspectiva_bscFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, perspectiva_bscFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__perspectiva_bscClient<runtime.Types.Result.GetResult<Prisma.$perspectiva_bscPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Perspectiva_bsc that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {perspectiva_bscFindFirstArgs} args - Arguments to find a Perspectiva_bsc
     * @example
     * // Get one Perspectiva_bsc
     * const perspectiva_bsc = await prisma.perspectiva_bsc.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends perspectiva_bscFindFirstArgs>(args?: Prisma.SelectSubset<T, perspectiva_bscFindFirstArgs<ExtArgs>>): Prisma.Prisma__perspectiva_bscClient<runtime.Types.Result.GetResult<Prisma.$perspectiva_bscPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Perspectiva_bsc that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {perspectiva_bscFindFirstOrThrowArgs} args - Arguments to find a Perspectiva_bsc
     * @example
     * // Get one Perspectiva_bsc
     * const perspectiva_bsc = await prisma.perspectiva_bsc.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends perspectiva_bscFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, perspectiva_bscFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__perspectiva_bscClient<runtime.Types.Result.GetResult<Prisma.$perspectiva_bscPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more Perspectiva_bscs that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {perspectiva_bscFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Perspectiva_bscs
     * const perspectiva_bscs = await prisma.perspectiva_bsc.findMany()
     *
     * // Get first 10 Perspectiva_bscs
     * const perspectiva_bscs = await prisma.perspectiva_bsc.findMany({ take: 10 })
     *
     * // Only select the `id_perspectiva`
     * const perspectiva_bscWithId_perspectivaOnly = await prisma.perspectiva_bsc.findMany({ select: { id_perspectiva: true } })
     *
     */
    findMany<T extends perspectiva_bscFindManyArgs>(args?: Prisma.SelectSubset<T, perspectiva_bscFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$perspectiva_bscPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a Perspectiva_bsc.
     * @param {perspectiva_bscCreateArgs} args - Arguments to create a Perspectiva_bsc.
     * @example
     * // Create one Perspectiva_bsc
     * const Perspectiva_bsc = await prisma.perspectiva_bsc.create({
     *   data: {
     *     // ... data to create a Perspectiva_bsc
     *   }
     * })
     *
     */
    create<T extends perspectiva_bscCreateArgs>(args: Prisma.SelectSubset<T, perspectiva_bscCreateArgs<ExtArgs>>): Prisma.Prisma__perspectiva_bscClient<runtime.Types.Result.GetResult<Prisma.$perspectiva_bscPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many Perspectiva_bscs.
     * @param {perspectiva_bscCreateManyArgs} args - Arguments to create many Perspectiva_bscs.
     * @example
     * // Create many Perspectiva_bscs
     * const perspectiva_bsc = await prisma.perspectiva_bsc.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends perspectiva_bscCreateManyArgs>(args?: Prisma.SelectSubset<T, perspectiva_bscCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create many Perspectiva_bscs and returns the data saved in the database.
     * @param {perspectiva_bscCreateManyAndReturnArgs} args - Arguments to create many Perspectiva_bscs.
     * @example
     * // Create many Perspectiva_bscs
     * const perspectiva_bsc = await prisma.perspectiva_bsc.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many Perspectiva_bscs and only return the `id_perspectiva`
     * const perspectiva_bscWithId_perspectivaOnly = await prisma.perspectiva_bsc.createManyAndReturn({
     *   select: { id_perspectiva: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends perspectiva_bscCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, perspectiva_bscCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$perspectiva_bscPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    /**
     * Delete a Perspectiva_bsc.
     * @param {perspectiva_bscDeleteArgs} args - Arguments to delete one Perspectiva_bsc.
     * @example
     * // Delete one Perspectiva_bsc
     * const Perspectiva_bsc = await prisma.perspectiva_bsc.delete({
     *   where: {
     *     // ... filter to delete one Perspectiva_bsc
     *   }
     * })
     *
     */
    delete<T extends perspectiva_bscDeleteArgs>(args: Prisma.SelectSubset<T, perspectiva_bscDeleteArgs<ExtArgs>>): Prisma.Prisma__perspectiva_bscClient<runtime.Types.Result.GetResult<Prisma.$perspectiva_bscPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one Perspectiva_bsc.
     * @param {perspectiva_bscUpdateArgs} args - Arguments to update one Perspectiva_bsc.
     * @example
     * // Update one Perspectiva_bsc
     * const perspectiva_bsc = await prisma.perspectiva_bsc.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends perspectiva_bscUpdateArgs>(args: Prisma.SelectSubset<T, perspectiva_bscUpdateArgs<ExtArgs>>): Prisma.Prisma__perspectiva_bscClient<runtime.Types.Result.GetResult<Prisma.$perspectiva_bscPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more Perspectiva_bscs.
     * @param {perspectiva_bscDeleteManyArgs} args - Arguments to filter Perspectiva_bscs to delete.
     * @example
     * // Delete a few Perspectiva_bscs
     * const { count } = await prisma.perspectiva_bsc.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends perspectiva_bscDeleteManyArgs>(args?: Prisma.SelectSubset<T, perspectiva_bscDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Perspectiva_bscs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {perspectiva_bscUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Perspectiva_bscs
     * const perspectiva_bsc = await prisma.perspectiva_bsc.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends perspectiva_bscUpdateManyArgs>(args: Prisma.SelectSubset<T, perspectiva_bscUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Perspectiva_bscs and returns the data updated in the database.
     * @param {perspectiva_bscUpdateManyAndReturnArgs} args - Arguments to update many Perspectiva_bscs.
     * @example
     * // Update many Perspectiva_bscs
     * const perspectiva_bsc = await prisma.perspectiva_bsc.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more Perspectiva_bscs and only return the `id_perspectiva`
     * const perspectiva_bscWithId_perspectivaOnly = await prisma.perspectiva_bsc.updateManyAndReturn({
     *   select: { id_perspectiva: true },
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
    updateManyAndReturn<T extends perspectiva_bscUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, perspectiva_bscUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$perspectiva_bscPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    /**
     * Create or update one Perspectiva_bsc.
     * @param {perspectiva_bscUpsertArgs} args - Arguments to update or create a Perspectiva_bsc.
     * @example
     * // Update or create a Perspectiva_bsc
     * const perspectiva_bsc = await prisma.perspectiva_bsc.upsert({
     *   create: {
     *     // ... data to create a Perspectiva_bsc
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Perspectiva_bsc we want to update
     *   }
     * })
     */
    upsert<T extends perspectiva_bscUpsertArgs>(args: Prisma.SelectSubset<T, perspectiva_bscUpsertArgs<ExtArgs>>): Prisma.Prisma__perspectiva_bscClient<runtime.Types.Result.GetResult<Prisma.$perspectiva_bscPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of Perspectiva_bscs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {perspectiva_bscCountArgs} args - Arguments to filter Perspectiva_bscs to count.
     * @example
     * // Count the number of Perspectiva_bscs
     * const count = await prisma.perspectiva_bsc.count({
     *   where: {
     *     // ... the filter for the Perspectiva_bscs we want to count
     *   }
     * })
    **/
    count<T extends perspectiva_bscCountArgs>(args?: Prisma.Subset<T, perspectiva_bscCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], Perspectiva_bscCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a Perspectiva_bsc.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Perspectiva_bscAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends Perspectiva_bscAggregateArgs>(args: Prisma.Subset<T, Perspectiva_bscAggregateArgs>): Prisma.PrismaPromise<GetPerspectiva_bscAggregateType<T>>;
    /**
     * Group by Perspectiva_bsc.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {perspectiva_bscGroupByArgs} args - Group by arguments.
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
    groupBy<T extends perspectiva_bscGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: perspectiva_bscGroupByArgs['orderBy'];
    } : {
        orderBy?: perspectiva_bscGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, perspectiva_bscGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPerspectiva_bscGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the perspectiva_bsc model
     */
    readonly fields: perspectiva_bscFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for perspectiva_bsc.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__perspectiva_bscClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    indicadores<T extends Prisma.perspectiva_bsc$indicadoresArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.perspectiva_bsc$indicadoresArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$indicadorPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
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
 * Fields of the perspectiva_bsc model
 */
export interface perspectiva_bscFieldRefs {
    readonly id_perspectiva: Prisma.FieldRef<"perspectiva_bsc", 'Int'>;
    readonly nombre_perspectiva: Prisma.FieldRef<"perspectiva_bsc", 'String'>;
    readonly descripcion: Prisma.FieldRef<"perspectiva_bsc", 'String'>;
}
/**
 * perspectiva_bsc findUnique
 */
export type perspectiva_bscFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the perspectiva_bsc
     */
    select?: Prisma.perspectiva_bscSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the perspectiva_bsc
     */
    omit?: Prisma.perspectiva_bscOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.perspectiva_bscInclude<ExtArgs> | null;
    /**
     * Filter, which perspectiva_bsc to fetch.
     */
    where: Prisma.perspectiva_bscWhereUniqueInput;
};
/**
 * perspectiva_bsc findUniqueOrThrow
 */
export type perspectiva_bscFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the perspectiva_bsc
     */
    select?: Prisma.perspectiva_bscSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the perspectiva_bsc
     */
    omit?: Prisma.perspectiva_bscOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.perspectiva_bscInclude<ExtArgs> | null;
    /**
     * Filter, which perspectiva_bsc to fetch.
     */
    where: Prisma.perspectiva_bscWhereUniqueInput;
};
/**
 * perspectiva_bsc findFirst
 */
export type perspectiva_bscFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the perspectiva_bsc
     */
    select?: Prisma.perspectiva_bscSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the perspectiva_bsc
     */
    omit?: Prisma.perspectiva_bscOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.perspectiva_bscInclude<ExtArgs> | null;
    /**
     * Filter, which perspectiva_bsc to fetch.
     */
    where?: Prisma.perspectiva_bscWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of perspectiva_bscs to fetch.
     */
    orderBy?: Prisma.perspectiva_bscOrderByWithRelationInput | Prisma.perspectiva_bscOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for perspectiva_bscs.
     */
    cursor?: Prisma.perspectiva_bscWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` perspectiva_bscs from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` perspectiva_bscs.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of perspectiva_bscs.
     */
    distinct?: Prisma.Perspectiva_bscScalarFieldEnum | Prisma.Perspectiva_bscScalarFieldEnum[];
};
/**
 * perspectiva_bsc findFirstOrThrow
 */
export type perspectiva_bscFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the perspectiva_bsc
     */
    select?: Prisma.perspectiva_bscSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the perspectiva_bsc
     */
    omit?: Prisma.perspectiva_bscOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.perspectiva_bscInclude<ExtArgs> | null;
    /**
     * Filter, which perspectiva_bsc to fetch.
     */
    where?: Prisma.perspectiva_bscWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of perspectiva_bscs to fetch.
     */
    orderBy?: Prisma.perspectiva_bscOrderByWithRelationInput | Prisma.perspectiva_bscOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for perspectiva_bscs.
     */
    cursor?: Prisma.perspectiva_bscWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` perspectiva_bscs from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` perspectiva_bscs.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of perspectiva_bscs.
     */
    distinct?: Prisma.Perspectiva_bscScalarFieldEnum | Prisma.Perspectiva_bscScalarFieldEnum[];
};
/**
 * perspectiva_bsc findMany
 */
export type perspectiva_bscFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the perspectiva_bsc
     */
    select?: Prisma.perspectiva_bscSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the perspectiva_bsc
     */
    omit?: Prisma.perspectiva_bscOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.perspectiva_bscInclude<ExtArgs> | null;
    /**
     * Filter, which perspectiva_bscs to fetch.
     */
    where?: Prisma.perspectiva_bscWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of perspectiva_bscs to fetch.
     */
    orderBy?: Prisma.perspectiva_bscOrderByWithRelationInput | Prisma.perspectiva_bscOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing perspectiva_bscs.
     */
    cursor?: Prisma.perspectiva_bscWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` perspectiva_bscs from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` perspectiva_bscs.
     */
    skip?: number;
    distinct?: Prisma.Perspectiva_bscScalarFieldEnum | Prisma.Perspectiva_bscScalarFieldEnum[];
};
/**
 * perspectiva_bsc create
 */
export type perspectiva_bscCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the perspectiva_bsc
     */
    select?: Prisma.perspectiva_bscSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the perspectiva_bsc
     */
    omit?: Prisma.perspectiva_bscOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.perspectiva_bscInclude<ExtArgs> | null;
    /**
     * The data needed to create a perspectiva_bsc.
     */
    data?: Prisma.XOR<Prisma.perspectiva_bscCreateInput, Prisma.perspectiva_bscUncheckedCreateInput>;
};
/**
 * perspectiva_bsc createMany
 */
export type perspectiva_bscCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many perspectiva_bscs.
     */
    data: Prisma.perspectiva_bscCreateManyInput | Prisma.perspectiva_bscCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * perspectiva_bsc createManyAndReturn
 */
export type perspectiva_bscCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the perspectiva_bsc
     */
    select?: Prisma.perspectiva_bscSelectCreateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the perspectiva_bsc
     */
    omit?: Prisma.perspectiva_bscOmit<ExtArgs> | null;
    /**
     * The data used to create many perspectiva_bscs.
     */
    data: Prisma.perspectiva_bscCreateManyInput | Prisma.perspectiva_bscCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * perspectiva_bsc update
 */
export type perspectiva_bscUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the perspectiva_bsc
     */
    select?: Prisma.perspectiva_bscSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the perspectiva_bsc
     */
    omit?: Prisma.perspectiva_bscOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.perspectiva_bscInclude<ExtArgs> | null;
    /**
     * The data needed to update a perspectiva_bsc.
     */
    data: Prisma.XOR<Prisma.perspectiva_bscUpdateInput, Prisma.perspectiva_bscUncheckedUpdateInput>;
    /**
     * Choose, which perspectiva_bsc to update.
     */
    where: Prisma.perspectiva_bscWhereUniqueInput;
};
/**
 * perspectiva_bsc updateMany
 */
export type perspectiva_bscUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update perspectiva_bscs.
     */
    data: Prisma.XOR<Prisma.perspectiva_bscUpdateManyMutationInput, Prisma.perspectiva_bscUncheckedUpdateManyInput>;
    /**
     * Filter which perspectiva_bscs to update
     */
    where?: Prisma.perspectiva_bscWhereInput;
    /**
     * Limit how many perspectiva_bscs to update.
     */
    limit?: number;
};
/**
 * perspectiva_bsc updateManyAndReturn
 */
export type perspectiva_bscUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the perspectiva_bsc
     */
    select?: Prisma.perspectiva_bscSelectUpdateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the perspectiva_bsc
     */
    omit?: Prisma.perspectiva_bscOmit<ExtArgs> | null;
    /**
     * The data used to update perspectiva_bscs.
     */
    data: Prisma.XOR<Prisma.perspectiva_bscUpdateManyMutationInput, Prisma.perspectiva_bscUncheckedUpdateManyInput>;
    /**
     * Filter which perspectiva_bscs to update
     */
    where?: Prisma.perspectiva_bscWhereInput;
    /**
     * Limit how many perspectiva_bscs to update.
     */
    limit?: number;
};
/**
 * perspectiva_bsc upsert
 */
export type perspectiva_bscUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the perspectiva_bsc
     */
    select?: Prisma.perspectiva_bscSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the perspectiva_bsc
     */
    omit?: Prisma.perspectiva_bscOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.perspectiva_bscInclude<ExtArgs> | null;
    /**
     * The filter to search for the perspectiva_bsc to update in case it exists.
     */
    where: Prisma.perspectiva_bscWhereUniqueInput;
    /**
     * In case the perspectiva_bsc found by the `where` argument doesn't exist, create a new perspectiva_bsc with this data.
     */
    create: Prisma.XOR<Prisma.perspectiva_bscCreateInput, Prisma.perspectiva_bscUncheckedCreateInput>;
    /**
     * In case the perspectiva_bsc was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.perspectiva_bscUpdateInput, Prisma.perspectiva_bscUncheckedUpdateInput>;
};
/**
 * perspectiva_bsc delete
 */
export type perspectiva_bscDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the perspectiva_bsc
     */
    select?: Prisma.perspectiva_bscSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the perspectiva_bsc
     */
    omit?: Prisma.perspectiva_bscOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.perspectiva_bscInclude<ExtArgs> | null;
    /**
     * Filter which perspectiva_bsc to delete.
     */
    where: Prisma.perspectiva_bscWhereUniqueInput;
};
/**
 * perspectiva_bsc deleteMany
 */
export type perspectiva_bscDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which perspectiva_bscs to delete
     */
    where?: Prisma.perspectiva_bscWhereInput;
    /**
     * Limit how many perspectiva_bscs to delete.
     */
    limit?: number;
};
/**
 * perspectiva_bsc.indicadores
 */
export type perspectiva_bsc$indicadoresArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * perspectiva_bsc without action
 */
export type perspectiva_bscDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the perspectiva_bsc
     */
    select?: Prisma.perspectiva_bscSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the perspectiva_bsc
     */
    omit?: Prisma.perspectiva_bscOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.perspectiva_bscInclude<ExtArgs> | null;
};
export {};
//# sourceMappingURL=perspectiva_bsc.d.ts.map