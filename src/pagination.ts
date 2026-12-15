export interface PageSpec {
  /** Campo con la lista de la página (`data` o `items`). */
  itemsKey: string;
  /** Campo con la siguiente posición (`next_cursor` o `next_offset`). */
  nextKey: string;
  /** Parámetro que recibe esa posición (`cursor` u `offset`). */
  param: string;
}

/**
 * Resultado de un listado. Con `await` obtienes la primera página tal cual la devuelve la API;
 * con `for await` recorres los elementos de todas las páginas, pidiendo la siguiente cuando hace falta.
 *
 * ```ts
 * const page = await nexional.listContacts({ limit: 50 });
 * for await (const contact of nexional.listContacts({ tag: "vip" })) { ... }
 * ```
 */
export class PagePromise<P, I> implements PromiseLike<P>, AsyncIterable<I> {
  private first: Promise<P> | undefined;

  constructor(
    private readonly fetchPage: (query: Record<string, unknown>) => Promise<P>,
    private readonly query: Record<string, unknown>,
    private readonly spec: PageSpec,
  ) {}

  private firstPage(): Promise<P> {
    this.first ??= this.fetchPage(this.query);
    return this.first;
  }

  then<R1 = P, R2 = never>(
    onfulfilled?: ((value: P) => R1 | PromiseLike<R1>) | null,
    onrejected?: ((reason: unknown) => R2 | PromiseLike<R2>) | null,
  ): Promise<R1 | R2> {
    return this.firstPage().then(onfulfilled, onrejected);
  }

  catch<R = never>(onrejected?: ((reason: unknown) => R | PromiseLike<R>) | null): Promise<P | R> {
    return this.firstPage().catch(onrejected);
  }

  /** Recorre las páginas completas, de la primera a la última. */
  async *pages(): AsyncGenerator<P, void, undefined> {
    let page = await this.firstPage();
    for (;;) {
      yield page;
      const next = (page as Record<string, unknown>)[this.spec.nextKey];
      if (next === null || next === undefined) return;
      page = await this.fetchPage({ ...this.query, [this.spec.param]: next });
    }
  }

  async *[Symbol.asyncIterator](): AsyncGenerator<I, void, undefined> {
    for await (const page of this.pages()) {
      yield* ((page as Record<string, unknown>)[this.spec.itemsKey] as I[]) ?? [];
    }
  }
}
