import { motion } from 'framer-motion'
import {
    Target,
    Eye,
    Users,
    Award,
    Heart,
    BookOpen,
    Trophy,
    CheckCircle2,
    GraduationCap,
    ShieldCheck,
    ClipboardCheck
} from 'lucide-react'
import { Reveal, RevealGroup, RevealItem } from '../../components/fx/Reveal.jsx'
import { Counter } from '../../components/ui/Counter.jsx'

const values = [
    {
        icon: Target,
        title: 'الرسالة',
        desc: 'توفير تجربة تعليمية منظمة تساعد المدرس والطالب والإدارة على العمل من مكان واحد.'
    },
    {
        icon: Eye,
        title: 'الرؤية',
        desc: 'بناء منصة تعليمية عربية سهلة الاستخدام، واضحة، وقابلة للتطوير حسب احتياج كل أكاديمية.'
    },
    {
        icon: Heart,
        title: 'القيم',
        desc: 'الوضوح، التنظيم، سهولة المتابعة، واحترام وقت المدرس والطالب.'
    }
]

const reasons = [
    'واجهة عربية حديثة مع دعم كامل للـ RTL.',
    'اختبارات إلكترونية بتصحيح ومتابعة للنتائج.',
    'متابعة الحضور والدرجات بشكل منظم.',
    'لوحة متصدرين تساعد على تحفيز الطلاب.',
    'لوحات منفصلة للطالب والمدرس والأدمن.',
    'تجربة مناسبة للموبايل والتابلت والكمبيوتر.'
]

const stats = [
    {
        icon: Users,
        value: 10000,
        suffix: '+',
        label: 'مستخدم مستهدف'
    },
    {
        icon: BookOpen,
        value: 500,
        suffix: '+',
        label: 'درس ومحتوى تعليمي'
    },
    {
        icon: Trophy,
        value: 150,
        suffix: '+',
        label: 'اختبار إلكتروني'
    }
]

const platformParts = [
    {
        icon: GraduationCap,
        title: 'لوحة الطالب',
        desc: 'متابعة المواد، الدروس، الاختبارات، النتائج، والترتيب.'
    },
    {
        icon: ClipboardCheck,
        title: 'لوحة المدرس',
        desc: 'إدارة المحتوى، الحضور، الامتحانات، ومتابعة الطلاب.'
    },
    {
        icon: ShieldCheck,
        title: 'لوحة الإدارة',
        desc: 'إدارة المستخدمين، المواد، التقارير، والصلاحيات.'
    }
]

export default function About() {
    return (
        <div className="overflow-x-hidden bg-slate-50">
            <section className="relative overflow-hidden px-6 py-24">
                <div className="absolute inset-0 bg-gradient-to-b from-slate-100 via-slate-50 to-slate-50" />
                <div className="absolute -top-28 -left-28 h-80 w-80 rounded-full bg-cyan-200/40 blur-3xl" />
                <div className="absolute -bottom-28 -right-28 h-80 w-80 rounded-full bg-sky-200/40 blur-3xl" />

                <div className="container-lg relative mx-auto max-w-3xl text-center">
                    <Reveal direction="scale">
                        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-200 bg-cyan-50 px-4 py-2 text-xs font-extrabold text-cyan-700">
                            <span className="h-2 w-2 rounded-full bg-cyan-500" />
                            عن منصة التفوق
                        </div>
                    </Reveal>

                    <Reveal direction="up" delay={0.1}>
                        <h1 className="text-4xl font-extrabold leading-tight text-slate-950 md:text-6xl">
                            منصة تعليمية تساعدك على{' '}
                            <span className="bg-gradient-to-l from-cyan-600 to-sky-600 bg-clip-text text-transparent">
                                تنظيم التعليم
                            </span>
                        </h1>
                    </Reveal>

                    <Reveal direction="up" delay={0.2}>
                        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-600 md:text-lg">
                            منصة التفوق تهدف إلى تسهيل إدارة العملية التعليمية للمدرس أو الأكاديمية،
                            من خلال أدوات واضحة لإدارة الطلاب، المواد، الدروس، الاختبارات،
                            الحضور، النتائج، ولوحة المتصدرين.
                        </p>
                    </Reveal>
                </div>
            </section>

            <section className="section !bg-slate-50 pt-0">
                <div className="container-lg">
                    <RevealGroup stagger={0.08} className="grid gap-5 md:grid-cols-3">
                        {values.map((item) => (
                            <RevealItem key={item.title} direction="up" className="h-full">
                                <motion.div
                                    whileHover={{ y: -6 }}
                                    transition={{ duration: 0.2 }}
                                    className="group relative h-full overflow-hidden rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition-all duration-300 hover:border-cyan-200 hover:shadow-soft"
                                >
                                    <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-l from-cyan-500 to-sky-500 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                                    <div className="absolute -top-12 -left-12 h-32 w-32 rounded-full bg-cyan-100/70 blur-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                                    <div className="relative z-10 mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-500 to-sky-600 text-white shadow-soft">
                                        <item.icon size={24} />
                                    </div>

                                    <h3 className="relative z-10 text-xl font-extrabold text-slate-950">
                                        {item.title}
                                    </h3>

                                    <p className="relative z-10 mt-2 leading-relaxed text-slate-600">
                                        {item.desc}
                                    </p>
                                </motion.div>
                            </RevealItem>
                        ))}
                    </RevealGroup>
                </div>
            </section>

            <section className="section !bg-slate-50 pt-0">
                <div className="container-lg">
                    <div className="grid items-center gap-10 lg:grid-cols-2">
                        <Reveal direction="right">
                            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-200 bg-cyan-50 px-4 py-1.5 text-xs font-extrabold text-cyan-700">
                                <span className="h-1.5 w-1.5 rounded-full bg-cyan-500" />
                                لماذا منصة التفوق؟
                            </div>

                            <h2 className="mb-6 text-3xl font-extrabold leading-tight text-slate-950 md:text-5xl">
                                تجربة تعليمية واضحة{' '}
                                <span className="bg-gradient-to-l from-cyan-600 to-sky-600 bg-clip-text text-transparent">
                                    وسهلة المتابعة
                                </span>
                            </h2>

                            <p className="mb-6 max-w-xl leading-relaxed text-slate-600">
                                المنصة مصممة لتقليل العشوائية في إدارة العملية التعليمية،
                                وتوفير تجربة مرتبة لكل طرف داخل النظام: الطالب، المدرس، والإدارة.
                            </p>

                            <ul className="space-y-4">
                                {reasons.map((reason, index) => (
                                    <motion.li
                                        key={reason}
                                        initial={{ x: 20, opacity: 0 }}
                                        whileInView={{ x: 0, opacity: 1 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: index * 0.05 }}
                                        className="flex items-start gap-3"
                                    >
                                        <span className="mt-0.5 rounded-lg bg-cyan-50 p-1.5 text-cyan-700 ring-1 ring-cyan-100">
                                            <CheckCircle2 size={16} />
                                        </span>

                                        <span className="font-medium text-slate-700">
                                            {reason}
                                        </span>
                                    </motion.li>
                                ))}
                            </ul>
                        </Reveal>

                        <Reveal direction="left">
                            <div className="relative overflow-hidden rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
                                <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-l from-cyan-500 to-sky-500" />
                                <div className="absolute -top-20 -right-20 h-60 w-60 rounded-full bg-cyan-100/70 blur-3xl" />

                                <div className="relative rounded-3xl bg-slate-950 p-7 text-white">
                                    <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-400 text-cyan-950">
                                        <Users size={30} />
                                    </div>

                                    <p className="text-4xl font-extrabold">
                                        +<Counter value={10000} />
                                    </p>

                                    <p className="mt-1 text-slate-300">
                                        متعلم ومدرس يمكن إدارتهم من خلال المنصة
                                    </p>
                                </div>

                                <div className="relative mt-4 grid grid-cols-2 gap-3">
                                    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                                        <BookOpen className="mb-2 text-cyan-700" size={22} />
                                        <p className="text-3xl font-extrabold text-slate-950">
                                            +<Counter value={500} />
                                        </p>
                                        <p className="mt-1 text-sm font-semibold text-slate-500">
                                            درس ومحتوى
                                        </p>
                                    </div>

                                    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                                        <Trophy className="mb-2 text-cyan-700" size={22} />
                                        <p className="text-3xl font-extrabold text-slate-950">
                                            +<Counter value={150} />
                                        </p>
                                        <p className="mt-1 text-sm font-semibold text-slate-500">
                                            اختبار إلكتروني
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </Reveal>
                    </div>
                </div>
            </section>

            <section className="section !bg-slate-50 pt-0">
                <div className="container-lg">
                    <Reveal direction="up" className="mx-auto mb-12 max-w-2xl text-center">
                        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-cyan-200 bg-cyan-50 px-4 py-1.5 text-xs font-extrabold text-cyan-700">
                            <span className="h-1.5 w-1.5 rounded-full bg-cyan-500" />
                            مكونات المنصة
                        </div>

                        <h2 className="text-3xl font-extrabold text-slate-950 md:text-5xl">
                            كل طرف له{' '}
                            <span className="bg-gradient-to-l from-cyan-600 to-sky-600 bg-clip-text text-transparent">
                                لوحة مناسبة
                            </span>
                        </h2>

                        <p className="mt-4 text-base leading-relaxed text-slate-600 md:text-lg">
                            المنصة لا تخلط الأدوار، كل مستخدم يدخل على تجربة مناسبة لاحتياجه.
                        </p>
                    </Reveal>

                    <RevealGroup stagger={0.08} className="grid gap-5 md:grid-cols-3">
                        {platformParts.map((part) => (
                            <RevealItem key={part.title} direction="up" className="h-full">
                                <motion.div
                                    whileHover={{ y: -6 }}
                                    transition={{ duration: 0.2 }}
                                    className="group relative h-full overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:border-cyan-200 hover:shadow-soft"
                                >
                                    <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-l from-cyan-500 to-sky-500 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                                    <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-500 to-sky-600 text-white shadow-soft">
                                        <part.icon size={24} />
                                    </div>

                                    <h3 className="text-lg font-extrabold text-slate-950">
                                        {part.title}
                                    </h3>

                                    <p className="mt-2 leading-relaxed text-slate-600">
                                        {part.desc}
                                    </p>
                                </motion.div>
                            </RevealItem>
                        ))}
                    </RevealGroup>
                </div>
            </section>
        </div>
    )
}