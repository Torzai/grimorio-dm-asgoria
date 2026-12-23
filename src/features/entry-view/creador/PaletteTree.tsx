import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type MouseEvent,
  type FocusEvent,
} from 'react';
import type { CreadorNode, CreadorTree } from '@/content/creador';
import {
  blueprintKey,
  isExpandable,
  nodeKey,
  pathIds,
  visibleItems,
  type TreeItem,
} from './creador-tree';
import styles from './CreadorView.module.css';

interface PaletteTreeProps {
  tree: CreadorTree;
  label: string;
  /** The open folder and, in it, the selected blueprint. */
  cat: string;
  b: string | undefined;
  onSelect: (cat: string, b?: string) => void;
}

/**
 * The palette as the client shows it: the fixed root as a breadcrumb, then its folders, which open
 * on their blueprints and subfolders, each with how many blueprints it holds. A single tab stop
 * (the ARIA tree pattern): arrows move and open or close, Home and End jump, Enter selects.
 */
export function PaletteTree({ tree, label, cat, b, onSelect }: PaletteTreeProps) {
  const selectedKey = b === undefined ? nodeKey(cat) : blueprintKey(cat, b);
  const [expanded, setExpanded] = useState<ReadonlySet<string>>(() => new Set(pathIds(cat)));
  const [focusKey, setFocusKey] = useState(selectedKey);

  // A selection made from outside (a link, the search, back and forward) opens its folders.
  const [synced, setSynced] = useState(selectedKey);
  if (synced !== selectedKey) {
    setSynced(selectedKey);
    setFocusKey(selectedKey);
    setExpanded((previous) => new Set([...previous, ...pathIds(cat)]));
  }

  const items = useMemo(() => visibleItems(tree.root, expanded), [tree.root, expanded]);
  const positions = useMemo(() => new Map(items.map((item, at) => [item.key, at])), [items]);
  const tabKey = positions.has(focusKey)
    ? focusKey
    : positions.has(selectedKey)
      ? selectedKey
      : nodeKey(tree.root.id);

  const treeRef = useRef<HTMLUListElement>(null);
  const elementOf = (key: string) =>
    treeRef.current?.querySelector<HTMLElement>(`[data-key="${CSS.escape(key)}"]`) ?? null;

  // After a move with the keyboard, the focus follows once the item is on screen.
  const pendingFocus = useRef<string | undefined>(undefined);
  useEffect(() => {
    const key = pendingFocus.current;
    if (key === undefined) return;
    pendingFocus.current = undefined;
    elementOf(key)?.focus();
  });

  // The selected item, in sight inside the tree (which scrolls on its own) without moving the page.
  useEffect(() => {
    const container = treeRef.current?.parentElement;
    const row = treeRef.current
      ?.querySelector<HTMLElement>(`[data-key="${CSS.escape(selectedKey)}"]`)
      ?.querySelector<HTMLElement>('[data-row]');
    if (!container || !row || container.scrollHeight <= container.clientHeight) return;
    const box = container.getBoundingClientRect();
    const { top, bottom } = row.getBoundingClientRect();
    // A third down, so what is around it shows too.
    if (top < box.top || bottom > box.bottom) {
      container.scrollBy({ top: top - box.top - box.height / 3 });
    }
  }, [selectedKey]);

  const moveTo = (key: string) => {
    setFocusKey(key);
    pendingFocus.current = key;
  };
  const setOpen = (id: string, open: boolean) =>
    setExpanded((previous) => {
      const next = new Set(previous);
      if (open) next.add(id);
      else next.delete(id);
      return next;
    });
  const select = (item: TreeItem) => {
    if (item.kind === 'blueprint') {
      onSelect(item.node.id, item.blueprint.id);
      return;
    }
    if (item.expandable && !item.expanded) setOpen(item.node.id, true);
    onSelect(item.node.id);
  };

  const itemAt = (target: EventTarget) => {
    const element = target instanceof Element ? target.closest<HTMLElement>('[data-key]') : null;
    const position = element ? positions.get(element.dataset.key ?? '') : undefined;
    return position === undefined ? undefined : items[position];
  };

  function handleKeyDown(event: KeyboardEvent<HTMLUListElement>) {
    const item = itemAt(event.target);
    if (!item) return;
    const at = positions.get(item.key) ?? 0;
    const last = items.length - 1;
    switch (event.key) {
      case 'ArrowDown':
        moveTo(items[Math.min(at + 1, last)].key);
        break;
      case 'ArrowUp':
        moveTo(items[Math.max(at - 1, 0)].key);
        break;
      case 'Home':
        moveTo(items[0].key);
        break;
      case 'End':
        moveTo(items[last].key);
        break;
      case 'ArrowRight':
        if (item.kind !== 'node' || !item.expandable) break;
        if (!item.expanded) setOpen(item.node.id, true);
        else if (items[at + 1]?.parent === item.key) moveTo(items[at + 1].key);
        break;
      case 'ArrowLeft':
        if (item.kind === 'node' && item.expanded) setOpen(item.node.id, false);
        else if (item.parent !== undefined) moveTo(item.parent);
        break;
      case 'Enter':
      case ' ':
        select(item);
        break;
      default:
        return;
    }
    event.preventDefault();
  }

  function handleClick(event: MouseEvent<HTMLUListElement>) {
    const item = itemAt(event.target);
    if (!item) return;
    const onCaret = event.target instanceof Element && event.target.closest('[data-caret]');
    if (onCaret && item.kind === 'node') setOpen(item.node.id, !item.expanded);
    else select(item);
  }

  function handleFocus(event: FocusEvent<HTMLUListElement>) {
    const item = itemAt(event.target);
    if (item) setFocusKey(item.key);
  }

  const renderNode = (node: CreadorNode, level: number) => {
    const key = nodeKey(node.id);
    const open = expanded.has(node.id);
    const expandable = isExpandable(node);
    const isRoot = level === 1;
    return (
      <li
        key={key}
        role="treeitem"
        data-key={key}
        aria-level={level}
        aria-expanded={expandable ? open : undefined}
        aria-selected={key === selectedKey}
        aria-label={`${isRoot ? tree.raiz.join(' › ') : node.nombre}, ${blueprintCount(node.total)}`}
        tabIndex={key === tabKey ? 0 : -1}
        className={styles.treeItem}
      >
        <div
          data-row=""
          className={isRoot ? `${styles.treeRow} ${styles.treeRoot}` : styles.treeRow}
        >
          <span
            data-caret=""
            aria-hidden="true"
            className={expandable ? styles.caret : `${styles.caret} ${styles.caretEmpty}`}
          >
            {expandable ? (open ? '▾' : '▸') : ''}
          </span>
          <span className={styles.treeLabel}>
            {isRoot ? (
              <span className={styles.crumbs}>
                {tree.raiz.slice(0, -1).map((folder, depth) => (
                  <span key={depth} className={styles.crumb}>{`${folder} › `}</span>
                ))}
                <span className={styles.crumbLast}>{node.nombre}</span>
              </span>
            ) : (
              node.nombre
            )}
          </span>
          <span className={styles.treeCount}>{node.total}</span>
        </div>
        {open && expandable && (
          <ul role="group" className={styles.treeGroup}>
            {node.blueprints.map((blueprint) => {
              const leafKey = blueprintKey(node.id, blueprint.id);
              const cr = blueprint.cr === undefined ? 'CR —' : `CR ${blueprint.cr}`;
              return (
                <li
                  key={leafKey}
                  role="treeitem"
                  data-key={leafKey}
                  aria-level={level + 1}
                  aria-selected={leafKey === selectedKey}
                  aria-label={`${blueprint.nombre}, ${cr}`}
                  tabIndex={leafKey === tabKey ? 0 : -1}
                  className={styles.treeItem}
                >
                  <div data-row="" className={`${styles.treeRow} ${styles.treeLeaf}`}>
                    <span className={`${styles.caret} ${styles.caretEmpty}`} aria-hidden="true" />
                    <span className={styles.treeLabel}>{blueprint.nombre}</span>
                    <span className={styles.treeCr}>{cr}</span>
                  </div>
                </li>
              );
            })}
            {node.children.map((child) => renderNode(child, level + 1))}
          </ul>
        )}
      </li>
    );
  };

  return (
    <ul
      ref={treeRef}
      role="tree"
      aria-label={label}
      className={styles.tree}
      onKeyDown={handleKeyDown}
      onClick={handleClick}
      onFocus={handleFocus}
    >
      {renderNode(tree.root, 1)}
    </ul>
  );
}

function blueprintCount(count: number): string {
  return count === 1 ? '1 blueprint' : `${count} blueprints`;
}
