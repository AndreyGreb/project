import { Student } from "@/features/students/model/types";


export interface StudentsListMobileProps {
  students: Student[]
  isLoading: boolean;
  isFetchingNextPage: boolean;
  hasNextPage: boolean;
  loadMore: () => void;
}