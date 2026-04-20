import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import {
  Alert,
  Button,
  Stack,
} from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import { ErrorStudentDetailProps } from "./types";

export function ErrorStudentDetail({refetch, error}:ErrorStudentDetailProps) {
    return (
      <Stack spacing={2}>
        <Alert
          severity="error"
          action={
            <Button color="inherit" size="small" onClick={() => refetch()}>
              Повторить
            </Button>
          }
        >
          Ученик не найден или ошибка загрузки.
          {"status" in (error as object) ? ` (код ${String((error as { status?: unknown }).status)})` : ""}
        </Alert>
        <Button startIcon={<ArrowBackIcon />} component={RouterLink} to="/" variant="outlined">
          К списку
        </Button>
      </Stack>
    );
  
}
