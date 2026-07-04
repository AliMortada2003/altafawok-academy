import { motion } from 'framer-motion'
import { Users, BookOpenText, Brain, Rocket } from 'lucide-react'
import { RevealGroup, RevealItem } from '../components/fx/Reveal.jsx'
import { SectionHeader } from './SectionHeader.jsx'

export function WorkflowSection() {
    const workflow = [
        {
            step: '01',
            title: 'إنشاء الحساب',
            desc: 'الطالب أو المدرس يدخل على حسابه حسب الصلاحيات المحددة له.',
            icon: Users
        },
        {
            step: '02',
            title: 'متابعة المحتوى',
            desc: 'الطالب يتصفح مواده ودروسه، والمدرس ينظم المحتوى بسهولة.',
            icon: BookOpenText
        },
        {
            step: '03',
            title: 'الاختبارات والنتائج',
            desc: 'حل امتحانات إلكترونية ومتابعة النتائج بشكل واضح ومنظم.',
            icon: Brain
        },
        {
            step: '04',
            title: 'تحسين المستوى',
            desc: 'متابعة الحضور، الدرجات، والترتيب لتحسين أداء الطلاب مع الوقت.',
            icon: Rocket
        }
    ]

    return (
        <section className="section bg-slate-50 pt-0">
            <div className="container-lg">
                <SectionHeader
                    badge="طريقة العمل"
                    title="من التسجيل للمتابعة"
                    highlight="في خطوات واضحة"
                    description="تجربة بسيطة للطالب والمدرس، بدون تعقيد أو تفاصيل مشتتة."
                />

                <div className="relative">
                    <div className="hidden lg:block absolute top-20 left-10 right-10 h-0.5 bg-gradient-to-l from-cyan-500 via-sky-400 to-cyan-500 opacity-25" />

                    <RevealGroup
                        stagger={0.08}
                        className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 relative"
                    >
                        {workflow.map((item) => (
                            <RevealItem key={item.step}>
                                <motion.div
                                    whileHover={{ y: -6 }}
                                    transition={{ duration: 0.2 }}
                                    className="relative z-10 h-full rounded-3xl border border-slate-200 bg-white p-6 text-center shadow-sm transition-all duration-300 hover:border-cyan-200 hover:shadow-soft group"
                                >
                                    <div className="relative mx-auto mb-5 h-20 w-20">
                                        <div className="absolute inset-0 rounded-full bg-cyan-100 blur-md opacity-80" />

                                        <div className="relative flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-cyan-500 to-sky-600 text-white shadow-soft">
                                            <item.icon size={28} />
                                        </div>

                                        <span className="absolute -top-1 -right-1 flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-slate-950 text-xs font-extrabold text-white shadow-soft">
                                            {item.step}
                                        </span>
                                    </div>

                                    <h3 className="mb-2 text-lg font-extrabold text-slate-950">
                                        {item.title}
                                    </h3>

                                    <p className="text-sm leading-relaxed text-slate-600">
                                        {item.desc}
                                    </p>

                                    <div className="mx-auto mt-5 h-1 w-10 rounded-full bg-gradient-to-l from-cyan-500 to-sky-500 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                                </motion.div>
                            </RevealItem>
                        ))}
                    </RevealGroup>
                </div>
            </div>
        </section>
    )
}