/**
 * Search palette (Ctrl/Cmd+K), replacing the dropdown of @easyops-cn/docusaurus-search-local.
 * Search itself still runs in the plugin's web worker (same index, same fuzzy matching):
 * this file only owns the UI. Layout: results on the left, preview of the selected article on
 * the right (description + its sections). With no query: recent articles, then all articles.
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
const RECENT_KEY = 'ug-search-recent';
const RECENT_MAX = 4;
const TITLE = 0;
const HEADING = 1;

type Doc = SearchResult['document'];

type Article = {
  id: number;
  title: string;
  url: string;
  section: string;
  description: string;
  headings: {title: string; url: string}[];
};

type Row = {
  key: string;
  url: string;
  pageId: number;
  /** Article row (true) or a heading / text match inside it (false). */
  isPage: boolean;
  isHeading?: boolean;
  /** Heading rows: article URL + anchor, to mark the heading in the preview. */
  anchor?: string;
  /** Escaped HTML from the plugin's highlighters. */
  html: string;
  meta?: string;
  /** Group label shown above the row when it changes. */
  group: string;
};

const escapeHtml = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

function withHighlight(url: string, hash: string | undefined, tokens: string[]): string {
  const params = new URLSearchParams();
  if (Mark) tokens.forEach((t) => params.append(HIGHLIGHT_PARAM, t));
  const query = params.toString();
  return `${url}${query ? `?${query}` : ''}${hash ?? ''}`;
}

/** Every indexed article with description and sections, for the empty state and the preview. */
async function loadArticles(baseUrl: string): Promise<Article[]> {
  const res = await fetch(`${baseUrl}${searchIndexUrl.replace('{dir}', '')}`);
  if (!res.ok) return [];
  const [titles, headings, descriptions] = (await res.json()) as {documents: Doc[]}[];
  return titles.documents
    .filter((d) => d.u !== baseUrl) // home page is not an article
    .map((d) => ({
      id: d.i,
      title: d.t,
      url: d.u,
      section: d.b?.[0] ?? '',
      description: descriptions?.documents.find((x) => x.p === d.i)?.t ?? '',
      headings: (headings?.documents ?? [])
        .filter((h) => h.p === d.i && h.h)
        .map((h) => ({title: h.t, url: `${h.u}${h.h}`})),
    }))
    .sort((a, b) => a.section.localeCompare(b.section) || a.title.localeCompare(b.title));
}

function readRecent(): string[] {
  try {
    return JSON.parse(localStorage.getItem(RECENT_KEY) ?? '[]') as string[];
  } catch {
    return [];
  }
}

function saveRecent(url: string) {
  const path = url.split(/[?#]/)[0];
  try {
    localStorage.setItem(RECENT_KEY, JSON.stringify([path, ...readRecent().filter((u) => u !== path)].slice(0, RECENT_MAX)));
  } catch {
    // storage disabled: recents are optional
  }
}

/** Groups the worker's hits by article: one article row, then its heading / text matches. */
function resultRows(results: SearchResult[], general: string): Row[] {
  const groups = new Map<number, {page: Doc; title?: SearchResult; hits: SearchResult[]}>();
  for (const r of results) {
    const page = r.type === TITLE ? r.document : r.page;
    if (!page) continue;
    const group = groups.get(page.i) ?? {page, hits: []};
    if (r.type === TITLE) group.title = r;
    else group.hits.push(r);
    groups.set(page.i, group);
  }
  const rows: Row[] = [];
  for (const {page, title, hits} of groups.values()) {
    const tokens = (title ?? hits[0]).tokens;
    const group = page.b?.[0] ?? general;
    rows.push({
      key: `p${page.i}`,
      url: withHighlight(page.u, undefined, tokens),
      pageId: page.i,
      isPage: true,
      html: title
        ? highlightStemmed(page.t, getStemmedPositions(title.metadata, 't'), tokens, page.t.length) // never cut titles
        : escapeHtml(page.t),
      group,
    });
    for (const hit of hits.slice(0, 3)) {
      const {document: doc} = hit;
      rows.push({
        key: `h${doc.i}`,
        url: withHighlight(doc.u, doc.h, hit.tokens),
        pageId: page.i,
        isPage: false,
        isHeading: hit.type === HEADING,
        anchor: hit.type === HEADING ? `${doc.u}${doc.h ?? ''}` : undefined,
        html: highlightStemmed(doc.t, getStemmedPositions(hit.metadata, 't'), hit.tokens, 110),
        meta: hit.type !== HEADING && doc.s && doc.s !== page.t ? doc.s : undefined,
        group,
      });
    }
  }
  return rows;
}

const Icon = {
  search: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
      <path d="m20 20-3.5-3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="square" />
    </svg>
  ),
  doc: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M6 3h8l4 4v14H6z" stroke="currentColor" strokeWidth="1.8" />
      <path d="M9 12h6M9 16h6" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  ),
  hash: (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M9 4 7 20M17 4l-2 16M4 9h16M3 15h16" stroke="currentColor" strokeWidth="2" />
    </svg>
  ),
  text: (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4 6h16M4 11h16M4 16h10" stroke="currentColor" strokeWidth="2" />
    </svg>
  ),
  clock: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.8" />
      <path d="M12 8v4l3 2" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  ),
  arrow: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" />
    </svg>
  ),
};

export default function SearchBar(): ReactNode {
  const {siteConfig: {baseUrl}} = useDocusaurusContext();
  const history = useHistory();
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Row[]>([]);
  const [articles, setArticles] = useState<Article[] | null>(null);
  const [recent, setRecent] = useState<string[]>([]);
  const [scope, setScope] = useState('');
  const [searching, setSearching] = useState(false);
  const [active, setActive] = useState(0);
  const [mod, setMod] = useState('Ctrl');
  const triggerRef = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const t = {
    placeholder: translate({id: 'search.fullscreen.placeholder', message: 'Search articles'}),
    all: translate({id: 'search.fullscreen.scopeAll', message: 'All'}),
    general: translate({id: 'search.fullscreen.general', message: 'General'}),
    recent: translate({id: 'search.fullscreen.recent', message: 'Recent'}),
  };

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

  // While open: read recents, lock page scroll, focus the input; give focus back on close.
  useEffect(() => {
    if (!open) return;
    setRecent(readRecent());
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
      setResults([]);
      setSearching(false);
      return;
    }
    let stale = false;
    setSearching(true);
    const timer = setTimeout(() => {
      searchByWorker(baseUrl, '', input, LIMIT).then(
        (found) => {
          if (stale) return;
          setResults(resultRows(found, t.general));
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
  }, [query, baseUrl, t.general]);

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

  const sections = useMemo(
    () => [...new Set((articles ?? []).map((a) => a.section || t.general))],
    [articles, t.general],
  );
  const byId = useMemo(() => new Map((articles ?? []).map((a) => [a.id, a])), [articles]);
  const isEmpty = query.trim() === '';

  const rows: Row[] = useMemo(() => {
    const articleRow = (a: Article, group: string, prefix = ''): Row => ({
      key: `${prefix}${a.url}`,
      url: a.url,
      pageId: a.id,
      isPage: true,
      html: escapeHtml(a.title),
      meta: prefix ? a.section || undefined : undefined, // section header already says it
      group,
    });
    const inScope = (group: string) => !scope || group === scope;
    if (!isEmpty) return results.filter((r) => inScope(r.group));
    const list = (articles ?? []).filter((a) => inScope(a.section || t.general));
    const recentRows = scope
      ? []
      : recent
          .map((url) => list.find((a) => a.url === url))
          .filter((a): a is Article => !!a)
          .map((a) => articleRow(a, t.recent, 'r:'));
    return [...recentRows, ...list.map((a) => articleRow(a, a.section || t.general))];
  }, [isEmpty, results, articles, recent, scope, t.general, t.recent]);

  useEffect(() => setActive(0), [isEmpty, scope]);

  // Keep the active row visible while moving with the arrows.
  useEffect(() => {
    listRef.current?.querySelector(`[data-index="${active}"]`)?.scrollIntoView({block: 'nearest'});
  }, [active]);

  const close = useCallback(() => setOpen(false), []);

  const go = useCallback(
    (url: string | undefined) => {
      if (!url) return;
      saveRecent(url);
      setOpen(false);
      history.push(url);
    },
    [history],
  );

  const scopes = ['', ...sections];
  const onInputKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActive((i) => Math.min(i + 1, rows.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActive((i) => Math.max(i - 1, 0));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      go(rows[active]?.url);
    } else if (e.key === 'Escape') {
      e.preventDefault();
      close();
    } else if (e.key === 'Tab') {
      // Tab cycles the section filter and keeps focus inside the palette.
      e.preventDefault();
      const i = scopes.indexOf(scope);
      setScope(scopes[(i + (e.shiftKey ? scopes.length - 1 : 1)) % scopes.length]);
    }
  };

  const current = rows[active];
  const preview = current ? byId.get(current.pageId) : undefined;

  const renderRow = (row: Row, index: number) => {
    const isRecent = row.group === t.recent;
    return (
      <a
        key={row.key}
        id={`search-row-${index}`}
        data-index={index}
        role="option"
        aria-selected={index === active}
        href={row.url}
        className={clsx(styles.row, row.isPage ? styles.rowPage : styles.rowHit, index === active && styles.rowActive)}
        onMouseMove={() => index !== active && setActive(index)}
        onClick={(e) => {
          if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return; // new tab: let the browser do it
          e.preventDefault();
          go(row.url);
        }}>
        <span className={styles.rowIcon}>
          {row.isPage ? (isRecent ? Icon.clock : Icon.doc) : row.isHeading ? Icon.hash : Icon.text}
        </span>
        <span className={styles.rowBody}>
          <span className={styles.rowTitle} dangerouslySetInnerHTML={{__html: row.html}} />
          {row.meta && <span className={styles.rowMeta}>{row.meta}</span>}
        </span>
        <span className={styles.rowArrow}>{Icon.arrow}</span>
      </a>
    );
  };

  let list: ReactNode;
  if (articles === null && isEmpty) {
    list = <p className={styles.status}>{translate({id: 'search.fullscreen.loading', message: 'Loading…'})}</p>;
  } else if (rows.length === 0 && isEmpty) {
    list = (
      <p className={styles.status}>
        {process.env.NODE_ENV === 'production'
          ? translate({id: 'search.fullscreen.noArticles', message: 'No articles available.'})
          : 'Search works on the production build only: npm run build && npm run serve.'}
      </p>
    );
  } else if (rows.length === 0) {
    list = searching ? null : (
      <div className={styles.empty}>
        <p className={styles.emptyTitle}>
          {translate({id: 'search.fullscreen.noResults', message: 'No results for “{query}”'}, {query: query.trim()})}
        </p>
        <p className={styles.status}>
          {translate({id: 'search.fullscreen.noResultsHint', message: 'Try fewer or different words, or browse all articles.'})}
        </p>
        <button type="button" className={styles.linkButton} onClick={() => { setQuery(''); setScope(''); inputRef.current?.focus(); }}>
          {translate({id: 'search.fullscreen.browseAll', message: 'Browse all articles'})}
        </button>
      </div>
    );
  } else {
    let lastGroup: string | null = null;
    list = rows.map((row, i) => {
      const header =
        row.group !== lastGroup ? (
          <div key={`g-${row.group}-${i}`} className={styles.groupTitle} role="presentation">
            {row.group}
          </div>
        ) : null;
      lastGroup = row.group;
      return [header, renderRow(row, i)];
    });
  }

  const dialog = (
    <div className={styles.backdrop} onMouseDown={(e) => e.target === e.currentTarget && close()}>
      <div className={styles.panel} role="dialog" aria-modal="true" aria-label={t.placeholder}>
        <div className={styles.header}>
          <label className={styles.inputRow}>
            <span className={styles.inputIcon}>{searching ? <span className={styles.spinner} /> : Icon.search}</span>
            <input
              ref={inputRef}
              className={styles.input}
              type="search"
              value={query}
              placeholder={t.placeholder}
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
            {query && (
              <button type="button" className={styles.clear} onClick={() => { setQuery(''); inputRef.current?.focus(); }}>
                {translate({id: 'search.fullscreen.clear', message: 'Clear'})}
              </button>
            )}
            <button
              type="button"
              className={styles.close}
              onClick={close}
              aria-label={translate({id: 'search.fullscreen.closeButton', message: 'Close search'})}>
              Esc
            </button>
          </label>
          {sections.length > 1 && (
            <div className={styles.scopes} role="tablist" aria-label={translate({id: 'search.fullscreen.filter', message: 'Filter by section'})}>
              {scopes.map((s) => (
                <button
                  key={s || 'all'}
                  type="button"
                  role="tab"
                  aria-selected={scope === s}
                  tabIndex={-1}
                  className={clsx(styles.scope, scope === s && styles.scopeActive)}
                  onClick={() => { setScope(s); inputRef.current?.focus(); }}>
                  {s || t.all}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className={styles.body}>
          <div className={styles.list} ref={listRef} id="search-results" role="listbox" aria-label={t.placeholder}>
            {list}
          </div>
          {preview && (
            <aside className={styles.preview} aria-live="polite">
              <p className={styles.previewSection}>{preview.section || t.general}</p>
              <h2 className={styles.previewTitle}>{preview.title}</h2>
              {preview.description && <p className={styles.previewDescription}>{preview.description}</p>}
              {preview.headings.length > 0 && (
                <>
                  <p className={styles.previewLabel}>
                    {translate({id: 'search.fullscreen.inThisArticle', message: 'In this article'})}
                  </p>
                  <ul className={styles.previewHeadings}>
                    {preview.headings.map((h) => (
                      <li key={h.url}>
                        <a
                          href={h.url}
                          className={clsx(current?.anchor === h.url && styles.previewHeadingActive)}
                          onClick={(e) => {
                            if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
                            e.preventDefault();
                            go(h.url);
                          }}>
                          {Icon.hash}
                          {h.title}
                        </a>
                      </li>
                    ))}
                  </ul>
                </>
              )}
              <button type="button" className={styles.previewOpen} onClick={() => go(current?.url)}>
                {translate({id: 'search.fullscreen.openArticle', message: 'Open article'})}
                <kbd>↵</kbd>
              </button>
            </aside>
          )}
        </div>

        <div className={styles.footer}>
          <span><kbd>↑</kbd><kbd>↓</kbd> {translate({id: 'search.fullscreen.navigate', message: 'to navigate'})}</span>
          <span><kbd>↵</kbd> {translate({id: 'search.fullscreen.open', message: 'to open'})}</span>
          {sections.length > 1 && (
            <span><kbd>Tab</kbd> {translate({id: 'search.fullscreen.switchSection', message: 'to change section'})}</span>
          )}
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
        aria-label={t.placeholder}
        aria-keyshortcuts="Control+K Meta+K">
        {Icon.search}
        <span className={styles.triggerLabel}>{t.placeholder}</span>
        <span className={styles.triggerKeys} aria-hidden="true">
          <kbd>{mod}</kbd>
          <kbd>K</kbd>
        </span>
      </button>
      {open && dialog}
    </>
  );
}
