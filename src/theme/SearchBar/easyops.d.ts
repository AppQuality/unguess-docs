// Minimal types for the @easyops-cn/docusaurus-search-local client modules reused by our SearchBar
// (the package ships no declarations for them).
declare module '@easyops-cn/docusaurus-search-local/dist/client/client/theme/searchByWorker' {
  type Doc = {i: number; t: string; u: string; h?: string; p?: number; s?: string; b?: string[]};
  type Metadata = Record<string, Record<string, {position: [number, number][]}>>;
  export type SearchResult = {
    document: Doc;
    /** 0 title, 1 heading, 2 description, 3 keywords, 4 content */
    type: number;
    page: Doc | false | undefined;
    metadata: Metadata;
    tokens: string[];
  };
  export function fetchIndexesByWorker(baseUrl: string, searchContext: string): Promise<void>;
  export function searchByWorker(
    baseUrl: string,
    searchContext: string,
    input: string,
    limit: number,
  ): Promise<SearchResult[]>;
}

declare module '@easyops-cn/docusaurus-search-local/dist/client/client/utils/highlight' {
  /** Returns escaped HTML with <mark> around the tokens. */
  export function highlight(content: string, tokens: string[]): string;
}

declare module '@easyops-cn/docusaurus-search-local/dist/client/client/utils/highlightStemmed' {
  /** Returns escaped HTML, cut around the first match, with <mark> around matches. */
  export function highlightStemmed(
    content: string,
    positions: [number, number][],
    tokens: string[],
    maxLength?: number,
  ): string;
}

declare module '@easyops-cn/docusaurus-search-local/dist/client/client/utils/getStemmedPositions' {
  export function getStemmedPositions(
    metadata: Record<string, Record<string, {position: [number, number][]}>>,
    field: string,
  ): [number, number][];
}

declare module '@easyops-cn/docusaurus-search-local/dist/client/client/utils/platform' {
  export function isMacPlatform(): boolean;
}

declare module '@easyops-cn/docusaurus-search-local/dist/client/client/utils/proxiedGenerated' {
  export const Mark:
    | (new (root: Element) => {unmark(): void; mark(keywords: string[], options?: object): void})
    | null;
}

declare module '@easyops-cn/docusaurus-search-local/dist/client/client/utils/proxiedGeneratedConstants' {
  /** e.g. "search-index{dir}.json?_=hash" */
  export const searchIndexUrl: string;
}
