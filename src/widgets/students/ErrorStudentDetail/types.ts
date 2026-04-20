import { SerializedError } from "@reduxjs/toolkit";
import { FetchBaseQueryError } from "@reduxjs/toolkit/query";


export interface ErrorStudentDetailProps {
  refetch: () => void;
  error: FetchBaseQueryError | SerializedError | undefined
}