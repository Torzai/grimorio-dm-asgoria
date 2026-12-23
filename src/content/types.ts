import type { z } from 'zod';
import type { entrySchemas } from './schemas.ts';

export const ENTRY_TYPES = [
  'npc',
  'pj',
  'zona',
  'lore',
  'cronica',
  'oficio',
  'creador',
  'comando',
  'sesion',
] as const;

export type EntryType = (typeof ENTRY_TYPES)[number];

export type FrontmatterOf<T extends EntryType> = z.infer<(typeof entrySchemas)[T]>;

/**
 * Fields left out of the metadata the browser loads up front, because they grow with the content
 * and not with the number of entries: they come in a chunk of their own when the entry opens (the
 * blueprints of a Creator palette, creador-data.ts).
 */
interface LazyFields {
  creador: 'categorias';
}

/** The frontmatter as the metadata has it: without its lazy fields. */
export type MetaFrontmatterOf<T extends EntryType> = T extends keyof LazyFields
  ? Omit<FrontmatterOf<T>, LazyFields[T]>
  : FrontmatterOf<T>;

interface EntryBase<T extends EntryType> {
  slug: string;
  type: T;
  /** Repo-relative path, e.g. 'content/npc/<slug>.md'. */
  path: string;
}

/** An entry without its body: what the browser loads up front for every entry. */
export interface EntryMeta<T extends EntryType = EntryType> extends EntryBase<T> {
  data: MetaFrontmatterOf<T>;
}

export interface Entry<T extends EntryType = EntryType> extends EntryBase<T> {
  data: FrontmatterOf<T>;
  /** Markdown without the frontmatter block. */
  body: string;
}

export interface ContentIssue {
  path: string;
  level: 'error' | 'warning';
  field?: string;
  /** Human-readable message in Spanish, aimed at DMs who don't code. */
  message: string;
}
