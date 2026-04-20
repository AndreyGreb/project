import type { StudentListParams } from "../model/types";

/** Копирует `URLSearchParams`, чтобы не мутировать исходный объект из роутера. */
function cloneSearchParams(source: URLSearchParams): URLSearchParams {
  return new URLSearchParams(source.toString());
}

/**
 * Удаляет из query устаревшие ключи пагинации (`page`, `limit`), если они остались
 * в закладках после смены UX на infinite scroll.
 */
export function stripStudentListPaginationParams(params: URLSearchParams): void {
  params.delete("page");
  params.delete("limit");
}

/**
 * Преобразует query-параметры страницы списка (`q`, `status`, `order`) в объект
 * аргументов для `useGetStudentsInfiniteQuery`.
 */
export function parseStudentListParamsFromSearchParams(searchParams: URLSearchParams): StudentListParams {
  const name = searchParams.get("q") ?? "";
  const statusRaw = searchParams.get("status") ?? "all";
  const status: StudentListParams["status"] =
    statusRaw === "active" || statusRaw === "excluded" ? statusRaw : "all";
  const order = searchParams.get("order") === "asc" ? "asc" : "desc";
  return { name, status, sortOrder: order };
}

/**
 * Возвращает новые query-параметры: строка поиска по имени + сброс устаревшей пагинации.
 * @param nameTrimmed — уже обрезанные пробелы по краям
 */
export function searchParamsAfterStudentNameChange(base: URLSearchParams, nameTrimmed: string): URLSearchParams {
  const next = cloneSearchParams(base);
  if (nameTrimmed) next.set("q", nameTrimmed);
  else next.delete("q");
  stripStudentListPaginationParams(next);
  return next;
}

/** Новые query-параметры после смены фильтра статуса. */
export function searchParamsAfterStudentStatusChange(
  base: URLSearchParams,
  status: StudentListParams["status"],
): URLSearchParams {
  const next = cloneSearchParams(base);
  if (status === "all") next.delete("status");
  else next.set("status", status);
  stripStudentListPaginationParams(next);
  return next;
}

/** Новые query-параметры после смены порядка сортировки по дате регистрации. */
export function searchParamsAfterStudentSortChange(base: URLSearchParams, order: "asc" | "desc"): URLSearchParams {
  const next = cloneSearchParams(base);
  if (order === "desc") next.delete("order");
  else next.set("order", order);
  stripStudentListPaginationParams(next);
  return next;
}
