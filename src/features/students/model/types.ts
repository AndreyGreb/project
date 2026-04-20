export type StudentStatus = "active" | "excluded";

export interface Student {
  id: number;
  name: string;
  email: string;
  phone: string;
  course: string;
  status: StudentStatus;
  registeredAt: string;
  homeworkCompleted: number;
  managerComment: string;
}

export interface StudentListParams {
  name: string;
  status: StudentStatus | "all";
  sortOrder: "asc" | "desc";
}

export type StudentCreatePayload = Omit<Student, "id" | "homeworkCompleted" | "managerComment" | "registeredAt"> & {
  homeworkCompleted?: number;
  managerComment?: string;
  registeredAt?: string;
};

export type StudentUpdatePayload = Partial<
  Pick<Student, "status" | "managerComment" | "name" | "email" | "phone" | "course">
>;
