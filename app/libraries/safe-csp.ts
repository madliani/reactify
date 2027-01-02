import { Maybe } from "true-myth"

export default class SafeLS<T> {
    public readonly key: string

    public constructor(key: string) {
        this.key = key
    }

    public set(value: T): void {
        const item = typeof value === "string" ? value : JSON.stringify(value)

        localStorage.setItem(this.key, item)
    }

    public get(): Maybe<string> {
        const itemOrNull = localStorage.getItem(this.key)

        return Maybe.of(itemOrNull)
    }
}
