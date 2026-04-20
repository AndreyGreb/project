import { StudentStatus } from "@/features/students/model/types";

export interface EditForm {
  status: StudentStatus;
  managerComment: string;
}
