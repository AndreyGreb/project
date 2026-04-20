import {
  Paper,
  Typography,
} from "@mui/material";

export function EmptyStudentsList() {
  return (
   <Paper sx={{ p: 3 }}>
      <Typography color="text.secondary">Список пуст или ничего не найдено по фильтрам.</Typography>
    </Paper>
  );
}
