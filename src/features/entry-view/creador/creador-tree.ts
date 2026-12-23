import type { Blueprint, CreadorNode } from '@/content/creador';

/*
 * The items of the palette's tree that are on screen, in order, for its keyboard (the ARIA tree
 * pattern): a folder shows its blueprints and then its folders, as the client does, when open.
 */

export type TreeItem =
  | {
      kind: 'node';
      key: string;
      level: number;
      /** Key of the folder holding it; undefined for the root. */
      parent: string | undefined;
      node: CreadorNode;
      /** It has something inside to open. */
      expandable: boolean;
      expanded: boolean;
    }
  | {
      kind: 'blueprint';
      key: string;
      level: number;
      parent: string;
      node: CreadorNode;
      blueprint: Blueprint;
    };

export const nodeKey = (id: string): string => `n:${id}`;
export const blueprintKey = (cat: string, b: string): string => `b:${cat}/${b}`;

export function isExpandable(node: CreadorNode): boolean {
  return node.blueprints.length > 0 || node.children.length > 0;
}

/** Every item on screen with these folders open (by id), from the root down. */
export function visibleItems(root: CreadorNode, expanded: ReadonlySet<string>): TreeItem[] {
  const items: TreeItem[] = [];
  const visit = (node: CreadorNode, level: number, parent: string | undefined) => {
    const key = nodeKey(node.id);
    const open = expanded.has(node.id);
    items.push({
      kind: 'node',
      key,
      level,
      parent,
      node,
      expandable: isExpandable(node),
      expanded: open,
    });
    if (!open) return;
    for (const blueprint of node.blueprints) {
      items.push({
        kind: 'blueprint',
        key: blueprintKey(node.id, blueprint.id),
        level: level + 1,
        parent: key,
        node,
        blueprint,
      });
    }
    for (const child of node.children) visit(child, level + 1, key);
  };
  visit(root, 1, undefined);
  return items;
}

/** The ids of the folders from the root down to this one, itself included: '', 'a', 'a.b'. */
export function pathIds(cat: string): string[] {
  if (!cat) return [''];
  const parts = cat.split('.');
  return ['', ...parts.map((_, depth) => parts.slice(0, depth + 1).join('.'))];
}
