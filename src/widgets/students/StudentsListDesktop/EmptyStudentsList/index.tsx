import {
  TableCell,
  TableRow,
  Typography,
} from "@mui/material";

export function EmptyStudentsList() {
  return (
    <TableRow>
    <TableCell colSpan={7}>
        <Typography color="text.secondary" sx={{ py: 3 }}>
        Список пуст или ничего не найдено по фильтрам.
        </Typography>
    </TableCell>
    </TableRow>
  );
}
