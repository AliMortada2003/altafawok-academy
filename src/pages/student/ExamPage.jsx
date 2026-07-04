import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { examService } from '../../services/examService.js'
import { useAuth } from '../../context/AuthContext.jsx'
import { useToast } from '../../context/ToastContext.jsx'
import { Button } from '../../components/ui/Button.jsx'
import { ProgressBar } from '../../components/ui/ProgressBar.jsx'
import { Card } from '../../components/ui/Card.jsx'
import { Clock, ChevronLeft, ChevronRight, Send, CheckCircle2, X } from 'lucide-react'
import { formatTimeLeft } from '../../utils/date.js'

export default function ExamPage() {
  const { id } = useParams()
  const { user } = useAuth()
  const toast = useToast()
  const nav = useNavigate()
  const [exam, setExam] = useState(null)
  const [attempt, setAttempt] = useState(null)
  const [answers, setAnswers] = useState({})
  const [current, setCurrent] = useState(0)
  const [timeLeft, setTimeLeft] = useState(0)
  const [submitted, setSubmitted] = useState(null)
  const [loading, setLoading] = useState(true)
  const submittingRef = useRef(false)

  useEffect(() => {
    const run = async () => {
      try {
        const data = await examService.getWithQuestions(id)
        if (!data) throw new Error('الامتحان غير موجود')
        const a = await examService.startAttempt(id, user.id)
        const startedAt = new Date(a.startedAt).getTime()
        const elapsed = Math.floor((Date.now() - startedAt) / 1000)
        const left = Math.max(0, data.duration * 60 - elapsed)
        setExam(data)
        setAttempt(a)
        setAnswers(a.answers || {})
        setTimeLeft(left)
      } catch (e) {
        toast.error(e.message)
        nav('/student/exams')
      } finally {
        setLoading(false)
      }
    }
    run()
    // eslint-disable-next-line
  }, [id])

  useEffect(() => {
    if (!exam || submitted) return
    if (timeLeft <= 0 && !submittingRef.current) {
      handleSubmit(true)
      return
    }
    const id = setInterval(() => setTimeLeft((t) => t - 1), 1000)
    return () => clearInterval(id)
    // eslint-disable-next-line
  }, [timeLeft, exam, submitted])

  const question = exam?.questions?.[current]
  const answeredCount = useMemo(
    () => exam?.questions?.filter((q) => answers[q.id] !== undefined).length || 0,
    [answers, exam]
  )
  const progressPct = exam ? Math.round((answeredCount / exam.questions.length) * 100) : 0

  const selectAnswer = (qid, idx) => {
    const next = { ...answers, [qid]: idx }
    setAnswers(next)
    examService.saveAnswer(attempt.id, qid, idx)
  }

  const handleSubmit = async (auto = false) => {
    if (submittingRef.current) return
    submittingRef.current = true
    try {
      const result = await examService.submitAttempt(attempt.id, answers)
      setSubmitted(result)
      if (auto) toast.warning('انتهى الوقت - تم التسليم تلقائياً')
      else toast.success('تم تسليم الامتحان')
    } catch (e) {
      toast.error(e.message)
      submittingRef.current = false
    }
  }

  if (loading || !exam) {
    return <div className="skeleton h-96" />
  }

  if (submitted) {
    return (
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="card p-8 text-center"
        >
          <div className="mx-auto w-20 h-20 rounded-full bg-gradient-to-br from-emerald-500 to-emerald-400 text-white flex items-center justify-center mb-5 shadow-soft">
            <CheckCircle2 size={36} />
          </div>
          <h1 className="text-3xl font-extrabold text-ink-900">تم تسليم الامتحان</h1>
          <p className="text-ink-500 mt-2">{exam.title}</p>
          <div className="mt-8 bg-gradient-to-br from-brand-50 to-accent-50 rounded-2xl p-6">
            <p className="text-sm text-ink-500">درجتك النهائية</p>
            <p className="text-5xl font-extrabold text-brand-600 mt-2">
              {submitted.score}<span className="text-2xl text-ink-400">/{submitted.totalScore}</span>
            </p>
            <p className="text-lg font-bold text-accent-600 mt-2">{submitted.percentage}%</p>
          </div>
          <div className="grid grid-cols-2 gap-3 mt-6">
            <Button variant="outline" onClick={() => nav('/student/results')}>عرض النتائج</Button>
            <Button onClick={() => nav('/student/exams')}>العودة للامتحانات</Button>
          </div>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="max-w-3xl mx-auto space-y-5">
      <div className="card p-5">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h1 className="text-xl font-extrabold text-ink-900">{exam.title}</h1>
            <p className="text-xs text-ink-500 mt-1">سؤال {current + 1} من {exam.questions.length}</p>
          </div>
          <div className={`flex items-center gap-2 px-4 py-2 rounded-2xl font-bold ${timeLeft < 60 ? 'bg-red-100 text-red-700 animate-pulse' : 'bg-brand-50 text-brand-700'}`}>
            <Clock size={18} />
            <span className="tabular-nums">{formatTimeLeft(timeLeft)}</span>
          </div>
        </div>
        <div className="mt-4">
          <div className="flex justify-between text-xs font-semibold mb-1.5">
            <span className="text-ink-500">تقدمك</span>
            <span className="text-brand-600">{answeredCount}/{exam.questions.length}</span>
          </div>
          <ProgressBar value={progressPct} showLabel={false} />
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={question.id}
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -30 }}
          transition={{ duration: 0.2 }}
        >
          <Card>
            <p className="chip bg-brand-50 text-brand-700 mb-3">سؤال {current + 1} · {question.points} درجة</p>
            <p className="text-lg font-bold text-ink-900 leading-relaxed">{question.text}</p>
            <div className="grid gap-3 mt-5">
              {question.choices.map((c, idx) => {
                const selected = answers[question.id] === idx
                return (
                  <button
                    key={idx}
                    onClick={() => selectAnswer(question.id, idx)}
                    className={`text-right p-4 rounded-2xl border-2 transition ${
                      selected
                        ? 'border-brand-500 bg-brand-50 text-brand-700 shadow-soft'
                        : 'border-ink-100 hover:border-brand-300'
                    }`}
                  >
                    <span className={`inline-flex items-center justify-center w-7 h-7 rounded-lg mr-3 font-bold ${
                      selected ? 'bg-brand-600 text-white' : 'bg-ink-100 text-ink-500'
                    }`}>
                      {['أ', 'ب', 'ج', 'د'][idx]}
                    </span>
                    {c}
                  </button>
                )
              })}
            </div>
          </Card>
        </motion.div>
      </AnimatePresence>

      <div className="flex items-center justify-between gap-3">
        <Button
          variant="outline"
          disabled={current === 0}
          onClick={() => setCurrent((c) => c - 1)}
          icon={ChevronRight}
        >
          السابق
        </Button>
        <div className="flex gap-1.5 flex-wrap justify-center max-w-md">
          {exam.questions.map((q, i) => (
            <button
              key={q.id}
              onClick={() => setCurrent(i)}
              className={`w-8 h-8 rounded-lg text-xs font-bold transition ${
                i === current ? 'bg-brand-600 text-white scale-110' :
                answers[q.id] !== undefined ? 'bg-emerald-100 text-emerald-700' : 'bg-ink-100 text-ink-500'
              }`}
            >
              {i + 1}
            </button>
          ))}
        </div>
        {current < exam.questions.length - 1 ? (
          <Button
            onClick={() => setCurrent((c) => c + 1)}
            icon={ChevronLeft}
          >
            التالي
          </Button>
        ) : (
          <Button onClick={() => handleSubmit(false)} icon={Send}>تسليم</Button>
        )}
      </div>
    </div>
  )
}
