/**
 * Склеивает страницы из результата RTK infinite query (`data.pages`) в один массив.
 */
export function flattenPages<T>(pages: T[][] | undefined): T[] {
  return pages?.flatMap((page) => page) ?? [];
}
