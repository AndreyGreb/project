import { SerializedError } from "@reduxjs/toolkit";
import { FetchBaseQueryError } from "@reduxjs/toolkit/query";



export interface ErrorCreateStudentProps {
  error: FetchBaseQueryError | SerializedError | undefined
  reset: () => void;
}