import type * as runtime from "@prisma/client/runtime/library";
import type * as Prisma from "../internal/prismaNamespace.js";
/**
 * Model impedimento
 *
 */
export type impedimentoModel = runtime.Types.Result.DefaultSelection<Prisma.$impedimentoPayload>;
export type AggregateImpedimento = {
    _count: ImpedimentoCountAggregateOutputType | null;
    _avg: ImpedimentoAvgAggregateOutputType | null;
    _sum: ImpedimentoSumAggregateOutputType | null;
    _min: ImpedimentoMinAggregateOutputType | null;
    _max: ImpedimentoMaxAggregateOutputType | null;
};
export type ImpedimentoAvgAggregateOutputType = {
    id_impedimento: number | null;
    plazo_subsanacion_horas: number | null;
};
export type ImpedimentoSumAggregateOutputType = {
    id_impedimento: number | null;
    plazo_subsanacion_horas: number | null;
};
export type ImpedimentoMinAggregateOutputType = {
    id_impedimento: number | null;
    codigo_impedimento: string | null;
    descripcion: string | null;
    tipo_impedimento: string | null;
    area_responsable: string | null;
    plazo_subsanacion_horas: number | null;
    afecta_indicador: boolean | null;
};
export type ImpedimentoMaxAggregateOutputType = {
    id_impedimento: number | null;
    codigo_impedimento: string | null;
    descripcion: string | null;
    tipo_impedimento: string | null;
    area_responsable: string | null;
    plazo_subsanacion_horas: number | null;
    afecta_indicador: boolean | null;
};
export type ImpedimentoCountAggregateOutputType = {
    id_impedimento: number;
    codigo_impedimento: number;
    descripcion: number;
    tipo_impedimento: number;
    area_responsable: number;
    plazo_subsanacion_horas: number;
    afecta_indicador: number;
    _all: number;
};
export type ImpedimentoAvgAggregateInputType = {
    id_impedimento?: true;
    plazo_subsanacion_horas?: true;
};
export type ImpedimentoSumAggregateInputType = {
    id_impedimento?: true;
    plazo_subsanacion_horas?: true;
};
export type ImpedimentoMinAggregateInputType = {
    id_impedimento?: true;
    codigo_impedimento?: true;
    descripcion?: true;
    tipo_impedimento?: true;
    area_responsable?: true;
    plazo_subsanacion_horas?: true;
    afecta_indicador?: true;
};
export type ImpedimentoMaxAggregateInputType = {
    id_impedimento?: true;
    codigo_impedimento?: true;
    descripcion?: true;
    tipo_impedimento?: true;
    area_responsable?: true;
    plazo_subsanacion_horas?: true;
    afecta_indicador?: true;
};
export type ImpedimentoCountAggregateInputType = {
    id_impedimento?: true;
    codigo_impedimento?: true;
    descripcion?: true;
    tipo_impedimento?: true;
    area_responsable?: true;
    plazo_subsanacion_horas?: true;
    afecta_indicador?: true;
    _all?: true;
};
export type ImpedimentoAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which impedimento to aggregate.
     */
    where?: Prisma.impedimentoWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of impedimentos to fetch.
     */
    orderBy?: Prisma.impedimentoOrderByWithRelationInput | Prisma.impedimentoOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.impedimentoWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` impedimentos from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` impedimentos.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned impedimentos
    **/
    _count?: true | ImpedimentoCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
    **/
    _avg?: ImpedimentoAvgAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
    **/
    _sum?: ImpedimentoSumAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: ImpedimentoMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: ImpedimentoMaxAggregateInputType;
};
export type GetImpedimentoAggregateType<T extends ImpedimentoAggregateArgs> = {
    [P in keyof T & keyof AggregateImpedimento]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateImpedimento[P]> : Prisma.GetScalarType<T[P], AggregateImpedimento[P]>;
};
export type impedimentoGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.impedimentoWhereInput;
    orderBy?: Prisma.impedimentoOrderByWithAggregationInput | Prisma.impedimentoOrderByWithAggregationInput[];
    by: Prisma.ImpedimentoScalarFieldEnum[] | Prisma.ImpedimentoScalarFieldEnum;
    having?: Prisma.impedimentoScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: ImpedimentoCountAggregateInputType | true;
    _avg?: ImpedimentoAvgAggregateInputType;
    _sum?: ImpedimentoSumAggregateInputType;
    _min?: ImpedimentoMinAggregateInputType;
    _max?: ImpedimentoMaxAggregateInputType;
};
export type ImpedimentoGroupByOutputType = {
    id_impedimento: number;
    codigo_impedimento: string | null;
    descripcion: string | null;
    tipo_impedimento: string | null;
    area_responsable: string | null;
    plazo_subsanacion_horas: number | null;
    afecta_indicador: boolean | null;
    _count: ImpedimentoCountAggregateOutputType | null;
    _avg: ImpedimentoAvgAggregateOutputType | null;
    _sum: ImpedimentoSumAggregateOutputType | null;
    _min: ImpedimentoMinAggregateOutputType | null;
    _max: ImpedimentoMaxAggregateOutputType | null;
};
type GetImpedimentoGroupByPayload<T extends impedimentoGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<ImpedimentoGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof ImpedimentoGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], ImpedimentoGroupByOutputType[P]> : Prisma.GetScalarType<T[P], ImpedimentoGroupByOutputType[P]>;
}>>;
export type impedimentoWhereInput = {
    AND?: Prisma.impedimentoWhereInput | Prisma.impedimentoWhereInput[];
    OR?: Prisma.impedimentoWhereInput[];
    NOT?: Prisma.impedimentoWhereInput | Prisma.impedimentoWhereInput[];
    id_impedimento?: Prisma.IntFilter<"impedimento"> | number;
    codigo_impedimento?: Prisma.StringNullableFilter<"impedimento"> | string | null;
    descripcion?: Prisma.StringNullableFilter<"impedimento"> | string | null;
    tipo_impedimento?: Prisma.StringNullableFilter<"impedimento"> | string | null;
    area_responsable?: Prisma.StringNullableFilter<"impedimento"> | string | null;
    plazo_subsanacion_horas?: Prisma.IntNullableFilter<"impedimento"> | number | null;
    afecta_indicador?: Prisma.BoolNullableFilter<"impedimento"> | boolean | null;
    ejecuciones_impedimento?: Prisma.Ejecucion_impedimentoListRelationFilter;
};
export type impedimentoOrderByWithRelationInput = {
    id_impedimento?: Prisma.SortOrder;
    codigo_impedimento?: Prisma.SortOrderInput | Prisma.SortOrder;
    descripcion?: Prisma.SortOrderInput | Prisma.SortOrder;
    tipo_impedimento?: Prisma.SortOrderInput | Prisma.SortOrder;
    area_responsable?: Prisma.SortOrderInput | Prisma.SortOrder;
    plazo_subsanacion_horas?: Prisma.SortOrderInput | Prisma.SortOrder;
    afecta_indicador?: Prisma.SortOrderInput | Prisma.SortOrder;
    ejecuciones_impedimento?: Prisma.ejecucion_impedimentoOrderByRelationAggregateInput;
};
export type impedimentoWhereUniqueInput = Prisma.AtLeast<{
    id_impedimento?: number;
    AND?: Prisma.impedimentoWhereInput | Prisma.impedimentoWhereInput[];
    OR?: Prisma.impedimentoWhereInput[];
    NOT?: Prisma.impedimentoWhereInput | Prisma.impedimentoWhereInput[];
    codigo_impedimento?: Prisma.StringNullableFilter<"impedimento"> | string | null;
    descripcion?: Prisma.StringNullableFilter<"impedimento"> | string | null;
    tipo_impedimento?: Prisma.StringNullableFilter<"impedimento"> | string | null;
    area_responsable?: Prisma.StringNullableFilter<"impedimento"> | string | null;
    plazo_subsanacion_horas?: Prisma.IntNullableFilter<"impedimento"> | number | null;
    afecta_indicador?: Prisma.BoolNullableFilter<"impedimento"> | boolean | null;
    ejecuciones_impedimento?: Prisma.Ejecucion_impedimentoListRelationFilter;
}, "id_impedimento">;
export type impedimentoOrderByWithAggregationInput = {
    id_impedimento?: Prisma.SortOrder;
    codigo_impedimento?: Prisma.SortOrderInput | Prisma.SortOrder;
    descripcion?: Prisma.SortOrderInput | Prisma.SortOrder;
    tipo_impedimento?: Prisma.SortOrderInput | Prisma.SortOrder;
    area_responsable?: Prisma.SortOrderInput | Prisma.SortOrder;
    plazo_subsanacion_horas?: Prisma.SortOrderInput | Prisma.SortOrder;
    afecta_indicador?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.impedimentoCountOrderByAggregateInput;
    _avg?: Prisma.impedimentoAvgOrderByAggregateInput;
    _max?: Prisma.impedimentoMaxOrderByAggregateInput;
    _min?: Prisma.impedimentoMinOrderByAggregateInput;
    _sum?: Prisma.impedimentoSumOrderByAggregateInput;
};
export type impedimentoScalarWhereWithAggregatesInput = {
    AND?: Prisma.impedimentoScalarWhereWithAggregatesInput | Prisma.impedimentoScalarWhereWithAggregatesInput[];
    OR?: Prisma.impedimentoScalarWhereWithAggregatesInput[];
    NOT?: Prisma.impedimentoScalarWhereWithAggregatesInput | Prisma.impedimentoScalarWhereWithAggregatesInput[];
    id_impedimento?: Prisma.IntWithAggregatesFilter<"impedimento"> | number;
    codigo_impedimento?: Prisma.StringNullableWithAggregatesFilter<"impedimento"> | string | null;
    descripcion?: Prisma.StringNullableWithAggregatesFilter<"impedimento"> | string | null;
    tipo_impedimento?: Prisma.StringNullableWithAggregatesFilter<"impedimento"> | string | null;
    area_responsable?: Prisma.StringNullableWithAggregatesFilter<"impedimento"> | string | null;
    plazo_subsanacion_horas?: Prisma.IntNullableWithAggregatesFilter<"impedimento"> | number | null;
    afecta_indicador?: Prisma.BoolNullableWithAggregatesFilter<"impedimento"> | boolean | null;
};
export type impedimentoCreateInput = {
    codigo_impedimento?: string | null;
    descripcion?: string | null;
    tipo_impedimento?: string | null;
    area_responsable?: string | null;
    plazo_subsanacion_horas?: number | null;
    afecta_indicador?: boolean | null;
    ejecuciones_impedimento?: Prisma.ejecucion_impedimentoCreateNestedManyWithoutImpedimentoInput;
};
export type impedimentoUncheckedCreateInput = {
    id_impedimento?: number;
    codigo_impedimento?: string | null;
    descripcion?: string | null;
    tipo_impedimento?: string | null;
    area_responsable?: string | null;
    plazo_subsanacion_horas?: number | null;
    afecta_indicador?: boolean | null;
    ejecuciones_impedimento?: Prisma.ejecucion_impedimentoUncheckedCreateNestedManyWithoutImpedimentoInput;
};
export type impedimentoUpdateInput = {
    codigo_impedimento?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    descripcion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    tipo_impedimento?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    area_responsable?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    plazo_subsanacion_horas?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    afecta_indicador?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    ejecuciones_impedimento?: Prisma.ejecucion_impedimentoUpdateManyWithoutImpedimentoNestedInput;
};
export type impedimentoUncheckedUpdateInput = {
    id_impedimento?: Prisma.IntFieldUpdateOperationsInput | number;
    codigo_impedimento?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    descripcion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    tipo_impedimento?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    area_responsable?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    plazo_subsanacion_horas?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    afecta_indicador?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
    ejecuciones_impedimento?: Prisma.ejecucion_impedimentoUncheckedUpdateManyWithoutImpedimentoNestedInput;
};
export type impedimentoCreateManyInput = {
    id_impedimento?: number;
    codigo_impedimento?: string | null;
    descripcion?: string | null;
    tipo_impedimento?: string | null;
    area_responsable?: string | null;
    plazo_subsanacion_horas?: number | null;
    afecta_indicador?: boolean | null;
};
export type impedimentoUpdateManyMutationInput = {
    codigo_impedimento?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    descripcion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    tipo_impedimento?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    area_responsable?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    plazo_subsanacion_horas?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    afecta_indicador?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
};
export type impedimentoUncheckedUpdateManyInput = {
    id_impedimento?: Prisma.IntFieldUpdateOperationsInput | number;
    codigo_impedimento?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    descripcion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    tipo_impedimento?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    area_responsable?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    plazo_subsanacion_horas?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    afecta_indicador?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
};
export type impedimentoCountOrderByAggregateInput = {
    id_impedimento?: Prisma.SortOrder;
    codigo_impedimento?: Prisma.SortOrder;
    descripcion?: Prisma.SortOrder;
    tipo_impedimento?: Prisma.SortOrder;
    area_responsable?: Prisma.SortOrder;
    plazo_subsanacion_horas?: Prisma.SortOrder;
    afecta_indicador?: Prisma.SortOrder;
};
export type impedimentoAvgOrderByAggregateInput = {
    id_impedimento?: Prisma.SortOrder;
    plazo_subsanacion_horas?: Prisma.SortOrder;
};
export type impedimentoMaxOrderByAggregateInput = {
    id_impedimento?: Prisma.SortOrder;
    codigo_impedimento?: Prisma.SortOrder;
    descripcion?: Prisma.SortOrder;
    tipo_impedimento?: Prisma.SortOrder;
    area_responsable?: Prisma.SortOrder;
    plazo_subsanacion_horas?: Prisma.SortOrder;
    afecta_indicador?: Prisma.SortOrder;
};
export type impedimentoMinOrderByAggregateInput = {
    id_impedimento?: Prisma.SortOrder;
    codigo_impedimento?: Prisma.SortOrder;
    descripcion?: Prisma.SortOrder;
    tipo_impedimento?: Prisma.SortOrder;
    area_responsable?: Prisma.SortOrder;
    plazo_subsanacion_horas?: Prisma.SortOrder;
    afecta_indicador?: Prisma.SortOrder;
};
export type impedimentoSumOrderByAggregateInput = {
    id_impedimento?: Prisma.SortOrder;
    plazo_subsanacion_horas?: Prisma.SortOrder;
};
export type ImpedimentoNullableScalarRelationFilter = {
    is?: Prisma.impedimentoWhereInput | null;
    isNot?: Prisma.impedimentoWhereInput | null;
};
export type impedimentoCreateNestedOneWithoutEjecuciones_impedimentoInput = {
    create?: Prisma.XOR<Prisma.impedimentoCreateWithoutEjecuciones_impedimentoInput, Prisma.impedimentoUncheckedCreateWithoutEjecuciones_impedimentoInput>;
    connectOrCreate?: Prisma.impedimentoCreateOrConnectWithoutEjecuciones_impedimentoInput;
    connect?: Prisma.impedimentoWhereUniqueInput;
};
export type impedimentoUpdateOneWithoutEjecuciones_impedimentoNestedInput = {
    create?: Prisma.XOR<Prisma.impedimentoCreateWithoutEjecuciones_impedimentoInput, Prisma.impedimentoUncheckedCreateWithoutEjecuciones_impedimentoInput>;
    connectOrCreate?: Prisma.impedimentoCreateOrConnectWithoutEjecuciones_impedimentoInput;
    upsert?: Prisma.impedimentoUpsertWithoutEjecuciones_impedimentoInput;
    disconnect?: Prisma.impedimentoWhereInput | boolean;
    delete?: Prisma.impedimentoWhereInput | boolean;
    connect?: Prisma.impedimentoWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.impedimentoUpdateToOneWithWhereWithoutEjecuciones_impedimentoInput, Prisma.impedimentoUpdateWithoutEjecuciones_impedimentoInput>, Prisma.impedimentoUncheckedUpdateWithoutEjecuciones_impedimentoInput>;
};
export type impedimentoCreateWithoutEjecuciones_impedimentoInput = {
    codigo_impedimento?: string | null;
    descripcion?: string | null;
    tipo_impedimento?: string | null;
    area_responsable?: string | null;
    plazo_subsanacion_horas?: number | null;
    afecta_indicador?: boolean | null;
};
export type impedimentoUncheckedCreateWithoutEjecuciones_impedimentoInput = {
    id_impedimento?: number;
    codigo_impedimento?: string | null;
    descripcion?: string | null;
    tipo_impedimento?: string | null;
    area_responsable?: string | null;
    plazo_subsanacion_horas?: number | null;
    afecta_indicador?: boolean | null;
};
export type impedimentoCreateOrConnectWithoutEjecuciones_impedimentoInput = {
    where: Prisma.impedimentoWhereUniqueInput;
    create: Prisma.XOR<Prisma.impedimentoCreateWithoutEjecuciones_impedimentoInput, Prisma.impedimentoUncheckedCreateWithoutEjecuciones_impedimentoInput>;
};
export type impedimentoUpsertWithoutEjecuciones_impedimentoInput = {
    update: Prisma.XOR<Prisma.impedimentoUpdateWithoutEjecuciones_impedimentoInput, Prisma.impedimentoUncheckedUpdateWithoutEjecuciones_impedimentoInput>;
    create: Prisma.XOR<Prisma.impedimentoCreateWithoutEjecuciones_impedimentoInput, Prisma.impedimentoUncheckedCreateWithoutEjecuciones_impedimentoInput>;
    where?: Prisma.impedimentoWhereInput;
};
export type impedimentoUpdateToOneWithWhereWithoutEjecuciones_impedimentoInput = {
    where?: Prisma.impedimentoWhereInput;
    data: Prisma.XOR<Prisma.impedimentoUpdateWithoutEjecuciones_impedimentoInput, Prisma.impedimentoUncheckedUpdateWithoutEjecuciones_impedimentoInput>;
};
export type impedimentoUpdateWithoutEjecuciones_impedimentoInput = {
    codigo_impedimento?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    descripcion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    tipo_impedimento?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    area_responsable?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    plazo_subsanacion_horas?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    afecta_indicador?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
};
export type impedimentoUncheckedUpdateWithoutEjecuciones_impedimentoInput = {
    id_impedimento?: Prisma.IntFieldUpdateOperationsInput | number;
    codigo_impedimento?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    descripcion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    tipo_impedimento?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    area_responsable?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    plazo_subsanacion_horas?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    afecta_indicador?: Prisma.NullableBoolFieldUpdateOperationsInput | boolean | null;
};
/**
 * Count Type ImpedimentoCountOutputType
 */
export type ImpedimentoCountOutputType = {
    ejecuciones_impedimento: number;
};
export type ImpedimentoCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    ejecuciones_impedimento?: boolean | ImpedimentoCountOutputTypeCountEjecuciones_impedimentoArgs;
};
/**
 * ImpedimentoCountOutputType without action
 */
export type ImpedimentoCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ImpedimentoCountOutputType
     */
    select?: Prisma.ImpedimentoCountOutputTypeSelect<ExtArgs> | null;
};
/**
 * ImpedimentoCountOutputType without action
 */
export type ImpedimentoCountOutputTypeCountEjecuciones_impedimentoArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ejecucion_impedimentoWhereInput;
};
export type impedimentoSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id_impedimento?: boolean;
    codigo_impedimento?: boolean;
    descripcion?: boolean;
    tipo_impedimento?: boolean;
    area_responsable?: boolean;
    plazo_subsanacion_horas?: boolean;
    afecta_indicador?: boolean;
    ejecuciones_impedimento?: boolean | Prisma.impedimento$ejecuciones_impedimentoArgs<ExtArgs>;
    _count?: boolean | Prisma.ImpedimentoCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["impedimento"]>;
export type impedimentoSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id_impedimento?: boolean;
    codigo_impedimento?: boolean;
    descripcion?: boolean;
    tipo_impedimento?: boolean;
    area_responsable?: boolean;
    plazo_subsanacion_horas?: boolean;
    afecta_indicador?: boolean;
}, ExtArgs["result"]["impedimento"]>;
export type impedimentoSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id_impedimento?: boolean;
    codigo_impedimento?: boolean;
    descripcion?: boolean;
    tipo_impedimento?: boolean;
    area_responsable?: boolean;
    plazo_subsanacion_horas?: boolean;
    afecta_indicador?: boolean;
}, ExtArgs["result"]["impedimento"]>;
export type impedimentoSelectScalar = {
    id_impedimento?: boolean;
    codigo_impedimento?: boolean;
    descripcion?: boolean;
    tipo_impedimento?: boolean;
    area_responsable?: boolean;
    plazo_subsanacion_horas?: boolean;
    afecta_indicador?: boolean;
};
export type impedimentoOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id_impedimento" | "codigo_impedimento" | "descripcion" | "tipo_impedimento" | "area_responsable" | "plazo_subsanacion_horas" | "afecta_indicador", ExtArgs["result"]["impedimento"]>;
export type impedimentoInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    ejecuciones_impedimento?: boolean | Prisma.impedimento$ejecuciones_impedimentoArgs<ExtArgs>;
    _count?: boolean | Prisma.ImpedimentoCountOutputTypeDefaultArgs<ExtArgs>;
};
export type impedimentoIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type impedimentoIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type $impedimentoPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "impedimento";
    objects: {
        ejecuciones_impedimento: Prisma.$ejecucion_impedimentoPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id_impedimento: number;
        codigo_impedimento: string | null;
        descripcion: string | null;
        tipo_impedimento: string | null;
        area_responsable: string | null;
        plazo_subsanacion_horas: number | null;
        afecta_indicador: boolean | null;
    }, ExtArgs["result"]["impedimento"]>;
    composites: {};
};
export type impedimentoGetPayload<S extends boolean | null | undefined | impedimentoDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$impedimentoPayload, S>;
export type impedimentoCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<impedimentoFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: ImpedimentoCountAggregateInputType | true;
};
export interface impedimentoDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['impedimento'];
        meta: {
            name: 'impedimento';
        };
    };
    /**
     * Find zero or one Impedimento that matches the filter.
     * @param {impedimentoFindUniqueArgs} args - Arguments to find a Impedimento
     * @example
     * // Get one Impedimento
     * const impedimento = await prisma.impedimento.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends impedimentoFindUniqueArgs>(args: Prisma.SelectSubset<T, impedimentoFindUniqueArgs<ExtArgs>>): Prisma.Prisma__impedimentoClient<runtime.Types.Result.GetResult<Prisma.$impedimentoPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one Impedimento that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {impedimentoFindUniqueOrThrowArgs} args - Arguments to find a Impedimento
     * @example
     * // Get one Impedimento
     * const impedimento = await prisma.impedimento.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends impedimentoFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, impedimentoFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__impedimentoClient<runtime.Types.Result.GetResult<Prisma.$impedimentoPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Impedimento that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {impedimentoFindFirstArgs} args - Arguments to find a Impedimento
     * @example
     * // Get one Impedimento
     * const impedimento = await prisma.impedimento.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends impedimentoFindFirstArgs>(args?: Prisma.SelectSubset<T, impedimentoFindFirstArgs<ExtArgs>>): Prisma.Prisma__impedimentoClient<runtime.Types.Result.GetResult<Prisma.$impedimentoPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Impedimento that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {impedimentoFindFirstOrThrowArgs} args - Arguments to find a Impedimento
     * @example
     * // Get one Impedimento
     * const impedimento = await prisma.impedimento.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends impedimentoFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, impedimentoFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__impedimentoClient<runtime.Types.Result.GetResult<Prisma.$impedimentoPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more Impedimentos that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {impedimentoFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Impedimentos
     * const impedimentos = await prisma.impedimento.findMany()
     *
     * // Get first 10 Impedimentos
     * const impedimentos = await prisma.impedimento.findMany({ take: 10 })
     *
     * // Only select the `id_impedimento`
     * const impedimentoWithId_impedimentoOnly = await prisma.impedimento.findMany({ select: { id_impedimento: true } })
     *
     */
    findMany<T extends impedimentoFindManyArgs>(args?: Prisma.SelectSubset<T, impedimentoFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$impedimentoPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a Impedimento.
     * @param {impedimentoCreateArgs} args - Arguments to create a Impedimento.
     * @example
     * // Create one Impedimento
     * const Impedimento = await prisma.impedimento.create({
     *   data: {
     *     // ... data to create a Impedimento
     *   }
     * })
     *
     */
    create<T extends impedimentoCreateArgs>(args: Prisma.SelectSubset<T, impedimentoCreateArgs<ExtArgs>>): Prisma.Prisma__impedimentoClient<runtime.Types.Result.GetResult<Prisma.$impedimentoPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many Impedimentos.
     * @param {impedimentoCreateManyArgs} args - Arguments to create many Impedimentos.
     * @example
     * // Create many Impedimentos
     * const impedimento = await prisma.impedimento.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends impedimentoCreateManyArgs>(args?: Prisma.SelectSubset<T, impedimentoCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create many Impedimentos and returns the data saved in the database.
     * @param {impedimentoCreateManyAndReturnArgs} args - Arguments to create many Impedimentos.
     * @example
     * // Create many Impedimentos
     * const impedimento = await prisma.impedimento.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many Impedimentos and only return the `id_impedimento`
     * const impedimentoWithId_impedimentoOnly = await prisma.impedimento.createManyAndReturn({
     *   select: { id_impedimento: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends impedimentoCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, impedimentoCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$impedimentoPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    /**
     * Delete a Impedimento.
     * @param {impedimentoDeleteArgs} args - Arguments to delete one Impedimento.
     * @example
     * // Delete one Impedimento
     * const Impedimento = await prisma.impedimento.delete({
     *   where: {
     *     // ... filter to delete one Impedimento
     *   }
     * })
     *
     */
    delete<T extends impedimentoDeleteArgs>(args: Prisma.SelectSubset<T, impedimentoDeleteArgs<ExtArgs>>): Prisma.Prisma__impedimentoClient<runtime.Types.Result.GetResult<Prisma.$impedimentoPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one Impedimento.
     * @param {impedimentoUpdateArgs} args - Arguments to update one Impedimento.
     * @example
     * // Update one Impedimento
     * const impedimento = await prisma.impedimento.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends impedimentoUpdateArgs>(args: Prisma.SelectSubset<T, impedimentoUpdateArgs<ExtArgs>>): Prisma.Prisma__impedimentoClient<runtime.Types.Result.GetResult<Prisma.$impedimentoPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more Impedimentos.
     * @param {impedimentoDeleteManyArgs} args - Arguments to filter Impedimentos to delete.
     * @example
     * // Delete a few Impedimentos
     * const { count } = await prisma.impedimento.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends impedimentoDeleteManyArgs>(args?: Prisma.SelectSubset<T, impedimentoDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Impedimentos.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {impedimentoUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Impedimentos
     * const impedimento = await prisma.impedimento.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends impedimentoUpdateManyArgs>(args: Prisma.SelectSubset<T, impedimentoUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Impedimentos and returns the data updated in the database.
     * @param {impedimentoUpdateManyAndReturnArgs} args - Arguments to update many Impedimentos.
     * @example
     * // Update many Impedimentos
     * const impedimento = await prisma.impedimento.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more Impedimentos and only return the `id_impedimento`
     * const impedimentoWithId_impedimentoOnly = await prisma.impedimento.updateManyAndReturn({
     *   select: { id_impedimento: true },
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
    updateManyAndReturn<T extends impedimentoUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, impedimentoUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$impedimentoPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    /**
     * Create or update one Impedimento.
     * @param {impedimentoUpsertArgs} args - Arguments to update or create a Impedimento.
     * @example
     * // Update or create a Impedimento
     * const impedimento = await prisma.impedimento.upsert({
     *   create: {
     *     // ... data to create a Impedimento
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Impedimento we want to update
     *   }
     * })
     */
    upsert<T extends impedimentoUpsertArgs>(args: Prisma.SelectSubset<T, impedimentoUpsertArgs<ExtArgs>>): Prisma.Prisma__impedimentoClient<runtime.Types.Result.GetResult<Prisma.$impedimentoPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of Impedimentos.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {impedimentoCountArgs} args - Arguments to filter Impedimentos to count.
     * @example
     * // Count the number of Impedimentos
     * const count = await prisma.impedimento.count({
     *   where: {
     *     // ... the filter for the Impedimentos we want to count
     *   }
     * })
    **/
    count<T extends impedimentoCountArgs>(args?: Prisma.Subset<T, impedimentoCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], ImpedimentoCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a Impedimento.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ImpedimentoAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends ImpedimentoAggregateArgs>(args: Prisma.Subset<T, ImpedimentoAggregateArgs>): Prisma.PrismaPromise<GetImpedimentoAggregateType<T>>;
    /**
     * Group by Impedimento.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {impedimentoGroupByArgs} args - Group by arguments.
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
    groupBy<T extends impedimentoGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: impedimentoGroupByArgs['orderBy'];
    } : {
        orderBy?: impedimentoGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, impedimentoGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetImpedimentoGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the impedimento model
     */
    readonly fields: impedimentoFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for impedimento.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__impedimentoClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    ejecuciones_impedimento<T extends Prisma.impedimento$ejecuciones_impedimentoArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.impedimento$ejecuciones_impedimentoArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ejecucion_impedimentoPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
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
 * Fields of the impedimento model
 */
export interface impedimentoFieldRefs {
    readonly id_impedimento: Prisma.FieldRef<"impedimento", 'Int'>;
    readonly codigo_impedimento: Prisma.FieldRef<"impedimento", 'String'>;
    readonly descripcion: Prisma.FieldRef<"impedimento", 'String'>;
    readonly tipo_impedimento: Prisma.FieldRef<"impedimento", 'String'>;
    readonly area_responsable: Prisma.FieldRef<"impedimento", 'String'>;
    readonly plazo_subsanacion_horas: Prisma.FieldRef<"impedimento", 'Int'>;
    readonly afecta_indicador: Prisma.FieldRef<"impedimento", 'Boolean'>;
}
/**
 * impedimento findUnique
 */
export type impedimentoFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the impedimento
     */
    select?: Prisma.impedimentoSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the impedimento
     */
    omit?: Prisma.impedimentoOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.impedimentoInclude<ExtArgs> | null;
    /**
     * Filter, which impedimento to fetch.
     */
    where: Prisma.impedimentoWhereUniqueInput;
};
/**
 * impedimento findUniqueOrThrow
 */
export type impedimentoFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the impedimento
     */
    select?: Prisma.impedimentoSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the impedimento
     */
    omit?: Prisma.impedimentoOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.impedimentoInclude<ExtArgs> | null;
    /**
     * Filter, which impedimento to fetch.
     */
    where: Prisma.impedimentoWhereUniqueInput;
};
/**
 * impedimento findFirst
 */
export type impedimentoFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the impedimento
     */
    select?: Prisma.impedimentoSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the impedimento
     */
    omit?: Prisma.impedimentoOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.impedimentoInclude<ExtArgs> | null;
    /**
     * Filter, which impedimento to fetch.
     */
    where?: Prisma.impedimentoWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of impedimentos to fetch.
     */
    orderBy?: Prisma.impedimentoOrderByWithRelationInput | Prisma.impedimentoOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for impedimentos.
     */
    cursor?: Prisma.impedimentoWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` impedimentos from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` impedimentos.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of impedimentos.
     */
    distinct?: Prisma.ImpedimentoScalarFieldEnum | Prisma.ImpedimentoScalarFieldEnum[];
};
/**
 * impedimento findFirstOrThrow
 */
export type impedimentoFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the impedimento
     */
    select?: Prisma.impedimentoSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the impedimento
     */
    omit?: Prisma.impedimentoOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.impedimentoInclude<ExtArgs> | null;
    /**
     * Filter, which impedimento to fetch.
     */
    where?: Prisma.impedimentoWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of impedimentos to fetch.
     */
    orderBy?: Prisma.impedimentoOrderByWithRelationInput | Prisma.impedimentoOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for impedimentos.
     */
    cursor?: Prisma.impedimentoWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` impedimentos from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` impedimentos.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of impedimentos.
     */
    distinct?: Prisma.ImpedimentoScalarFieldEnum | Prisma.ImpedimentoScalarFieldEnum[];
};
/**
 * impedimento findMany
 */
export type impedimentoFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the impedimento
     */
    select?: Prisma.impedimentoSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the impedimento
     */
    omit?: Prisma.impedimentoOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.impedimentoInclude<ExtArgs> | null;
    /**
     * Filter, which impedimentos to fetch.
     */
    where?: Prisma.impedimentoWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of impedimentos to fetch.
     */
    orderBy?: Prisma.impedimentoOrderByWithRelationInput | Prisma.impedimentoOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing impedimentos.
     */
    cursor?: Prisma.impedimentoWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` impedimentos from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` impedimentos.
     */
    skip?: number;
    distinct?: Prisma.ImpedimentoScalarFieldEnum | Prisma.ImpedimentoScalarFieldEnum[];
};
/**
 * impedimento create
 */
export type impedimentoCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the impedimento
     */
    select?: Prisma.impedimentoSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the impedimento
     */
    omit?: Prisma.impedimentoOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.impedimentoInclude<ExtArgs> | null;
    /**
     * The data needed to create a impedimento.
     */
    data?: Prisma.XOR<Prisma.impedimentoCreateInput, Prisma.impedimentoUncheckedCreateInput>;
};
/**
 * impedimento createMany
 */
export type impedimentoCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many impedimentos.
     */
    data: Prisma.impedimentoCreateManyInput | Prisma.impedimentoCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * impedimento createManyAndReturn
 */
export type impedimentoCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the impedimento
     */
    select?: Prisma.impedimentoSelectCreateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the impedimento
     */
    omit?: Prisma.impedimentoOmit<ExtArgs> | null;
    /**
     * The data used to create many impedimentos.
     */
    data: Prisma.impedimentoCreateManyInput | Prisma.impedimentoCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * impedimento update
 */
export type impedimentoUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the impedimento
     */
    select?: Prisma.impedimentoSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the impedimento
     */
    omit?: Prisma.impedimentoOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.impedimentoInclude<ExtArgs> | null;
    /**
     * The data needed to update a impedimento.
     */
    data: Prisma.XOR<Prisma.impedimentoUpdateInput, Prisma.impedimentoUncheckedUpdateInput>;
    /**
     * Choose, which impedimento to update.
     */
    where: Prisma.impedimentoWhereUniqueInput;
};
/**
 * impedimento updateMany
 */
export type impedimentoUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update impedimentos.
     */
    data: Prisma.XOR<Prisma.impedimentoUpdateManyMutationInput, Prisma.impedimentoUncheckedUpdateManyInput>;
    /**
     * Filter which impedimentos to update
     */
    where?: Prisma.impedimentoWhereInput;
    /**
     * Limit how many impedimentos to update.
     */
    limit?: number;
};
/**
 * impedimento updateManyAndReturn
 */
export type impedimentoUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the impedimento
     */
    select?: Prisma.impedimentoSelectUpdateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the impedimento
     */
    omit?: Prisma.impedimentoOmit<ExtArgs> | null;
    /**
     * The data used to update impedimentos.
     */
    data: Prisma.XOR<Prisma.impedimentoUpdateManyMutationInput, Prisma.impedimentoUncheckedUpdateManyInput>;
    /**
     * Filter which impedimentos to update
     */
    where?: Prisma.impedimentoWhereInput;
    /**
     * Limit how many impedimentos to update.
     */
    limit?: number;
};
/**
 * impedimento upsert
 */
export type impedimentoUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the impedimento
     */
    select?: Prisma.impedimentoSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the impedimento
     */
    omit?: Prisma.impedimentoOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.impedimentoInclude<ExtArgs> | null;
    /**
     * The filter to search for the impedimento to update in case it exists.
     */
    where: Prisma.impedimentoWhereUniqueInput;
    /**
     * In case the impedimento found by the `where` argument doesn't exist, create a new impedimento with this data.
     */
    create: Prisma.XOR<Prisma.impedimentoCreateInput, Prisma.impedimentoUncheckedCreateInput>;
    /**
     * In case the impedimento was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.impedimentoUpdateInput, Prisma.impedimentoUncheckedUpdateInput>;
};
/**
 * impedimento delete
 */
export type impedimentoDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the impedimento
     */
    select?: Prisma.impedimentoSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the impedimento
     */
    omit?: Prisma.impedimentoOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.impedimentoInclude<ExtArgs> | null;
    /**
     * Filter which impedimento to delete.
     */
    where: Prisma.impedimentoWhereUniqueInput;
};
/**
 * impedimento deleteMany
 */
export type impedimentoDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which impedimentos to delete
     */
    where?: Prisma.impedimentoWhereInput;
    /**
     * Limit how many impedimentos to delete.
     */
    limit?: number;
};
/**
 * impedimento.ejecuciones_impedimento
 */
export type impedimento$ejecuciones_impedimentoArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ejecucion_impedimento
     */
    select?: Prisma.ejecucion_impedimentoSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ejecucion_impedimento
     */
    omit?: Prisma.ejecucion_impedimentoOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ejecucion_impedimentoInclude<ExtArgs> | null;
    where?: Prisma.ejecucion_impedimentoWhereInput;
    orderBy?: Prisma.ejecucion_impedimentoOrderByWithRelationInput | Prisma.ejecucion_impedimentoOrderByWithRelationInput[];
    cursor?: Prisma.ejecucion_impedimentoWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.Ejecucion_impedimentoScalarFieldEnum | Prisma.Ejecucion_impedimentoScalarFieldEnum[];
};
/**
 * impedimento without action
 */
export type impedimentoDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the impedimento
     */
    select?: Prisma.impedimentoSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the impedimento
     */
    omit?: Prisma.impedimentoOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.impedimentoInclude<ExtArgs> | null;
};
export {};
//# sourceMappingURL=impedimento.d.ts.map