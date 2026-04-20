import { useEffect, useRef, type RefObject } from "react";

type FetchNext = () => void;

/**
 * Подгружает следующую порцию данных, когда низ списка
 * попадает в зону видимости окна..
 *
 * @param sentinelRef — ref на DOM-узел в конце списка
 * @param hasNextPage — из RTK infinite query
 * @param isFetchingNextPage — блокирует повторные вызовы, пока идёт запрос
 * @param fetchNextPage
 * @param rootMargin — запас до нижней границы экрана
 */
export function useLoadMoreOnScroll(
  sentinelRef: RefObject<HTMLElement | null>,
  hasNextPage: boolean,
  isFetchingNextPage: boolean,
  fetchNextPage: FetchNext,
  rootMargin: string,
): void {
  const fetchNextPageRef = useRef(fetchNextPage);
  fetchNextPageRef.current = fetchNextPage;

  useEffect(() => {
    const el = sentinelRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (!entry?.isIntersecting) return;
        if (!hasNextPage || isFetchingNextPage) return;
        fetchNextPageRef.current();
      },
      { root: null, rootMargin, threshold: 0 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [sentinelRef, hasNextPage, isFetchingNextPage, rootMargin]);
}
