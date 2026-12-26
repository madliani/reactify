export type DeepReadonly<O> = {
    readonly [Property in keyof O]: DeepReadonly<O[Property]>
}
