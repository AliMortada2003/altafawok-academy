import { motion } from 'framer-motion'
import { Quote, Star } from 'lucide-react'
import { RevealGroup, RevealItem } from '../components/fx/Reveal.jsx'
import { SectionHeader } from './SectionHeader.jsx'

export function TestimonialsSection() {
  const testimonials = [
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

  return (
    <section className="section !bg-slate-50 pt-0">
      <div className="container-lg">
        <SectionHeader
          badge="آراء المستخدمين"
          title="تجربة بسيطة"
          highlight="ومريحة"
          description="نماذج توضح القيمة العملية للمنصة من وجهة نظر الطالب والمدرس."
        />

        <RevealGroup stagger={0.06} className="grid md:grid-cols-3 gap-5">
          {testimonials.map((item) => (
            <RevealItem key={item.name} direction="up" className="h-full">
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ duration: 0.2 }}
                className="group relative h-full overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:border-cyan-200 hover:shadow-soft"
              >
                <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-l from-cyan-500 to-sky-500 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                <Quote
                  className="absolute top-5 left-5 text-cyan-100"
                  size={42}
                />

                <div className="relative z-10">
                  <div className="mb-4 flex gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        size={14}
                        className="text-cyan-500"
                        fill="currentColor"
                      />
                    ))}
                  </div>

                  <p className="mb-6 leading-relaxed text-slate-700">
                    {item.text}
                  </p>

                  <div className="flex items-center gap-3 border-t border-slate-100 pt-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-50 text-2xl ring-1 ring-cyan-100">
                      {item.avatar}
                    </div>

                    <div>
                      <p className="text-sm font-extrabold text-slate-950">
                        {item.name}
                      </p>

                      <p className="text-xs font-semibold text-slate-500">
                        {item.role}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  )
}