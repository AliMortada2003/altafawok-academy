export const ROLES = {
  STUDENT: 'student',
  TEACHER: 'teacher',
  ADMIN: 'admin'
}

export const ROLE_LABELS = {
  student: 'الطالب',
  teacher: 'المدرس',
  admin: 'الأدمن'
}

export const SUBJECT_SEED = [
  { name: 'اللغة العربية', color: 'from-emerald-500 to-emerald-400', icon: 'BookOpenText', code: 'ARB' },
  { name: 'الفيزياء', color: 'from-indigo-500 to-blue-500', icon: 'Atom', code: 'PHY' },
  { name: 'الكيمياء', color: 'from-fuchsia-500 to-pink-500', icon: 'FlaskConical', code: 'CHE' },
  { name: 'الأحياء', color: 'from-lime-500 to-green-500', icon: 'Leaf', code: 'BIO' },
  { name: 'البرمجة', color: 'from-sky-500 to-cyan-500', icon: 'Code2', code: 'CS' },
  { name: 'الجيولوجيا', color: 'from-amber-500 to-orange-500', icon: 'Mountain', code: 'GEO' },
  { name: 'اللغة الفرنسية', color: 'from-rose-500 to-red-500', icon: 'Languages', code: 'FR' }
]

export const ATTENDANCE_STATUS = {
  PRESENT: 'present',
  ABSENT: 'absent',
  LATE: 'late'
}

export const ATTENDANCE_LABEL = {
  present: 'حاضر',
  absent: 'غائب',
  late: 'متأخر'
}

export const TEACHER_STATUS = {
  PENDING: 'pending',
  APPROVED: 'approved',
  REJECTED: 'rejected'
}

export const TEACHER_STATUS_LABEL = {
  pending: 'قيد المراجعة',
  approved: 'معتمد',
  rejected: 'مرفوض'
}

export const NAV_STUDENT = [
  { path: '/student/dashboard', label: 'الرئيسية', icon: 'LayoutDashboard' },
  { path: '/student/subjects', label: 'موادي', icon: 'BookMarked' },
  { path: '/student/exams', label: 'الامتحانات', icon: 'FileText' },
  { path: '/student/results', label: 'النتائج', icon: 'Trophy' },
  { path: '/student/attendance', label: 'الحضور', icon: 'CalendarCheck' },
  { path: '/student/leaderboard', label: 'لوحة المتصدرين', icon: 'Medal' },
  { path: '/student/notifications', label: 'الإشعارات', icon: 'Bell' },
  { path: '/student/profile', label: 'الملف الشخصي', icon: 'UserCircle' }
]

export const NAV_TEACHER = [
  { path: '/teacher/dashboard', label: 'الرئيسية', icon: 'LayoutDashboard' },
  { path: '/teacher/subjects', label: 'موادي', icon: 'BookMarked' },
  { path: '/teacher/lessons', label: 'إدارة الدروس', icon: 'BookOpen' },
  { path: '/teacher/exams', label: 'إدارة الامتحانات', icon: 'FileText' },
  { path: '/teacher/attendance', label: 'إدارة الحضور', icon: 'CalendarCheck' },
  { path: '/teacher/leaderboard', label: 'المتصدرون', icon: 'Medal' },
  { path: '/teacher/announcements', label: 'الإعلانات', icon: 'Megaphone' },
  { path: '/teacher/profile', label: 'الملف الشخصي', icon: 'UserCircle' }
]

export const NAV_ADMIN = [
  { path: '/admin/dashboard', label: 'الرئيسية', icon: 'LayoutDashboard' },
  { path: '/admin/users', label: 'المستخدمون', icon: 'Users' },
  { path: '/admin/students', label: 'الطلاب', icon: 'GraduationCap' },
  { path: '/admin/teachers', label: 'المدرسون', icon: 'UserCog' },
  { path: '/admin/subjects', label: 'المواد', icon: 'Library' },
  { path: '/admin/exams', label: 'الامتحانات', icon: 'FileText' },
  { path: '/admin/attendance', label: 'تحليلات الحضور', icon: 'BarChart3' },
  { path: '/admin/leaderboard', label: 'لوحة المتصدرين', icon: 'Medal' },
  { path: '/admin/notifications', label: 'الإشعارات', icon: 'Bell' },
  { path: '/admin/settings', label: 'الإعدادات', icon: 'Settings' }
]
