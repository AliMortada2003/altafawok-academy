import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  GraduationCap,
  User,
  Users,
  UserPlus,
  CheckCircle2
} from 'lucide-react'
import { useAuth } from '../../context/AuthContext.jsx'
import { useToast } from '../../context/ToastContext.jsx'
import { Input, Textarea } from '../../components/ui/Input.jsx'
import { Button } from '../../components/ui/Button.jsx'
import { db } from '../../db/database.js'
import { ROLES } from '../../utils/constants.js'

export default function Register() {
  const { registerStudent, registerTeacher } = useAuth()
  const toast = useToast()
  const nav = useNavigate()

  const [role, setRole] = useState(ROLES.STUDENT)
  const [subjects, setSubjects] = useState([])
  const [loading, setLoading] = useState(false)
  const [err, setErr] = useState({})

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    city: '',
    grade: 'الصف العاشر',
    bio: '',
    subjectIds: []
  })

  useEffect(() => {
    setSubjects(db.all('subjects') || [])
  }, [])

  const updateField = (key, value) => {
    setForm((current) => ({
      ...current,
      [key]: value
    }))

    setErr((current) => ({
      ...current,
      [key]: ''
    }))
  }

  const toggleSubject = (id) => {
    setForm((current) => ({
      ...current,
      subjectIds: current.subjectIds.includes(id)
        ? current.subjectIds.filter((item) => item !== id)
        : [...current.subjectIds, id]
    }))

    setErr((current) => ({
      ...current,
      subjectIds: ''
    }))
  }

  const submit = async (event) => {
    event.preventDefault()

    const errors = {}

    if (!form.name) errors.name = 'الاسم مطلوب'
    if (!form.email) errors.email = 'البريد مطلوب'
    if (!form.password || form.password.length < 6) {
      errors.password = 'كلمة المرور 6 أحرف على الأقل'
    }

    if (role === ROLES.TEACHER && form.subjectIds.length === 0) {
      errors.subjectIds = 'اختر مادة واحدة على الأقل'
    }

    if (Object.keys(errors).length) {
      setErr(errors)
      return
    }

    setLoading(true)

    try {
      if (role === ROLES.STUDENT) {
        await registerStudent(form)
        toast.success('تم إنشاء حسابك بنجاح')
        nav('/student/dashboard')
      } else {
        await registerTeacher(form)
        toast.success('تم إرسال طلبك للإدارة، سيتم إعلامك عند الاعتماد')
        nav('/login')
      }
    } catch (error) {
      toast.error(error.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="min-h-[calc(100vh-80px)] bg-gradient-to-b from-slate-50 via-slate-100/70 to-slate-50 px-4 py-10 lg:px-6">
      <div className="container-lg mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-8 text-center"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-200 bg-cyan-50 px-4 py-2 text-xs font-extrabold text-cyan-700">
            <GraduationCap size={14} />
            انضم إلى منصة التفوق
          </div>

          <h1 className="text-4xl font-extrabold text-slate-950">
            إنشاء حساب جديد
          </h1>

          <p className="mt-2 text-slate-600">
            اختر نوع الحساب وأكمل البيانات المطلوبة
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.08 }}
          className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm md:p-8"
        >
          <div className="mb-6 grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setRole(ROLES.STUDENT)}
              className={`relative overflow-hidden rounded-2xl border p-5 text-right transition ${role === ROLES.STUDENT
                ? 'border-cyan-300 bg-cyan-50 text-cyan-700 shadow-sm'
                : 'border-slate-200 bg-white text-slate-700 hover:border-cyan-200 hover:bg-cyan-50'
                }`}
            >
              {role === ROLES.STUDENT && (
                <CheckCircle2
                  size={18}
                  className="absolute left-4 top-4 text-cyan-600"
                />
              )}

              <span
                className={`mb-3 flex h-11 w-11 items-center justify-center rounded-xl ${role === ROLES.STUDENT
                  ? 'bg-cyan-600 text-white'
                  : 'bg-slate-100 text-slate-500'
                  }`}
              >
                <User size={20} />
              </span>

              <p className="font-extrabold">طالب</p>
              <p className="mt-0.5 text-xs text-slate-500">
                إنشاء فوري للحساب
              </p>
            </button>

            <button
              type="button"
              onClick={() => setRole(ROLES.TEACHER)}
              className={`relative overflow-hidden rounded-2xl border p-5 text-right transition ${role === ROLES.TEACHER
                ? 'border-cyan-300 bg-cyan-50 text-cyan-700 shadow-sm'
                : 'border-slate-200 bg-white text-slate-700 hover:border-cyan-200 hover:bg-cyan-50'
                }`}
            >
              {role === ROLES.TEACHER && (
                <CheckCircle2
                  size={18}
                  className="absolute left-4 top-4 text-cyan-600"
                />
              )}

              <span
                className={`mb-3 flex h-11 w-11 items-center justify-center rounded-xl ${role === ROLES.TEACHER
                  ? 'bg-cyan-600 text-white'
                  : 'bg-slate-100 text-slate-500'
                  }`}
              >
                <Users size={20} />
              </span>

              <p className="font-extrabold">مدرس</p>
              <p className="mt-0.5 text-xs text-slate-500">
                طلب انضمام لمراجعة الإدارة
              </p>
            </button>
          </div>

          <form onSubmit={submit} className="grid gap-4 md:grid-cols-2">
            <Input
              label="الاسم الكامل"
              value={form.name}
              error={err.name}
              onChange={(event) => updateField('name', event.target.value)}
            />

            <Input
              label="البريد الإلكتروني"
              type="email"
              value={form.email}
              error={err.email}
              onChange={(event) => updateField('email', event.target.value)}
            />

            <Input
              label="كلمة المرور"
              type="password"
              value={form.password}
              error={err.password}
              onChange={(event) => updateField('password', event.target.value)}
            />

            <Input
              label="رقم الهاتف"
              value={form.phone}
              onChange={(event) => updateField('phone', event.target.value)}
            />

            <Input
              label="المدينة"
              value={form.city}
              onChange={(event) => updateField('city', event.target.value)}
            />

            {role === ROLES.STUDENT && (
              <Input
                label="الصف الدراسي"
                value={form.grade}
                onChange={(event) => updateField('grade', event.target.value)}
              />
            )}

            {role === ROLES.TEACHER && (
              <Textarea
                label="نبذة عنك"
                value={form.bio}
                onChange={(event) => updateField('bio', event.target.value)}
                className="md:col-span-2"
              />
            )}

            <div className="md:col-span-2">
              <label className="mb-2 block text-sm font-extrabold text-slate-800">
                {role === ROLES.STUDENT
                  ? 'المواد التي ترغب في الاشتراك بها'
                  : 'المواد التي تدرّسها'}
              </label>

              <div className="grid gap-2 sm:grid-cols-2 md:grid-cols-3">
                {subjects.map((subject) => {
                  const isSelected = form.subjectIds.includes(subject.id)

                  return (
                    <button
                      key={subject.id}
                      type="button"
                      onClick={() => toggleSubject(subject.id)}
                      className={`rounded-xl border px-4 py-3 text-right text-sm font-bold transition ${isSelected
                        ? 'border-cyan-300 bg-cyan-50 text-cyan-700'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-cyan-200 hover:bg-cyan-50 hover:text-cyan-700'
                        }`}
                    >
                      <span className="flex items-center justify-between gap-2">
                        <span>{subject.name}</span>

                        {isSelected && (
                          <CheckCircle2 size={15} className="text-cyan-600" />
                        )}
                      </span>
                    </button>
                  )
                })}
              </div>

              {err.subjectIds && (
                <p className="mt-1 text-xs text-red-500">
                  {err.subjectIds}
                </p>
              )}
            </div>

            <Button
              type="submit"
              loading={loading}
              icon={UserPlus}
              className="md:col-span-2 !bg-gradient-to-l !from-cyan-600 !to-sky-600 !py-3.5 !text-base hover:!shadow-lg"
            >
              {role === ROLES.STUDENT ? 'إنشاء الحساب' : 'إرسال طلب الانضمام'}
            </Button>
          </form>

          <p className="mt-5 text-center text-sm text-slate-600">
            لديك حساب؟{' '}
            <Link
              to="/login"
              className="font-extrabold text-cyan-700 hover:underline"
            >
              سجّل الدخول
            </Link>
          </p>
        </motion.div>
      </div>
    </section>
  )
}