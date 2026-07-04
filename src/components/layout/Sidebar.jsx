import { NavLink, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import * as Icons from 'lucide-react'
import { LogOut, GraduationCap } from 'lucide-react'
import { useAuth } from '../../context/AuthContext.jsx'
import {
  NAV_ADMIN,
  NAV_STUDENT,
  NAV_TEACHER,
  ROLES,
  ROLE_LABELS
} from '../../utils/constants.js'

const NAV_MAP = {
  [ROLES.STUDENT]: NAV_STUDENT,
  [ROLES.TEACHER]: NAV_TEACHER,
  [ROLES.ADMIN]: NAV_ADMIN
}

export const Sidebar = ({ open, onClose }) => {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const items = NAV_MAP[user?.role] || []

  const handleLogout = async () => {
    await logout()
    navigate('/')
  }

  return (
    <>
      {open && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-40 bg-slate-950/50 backdrop-blur-sm lg:hidden"
        />
      )}

      <motion.aside
        initial={false}
        className={`fixed right-0 top-0 z-50 flex h-screen w-72 flex-col border-l border-slate-200 bg-white shadow-soft transition-transform duration-300 lg:sticky lg:translate-x-0 lg:shadow-none ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="border-b border-slate-200 px-5 pb-4 pt-6">
          <div className="flex items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-500 to-sky-600 shadow-soft">
                <GraduationCap className="text-white" size={22} />
              </div>

              <div className="min-w-0">
                <p className="truncate text-base font-extrabold text-slate-950">
                  منصة التفوق
                </p>

                <p className="truncate text-xs font-semibold text-slate-500">
                  {ROLE_LABELS[user?.role] || 'مستخدم'}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="rounded-xl p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-950 lg:hidden"
              aria-label="إغلاق القائمة"
            >
              <Icons.X size={20} />
            </button>
          </div>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
          {items.map((item, index) => {
            const Icon = Icons[item.icon] || Icons.Circle

            return (
              <motion.div
                key={item.path}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.035 }}
              >
                <NavLink
                  to={item.path}
                  onClick={onClose}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-bold transition ${
                      isActive
                        ? 'bg-gradient-to-l from-cyan-600 to-sky-600 text-white shadow-soft'
                        : 'text-slate-600 hover:bg-slate-100 hover:text-cyan-700'
                    }`
                  }
                >
                  <Icon size={18} />
                  <span>{item.label}</span>
                </NavLink>
              </motion.div>
            )
          })}
        </nav>

        <div className="border-t border-slate-200 p-3">
          <div className="mb-2 flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500 to-sky-600 font-extrabold text-white shadow-sm">
              {user?.name?.charAt(0) || 'م'}
            </div>

            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-extrabold text-slate-900">
                {user?.name || 'مستخدم'}
              </p>

              <p className="truncate text-xs text-slate-500">
                {user?.email}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-sm font-bold text-red-500 transition hover:bg-red-50"
          >
            <LogOut size={18} />
            <span>تسجيل الخروج</span>
          </button>
        </div>
      </motion.aside>
    </>
  )
}