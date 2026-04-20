import { Navigate, Route, Routes } from "react-router-dom";
import { AppLayout } from "@/widgets/app-layout";
import { CreateStudentPage } from "@/pages/create-student";
import { StudentDetailPage } from "@/pages/student-detail";
import { StudentsListPage } from "@/pages/students-list";

export default function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<StudentsListPage />} />
        <Route path="students/new" element={<CreateStudentPage />} />
        <Route path="students/:id" element={<StudentDetailPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
