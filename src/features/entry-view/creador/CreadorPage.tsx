import { useEffect, useEffectEvent, useId, useMemo, useRef, useState, type RefObject } from 'react';
import { Navigate, useNavigate, useNavigationType, useParams, useSearchParams } from 'react-router';
import { listEntries } from '@/content/content-queries';
import {
  facetsOf,
  filterRows,
  hasFilters,
  indexCreador,
  isCreador,
  rowsOf,
  sortRows,
  type CreadorTree,
} from '@/content/creador';
import { useCreadorTree } from '@/content/creador-data';
import { TYPE_LABELS } from '@/content/type-labels';
import type { EntryMeta } from '@/content/types';
import { useContent } from '@/content/use-content';
import { useEntryBody } from '@/content/use-entry-body';
import { NotFoundPage } from '@/features/not-found/NotFoundPage';
import { PinButton } from '@/features/pins/PinButton';
import { useRecents } from '@/features/pins/use-saved-items';
import { useDocumentTitle } from '@/hooks/use-document-title';
import { Page } from '@/ui/Page';
import { editorUrl } from '../editor-link';
import { MarkdownBody } from '../EntryBody';
import pageStyles from '../EntryPage.module.css';
import { EntryTabs } from '../EntryTabs';
import { ChipGroup } from '../oficio/OficioParts';
import {
  filtersFromParams,
  NO_FILTERS,
  selectionParams,
  useParamLink,
  useSetParams,
} from './creador-url';
import { BlueprintTable, HowToGet, type SortState } from './CreadorParts';
import { PaletteTree } from './PaletteTree';
import styles from './CreadorView.module.css';

/** Every palette, in the order of their tabs: alphabetically. */
function usePalettes(): EntryMeta<'creador'>[] {
  const { entries } = useContent();
  return useMemo(() => listEntries(entries, 'creador').filter(isCreador), [entries]);
}

/** /creador: opens the first palette; with none yet, says how to add one. */
export function CreadorIndex() {
  const [first] = usePalettes();
  if (first) return <Navigate to={`/creador/${first.slug}`} replace />;
  const { plural: title, plainPlural } = TYPE_LABELS.creador;
  return (
    <Page title={title} subtitle={`Aún no hay ${plainPlural}.`} documentTitle={title}>
      <p className={styles.hint}>
        {'Crea una copiando '}
        <code>/content/_templates/creador.md</code>
        {' en '}
        <code>/content/creador/</code>
      </p>
    </Page>
  );
}

/** /creador/:slug — one tab per palette of the Creator and the open one, the URL's. */
export function CreadorPage() {
  const { slug = '' } = useParams();
  const palettes = usePalettes();
  const navigate = useNavigate();
  const baseId = useId();
  const titleRef = useRef<HTMLHeadingElement>(null);

  const entry = palettes.find((palette) => palette.slug === slug);
  if (!entry) return <NotFoundPage />;

  const tabId = (id: string) => `${baseId}-tab-${id}`;
  const panelId = (id: string) => `${baseId}-panel-${id}`;
  return (
    <div className={`${pageStyles.page} ${styles.page}`}>
      <EntryTabs
        label={TYPE_LABELS.creador.plural}
        tabs={palettes.map((palette) => ({
          id: palette.slug,
          label: palette.data.title,
          tabId: tabId(palette.slug),
          panelId: panelId(palette.slug),
        }))}
        selected={entry.slug}
        onSelect={(next) => {
          if (next !== entry.slug) navigate(`/creador/${next}`, { replace: true });
        }}
      />
      <div
        role="tabpanel"
        id={panelId(entry.slug)}
        aria-labelledby={tabId(entry.slug)}
        className={styles.panel}
      >
        {/* A fresh view per palette, so its tree and focus don't carry over. */}
        <CreadorView key={entry.slug} entry={entry} titleRef={titleRef} />
      </div>
    </div>
  );
}

/** Puts the open palette at the top of the recents. */
function useTrackRecent(slug: string) {
  const { add } = useRecents();
  const addRecent = useEffectEvent(add);
  useEffect(() => {
    addRecent({ type: 'creador', slug });
  }, [slug]);
}

interface CreadorViewProps {
  entry: EntryMeta<'creador'>;
  titleRef: RefObject<HTMLHeadingElement | null>;
}

/**
 * Header, the palette (its tree, which loads on its own chunk, and the table of the open folder)
 * and the notes of the file under it.
 */
function CreadorView({ entry, titleRef }: CreadorViewProps) {
  useDocumentTitle(entry.data.title);
  useTrackRecent(entry.slug);
  const state = useCreadorTree(entry.slug);
  const body = useEntryBody(entry.path);
  const notesId = useId();
  const navigationType = useNavigationType();

  // Arriving here, the page goes to the top and the focus to the title, as a full page load would;
  // arriving on a blueprint, its route takes the focus instead (PaletteView).
  const focusTitle = useEffectEvent(() => {
    if (navigationType === 'POP' || new URLSearchParams(window.location.search).has('b')) return;
    window.scrollTo(0, 0);
    titleRef.current?.focus({ preventScroll: true });
  });
  useEffect(() => {
    focusTitle();
  }, []);

  const { title, resumen, fuente } = entry.data;
  const tree = state.status === 'ready' ? state.tree : undefined;
  return (
    <>
      <div className={pageStyles.head}>
        <div className={pageStyles.titles}>
          <p className={pageStyles.kicker}>{TYPE_LABELS.creador.singular}</p>
          <h1 ref={titleRef} tabIndex={-1} className={pageStyles.title}>
            {title}
          </h1>
          {resumen && <p className={pageStyles.subtitle}>{resumen}</p>}
          <p className={styles.stats}>
            {[tree ? blueprintStats(tree) : '', `Fuente: ${fuente}`].filter(Boolean).join(' · ')}
          </p>
        </div>
        <div className={pageStyles.actions}>
          <PinButton item={{ type: entry.type, slug: entry.slug }} />
          {import.meta.env.DEV && (
            <a
              className={pageStyles.secondaryButton}
              href={editorUrl(__REPO_ROOT__, entry.path)}
              title="Abrir esta ficha en VS Code"
            >
              Editar .md
            </a>
          )}
        </div>
      </div>

      {state.status === 'loading' && (
        <p className={styles.muted} aria-busy="true">
          Cargando la paleta…
        </p>
      )}
      {state.status === 'failed' && <p className={styles.muted}>No se pudo cargar la paleta.</p>}
      {tree && <PaletteView tree={tree} title={title} />}

      <section className={styles.notes} aria-labelledby={notesId}>
        <h2 id={notesId} className={styles.sectionTitle}>
          Notas
        </h2>
        {body === undefined ? (
          <p className={styles.muted} aria-busy="true">
            Cargando…
          </p>
        ) : body.trim() ? (
          <MarkdownBody markdown={body} />
        ) : (
          <p className={styles.muted}>Esta paleta no tiene notas.</p>
        )}
      </section>
    </>
  );
}

/** '145 blueprints (164 contando variantes) · 24 cortados en la captura'. */
function blueprintStats({ root, instances, incompletos }: CreadorTree): string {
  return [
    `${root.total} ${root.total === 1 ? 'blueprint' : 'blueprints'}${instances > root.total ? ` (${instances} contando variantes)` : ''}`,
    incompletos > 0 ? `${incompletos} cortados en la captura` : '',
  ]
    .filter(Boolean)
    .join(' · ');
}

const DEFAULT_SORT: SortState = { key: 'nombre', direction: 'asc' };

/**
 * The tree on the left; on the right, the route to the selected blueprint, the filters and the
 * table of the open folder. Folder, blueprint and filters come from the URL (creador-url.ts).
 */
function PaletteView({ tree, title }: { tree: CreadorTree; title: string }) {
  const index = indexCreador(tree);
  const [params] = useSearchParams();
  const setParams = useSetParams();
  const link = useParamLink();
  const navigate = useNavigate();
  const navigationType = useNavigationType();
  const [sort, setSort] = useState(DEFAULT_SORT);

  const node = index.nodes.get(params.get('cat') ?? '') ?? tree.root;
  const blueprint = node.blueprints.find(({ id }) => id === params.get('b'));
  const filters = filtersFromParams(params);
  const filtering = hasFilters(filters);

  const rows = useMemo(() => rowsOf(node), [node]);
  const factions = useMemo(() => facetsOf(rows, 'faccion'), [rows]);
  const groups = useMemo(() => facetsOf(rows, 'grupo'), [rows]);
  const shown = sortRows(filterRows(rows, filters), sort.key, sort.direction);

  const howToRef = useRef<HTMLHeadingElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const tableRef = useRef<HTMLDivElement>(null);
  const selectedKey = blueprint ? `${node.id}/${blueprint.id}` : undefined;

  // Arriving on a blueprint (a link, the search), its route takes the focus, in sight.
  const focusRoute = useEffectEvent(() => {
    if (navigationType === 'POP' || !blueprint) return;
    howToRef.current?.focus({ preventScroll: true });
    panelRef.current?.scrollIntoView({ block: 'nearest' });
  });
  useEffect(() => {
    focusRoute();
  }, []);

  // The selected row, in sight under the route when the route stays on screen (wide screens).
  useEffect(() => {
    const panel = panelRef.current;
    const row = tableRef.current?.querySelector<HTMLElement>('tr[data-selected]');
    if (!panel || !row || getComputedStyle(panel).position !== 'sticky') return;
    const limit = panel.getBoundingClientRect().bottom;
    const { top, bottom } = row.getBoundingClientRect();
    if (top < limit) window.scrollBy({ top: top - limit });
    else if (bottom > window.innerHeight) window.scrollBy({ top: bottom - window.innerHeight });
  }, [selectedKey]);

  const folderTitle = node.id ? node.ruta.join(' › ') : 'Todos los blueprints';
  const count = filtering ? `${shown.length} de ${rows.length}` : String(rows.length);

  return (
    <div className={styles.browser}>
      <aside className={styles.treeBox} aria-label={`Árbol de ${title}`}>
        <PaletteTree
          tree={tree}
          label={`Paleta ${title}`}
          cat={node.id}
          b={blueprint?.id}
          onSelect={(cat, b) => navigate(link(selectionParams(cat, b)))}
        />
      </aside>

      <div className={styles.main}>
        <div ref={panelRef} className={styles.panelSticky}>
          <HowToGet raiz={tree.raiz} node={node} blueprint={blueprint} headingRef={howToRef} />
        </div>

        <div className={styles.filters}>
          {factions.length > 1 && (
            <ChipGroup
              label="Facción"
              options={factions.map(({ value, count: total }) => ({
                value,
                label: value,
                count: total,
              }))}
              selected={filters.faccion}
              onSelect={(value) => setParams({ faccion: value })}
            />
          )}
          {groups.length > 1 && (
            <ChipGroup
              label="Grupo"
              options={groups.map(({ value, count: total }) => ({
                value,
                label: value,
                count: total,
              }))}
              selected={filters.grupo}
              onSelect={(value) => setParams({ grupo: value })}
            />
          )}
          <CrRange
            min={params.get('crmin') ?? ''}
            max={params.get('crmax') ?? ''}
            onChange={(changes) => setParams(changes)}
          />
          {filtering && (
            <button type="button" className={styles.clear} onClick={() => setParams(NO_FILTERS)}>
              Limpiar filtros
            </button>
          )}
        </div>

        <div className={styles.tableHead}>
          <h2 className={styles.folderTitle}>{folderTitle}</h2>
          <span className={styles.folderCount} aria-live="polite">
            {count}
          </span>
        </div>
        {shown.length === 0 ? (
          <p className={styles.muted}>
            {rows.length === 0
              ? 'Esta carpeta no tiene blueprints.'
              : 'Ningún blueprint coincide con los filtros.'}
          </p>
        ) : (
          <div ref={tableRef}>
            <BlueprintTable
              rows={shown}
              node={node}
              selected={blueprint ? { cat: node.id, b: blueprint.id } : undefined}
              sort={sort}
              onSort={setSort}
              caption={`Blueprints de ${folderTitle}`}
            />
          </div>
        )}
      </div>
    </div>
  );
}

interface CrRangeProps {
  /** The values of the URL, as written. */
  min: string;
  max: string;
  onChange: (changes: { crmin?: string; crmax?: string }) => void;
}

const CR_DEBOUNCE_MS = 250;

/**
 * CR from–to, both ends included. What is typed goes to the URL 250 ms after the DM stops, both
 * ends at once: two quick changes of the URL in a row would lose the first. When the URL changes
 * from outside (back button, "Limpiar filtros"), it wins over the boxes.
 */
function CrRange({ min, max, onChange }: CrRangeProps) {
  const minId = useId();
  const maxId = useId();
  const [draft, setDraft] = useState({ min, max });
  const [synced, setSynced] = useState({ min, max });
  if (synced.min !== min || synced.max !== max) {
    setSynced({ min, max });
    setDraft({ min, max });
  }
  const commit = useEffectEvent((next: { min: string; max: string }) =>
    onChange({ crmin: next.min.trim() || undefined, crmax: next.max.trim() || undefined }),
  );
  useEffect(() => {
    if (draft.min.trim() === min && draft.max.trim() === max) return;
    const timer = setTimeout(() => commit(draft), CR_DEBOUNCE_MS);
    return () => clearTimeout(timer);
  }, [draft, min, max]);
  return (
    <div className={styles.crRange} role="group" aria-label="Rango de CR">
      <span className={styles.chipLabel} aria-hidden="true">
        CR
      </span>
      <label htmlFor={minId} className="visually-hidden">
        CR mínimo
      </label>
      <input
        id={minId}
        type="number"
        inputMode="decimal"
        min={0}
        className={styles.crInput}
        placeholder="mín."
        value={draft.min}
        onChange={(event) => setDraft({ ...draft, min: event.target.value })}
      />
      <span aria-hidden="true">–</span>
      <label htmlFor={maxId} className="visually-hidden">
        CR máximo
      </label>
      <input
        id={maxId}
        type="number"
        inputMode="decimal"
        min={0}
        className={styles.crInput}
        placeholder="máx."
        value={draft.max}
        onChange={(event) => setDraft({ ...draft, max: event.target.value })}
      />
    </div>
  );
}
