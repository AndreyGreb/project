import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import { useMemo } from "react";
import { LoadingStudentsList } from "./LoadingStudentsList";
import { EmptyStudentsList } from "./EmptyStudentsList";
import { StudentsList } from "./StudentsList";
import { LoadMoreFooter } from "../LoadMoreFooter";
import { StudentsListDesktopProps } from "./types";

export function StudentsListDesktop({students, isLoading, isFetchingNextPage, hasNextPage, loadMore}:StudentsListDesktopProps) {
    
  const renderContent = useMemo(() => {

    if(isLoading) {
      return <LoadingStudentsList />
    }

    if(students.length === 0) {
        return <EmptyStudentsList />
    }

    return <StudentsList students={students} />

  },[isLoading, students])

  return (
    <Paper sx={{ overflow: "hidden" }}>
        <TableContainer sx={{ maxWidth: "100%", overflowX: "auto" }}>
        <Table size="small" stickyHeader sx={{ minWidth: 720 }}>
            <TableHead>
            <TableRow>
                <TableCell>Id</TableCell>
                <TableCell>Имя</TableCell>
                <TableCell>Email</TableCell>
                <TableCell>Курс</TableCell>
                <TableCell>Статус</TableCell>
                <TableCell>Дата регистрации</TableCell>
                <TableCell align="right">Действия</TableCell>
            </TableRow>
            </TableHead>
            <TableBody>
            {renderContent}
            </TableBody>
        </Table>
        </TableContainer>

        <LoadMoreFooter students={students} isLoading={isLoading} isFetchingNextPage={isFetchingNextPage} hasNextPage={hasNextPage} loadMore={loadMore} />
    </Paper>
  );
}
