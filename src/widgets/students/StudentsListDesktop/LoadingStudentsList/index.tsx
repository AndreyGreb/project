import {
  CircularProgress,
  Stack,
  TableCell,
  TableRow,
  Typography,
} from "@mui/material";

export function LoadingStudentsList() {
  return (
    <TableRow>
    <TableCell colSpan={7}>
        <Stack direction="row" alignItems="center" spacing={1} sx={{ py: 3 }}>
        <CircularProgress size={22} />
        <Typography color="text.secondary">Загрузка…</Typography>
        </Stack>
    </TableCell>
    </TableRow>
  );
}
