import {
  Routes,
  Route,
} from "react-router-dom";
import { Toaster } from 'sonner';

import HomePage from "./pages/HomePage"
import StudentDashboard from "./pages/StudentDashboard";
import TeacherDashboard from "./pages/TeacherDashboard";
import SubmitProjectForm from "./pages/SubmitProjectForm";
import NotFoundPage from "./pages/NotFoundPage";
import StudentAuthPage from "./pages/StudentAuthPage";
import TeacherAuthPage from "./pages/TeacherAuthPage";
import BatchPage from "./pages/BatchPage";
import EditBatchPage from "./pages/EditBatchPage";
import ProjectViewPage from "./pages/ProjectViewPage";
import ProjectSubmissionView from "./pages/ProjectSubmissionView";
import CreateQuestionPaper from "./pages/test_paper/CreateQuestionPaper";
import StudentTestPage from "./pages/test_paper/StudentTestPage";

function App() {

  return (
    <>
      <Toaster position="top-right" richColors />
      <Routes>
        <Route path="/" element={<HomePage />} />
        
        <Route path="/student/dashboard" element={<StudentDashboard />} />
        <Route path="/teacher/dashboard" element={<TeacherDashboard />} />

        <Route path="/student/auth" element={<StudentAuthPage />} />
        <Route path="/teacher/auth" element={<TeacherAuthPage />} />

        <Route path="/student/dashboard/submit-project" element={<SubmitProjectForm />} />
        <Route path="/project/:projectId" element={<ProjectViewPage />} />

        

        <Route path="/teacher/dashboard/batch" element={<BatchPage />} />
        <Route path="/teacher/dashboard/batch/:batchId/edit" element={<EditBatchPage />} />
        <Route path="/teacher/dashboard/batch/:batchId/view-submissions" element={<ProjectSubmissionView />} />

        {/* Test Paper Feature Route */}
        <Route path="/teacher/dashboard/createPaper" element={<CreateQuestionPaper />} />
        <Route path="/student/dashboard/test/:testId" element={<StudentTestPage />} />


        {/* Add more routes as needed */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  )
}

export default App
