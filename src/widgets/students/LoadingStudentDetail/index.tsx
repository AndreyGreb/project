import {
  CircularProgress,
  Stack,
  Typography,
} from "@mui/material";

export function LoadingStudentDetail() {
    return (
      <Stack direction="row" spacing={1} alignItems="center" sx={{ py: 4 }}>
        <CircularProgress size={24} />
        <Typography color="text.secondary">Загрузка карточки…</Typography>
      </Stack>
    );
}
