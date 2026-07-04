import { motion } from 'framer-motion'
import {
    BookOpenText,
    Brain,
    LineChart as LineChartIcon,
    Trophy,
    ShieldCheck,
    Layers
} from 'lucide-react'
import { SectionHeader } from './SectionHeader.jsx'
import { RevealGroup, RevealItem } from '../components/fx/Reveal.jsx'

export function FeaturesSection() {
    const features = [
        {
            icon: BookOpenText,
            title: 'تنظيم المواد والدروس',
            desc: 'إدارة واضحة للمواد والدروس بحيث الطالب يلاقي كل محتواه في مكان واحد.'
        },
        {
            icon: Brain,
            title: 'اختبارات إلكترونية',
            desc: 'إنشاء امتحانات، حل إلكتروني، نتائج فورية، وتجربة سهلة للطالب والمدرس.'
        },
        {
            icon: LineChartIcon,
            title: 'متابعة الأداء',
            desc: 'إحصائيات تساعد المدرس يعرف مستوى الطلاب ويتابع النتائج والحضور بوضوح.'
        },
        {
            icon: Trophy,
            title: 'لوحة متصدرين',
            desc: 'نظام تحفيزي يشجع الطلاب على التفاعل والمذاكرة والمنافسة بشكل إيجابي.'
        },
        {
            icon: ShieldCheck,
            title: 'صلاحيات منفصلة',
            desc: 'لوحة للطالب، لوحة للمدرس، ولوحة للأدمن مع صلاحيات واضحة لكل دور.'
        },
        {
            icon: Layers,
            title: 'جاهزة للتطوير',
            desc: 'بنية منظمة قابلة للربط بالـ Backend وإضافة مميزات جديدة بدون تعقيد.'
        }
    ]

    return (
        <section className="section bg-slate-50">
            <div className="container-lg">
                <SectionHeader
                    badge="المميزات"
                    title="كل ما تحتاجه"
                    highlight="لإدارة تعليمية أفضل"
                    description="أدوات عملية تساعد المدرس أو الأكاديمية على تنظيم العملية التعليمية من أول تسجيل الطالب حتى متابعة مستواه."
                />

                <RevealGroup
                    stagger={0.06}
                    className="grid md:grid-cols-2 lg:grid-cols-3 text-center gap-5"
                >
                    {features.map((feature) => (
                        <RevealItem key={feature.title} direction="up" className="h-full">
                            <motion.div
                                whileHover={{ y: -6 }}
                                transition={{ duration: 0.2 }}
                                className="relative h-full overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:border-cyan-200 hover:shadow-soft group"
                            >
                                <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-l from-cyan-500 to-sky-500 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                                <div className="absolute -top-12 -left-12 h-32 w-32 rounded-full bg-cyan-100/70 blur-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                                <motion.div
                                    whileHover={{ scale: 1.05 }}
                                    transition={{ duration: 0.2 }}
                                    className="relative z-10 mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-500 to-sky-600 text-white shadow-soft"
                                >
                                    <feature.icon size={22} />
                                </motion.div>

                                <h3 className="relative z-10 mb-2 text-lg font-extrabold text-slate-950">
                                    {feature.title}
                                </h3>

                                <p className="relative z-10 text-sm leading-relaxed text-slate-600">
                                    {feature.desc}
                                </p>

                                <div className="relative z-10 mt-5 flex items-center gap-2 text-xs font-bold text-cyan-700 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                                    <span className="h-1.5 w-1.5 rounded-full bg-cyan-500" />
                                    جزء أساسي داخل منصة التفوق
                                </div>
                            </motion.div>
                        </RevealItem>
                    ))}
                </RevealGroup>
            </div>
        </section>
    )
}