import {
  Alert,
} from "@mui/material";
import { ErrorCreateStudentProps } from "./types";

export function ErrorCreateStudent({error, reset}:ErrorCreateStudentProps) {
  return (
    <Alert severity="error" onClose={() => reset()}>
        Не удалось создать ученика. Проверьте, что json-server запущен (порт 3001).
        {"status" in (error as object) ? ` Код: ${String((error as { status?: unknown }).status)}` : ""}
    </Alert>
  );
}
