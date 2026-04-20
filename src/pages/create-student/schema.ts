
import { z } from "zod";

export const schema = z.object({
  name: z.string().trim().min(1, "Имя обязательно"),
  email: z
    .string()
    .trim()
    .min(1, "Email обязателен")
    .email("Введите корректный email"),
  phone: z.string().trim().min(1, "Телефон обязателен"),
  course: z.string().trim().min(1, "Курс обязателен"),
  status: z.enum(["active", "excluded"], {
    required_error: "Выберите статус",
    invalid_type_error: "Выберите статус",
  }),
});

export type CreateForm = z.infer<typeof schema>;