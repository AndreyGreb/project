import type { Student, StudentCreatePayload } from "../model/types";

/**
 * Формирует тело POST `/students`: поля формы плюс значения по умолчанию,
 * которые server ожидает в одной записи.
 */
export function buildCreateStudentRequestBody(body: StudentCreatePayload): Omit<
  Student,
  "id"
> {
  return {
    homeworkCompleted: 0,
    managerComment: "",
    registeredAt: new Date().toISOString(),
    ...body,
  };
}
