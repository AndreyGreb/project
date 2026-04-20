import { Student } from "@/features/students/model/types";


export interface StudentsListDesktopProps {
  students: Student[]
  isLoading: boolean;
  isFetchingNextPage: boolean;
  hasNextPage: boolean;
  loadMore: () => void;
}