
/** Сколько записей запрашиваем за один шаг infinite scroll (json-server `_limit`). */
export const STUDENTS_SCROLL_PAGE_SIZE = 10;

/**
 * Время жизни неиспользуемого кэша RTK Query и порог «устаревания» для
 * `refetchOnMountOrArgChange` (секунды).
 */
export const STUDENTS_API_CACHE_TTL_SEC = 300;

/** Задержка перед записью строки поиска в URL (мс), чтобы не дергать историю на каждый символ. */
export const STUDENT_NAME_SEARCH_DEBOUNCE_MS = 1000;

/** Отступ зоны срабатывания IntersectionObserver при подгрузке списка (CSS margin). */
export const STUDENT_LIST_SCROLL_ROOT_MARGIN = "320px 0px";
