import { useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Sidebar } from '../components/layout/Sidebar.jsx'
import { Topbar } from '../components/layout/Topbar.jsx'

const TITLES = {
  // student
  '/student/dashboard': 'الرئيسية',
  '/student/subjects': 'موادي الدراسية',
  '/student/exams': 'الامتحانات',
  '/student/results': 'نتائجي',
  '/student/attendance': 'سجل الحضور',
  '/student/leaderboard': 'لوحة المتصدرين',
  '/student/notifications': 'الإشعارات',
  '/student/profile': 'الملف الشخصي',
  // teacher
  '/teacher/dashboard': 'الرئيسية',
  '/teacher/subjects': 'موادي',
  '/teacher/lessons': 'إدارة الدروس',
  '/teacher/exams': 'إدارة الامتحانات',
  '/teacher/attendance': 'إدارة الحضور',
  '/teacher/leaderboard': 'لوحة المتصدرين',
  '/teacher/announcements': 'الإعلانات',
  '/teacher/profile': 'الملف الشخصي',
  // admin
  '/admin/dashboard': 'لوحة التحكم',
  '/admin/users': 'إدارة المستخدمين',
  '/admin/students': 'إدارة الطلاب',
  '/admin/teachers': 'إدارة المدرسين',
  '/admin/subjects': 'إدارة المواد',
  '/admin/exams': 'إدارة الامتحانات',
  '/admin/attendance': 'تحليلات الحضور',
  '/admin/leaderboard': 'لوحة المتصدرين',
  '/admin/notifications': 'الإشعارات',
  '/admin/settings': 'الإعدادات'
}

const resolveTitle = (pathname) => {
  const exact = TITLES[pathname]
  if (exact) return exact
  const key = Object.keys(TITLES).find((k) => pathname.startsWith(k))
  return key ? TITLES[key] : 'المنصة'
}

export const DashboardLayout = () => {
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const title = resolveTitle(location.pathname)

  return (
    <div className="min-h-screen flex">
      <Sidebar open={open} onClose={() => setOpen(false)} />
      <div className="flex-1 min-w-0 flex flex-col">
        <Topbar onToggleSidebar={() => setOpen((o) => !o)} title={title} />
        <main className="flex-1 p-5 lg:p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  )
}
