import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import {
  GraduationCap,
  Menu,
  X,
  LayoutDashboard,
  BookOpenText,
  Info,
  LogIn,
  UserPlus,
  ShieldCheck,
  Trophy,
  ClipboardCheck,
  Mail,
  Phone
} from 'lucide-react'
import { FaWhatsapp, FaFacebookF, FaInstagram, FaTiktok } from 'react-icons/fa'
import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useAuth } from '../context/AuthContext.jsx'
import { ROLES } from '../utils/constants.js'
import { ScrollProgress } from '../components/fx/ScrollProgress.jsx'

const NAV = [
  {
    to: '/',
    label: 'الرئيسية',
    icon: LayoutDashboard
  },
  {
    to: '/about',
    label: 'عن المنصة',
    icon: Info
  },
  {
    to: '/subjects',
    label: 'المواد',
    icon: BookOpenText
  }
]

const HOME_BY_ROLE = {
  [ROLES.STUDENT]: '/student/dashboard',
  [ROLES.TEACHER]: '/teacher/dashboard',
  [ROLES.ADMIN]: '/admin/dashboard'
}

const SOCIAL_LINKS = [
  {
    label: 'واتساب',
    href: 'https://wa.me/201000000000',
    icon: FaWhatsapp
  },
  {
    label: 'فيسبوك',
    href: 'https://facebook.com',
    icon: FaFacebookF
  },
  {
    label: 'إنستجرام',
    href: 'https://instagram.com',
    icon: FaInstagram
  },
  {
    label: 'تيك توك',
    href: 'https://tiktok.com',
    icon: FaTiktok
  }
]

export const PublicLayout = () => {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { user } = useAuth()
  const location = useLocation()

  const dashboardPath = user ? HOME_BY_ROLE[user.role] || '/' : '/login'

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b ">
      <ScrollProgress />
      <motion.header
        initial={{ y: -16, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.35, ease: [0.19, 1, 0.22, 1] }}
        className={`sticky top-0 z-40 border-b transition-all duration-300 ${scrolled
          ? 'bg-slate-200 border-slate-200 shadow-soft'
          : 'bg-slate-100 border-slate-100'
          }`}
      >
        <div className="container-lg flex items-center justify-between py-4 px-6">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="relative">
              <div className="bg-gradient-to-br from-cyan-500 to-sky-600 w-11 h-11 rounded-2xl flex items-center justify-center shadow-soft group-hover:-translate-y-0.5 transition">
                <GraduationCap className="text-white" size={23} />
              </div>

              <span className="absolute -bottom-1 -left-1 w-4 h-4 rounded-full bg-cyan-400 border-2 border-white" />
            </div>

            <div>
              <p className="text-base font-extrabold text-slate-950">
                منصة التفوق
              </p>

              <p className="text-[10px] text-slate-500 font-semibold">
                إدارة تعليمية منظمة واحترافية
              </p>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-1 bg-slate-50 border border-slate-200 px-1.5 py-1.5 rounded-2xl">
            {NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `relative px-4 py-2 rounded-xl text-sm font-bold transition ${isActive
                    ? 'text-white'
                    : 'text-slate-600 hover:text-cyan-700'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {isActive && (
                      <motion.span
                        layoutId="public-nav-active"
                        className="absolute inset-0 rounded-xl bg-gradient-to-l from-cyan-600 to-sky-600 shadow-soft"
                        transition={{ type: 'spring', stiffness: 320, damping: 30 }}
                      />
                    )}

                    <span className="relative z-10 flex items-center gap-1.5">
                      <item.icon size={15} />
                      {item.label}
                    </span>
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-2">
            {user ? (
              <Link
                to={dashboardPath}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-l from-cyan-600 to-sky-600 px-5 py-2.5 text-sm font-extrabold text-white shadow-soft transition hover:-translate-y-0.5 hover:shadow-lg"
              >
                <LayoutDashboard size={17} />
                لوحة التحكم
              </Link>
            ) : (
              <>
                <Link
                  to="/login"
                  className="inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold text-slate-600 transition hover:bg-slate-100 hover:text-cyan-700"
                >
                  تسجيل الدخول
                </Link>

                <Link
                  to="/register"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-l from-cyan-600 to-sky-600 px-5 py-2.5 text-sm font-extrabold text-white shadow-soft transition hover:-translate-y-0.5 hover:shadow-lg"
                >
                  إنشاء حساب
                </Link>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={() => setOpen((current) => !current)}
            className="md:hidden p-2.5 rounded-xl text-slate-800 hover:bg-slate-100 transition"
            aria-label="فتح القائمة"
            aria-expanded={open}
          >
            <AnimatePresence mode="wait" initial={false}>
              {open ? (
                <motion.span
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.18 }}
                  className="block"
                >
                  <X size={22} />
                </motion.span>
              ) : (
                <motion.span
                  key="menu"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.18 }}
                  className="block"
                >
                  <Menu size={22} />
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.24, ease: [0.19, 1, 0.22, 1] }}
              className="md:hidden overflow-hidden border-t border-slate-200 bg-white"
            >
              <div className="p-3 space-y-2">
                {NAV.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) =>
                      `flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-bold transition ${isActive
                        ? 'bg-gradient-to-l from-cyan-600 to-sky-600 text-white shadow-soft'
                        : 'text-slate-700 hover:bg-slate-100 hover:text-cyan-700'
                      }`
                    }
                  >
                    <item.icon size={17} />
                    {item.label}
                  </NavLink>
                ))}

                <div className="pt-2">
                  {user ? (
                    <Link
                      to={dashboardPath}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-l from-cyan-600 to-sky-600 px-5 py-3 text-sm font-extrabold text-white shadow-soft transition hover:shadow-lg"
                    >
                      <LayoutDashboard size={17} />
                      لوحة التحكم
                    </Link>
                  ) : (
                    <div className="grid grid-cols-2 gap-2">
                      <Link
                        to="/login"
                        className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm font-bold text-slate-700 transition hover:bg-slate-100 hover:text-cyan-700"
                      >
                        <LogIn size={16} />
                        دخول
                      </Link>

                      <Link
                        to="/register"
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-l from-cyan-600 to-sky-600 px-4 py-3 text-sm font-extrabold text-white shadow-soft transition hover:shadow-lg"
                      >
                        <UserPlus size={16} />
                        حساب جديد
                      </Link>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
      <AnimatePresence mode="wait">
        <motion.main
          key={location.pathname}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.25, ease: [0.19, 1, 0.22, 1] }}
          className="flex-1"
        >
          <Outlet />
        </motion.main>
      </AnimatePresence>

      <footer className="relative mt-10 overflow-hidden border-t border-cyan-900/10 bg-gradient-to-b from-slate-50 to-cyan-50/60">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-l from-transparent via-cyan-400/50 to-transparent" />
        <div className="absolute -top-24 -left-24 w-72 h-72 rounded-full bg-cyan-200/40 blur-3xl" />
        <div className="absolute -bottom-24 -right-24 w-72 h-72 rounded-full bg-sky-200/50 blur-3xl" />

        <div className="container-lg px-6 py-12 relative">
          <div className="grid lg:grid-cols-[1.25fr_0.75fr_0.8fr_0.9fr] md:grid-cols-2 gap-8">
            <div>
              <div className="flex items-center gap-2.5">
                <div className="bg-gradient-to-br from-cyan-300 to-sky-500 w-10 h-10 rounded-xl flex items-center justify-center shadow-soft">
                  <GraduationCap className="text-cyan-950" size={19} />
                </div>

                <div>
                  <p className="font-extrabold text-slate-950">منصة التفوق</p>
                  <p className="text-xs text-slate-500 font-semibold">
                    منصة تعليمية عربية
                  </p>
                </div>
              </div>

              <p className="text-sm text-slate-600 mt-4 leading-relaxed max-w-md">
                منصة تساعد المدرس أو الأكاديمية على إدارة الطلاب، المواد، الدروس،
                الاختبارات، الحضور، النتائج، ولوحة المتصدرين من مكان واحد بشكل
                منظم واحترافي.
              </p>

              <div className="mt-5 flex items-center gap-2">
                {SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={social.label}
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-900/10 bg-white/80 text-cyan-800 shadow-soft transition hover:-translate-y-0.5 hover:bg-cyan-300 hover:text-cyan-950"
                  >
                    <social.icon size={18} />
                  </a>
                ))}
              </div>
            </div>

            <div>
              <p className="font-extrabold text-slate-950 mb-4">روابط سريعة</p>

              <div className="flex flex-col gap-2 text-sm">
                <Link to="/" className="text-slate-600 hover:text-cyan-700 transition">
                  الرئيسية
                </Link>

                <Link to="/about" className="text-slate-600 hover:text-cyan-700 transition">
                  عن المنصة
                </Link>

                <Link to="/subjects" className="text-slate-600 hover:text-cyan-700 transition">
                  المواد الدراسية
                </Link>

                <Link to="/login" className="text-slate-600 hover:text-cyan-700 transition">
                  تسجيل الدخول
                </Link>
              </div>
            </div>

            <div>
              <p className="font-extrabold text-slate-950 mb-4">مميزات المنصة</p>

              <div className="flex flex-col gap-3 text-sm text-slate-600">
                <div className="flex items-center gap-2">
                  <ClipboardCheck size={16} className="text-cyan-700" />
                  متابعة الحضور والنتائج
                </div>

                <div className="flex items-center gap-2">
                  <Trophy size={16} className="text-cyan-700" />
                  لوحة متصدرين تحفيزية
                </div>

                <div className="flex items-center gap-2">
                  <ShieldCheck size={16} className="text-cyan-700" />
                  صلاحيات واضحة لكل دور
                </div>
              </div>
            </div>

            <div>
              <p className="font-extrabold text-slate-950 mb-4">تواصل معنا</p>

              <div className="rounded-2xl border border-cyan-900/10 bg-white/75 p-4 shadow-soft">
                <div className="flex items-center gap-2 text-sm text-slate-600">
                  <Mail size={16} className="text-cyan-700" />
                  <span>info@altafawoq.academy</span>
                </div>

                <div className="flex items-center gap-2 text-sm text-slate-600 mt-3">
                  <Phone size={16} className="text-cyan-700" />
                  <span>+20 100 000 0000</span>
                </div>

                <p className="text-xs text-slate-400 mt-4 leading-relaxed">
                  جميع الحقوق محفوظة © {new Date().getFullYear()} منصة التفوق.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-cyan-900/10 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-slate-500">
            <p>
              صُممت لتقديم تجربة تعليمية منظمة للطالب والمدرس والإدارة.
            </p>

            <p>
              Student Dashboard · Teacher Dashboard · Admin Dashboard
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}