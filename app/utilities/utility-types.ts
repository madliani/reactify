export type ReadonlyObject<O> = {
    readonly [Property in keyof O]: ReadonlyObject<O[Property]>
}

export type Writable<O> = {
    -readonly [Property in keyof O]: O[Property]
}

export type WritableObject<O> = {
    -readonly [Property in keyof O]: ReadonlyObject<O[Property]>
}
