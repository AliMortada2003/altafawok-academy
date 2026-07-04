import {
    BookOpenText,
    Brain,
    LineChart as LineChartIcon,
    Trophy,
    ShieldCheck,
    Layers,
    Users,
    Rocket
} from 'lucide-react'

export const features = [
    {
        icon: BookOpenText,
        title: 'تنظيم المواد والدروس',
        desc: 'إدارة واضحة للمواد والدروس بحيث الطالب يلاقي كل محتواه في مكان واحد.',
        color: 'from-brand-500 to-brand-400'
    },
    {
        icon: Brain,
        title: 'اختبارات إلكترونية',
        desc: 'إنشاء امتحانات، حل إلكتروني، نتائج فورية، وتجربة سهلة للطالب والمدرس.',
        color: 'from-accent-500 to-accent-400'
    },
    {
        icon: LineChartIcon,
        title: 'متابعة الأداء',
        desc: 'إحصائيات تساعد المدرس يعرف مستوى الطلاب ويتابع النتائج والحضور بوضوح.',
        color: 'from-mint-500 to-mint-400'
    },
    {
        icon: Trophy,
        title: 'لوحة متصدرين',
        desc: 'نظام تحفيزي يشجع الطلاب على التفاعل والمذاكرة والمنافسة بشكل إيجابي.',
        color: 'from-gold-500 to-gold-400'
    },
    {
        icon: ShieldCheck,
        title: 'صلاحيات منفصلة',
        desc: 'لوحة للطالب، لوحة للمدرس، ولوحة للأدمن مع صلاحيات واضحة لكل دور.',
        color: 'from-violet-500 to-fuchsia-500'
    },
    {
        icon: Layers,
        title: 'جاهزة للتطوير',
        desc: 'بنية منظمة قابلة للربط بالـ Backend وإضافة مميزات جديدة بدون تعقيد.',
        color: 'from-brand-600 to-accent-500'
    }
]

export const workflow = [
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

export const testimonials = [
    {
        name: 'أحمد محمد',
        role: 'طالب',
        text: 'المنصة خلت متابعة الدروس والامتحانات أسهل بكتير، وكل حاجة واضحة في لوحة الطالب.',
        avatar: '👨‍🎓'
    },
    {
        name: 'أ. خالد',
        role: 'مدرس',
        text: 'إدارة الحضور والاختبارات والطلاب من مكان واحد وفرت وقت كبير في المتابعة.',
        avatar: '👨‍🏫'
    },
    {
        name: 'سارة علي',
        role: 'طالبة',
        text: 'النتائج والترتيب ساعدوني أتابع مستوايا وأعرف أركز على إيه.',
        avatar: '👩‍🎓'
    }
]