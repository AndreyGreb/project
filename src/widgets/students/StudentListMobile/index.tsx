import {
  Stack
} from "@mui/material";
import { StudentsListMobileProps } from "./types";
import { LoadMoreFooter } from "../LoadMoreFooter";
import { useMemo } from "react";
import { LoadingStudentsList } from "./LoadingStudentsList";
import { EmptyStudentsList } from "./EmptyStudentsList";
import { StudentsList } from "./StudentsList";

export function StudentsListMobile({students, isLoading, isFetchingNextPage, hasNextPage, loadMore}: StudentsListMobileProps) {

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
    <Stack spacing={1.5}>
        {renderContent}
        <LoadMoreFooter students={students} isLoading={isLoading} isFetchingNextPage={isFetchingNextPage} hasNextPage={hasNextPage} loadMore={loadMore} />
    </Stack>
  );
}
