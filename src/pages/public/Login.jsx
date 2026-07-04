import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowLeft,
  CheckCircle2,
  LogIn,
  Shield,
  User,
  Users
} from 'lucide-react'
import { useAuth } from '../../context/AuthContext.jsx'
import { useToast } from '../../context/ToastContext.jsx'
import { Input } from '../../components/ui/Input.jsx'
import { Button } from '../../components/ui/Button.jsx'
import { ROLES } from '../../utils/constants.js'

const ROLE_HOME = {
  [ROLES.STUDENT]: '/student/dashboard',
  [ROLES.TEACHER]: '/teacher/dashboard',
  [ROLES.ADMIN]: '/admin/dashboard'
}

const DEMOS = [
  {
    email: 'student1@academy.sa',
    label: 'طالب',
    icon: User
  },
  {
    email: 'teacher1@academy.sa',
    label: 'مدرس',
    icon: Users
  },
  {
    email: 'admin@academy.sa',
    label: 'أدمن',
    icon: Shield
  }
]

export default function Login() {
  const { login, loading } = useAuth()
  const toast = useToast()
  const nav = useNavigate()

  const [form, setForm] = useState({
    email: '',
    password: ''
  })

  const [err, setErr] = useState({})

  const submit = async (event) => {
    event.preventDefault()

    const errors = {}

    if (!form.email) errors.email = 'البريد الإلكتروني مطلوب'
    if (!form.password) errors.password = 'كلمة المرور مطلوبة'

    if (Object.keys(errors).length) {
      setErr(errors)
      return
    }

    try {
      const user = await login(form.email, form.password)
      toast.success(`مرحباً ${user.name}`)
      nav(ROLE_HOME[user.role] || '/')
    } catch (error) {
      toast.error(error.message)
    }
  }

  const useDemo = (email) => {
    setForm({
      email,
      password: '123456'
    })

    setErr({})
  }

  return (
    <section className="min-h-[calc(100vh-80px)] bg-gradient-to-b from-slate-50 via-slate-100/70 to-slate-50 px-4 py-10 lg:px-6">
      <div className="container-lg">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mx-auto flex min-h-[calc(100vh-160px)] max-w-xl items-center"
        >
          <div className="w-full rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm md:p-8 lg:p-10">
            <div className="mb-8 text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-500 to-sky-600 text-white shadow-soft">
                <LogIn size={25} />
              </div>

              <h1 className="text-3xl font-extrabold text-slate-950">
                تسجيل الدخول
              </h1>

              <p className="mt-2 text-slate-600">
                ادخل بياناتك للوصول إلى حسابك داخل منصة التفوق
              </p>
            </div>

            <form onSubmit={submit} className="space-y-4">
              <Input
                label="البريد الإلكتروني"
                type="email"
                placeholder="name@academy.sa"
                value={form.email}
                error={err.email}
                onChange={(event) => {
                  setForm({ ...form, email: event.target.value })
                  setErr({ ...err, email: '' })
                }}
              />

              <Input
                label="كلمة المرور"
                type="password"
                placeholder="••••••••"
                value={form.password}
                error={err.password}
                onChange={(event) => {
                  setForm({ ...form, password: event.target.value })
                  setErr({ ...err, password: '' })
                }}
              />

              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <div className="mb-3 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-extrabold text-slate-950">
                      حسابات تجريبية
                    </p>

                    <p className="mt-0.5 text-xs text-slate-500">
                      اختر حسابًا لتجربة المنصة بسرعة
                    </p>
                  </div>

                  <span className="rounded-full bg-cyan-50 px-3 py-1 text-[11px] font-extrabold text-cyan-700 ring-1 ring-cyan-100">
                    123456
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  {DEMOS.map((demo) => {
                    const isSelected = form.email === demo.email

                    return (
                      <button
                        key={demo.email}
                        type="button"
                        onClick={() => useDemo(demo.email)}
                        className={`group flex flex-col items-center justify-center gap-2 rounded-2xl border px-3 py-3 text-center transition ${isSelected
                            ? 'border-cyan-300 bg-cyan-50 text-cyan-700 shadow-sm'
                            : 'border-slate-200 bg-white text-slate-600 hover:border-cyan-200 hover:bg-cyan-50 hover:text-cyan-700'
                          }`}
                      >
                        <span
                          className={`flex h-9 w-9 items-center justify-center rounded-xl transition ${isSelected
                              ? 'bg-cyan-600 text-white'
                              : 'bg-slate-100 text-slate-500 group-hover:bg-cyan-600 group-hover:text-white'
                            }`}
                        >
                          <demo.icon size={17} />
                        </span>

                        <span className="text-xs font-extrabold">
                          {demo.label}
                        </span>

                        {isSelected && (
                          <CheckCircle2 size={14} className="text-cyan-600" />
                        )}
                      </button>
                    )
                  })}
                </div>
              </div>

              <Button
                type="submit"
                loading={loading}
                className="w-full !bg-gradient-to-l !from-cyan-600 !to-sky-600 hover:!shadow-lg"
                icon={LogIn}
              >
                دخول إلى المنصة
              </Button>
            </form>

            <p className="mt-6 text-center text-sm text-slate-600">
              لا تملك حساب؟{' '}
              <Link
                to="/register"
                className="inline-flex items-center gap-1 font-extrabold text-cyan-700 hover:underline"
              >
                أنشئ حسابًا جديدًا
                <ArrowLeft size={14} />
              </Link>
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}