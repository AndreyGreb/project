import {
  CircularProgress,
  Paper,
  Stack,
  Typography,
} from "@mui/material";

export function LoadingStudentsList() {
  return (
   <Paper sx={{ p: 3 }}>
      <Stack direction="row" alignItems="center" spacing={1}>
        <CircularProgress size={22} />
        <Typography color="text.secondary">Загрузка…</Typography>
      </Stack>
    </Paper>
  );
}
