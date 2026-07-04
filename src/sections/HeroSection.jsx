import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
    ArrowLeft,
    Play,
    Users,
    GraduationCap,
    BookOpenText
} from 'lucide-react'
import { Counter } from '../components/ui/Counter.jsx'

const TYPING_TEXTS = [
    'إدارة تعليمية أسهل',
    'متابعة أوضح للطلاب',
    'اختبارات ونتائج منظمة',
    'تجربة تعليمية احترافية'
]

export function HeroSection({ stats }) {
    const [textIndex, setTextIndex] = useState(0)
    const [typedText, setTypedText] = useState('')
    const [isDeleting, setIsDeleting] = useState(false)
    const [isPaused, setIsPaused] = useState(false)

    useEffect(() => {
        const currentText = TYPING_TEXTS[textIndex]

        if (isPaused) {
            const pauseTimer = setTimeout(() => {
                setIsPaused(false)
                setIsDeleting(true)
            }, 1300)

            return () => clearTimeout(pauseTimer)
        }

        const timer = setTimeout(
            () => {
                if (!isDeleting) {
                    const nextText = currentText.slice(0, typedText.length + 1)
                    setTypedText(nextText)

                    if (nextText === currentText) {
                        setIsPaused(true)
                    }

                    return
                }

                const nextText = currentText.slice(0, typedText.length - 1)
                setTypedText(nextText)

                if (nextText.length === 0) {
                    setIsDeleting(false)
                    setTextIndex((prev) => (prev + 1) % TYPING_TEXTS.length)
                }
            },
            isDeleting ? 42 : 82
        )

        return () => clearTimeout(timer)
    }, [typedText, isDeleting, isPaused, textIndex])

    const statCards = [
        {
            label: 'طالب',
            value: stats?.students || 0,
            icon: Users
        },
        {
            label: 'مدرس',
            value: stats?.teachers || 0,
            icon: GraduationCap
        },
        {
            label: 'مادة',
            value: stats?.subjects || 0,
            icon: BookOpenText
        }
    ]

    return (
        <section className="relative min-h-[92vh] overflow-hidden">
            <div
                className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                style={{
                    backgroundImage: "url('/images/carousel-1.jpg')"
                }}
            />

            <div className="absolute inset-0 bg-black/45" />
            <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/35" />

            <div className="container-lg relative z-10 min-h-[92vh] px-6 py-16 lg:py-24 flex items-center">
                <div className="w-full max-w-5xl mx-auto text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.45 }}
                        className="inline-flex items-center gap-2 rounded-full border border-cyan-300/25 bg-white/10 backdrop-blur-md px-4 py-2 text-xs md:text-sm font-bold text-cyan-100"
                    >
                        <span className="h-2 w-2 rounded-full bg-cyan-300" />
                        منصة التفوق لإدارة العملية التعليمية
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.08, duration: 0.55 }}
                        className="mt-6 text-4xl md:text-5xl lg:text-7xl font-extrabold leading-tight text-white"
                    >
                        <span className="block min-h-[1.25em]">
                            {typedText}
                            <span className="inline-block mr-1 h-9 w-[3px] rounded-full bg-cyan-300 align-middle md:h-11 lg:h-14 animate-pulse" />
                        </span>

                        <span className="mt-3 block text-cyan-300">
                            مع منصة التفوق
                        </span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.16, duration: 0.55 }}
                        className="mt-6 max-w-3xl mx-auto text-base md:text-lg lg:text-xl leading-relaxed text-white/85"
                    >
                        منصة تعليمية تساعد المدرس أو الأكاديمية على إدارة الطلاب، المواد،
                        الدروس، الاختبارات، الحضور، النتائج، ولوحة المتصدرين من مكان واحد
                        بشكل منظم واحترافي.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.24, duration: 0.55 }}
                        className="mt-8 flex flex-wrap justify-center gap-3"
                    >
                        <Link
                            to="/register"
                            className="inline-flex items-center gap-2 rounded-xl bg-cyan-300 px-6 py-3.5 text-base font-extrabold text-cyan-950 shadow-lg transition hover:bg-cyan-200 hover:-translate-y-0.5"
                        >
                            ابدأ الآن
                            <ArrowLeft size={18} />
                        </Link>

                        <Link
                            to="/subjects"
                            className="inline-flex items-center gap-2 rounded-xl border border-cyan-200/30 bg-white/10 px-6 py-3.5 text-base font-bold text-white backdrop-blur-md transition hover:bg-white/15 hover:-translate-y-0.5"
                        >
                            <Play size={16} />
                            تصفّح المواد
                        </Link>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.34, duration: 0.55 }}
                        className="mt-10 grid grid-cols-3 gap-3 max-w-xl mx-auto"
                    >
                        {statCards.map((item) => (
                            <div
                                key={item.label}
                                className="rounded-2xl border border-cyan-200/20 bg-white/10 p-4 text-center backdrop-blur-md"
                            >
                                <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-300/15 text-cyan-200">
                                    <item.icon size={18} />
                                </div>

                                <Counter
                                    value={item.value}
                                    className="text-2xl md:text-3xl font-extrabold text-white"
                                />

                                <p className="mt-1 text-xs font-bold text-cyan-100">
                                    {item.label}
                                </p>
                            </div>
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    )
}