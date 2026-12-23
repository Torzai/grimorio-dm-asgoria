import { useEffect, useId, useState, type RefObject } from 'react';
import { Link } from 'react-router';
import {
  howToGet,
  paletteTab,
  type Blueprint,
  type BlueprintRow,
  type CreadorNode,
  type SortDirection,
  type SortKey,
} from '@/content/creador';
import { selectionParams, useParamLink } from './creador-url';
import styles from './CreadorView.module.css';

/* Pieces of a palette's view: the route to the selected blueprint and the table of a folder. */

const COPIED_MS = 2000;

interface HowToGetProps {
  raiz: readonly string[];
  node: Pick<CreadorNode, 'ruta'>;
  blueprint: Blueprint | undefined;
  /** The heading, which the page focuses when the DM arrives on a blueprint. */
  headingRef: RefObject<HTMLHeadingElement | null>;
}

/** "Cómo llegar": the folders to open in the client down to the selected blueprint, to copy. */
export function HowToGet({ raiz, node, blueprint, headingRef }: HowToGetProps) {
  const headingId = useId();
  if (!blueprint) {
    return (
      <section className={styles.howTo} aria-labelledby={headingId}>
        <h2 id={headingId} ref={headingRef} tabIndex={-1} className={styles.howToKicker}>
          Cómo llegar
        </h2>
        <p className={styles.muted}>
          Elige un blueprint en el árbol o en la tabla para ver su ruta en el Creator.
        </p>
      </section>
    );
  }
  const route = howToGet(raiz, node.ruta, blueprint);
  const { cr, faccion, grupo, variantes, incompleto, nota } = blueprint;
  return (
    <section className={styles.howTo} aria-labelledby={headingId}>
      <div className={styles.howToHead}>
        <h2 id={headingId} ref={headingRef} tabIndex={-1} className={styles.howToTitle}>
          <span className={styles.howToKicker}>{`Cómo llegar · ${paletteTab(raiz)}`}</span>
          <span className={styles.howToName}>{blueprint.nombre}</span>
        </h2>
        <CopyButton text={route} />
      </div>
      <p className={styles.route}>
        <code>{route}</code>
      </p>
      <p className={styles.howToFacts}>
        {[
          `CR ${cr ?? '—'}`,
          faccion,
          grupo ?? 'Grupo —',
          variantes === undefined ? '' : `×${variantes} variantes idénticas`,
        ]
          .filter(Boolean)
          .join(' · ')}
        {incompleto && <IncompleteMark />}
      </p>
      {nota && <p className={styles.note}>{nota}</p>}
    </section>
  );
}

/** Copies the route to the clipboard and says so for a moment. */
function CopyButton({ text }: { text: string }) {
  const [state, setState] = useState<'idle' | 'copied' | 'failed'>('idle');
  useEffect(() => {
    if (state === 'idle') return;
    const timer = setTimeout(() => setState('idle'), COPIED_MS);
    return () => clearTimeout(timer);
  }, [state]);

  function copy() {
    navigator.clipboard.writeText(text).then(
      () => setState('copied'),
      () => setState('failed'),
    );
  }

  return (
    <button type="button" className={styles.copy} onClick={copy}>
      <span aria-live="polite">
        {state === 'copied' ? 'Copiado' : state === 'failed' ? 'No se pudo copiar' : 'Copiar'}
      </span>{' '}
      <span aria-hidden="true">⧉</span>
    </button>
  );
}

/** The discreet mark of a blueprint whose line came cut off in the capture. */
export function IncompleteMark() {
  return (
    <span className={styles.incomplete} title="La línea salía cortada en la captura">
      cortado en la captura
    </span>
  );
}

export interface SortState {
  key: SortKey;
  direction: SortDirection;
}

interface BlueprintTableProps {
  rows: readonly BlueprintRow[];
  /** The open folder: rows from folders under it say which. */
  node: CreadorNode;
  selected: { cat: string; b: string } | undefined;
  sort: SortState;
  onSort: (sort: SortState) => void;
  caption: string;
}

/** The blueprints of a folder (and the folders under it), each a link that selects it. */
export function BlueprintTable({
  rows,
  node,
  selected,
  sort,
  onSort,
  caption,
}: BlueprintTableProps) {
  const link = useParamLink();
  const header = (key: SortKey, label: string) => {
    const active = sort.key === key;
    const next: SortDirection = active && sort.direction === 'asc' ? 'desc' : 'asc';
    return (
      <th
        scope="col"
        aria-sort={active ? (sort.direction === 'asc' ? 'ascending' : 'descending') : undefined}
        className={key === 'cr' ? styles.numeric : undefined}
      >
        <button
          type="button"
          className={styles.sortButton}
          onClick={() => onSort({ key, direction: next })}
        >
          {label}
          <span aria-hidden="true" className={styles.sortMark}>
            {active ? (sort.direction === 'asc' ? '▲' : '▼') : '↕'}
          </span>
        </button>
      </th>
    );
  };

  return (
    <div className={styles.tableScroll}>
      <table className={styles.table}>
        <caption className="visually-hidden">{caption}</caption>
        <thead>
          <tr>
            {header('nombre', 'Nombre')}
            <th scope="col">Facción</th>
            <th scope="col">Grupo</th>
            {header('cr', 'CR')}
            <th scope="col" className={styles.numeric}>
              <abbr title="Variantes idénticas">×</abbr>
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map(({ node: folder, blueprint }) => {
            const isSelected = selected?.cat === folder.id && selected.b === blueprint.id;
            const subfolder = folder.ruta.slice(node.ruta.length).join(' › ');
            return (
              <tr
                key={`${folder.id}/${blueprint.id}`}
                data-selected={isSelected ? '' : undefined}
                data-incomplete={blueprint.incompleto ? '' : undefined}
              >
                <td>
                  <Link
                    className={styles.rowLink}
                    to={link(selectionParams(folder.id, blueprint.id))}
                    aria-current={isSelected ? 'true' : undefined}
                  >
                    {blueprint.nombre}
                  </Link>
                  {blueprint.incompleto && <IncompleteMark />}
                  {subfolder && <span className={styles.rowFolder}>{subfolder}</span>}
                </td>
                <td>{blueprint.faccion}</td>
                <td>{blueprint.grupo ?? <Missing />}</td>
                <td className={styles.numeric}>{blueprint.cr ?? <Missing />}</td>
                <td className={styles.numeric}>
                  {blueprint.variantes === undefined ? '' : `×${blueprint.variantes}`}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

function Missing() {
  return (
    <>
      <span aria-hidden="true">—</span>
      <span className="visually-hidden">sin dato</span>
    </>
  );
}
