/**
 * Fullscreen search (Ctrl/Cmd+K), replacing the dropdown of @easyops-cn/docusaurus-search-local.
 * Search itself still runs in the plugin's web worker (same index, same fuzzy matching):
 * this file only owns the UI. With no query it lists every indexed article.
 */
import React, {useCallback, useEffect, useMemo, useRef, useState, type ReactNode} from 'react';
import clsx from 'clsx';
import {useHistory, useLocation} from '@docusaurus/router';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {translate} from '@docusaurus/Translate';
import {
  fetchIndexesByWorker,
  searchByWorker,
  type SearchResult,
} from '@easyops-cn/docusaurus-search-local/dist/client/client/theme/searchByWorker';
import {highlightStemmed} from '@easyops-cn/docusaurus-search-local/dist/client/client/utils/highlightStemmed';
import {getStemmedPositions} from '@easyops-cn/docusaurus-search-local/dist/client/client/utils/getStemmedPositions';
import {isMacPlatform} from '@easyops-cn/docusaurus-search-local/dist/client/client/utils/platform';
import {Mark} from '@easyops-cn/docusaurus-search-local/dist/client/client/utils/proxiedGenerated';
import {searchIndexUrl} from '@easyops-cn/docusaurus-search-local/dist/client/client/utils/proxiedGeneratedConstants';
import styles from './styles.module.css';

const LIMIT = 30;
const HIGHLIGHT_PARAM = '_highlight';
const TITLE = 0;
const HEADING = 1;

type Item = {
  key: string;
  url: string;
  /** Article row (true) or a heading / text match inside it (false). */
  isPage: boolean;
  /** Escaped HTML from the plugin's highlighters, or plain text. */
  html: string;
  meta?: string;
  isHeading?: boolean;
};

type Article = {title: string; url: string; section: string; description: string};

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

function withHighlight(url: string, hash: string | undefined, tokens: string[]): string {
  const params = new URLSearchParams();
  if (Mark) tokens.forEach((t) => params.append(HIGHLIGHT_PARAM, t));
  const query = params.toString();
  return `${url}${query ? `?${query}` : ''}${hash ?? ''}`;
}

/** Groups the worker's hits by article: one article row, then its heading / text matches. */
function toItems(results: SearchResult[]): Item[] {
  const groups = new Map<number, {page: SearchResult['document']; title?: SearchResult; hits: SearchResult[]}>();
  for (const r of results) {
    const page = r.type === TITLE ? r.document : r.page;
    if (!page) continue;
    const group = groups.get(page.i) ?? {page, hits: []};
    if (r.type === TITLE) group.title = r;
    else group.hits.push(r);
    groups.set(page.i, group);
  }
  const items: Item[] = [];
  for (const {page, title, hits} of groups.values()) {
    const tokens = (title ?? hits[0]).tokens;
    items.push({
      key: `p${page.i}`,
      url: withHighlight(page.u, undefined, tokens),
      isPage: true,
      html: title
        ? highlightStemmed(page.t, getStemmedPositions(title.metadata, 't'), tokens)
        : escapeHtml(page.t),
      meta: page.b?.join(' › '),
    });
    for (const hit of hits) {
      const {document: doc} = hit;
      items.push({
        key: `h${doc.i}`,
        url: withHighlight(doc.u, doc.h, hit.tokens),
        isPage: false,
        isHeading: hit.type === HEADING,
        html: highlightStemmed(doc.t, getStemmedPositions(hit.metadata, 't'), hit.tokens, 140),
        meta: hit.type !== HEADING && doc.s && doc.s !== page.t ? doc.s : undefined,
      });
    }
  }
  return items;
}

/** Every indexed article (title, section, description), for the empty state. */
async function loadArticles(baseUrl: string): Promise<Article[]> {
  const res = await fetch(`${baseUrl}${searchIndexUrl.replace('{dir}', '')}`);
  if (!res.ok) return [];
  type Doc = SearchResult['document'];
  const [titles, , descriptions] = (await res.json()) as {documents: Doc[]}[];
  return titles.documents
    .filter((d) => d.u !== baseUrl) // home page is not an article
    .map((d) => ({
      title: d.t,
      url: d.u,
      section: d.b?.[0] ?? '',
      description: descriptions?.documents.find((x) => x.p === d.i)?.t ?? '',
    }))
    .sort((a, b) => a.section.localeCompare(b.section) || a.title.localeCompare(b.title));
}

function SearchIcon({size = 18}: {size?: number}) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
      <path d="m20 20-3.5-3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="square" />
    </svg>
  );
}

function DocIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M6 3h8l4 4v14H6z" stroke="currentColor" strokeWidth="1.8" />
      <path d="M9 12h6M9 16h6" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

function HashIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M9 4 7 20M17 4l-2 16M4 9h16M3 15h16" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

function TextIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4 6h16M4 11h16M4 16h10" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

export default function SearchBar(): ReactNode {
  const {siteConfig: {baseUrl}} = useDocusaurusContext();
  const history = useHistory();
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [items, setItems] = useState<Item[]>([]);
  const [articles, setArticles] = useState<Article[] | null>(null);
  const [searching, setSearching] = useState(false);
  const [active, setActive] = useState(0);
  const [mod, setMod] = useState('Ctrl');
  const triggerRef = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => setMod(isMacPlatform() ? '⌘' : 'Ctrl'), []);

  // Ctrl/Cmd+K anywhere, or "/" outside text fields, opens the search.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const typing = (e.target as HTMLElement)?.closest?.('input, textarea, [contenteditable="true"]');
      if ((e.key === 'k' || e.key === 'K') && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((o) => !o);
      } else if (e.key === '/' && !typing && !open) {
        e.preventDefault();
        setOpen(true);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  // First open: load the indexes in the worker and the article list.
  useEffect(() => {
    if (!open || articles !== null) return;
    void fetchIndexesByWorker(baseUrl, '');
    loadArticles(baseUrl).then(setArticles, () => setArticles([]));
  }, [open, baseUrl, articles]);

  // While open: lock page scroll, focus the input; give focus back on close.
  useEffect(() => {
    if (!open) return;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    inputRef.current?.focus();
    inputRef.current?.select();
    const trigger = triggerRef.current;
    return () => {
      document.body.style.overflow = overflow;
      trigger?.focus();
    };
  }, [open]);

  // Search as you type; drop answers to queries that are no longer current.
  useEffect(() => {
    const input = query.trim();
    if (!input) {
      setItems([]);
      setSearching(false);
      return;
    }
    let stale = false;
    setSearching(true);
    const timer = setTimeout(() => {
      searchByWorker(baseUrl, '', input, LIMIT).then(
        (results) => {
          if (stale) return;
          setItems(toItems(results));
          setActive(0);
          setSearching(false);
        },
        () => !stale && setSearching(false),
      );
    }, 80);
    return () => {
      stale = true;
      clearTimeout(timer);
    };
  }, [query, baseUrl]);

  // Highlight the searched terms on the page opened from a result (?_highlight=…).
  useEffect(() => {
    if (!Mark) return;
    const MarkJs = Mark;
    const keywords = new URLSearchParams(location.search).getAll(HIGHLIGHT_PARAM);
    // After a macro task: code blocks re-render after this effect.
    const timer = setTimeout(() => {
      const root = document.querySelector('article');
      if (!root) return;
      const mark = new MarkJs(root);
      mark.unmark();
      if (keywords.length) mark.mark(keywords, {exclude: ['.theme-doc-toc-mobile > button']});
    });
    return () => clearTimeout(timer);
  }, [location.search, location.pathname]);

  const showArticles = query.trim() === '';
  const rows: Item[] = useMemo(
    () =>
      showArticles
        ? (articles ?? []).map((a) => ({
            key: a.url,
            url: a.url,
            isPage: true,
            html: escapeHtml(a.title),
            meta: a.description,
          }))
        : items,
    [showArticles, articles, items],
  );

  useEffect(() => setActive(0), [showArticles]);

  // Keep the active row visible while moving with the arrows.
  useEffect(() => {
    listRef.current?.querySelector(`[data-index="${active}"]`)?.scrollIntoView({block: 'nearest'});
  }, [active]);

  const close = useCallback(() => setOpen(false), []);

  const go = useCallback(
    (item: Item | undefined) => {
      if (!item) return;
      setOpen(false);
      history.push(item.url);
    },
    [history],
  );

  const onInputKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActive((i) => Math.min(i + 1, rows.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActive((i) => Math.max(i - 1, 0));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      go(rows[active]);
    } else if (e.key === 'Escape') {
      e.preventDefault();
      close();
    }
  };

  const placeholder = translate({id: 'search.fullscreen.placeholder', message: 'Search articles'});
  const sectionOf = (url: string) => articles?.find((a) => a.url === url)?.section ?? '';

  const renderRow = (item: Item, index: number) => (
    <a
      key={item.key}
      id={`search-row-${index}`}
      data-index={index}
      role="option"
      aria-selected={index === active}
      href={item.url}
      className={clsx(styles.row, item.isPage ? styles.rowPage : styles.rowHit, index === active && styles.rowActive)}
      onMouseMove={() => index !== active && setActive(index)}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return; // new tab: let the browser do it
        e.preventDefault();
        go(item);
      }}>
      <span className={styles.rowIcon}>{item.isPage ? <DocIcon /> : item.isHeading ? <HashIcon /> : <TextIcon />}</span>
      <span className={styles.rowBody}>
        <span className={styles.rowTitle} dangerouslySetInnerHTML={{__html: item.html}} />
        {item.meta && <span className={styles.rowMeta}>{item.meta}</span>}
      </span>
      <span className={styles.rowEnter} aria-hidden="true">↵</span>
    </a>
  );

  let body: ReactNode;
  if (showArticles) {
    if (articles === null) {
      body = <p className={styles.status}>{translate({id: 'search.fullscreen.loading', message: 'Loading…'})}</p>;
    } else if (articles.length === 0) {
      body = (
        <p className={styles.status}>
          {process.env.NODE_ENV === 'production'
            ? translate({id: 'search.fullscreen.noArticles', message: 'No articles available.'})
            : 'Search works on the production build only: npm run build && npm run serve.'}
        </p>
      );
    } else {
      // Article list, grouped by sidebar section ("" = top level).
      let lastSection: string | null = null;
      body = rows.map((row, i) => {
        const section = sectionOf(row.url);
        const header =
          section !== lastSection ? (
            <div key={`s-${section}`} className={styles.sectionTitle} role="presentation">
              {section || translate({id: 'search.fullscreen.general', message: 'General'})}
            </div>
          ) : null;
        lastSection = section;
        return [header, renderRow(row, i)];
      });
    }
  } else if (rows.length === 0) {
    body = searching ? null : (
      <p className={styles.status}>
        {translate(
          {id: 'search.fullscreen.noResults', message: 'No results for “{query}”.'},
          {query: query.trim()},
        )}
      </p>
    );
  } else {
    body = rows.map(renderRow);
  }

  const dialog = (
    <div
      className={styles.overlay}
      role="dialog"
      aria-modal="true"
      aria-label={placeholder}
      onKeyDown={(e) => e.key === 'Escape' && close()}>
      <div className={styles.header}>
        <div className={styles.inner}>
          <label className={styles.inputRow}>
            <SearchIcon size={22} />
            <input
              ref={inputRef}
              className={styles.input}
              type="search"
              value={query}
              placeholder={placeholder}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={onInputKey}
              role="combobox"
              aria-expanded="true"
              aria-controls="search-results"
              aria-activedescendant={rows.length ? `search-row-${active}` : undefined}
              autoComplete="off"
              autoCorrect="off"
              spellCheck={false}
            />
            {searching && <span className={styles.spinner} aria-hidden="true" />}
          </label>
          <button
            type="button"
            className={styles.close}
            onClick={close}
            aria-label={translate({id: 'search.fullscreen.closeButton', message: 'Close search'})}>
            Esc
          </button>
        </div>
      </div>
      <div className={styles.results} ref={listRef}>
        <div className={styles.inner}>
          {showArticles && articles !== null && articles.length > 0 && (
            <p className={styles.caption}>
              {translate({id: 'search.fullscreen.allArticles', message: 'All articles'})}
            </p>
          )}
          <div id="search-results" role="listbox" aria-label={placeholder}>
            {body}
          </div>
        </div>
      </div>
      <div className={styles.footer}>
        <div className={styles.inner}>
          <span><kbd>↑</kbd><kbd>↓</kbd> {translate({id: 'search.fullscreen.navigate', message: 'to navigate'})}</span>
          <span><kbd>↵</kbd> {translate({id: 'search.fullscreen.open', message: 'to open'})}</span>
          <span><kbd>Esc</kbd> {translate({id: 'search.fullscreen.close', message: 'to close'})}</span>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        className={styles.trigger}
        onClick={() => setOpen(true)}
        aria-label={placeholder}
        aria-keyshortcuts="Control+K Meta+K">
        <SearchIcon />
        <span className={styles.triggerLabel}>{placeholder}</span>
        <span className={styles.triggerKeys} aria-hidden="true">
          <kbd>{mod}</kbd>
          <kbd>K</kbd>
        </span>
      </button>
      {open && dialog}
    </>
  );
}
