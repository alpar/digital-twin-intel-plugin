/**
 * Minimal ambient declaration for @deepseek-ai/schemastery.
 *
 * The shipped package declares `types` in its manifest but does not publish the
 * `lib/types` directory, so TypeScript cannot resolve it. Only the fluent
 * surface DDI uses is declared here; the runtime behaviour is unchanged.
 */
declare module '@deepseek-ai/schemastery' {
  export interface Schema<T = unknown> {
    default(value: T): Schema<T>
    volatile(): Schema<T>
    description(text: string): Schema<T>
    min(value: number): Schema<number>
    max(value: number): Schema<number>
    pattern(regex: RegExp): Schema<string>
  }

  export interface Schemastery {
    object(shape: Record<string, unknown>): Schema<Record<string, unknown>>
    string(): Schema<string>
    number(): Schema<number>
    boolean(): Schema<boolean>
    array(item: Schema<unknown>): Schema<unknown[]>
    union(values: readonly string[]): Schema<string>
  }

  const z: Schemastery
  export default z
}
