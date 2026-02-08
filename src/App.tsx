import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "@/contexts/AuthContext";

// Pages
import Login from "./pages/Login";
import NotFound from "./pages/NotFound";

// Teacher Pages
import TeacherLayout from "./components/layout/TeacherLayout";
import TeacherDashboard from "./pages/teacher/TeacherDashboard";
import LessonLibrary from "./pages/teacher/LessonLibrary";
import LessonDetail from "./pages/teacher/LessonDetail";
import ForkLesson from "./pages/teacher/ForkLesson";
import Courses from "./pages/teacher/Courses";
import Analytics from "./pages/teacher/Analytics";
import Gradebook from "./pages/teacher/Gradebook";
import SafetyDashboard from "./pages/teacher/SafetyDashboard";

// Student Pages
import StudentLayout from "./components/layout/StudentLayout";
import StudentDashboard from "./pages/student/StudentDashboard";
import StudentLesson from "./pages/student/StudentLesson";
import StudentGrades from "./pages/student/StudentGrades";
import StudentProfile from "./pages/student/StudentProfile";
import StudentAssignments from "./pages/student/StudentAssignments";
import StudentCalendar from "./pages/student/StudentCalendar";

// Shared Pages
import Messages from "./pages/Messages";

const queryClient = new QueryClient();

function ProtectedRoute({ children, role }: { children: React.ReactNode; role?: 'teacher' | 'student' }) {
  const { isAuthenticated, user } = useAuth();
  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  
  if (role && user?.role !== role) {
    return <Navigate to={user?.role === 'teacher' ? '/teacher/dashboard' : '/student/dashboard'} replace />;
  }
  
  return <>{children}</>;
}

function AppRoutes() {
  const { isAuthenticated, user } = useAuth();

  return (
    <Routes>
      <Route
        path="/"
        element={
          isAuthenticated ? (
            <Navigate to={user?.role === 'teacher' ? '/teacher/dashboard' : '/student/dashboard'} replace />
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />
      
      <Route path="/login" element={<Login />} />

      {/* Teacher Routes */}
      <Route
        path="/teacher"
        element={
          <ProtectedRoute role="teacher">
            <TeacherLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="/teacher/dashboard" replace />} />
        <Route path="dashboard" element={<TeacherDashboard />} />
        <Route path="courses" element={<Courses />} />
        <Route path="library" element={<LessonLibrary />} />
        <Route path="library/lesson/:id" element={<LessonDetail />} />
        <Route path="lesson/fork/:id" element={<ForkLesson />} />
        <Route path="analytics" element={<Analytics />} />
        <Route path="gradebook" element={<Gradebook />} />
        <Route path="safety" element={<SafetyDashboard />} />
        <Route path="messages" element={<Messages />} />
      </Route>

      {/* Student Routes */}
      <Route
        path="/student"
        element={
          <ProtectedRoute role="student">
            <StudentLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="/student/dashboard" replace />} />
        <Route path="dashboard" element={<StudentDashboard />} />
        <Route path="lesson/:id" element={<StudentLesson />} />
        <Route path="assignments" element={<StudentAssignments />} />
        <Route path="calendar" element={<StudentCalendar />} />
        <Route path="grades" element={<StudentGrades />} />
        <Route path="messages" element={<Messages />} />
        <Route path="profile" element={<StudentProfile />} />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <AppRoutes />
        </BrowserRouter>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
