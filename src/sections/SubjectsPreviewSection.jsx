import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, BookOpenText } from 'lucide-react'
import { RevealGroup, RevealItem } from '../components/fx/Reveal.jsx'
import { SubjectIcon } from '../components/ui/SubjectIcon.jsx'
import { SectionHeader } from './SectionHeader.jsx'

export function SubjectsPreviewSection({ subjects = [] }) {
    return (
        <section className="section !bg-slate-50 pt-0">
            <div className="container-lg">
                <SectionHeader
                    badge="المواد الدراسية"
                    title="محتوى منظم"
                    highlight="حسب المواد"
                    align="start"
                    action={
                        <Link
                            to="/subjects"
                            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-extrabold text-slate-700 shadow-sm transition hover:border-cyan-200 hover:bg-cyan-50 hover:text-cyan-700"
                        >
                            عرض الكل <ArrowLeft size={16} />
                        </Link>
                    }
                />

                {subjects.length > 0 ? (
                    <RevealGroup
                        stagger={0.04}
                        className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5"
                    >
                        {subjects.slice(0, 8).map((subject) => (
                            <RevealItem key={subject.id} direction="up" className="h-full">
                                <motion.div
                                    whileHover={{ y: -6 }}
                                    transition={{ duration: 0.2 }}
                                    className="h-full"
                                >
                                    <Link
                                        to="/subjects"
                                        className="group relative block h-full overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:border-cyan-200 hover:shadow-soft"
                                    >
                                        <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-l from-cyan-500 to-sky-500 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                                        <div className="absolute -top-12 -left-12 h-32 w-32 rounded-full bg-cyan-100/70 blur-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                                        <div className="relative z-10">
                                            <div className="rounded-2xl bg-slate-50 p-3 inline-flex border border-slate-100 group-hover:border-cyan-100 group-hover:bg-cyan-50 transition">
                                                <SubjectIcon subject={subject} />
                                            </div>

                                            <h3 className="mt-5 text-lg font-extrabold text-slate-950">
                                                {subject.name}
                                            </h3>

                                            <p className="mt-1 text-xs text-slate-500">
                                                رمز المادة: {subject.code || 'غير محدد'}
                                            </p>

                                            <div className="mt-5 flex items-center justify-between">
                                                <span className="text-xs font-extrabold text-cyan-700">
                                                    استكشاف المادة
                                                </span>

                                                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-cyan-50 text-cyan-700 transition group-hover:bg-cyan-600 group-hover:text-white">
                                                    <ArrowLeft size={15} />
                                                </span>
                                            </div>
                                        </div>
                                    </Link>
                                </motion.div>
                            </RevealItem>
                        ))}
                    </RevealGroup>
                ) : (
                    <div className="rounded-3xl border border-slate-200 bg-white p-10 text-center shadow-sm">
                        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-500 to-sky-600 text-white shadow-soft">
                            <BookOpenText size={24} />
                        </div>

                        <h3 className="text-xl font-extrabold text-slate-950">
                            لا توجد مواد مضافة حاليًا
                        </h3>

                        <p className="mt-2 text-slate-600">
                            عند إضافة المواد من لوحة التحكم ستظهر هنا تلقائيًا.
                        </p>

                        <Link
                            to="/subjects"
                            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-gradient-to-l from-cyan-600 to-sky-600 px-5 py-2.5 text-sm font-extrabold text-white shadow-soft transition hover:shadow-lg"
                        >
                            الذهاب إلى المواد
                            <ArrowLeft size={16} />
                        </Link>
                    </div>
                )}
            </div>
        </section>
    )
}