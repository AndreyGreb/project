import type { Student, StudentListParams } from "../model/types";
import { STUDENTS_SCROLL_PAGE_SIZE } from "../model/apiConfig";

/**
 * Собирает query-string для GET `/students` под server:
 * сортировка, пагинация (`_page`, `_limit`), фильтры `name_like` и `status`.
 */
export function buildStudentsListSearchParams(queryArg: StudentListParams, pageParam: number): URLSearchParams {
  const sp = new URLSearchParams();
  sp.set("_sort", "registeredAt");
  sp.set("_order", queryArg.sortOrder);
  sp.set("_page", String(pageParam));
  sp.set("_limit", String(STUDENTS_SCROLL_PAGE_SIZE));
  if (queryArg.name.trim()) {
    sp.set("name_like", queryArg.name.trim());
  }
  if (queryArg.status !== "all") {
    sp.set("status", queryArg.status);
  }
  return sp;
}

/**
 * Вычисляет номер следующей страницы для infinite query.
 */
export function getStudentsListNextPageParam(
  lastPage: Student[],
  lastPageParam: number,
  pageSize: number = STUDENTS_SCROLL_PAGE_SIZE,
): number | undefined {
  if (lastPage.length < pageSize) return undefined;
  return lastPageParam + 1;
}
