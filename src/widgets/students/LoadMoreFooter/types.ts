import { Student } from "@/features/students/model/types";


export interface LoadMoreFooterProps {
  students: Student[]
  isLoading: boolean;
  isFetchingNextPage: boolean;
  hasNextPage: boolean;
  loadMore: () => void;
}