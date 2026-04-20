import {
  Button,
  TableCell,
  TableRow,
  Typography,
} from "@mui/material";
import { Link as RouterLink } from "react-router-dom";

import { formatDate, statusLabel } from "@/shared/lib/format";
import { StudentsListProps } from "./types";

export function StudentsList({students}:StudentsListProps) {
  return (
    <>
     {students.map((s) => (
        <TableRow key={s.id} hover>
            <TableCell>{s.id}</TableCell>
            <TableCell>
            <Typography fontWeight={500}>{s.name}</Typography>
            </TableCell>
            <TableCell sx={{ maxWidth: 220, wordBreak: "break-word" }}>{s.email}</TableCell>
            <TableCell sx={{ maxWidth: 200 }}>{s.course}</TableCell>
            <TableCell>{statusLabel[s.status]}</TableCell>
            <TableCell>{formatDate(s.registeredAt)}</TableCell>
            <TableCell align="right">
            <Button component={RouterLink} to={`/students/${s.id}`} size="small" variant="outlined">
                Открыть
            </Button>
            </TableCell>
        </TableRow>
    ))
  }
    </>
  );
}
