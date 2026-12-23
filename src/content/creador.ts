import { normalize, slugify } from './normalize.ts';
import type { BlueprintHit, SubDocument } from './search-index.ts';
import type { ContentIssue, Entry, EntryMeta, FrontmatterOf } from './types.ts';

/*
 * A creador entry is one palette of the DM client's Creator (Criaturas, Objetos…): the fixed
 * folders it opens with (`raiz`) and, under them, its categories and blueprints, as written in its
 * frontmatter. This derives the tree the view browses, the route to each blueprint ("Cómo
 * llegar"), the filters of the table and the search documents. Node-safe and pure; the browser
 * reuses it.
 */

type CreadorFields = FrontmatterOf<'creador'>;
type CategoriaFields = CreadorFields['categorias'][number];
type BlueprintFields = NonNullable<CategoriaFields['blueprints']>[number];

export interface Blueprint {
  /** Unique in its category: the slug of its base name, then '-2', '-3'… The value of ?b=. */
  id: string;
  /** As the palette shows it, final dot included: 'Caballo.'. */
  nombre: string;
  /** Without the final dot: 'Caballo'. What sorts it and what the search finds. */
  base: string;
  /** factionLabel() of what was written. */
  faccion: string;
  grupo?: string;
  cr?: number;
  /** How many identical blueprints the palette has under this name (2 or more). */
  variantes?: number;
  /** Cut off in the capture: grupo and/or cr are missing. */
  incompleto?: true;
  nota?: string;
}

export interface CreadorNode {
  /**
   * The ids of the categories from the top down to this one, joined by '.': 'animals',
   * 'beasts.dire'. The value of ?cat=; '' for the root.
   */
  id: string;
  nombre: string;
  /** The names of the categories from the top down to this one; empty for the root. */
  ruta: string[];
  /** The blueprints right in this folder, in the file's order. */
  blueprints: Blueprint[];
  children: CreadorNode[];
  /** Blueprints in it and in the folders under it. */
  total: number;
}

/** What the view of a palette works on; built at build time, loaded when the palette opens. */
export interface CreadorTree {
  /** The palette's tab, then the folders opened with '+': [Creatures, Custom, Asgoria, Monsters]. */
  raiz: string[];
  /** The last folder of `raiz`, holding the categories. */
  root: CreadorNode;
  /** Blueprints in the game: each entry counted as many times as its variantes. */
  instances: number;
  incompletos: number;
}

/** A blueprint and the folder it is in: one row of the table. */
export interface BlueprintRow {
  node: Pick<CreadorNode, 'id' | 'ruta'>;
  blueprint: Blueprint;
}

export function isCreador<E extends EntryMeta>(entry: E): entry is E & EntryMeta<'creador'> {
  return entry.type === 'creador';
}

/** Spellings fixed for display, by their normalized form. */
const FACTION_SPELLINGS: ReadonlyMap<string, string> = new Map([
  ['neutral autentico', 'Neutral auténtico'],
]);

/** The faction as the view shows it: 'Neutral Autentico' → 'Neutral auténtico'. */
export function factionLabel(faccion: string): string {
  return FACTION_SPELLINGS.get(normalize(faccion)) ?? faccion;
}

/** The name without the final dot the palette uses to tell blueprints apart: 'Caballo.' → 'Caballo'. */
export function baseName(nombre: string): string {
  return nombre.replace(/\.+$/, '').trim();
}

export function deriveCreador(data: Pick<CreadorFields, 'raiz' | 'categorias'>): CreadorTree {
  let incompletos = 0;
  let instances = 0;

  const blueprintOf = (fields: BlueprintFields, id: string): Blueprint => {
    if (fields.incompleto) incompletos += 1;
    instances += fields.variantes ?? 1;
    return {
      id,
      nombre: fields.nombre.trim(),
      base: baseName(fields.nombre),
      faccion: factionLabel(fields.faccion),
      ...(fields.grupo === undefined ? {} : { grupo: fields.grupo }),
      ...(fields.cr === undefined ? {} : { cr: fields.cr }),
      ...(fields.variantes === undefined ? {} : { variantes: fields.variantes }),
      ...(fields.incompleto ? { incompleto: true as const } : {}),
      ...(fields.nota === undefined ? {} : { nota: fields.nota }),
    };
  };

  const nodesOf = (
    categorias: readonly CategoriaFields[],
    parent: Pick<CreadorNode, 'id' | 'ruta'>,
  ): CreadorNode[] => {
    const ids = uniqueIds(categorias.map(({ nombre }) => slugify(nombre) || 'categoria'));
    return categorias.map((categoria, position) => {
      const id = parent.id ? `${parent.id}.${ids[position]}` : ids[position];
      const ruta = [...parent.ruta, categoria.nombre];
      const fields = categoria.blueprints ?? [];
      const blueprintIds = uniqueIds(fields.map(({ nombre }) => slugify(nombre) || 'blueprint'));
      const blueprints = fields.map((blueprint, index) => blueprintOf(blueprint, blueprintIds[index]));
      const children = nodesOf(categoria.subcategorias ?? [], { id, ruta });
      return {
        id,
        nombre: categoria.nombre,
        ruta,
        blueprints,
        children,
        total: blueprints.length + sumTotals(children),
      };
    });
  };

  const children = nodesOf(data.categorias, { id: '', ruta: [] });
  return {
    raiz: data.raiz,
    root: {
      id: '',
      nombre: data.raiz.at(-1) ?? '',
      ruta: [],
      blueprints: [],
      children,
      total: sumTotals(children),
    },
    instances,
    incompletos,
  };
}

function sumTotals(nodes: readonly CreadorNode[]): number {
  return nodes.reduce((sum, node) => sum + node.total, 0);
}

/** The warning of a palette with blueprints cut off in the capture. */
export function creadorIssues(entry: Entry): ContentIssue[] {
  if (!isCreador(entry)) return [];
  const { root, incompletos } = deriveCreador(entry.data);
  if (incompletos === 0) return [];
  return [
    {
      path: entry.path,
      level: 'warning',
      field: 'categorias',
      message: `${incompletos} de ${root.total} blueprints tienen 'incompleto: true' (la línea salía cortada en la captura: falta el grupo y/o el CR); complétalos cuando se pueda`,
    },
  ];
}

/* Lookups for the view */

export interface CreadorIndex {
  /** Every folder by its id, the root ('') included. */
  nodes: ReadonlyMap<string, CreadorNode>;
}

const indexes = new WeakMap<CreadorTree, CreadorIndex>();

export function indexCreador(tree: CreadorTree): CreadorIndex {
  let index = indexes.get(tree);
  if (!index) {
    const nodes = new Map<string, CreadorNode>();
    const visit = (node: CreadorNode) => {
      nodes.set(node.id, node);
      node.children.forEach(visit);
    };
    visit(tree.root);
    index = { nodes };
    indexes.set(tree, index);
  }
  return index;
}

/** The blueprints of a folder and of the folders under it, in the tree's order. */
export function rowsOf(node: CreadorNode): BlueprintRow[] {
  return [
    ...node.blueprints.map((blueprint) => ({ node, blueprint })),
    ...node.children.flatMap(rowsOf),
  ];
}

/* "Cómo llegar" */

/**
 * The route to a blueprint as the client shows it, from the first folder under the palette's tab:
 * '+ Custom → + Asgoria → + Monsters → + Animals → Lobo Terrible (CR 5)'.
 */
export function howToGet(
  raiz: readonly string[],
  ruta: readonly string[],
  blueprint: Pick<Blueprint, 'nombre' | 'cr'>,
): string {
  const folders = [...raiz.slice(1), ...ruta].map((folder) => `+ ${folder}`);
  const cr = blueprint.cr === undefined ? '' : ` (CR ${blueprint.cr})`;
  return [...folders, `${blueprint.nombre}${cr}`].join(' → ');
}

/** The palette's tab, where the route starts: 'Creatures'. */
export function paletteTab(raiz: readonly string[]): string {
  return raiz[0] ?? '';
}

/* Filters and order of the table */

export interface BlueprintFilters {
  /** Exact faction, as factionLabel() gives it. */
  faccion?: string;
  grupo?: string;
  /** CR range, both ends included; a blueprint without CR is left out while either is set. */
  crMin?: number;
  crMax?: number;
}

export function hasFilters({ faccion, grupo, crMin, crMax }: BlueprintFilters): boolean {
  return (
    faccion !== undefined || grupo !== undefined || crMin !== undefined || crMax !== undefined
  );
}

export function filterRows(
  rows: readonly BlueprintRow[],
  { faccion, grupo, crMin, crMax }: BlueprintFilters,
): BlueprintRow[] {
  return rows.filter(({ blueprint }) => {
    if (faccion !== undefined && blueprint.faccion !== faccion) return false;
    if (grupo !== undefined && blueprint.grupo !== grupo) return false;
    if (crMin === undefined && crMax === undefined) return true;
    const { cr } = blueprint;
    if (cr === undefined) return false;
    return (crMin === undefined || cr >= crMin) && (crMax === undefined || cr <= crMax);
  });
}

export interface Facet {
  value: string;
  count: number;
}

// Spanish collation, ignoring case and accents: 'Águila' sorts next to 'Alce'.
const collator = new Intl.Collator('es', { sensitivity: 'base', numeric: true });

/** The factions or groups of some rows, alphabetically, with how many rows have each. */
export function facetsOf(rows: readonly BlueprintRow[], key: 'faccion' | 'grupo'): Facet[] {
  const counts = new Map<string, number>();
  for (const { blueprint } of rows) {
    const value = blueprint[key];
    if (value !== undefined) counts.set(value, (counts.get(value) ?? 0) + 1);
  }
  return [...counts]
    .map(([value, count]) => ({ value, count }))
    .sort((a, b) => collator.compare(a.value, b.value));
}

export type SortKey = 'nombre' | 'cr';
export type SortDirection = 'asc' | 'desc';

/**
 * Sorted by name (the base name, then the one with the dot) or by CR; ties keep the tree's order.
 * Blueprints without CR go last either way.
 */
export function sortRows(
  rows: readonly BlueprintRow[],
  key: SortKey,
  direction: SortDirection,
): BlueprintRow[] {
  const sign = direction === 'asc' ? 1 : -1;
  const byName = (a: Blueprint, b: Blueprint) =>
    collator.compare(a.base, b.base) || collator.compare(a.nombre, b.nombre);
  return rows
    .map((row, position) => ({ row, position }))
    .sort(({ row: a, position: pa }, { row: b, position: pb }) => {
      const x = a.blueprint;
      const y = b.blueprint;
      let order: number;
      if (key === 'cr') {
        if (x.cr === undefined || y.cr === undefined) {
          order = Number(x.cr === undefined) - Number(y.cr === undefined);
          return order || byName(x, y) || pa - pb;
        }
        order = sign * (x.cr - y.cr) || byName(x, y);
      } else {
        order = sign * byName(x, y);
      }
      return order || pa - pb;
    })
    .map(({ row }) => row);
}

/* Search */

/** The anchor of a blueprint's search document: '<cat>/<b>'. */
export function blueprintAnchor(cat: string, b: string): string {
  return `${cat}/${b}`;
}

/** Each blueprint, a search result of its own, found by its name and by its folders' names. */
export function creadorSearchParts(paletteTitle: string, tree: CreadorTree): SubDocument[] {
  return rowsOf(tree.root).map(({ node, blueprint }) => {
    const hit: BlueprintHit = {
      cat: node.id,
      b: blueprint.id,
      ruta: node.ruta,
      faccion: blueprint.faccion,
      ...(blueprint.grupo === undefined ? {} : { grupo: blueprint.grupo }),
      ...(blueprint.cr === undefined ? {} : { cr: blueprint.cr }),
      ...(blueprint.variantes === undefined ? {} : { variantes: blueprint.variantes }),
      ...(blueprint.incompleto ? { incompleto: true as const } : {}),
      parentTitle: paletteTitle,
    };
    return {
      kind: 'blueprint' as const,
      anchor: blueprintAnchor(node.id, blueprint.id),
      // As the palette shows it: the final dot is a separator for the search.
      title: blueprint.nombre,
      tags: node.ruta.join(' '),
      body: [blueprint.faccion, blueprint.grupo, blueprint.nota].filter(Boolean).join(' · '),
      blueprint: hit,
    };
  });
}

/* Messages of validate */

/**
 * Where in the categories an error of the schema is, from its path in the frontmatter:
 * "categoría 'Animals' › blueprint 'Lobo'". Undefined outside the categories.
 */
export function creadorIssueLocation(
  fields: Readonly<Record<string, unknown>>,
  path: readonly PropertyKey[],
): string | undefined {
  const labels: Readonly<Record<string, string>> = {
    categorias: 'categoría',
    subcategorias: 'subcategoría',
    blueprints: 'blueprint',
  };
  const parts: string[] = [];
  let container: unknown = fields;
  for (let depth = 0; depth + 1 < path.length; depth += 2) {
    const [key, position] = path.slice(depth, depth + 2);
    if (typeof key !== 'string' || typeof position !== 'number' || !isRecord(container)) break;
    const label = labels[key];
    if (!label) break;
    const items = container[key];
    const item: unknown = Array.isArray(items) ? items[position] : undefined;
    const nombre = isRecord(item) ? item.nombre : undefined;
    parts.push(
      typeof nombre === 'string' && nombre.trim()
        ? `${label} '${nombre.trim()}'`
        : `${label} nº ${position + 1}`,
    );
    container = item;
  }
  return parts.length > 0 ? parts.join(' › ') : undefined;
}

/** 'x', 'x-2', 'x-3'… so two blueprints (or folders) with the same slug keep apart. */
function uniqueIds(bases: readonly string[]): string[] {
  const used = new Set<string>();
  return bases.map((base) => {
    let id = base;
    for (let n = 2; used.has(id); n += 1) id = `${base}-${n}`;
    used.add(id);
    return id;
  });
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}
