import { useEffect, useState } from 'react';
import { trees } from 'virtual:grimorio/creador';
import type { CreadorTree } from './creador.ts';

/*
 * The tree of blueprints of each Creator palette is a chunk of its own, built at build time by the
 * content plugin: it grows with the blueprints (thousands), so it is loaded when the palette
 * opens, not up front. Kept in memory for the session once loaded.
 */

const loadedTrees = new Map<string, CreadorTree>();
const loading = new Map<string, Promise<CreadorTree | undefined>>();

export function loadCreadorTree(slug: string): Promise<CreadorTree | undefined> {
  const cached = loadedTrees.get(slug);
  if (cached) return Promise.resolve(cached);
  const load = trees[slug];
  if (!load) return Promise.resolve(undefined);
  let promise = loading.get(slug);
  if (!promise) {
    promise = load().then(
      ({ default: tree }) => {
        if (tree) loadedTrees.set(slug, tree);
        loading.delete(slug);
        return tree;
      },
      (error: unknown) => {
        // Forgotten, so the next attempt imports it again.
        loading.delete(slug);
        throw error;
      },
    );
    loading.set(slug, promise);
  }
  return promise;
}

export type CreadorTreeState =
  | { status: 'loading' }
  | { status: 'ready'; tree: CreadorTree }
  | { status: 'failed' };

/** The tree of a palette, or its loading state; starts loading it when the slug changes. */
export function useCreadorTree(slug: string): CreadorTreeState {
  const [loaded, setLoaded] = useState<{ slug: string; state: CreadorTreeState }>();

  useEffect(() => {
    if (loadedTrees.has(slug)) return;
    let current = true;
    loadCreadorTree(slug).then(
      (tree) => {
        if (current) {
          setLoaded({ slug, state: tree ? { status: 'ready', tree } : { status: 'failed' } });
        }
      },
      (error: unknown) => {
        console.error(`No se pudo cargar la paleta ${slug}`, error);
        if (current) setLoaded({ slug, state: { status: 'failed' } });
      },
    );
    return () => {
      current = false;
    };
  }, [slug]);

  const cached = loadedTrees.get(slug);
  if (cached) return { status: 'ready', tree: cached };
  return loaded?.slug === slug ? loaded.state : { status: 'loading' };
}
