import type { StudentStatus } from "@/features/students/model/types";

/**
 * Форматирует ISO-дату в короткий вид для UI (день.месяц.год по-русски).
 * При невалидной строке возвращает исходное значение.
 */
export function formatDate(iso: string): string {
  try {
    return new Intl.DateTimeFormat("ru-RU", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

/** Человекочитаемые подписи статуса ученика в интерфейсе. */
export const statusLabel: Record<StudentStatus, string> = {
  active: "Активный",
  excluded: "Исключён",
};
