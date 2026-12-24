export type ReadonlyObject<O> = {
    readonly [Property in keyof O]: ReadonlyObject<O[Property]>
}
