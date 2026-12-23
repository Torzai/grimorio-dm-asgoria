import { useCallback } from 'react';
import { useLocation, useSearchParams, type To } from 'react-router';
import type { BlueprintFilters } from '@/content/creador';

/*
 * The state of a palette's view lives in its URL, so a reload, a link or the back button finds it
 * as it was:
 *   cat                          the open folder ('animals', 'beasts.dire'); the root when missing
 *   b                            the selected blueprint, in that folder
 *   faccion, grupo, crmin, crmax the filters of the table
 */

export type CreadorParam = 'cat' | 'b' | 'faccion' | 'grupo' | 'crmin' | 'crmax';

export type ParamChanges = Partial<Record<CreadorParam, string | undefined>>;

/** The query with some parameters set, or removed when undefined or empty: '?cat=x&b=y'. */
export function withParams(search: string | URLSearchParams, changes: ParamChanges): string {
  const params = new URLSearchParams(search);
  for (const [key, value] of Object.entries(changes)) {
    if (value) params.set(key, value);
    else params.delete(key);
  }
  const text = params.toString();
  return text ? `?${text}` : '';
}

/** A CR bound of the URL, or undefined when it is missing or not a number. */
function crParam(value: string | null): number | undefined {
  if (value === null || !value.trim()) return undefined;
  const number = Number(value);
  return Number.isFinite(number) ? number : undefined;
}

export function filtersFromParams(params: URLSearchParams): BlueprintFilters {
  const faccion = params.get('faccion') || undefined;
  const grupo = params.get('grupo') || undefined;
  const crMin = crParam(params.get('crmin'));
  const crMax = crParam(params.get('crmax'));
  return {
    ...(faccion === undefined ? {} : { faccion }),
    ...(grupo === undefined ? {} : { grupo }),
    ...(crMin === undefined ? {} : { crMin }),
    ...(crMax === undefined ? {} : { crMax }),
  };
}

export const NO_FILTERS: ParamChanges = {
  faccion: undefined,
  grupo: undefined,
  crmin: undefined,
  crmax: undefined,
};

/** Where a folder or a blueprint opens: the filters stay. */
export const selectionParams = (cat: string, b?: string): ParamChanges => ({
  cat: cat || undefined,
  b,
});

/** Changes parameters in place (no new history entry), as the filters do. */
export function useSetParams(): (changes: ParamChanges) => void {
  const [, setParams] = useSearchParams();
  return useCallback(
    (changes: ParamChanges) =>
      setParams((previous) => new URLSearchParams(withParams(previous, changes)), {
        replace: true,
      }),
    [setParams],
  );
}

/** Builds links inside the palette: the same page with some parameters changed. */
export function useParamLink(): (changes: ParamChanges) => To {
  const { pathname, search } = useLocation();
  return useCallback(
    (changes: ParamChanges) => ({ pathname, search: withParams(search, changes) }),
    [pathname, search],
  );
}
