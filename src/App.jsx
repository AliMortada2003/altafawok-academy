import { Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext.jsx'
import { ToastProvider } from './context/ToastContext.jsx'
import { ProtectedRoute, PublicOnlyRoute } from './routes/ProtectedRoute.jsx'
import { PublicLayout } from './layouts/PublicLayout.jsx'
import { DashboardLayout } from './layouts/DashboardLayout.jsx'
import { ROLES } from './utils/constants.js'

// Public
import Landing from './pages/public/Landing.jsx'
import About from './pages/public/About.jsx'
import SubjectsPublic from './pages/public/Subjects.jsx'
import Login from './pages/public/Login.jsx'
import Register from './pages/public/Register.jsx'

// Shared
import Profile from './pages/shared/Profile.jsx'
import Leaderboard from './pages/shared/Leaderboard.jsx'

// Student
import StudentDashboard from './pages/student/Dashboard.jsx'
import MySubjects from './pages/student/MySubjects.jsx'
import SubjectDetails from './pages/student/SubjectDetails.jsx'
import StudentExams from './pages/student/Exams.jsx'
import ExamPage from './pages/student/ExamPage.jsx'
import Results from './pages/student/Results.jsx'
import StudentAttendance from './pages/student/Attendance.jsx'
import StudentNotifications from './pages/student/Notifications.jsx'

// Teacher
import TeacherDashboard from './pages/teacher/Dashboard.jsx'
import TeacherSubjects from './pages/teacher/MySubjects.jsx'
import LessonsManagement from './pages/teacher/LessonsManagement.jsx'
import TeacherExams from './pages/teacher/ExamsManagement.jsx'
import TeacherAttendance from './pages/teacher/AttendanceManagement.jsx'
import Announcements from './pages/teacher/Announcements.jsx'

// Admin
import AdminDashboard from './pages/admin/Dashboard.jsx'
import UsersManagement from './pages/admin/UsersManagement.jsx'
import StudentsManagement from './pages/admin/StudentsManagement.jsx'
import TeachersManagement from './pages/admin/TeachersManagement.jsx'
import SubjectsManagement from './pages/admin/SubjectsManagement.jsx'
import AdminExamsManagement from './pages/admin/ExamsManagement.jsx'
import AttendanceAnalytics from './pages/admin/AttendanceAnalytics.jsx'
import LeaderboardControl from './pages/admin/LeaderboardControl.jsx'
import AdminNotifications from './pages/admin/Notifications.jsx'
import Settings from './pages/admin/Settings.jsx'

export default function App() {
  return (
    <AuthProvider>
      <ToastProvider>
        <Routes>
          <Route element={<PublicLayout />}>
            <Route index element={<Landing />} />
            <Route path="about" element={<About />} />
            <Route path="subjects" element={<SubjectsPublic />} />
          </Route>

          <Route path="/login" element={<PublicOnlyRoute><Login /></PublicOnlyRoute>} />
          <Route path="/register" element={<PublicOnlyRoute><Register /></PublicOnlyRoute>} />

          <Route
            path="/student"
            element={
              <ProtectedRoute allow={[ROLES.STUDENT]}>
                <DashboardLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Navigate to="dashboard" replace />} />
            <Route path="dashboard" element={<StudentDashboard />} />
            <Route path="subjects" element={<MySubjects />} />
            <Route path="subjects/:id" element={<SubjectDetails />} />
            <Route path="exams" element={<StudentExams />} />
            <Route path="exams/:id" element={<ExamPage />} />
            <Route path="results" element={<Results />} />
            <Route path="attendance" element={<StudentAttendance />} />
            <Route path="leaderboard" element={<Leaderboard />} />
            <Route path="notifications" element={<StudentNotifications />} />
            <Route path="profile" element={<Profile />} />
          </Route>

          <Route
            path="/teacher"
            element={
              <ProtectedRoute allow={[ROLES.TEACHER]}>
                <DashboardLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Navigate to="dashboard" replace />} />
            <Route path="dashboard" element={<TeacherDashboard />} />
            <Route path="subjects" element={<TeacherSubjects />} />
            <Route path="lessons" element={<LessonsManagement />} />
            <Route path="exams" element={<TeacherExams />} />
            <Route path="attendance" element={<TeacherAttendance />} />
            <Route path="leaderboard" element={<Leaderboard />} />
            <Route path="announcements" element={<Announcements />} />
            <Route path="profile" element={<Profile />} />
          </Route>

          <Route
            path="/admin"
            element={
              <ProtectedRoute allow={[ROLES.ADMIN]}>
                <DashboardLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Navigate to="dashboard" replace />} />
            <Route path="dashboard" element={<AdminDashboard />} />
            <Route path="users" element={<UsersManagement />} />
            <Route path="students" element={<StudentsManagement />} />
            <Route path="teachers" element={<TeachersManagement />} />
            <Route path="subjects" element={<SubjectsManagement />} />
            <Route path="exams" element={<AdminExamsManagement />} />
            <Route path="attendance" element={<AttendanceAnalytics />} />
            <Route path="leaderboard" element={<LeaderboardControl />} />
            <Route path="notifications" element={<AdminNotifications />} />
            <Route path="settings" element={<Settings />} />
            <Route path="profile" element={<Profile />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </ToastProvider>
    </AuthProvider>
  )
}
