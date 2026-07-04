import { Link } from 'react-router-dom'
import { ArrowLeft, CheckCircle2, LogIn } from 'lucide-react'
import { Reveal } from '../components/fx/Reveal'

export function CTASection({ stats }) {
  const totalUsers = (stats?.students || 0) + (stats?.teachers || 0)

  const benefits = [
    'لوحات منفصلة للطالب والمدرس والأدمن',
    'إدارة المواد والدروس والاختبارات',
    'متابعة الحضور والنتائج بشكل واضح',
    'تحفيز الطلاب من خلال لوحة المتصدرين'
  ]

  return (
    <section className="section !bg-slate-50">
      <div className="container-lg">
        <Reveal direction="scale">
          <div className="relative overflow-hidden rounded-[2rem] border border-slate-200 bg-slate-950 p-8 md:p-14 text-white shadow-soft">
            <div className="absolute inset-0 bg-gradient-to-l from-cyan-950/70 via-slate-950 to-slate-950" />
            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-l from-cyan-400 to-sky-500" />

            <div className="absolute -top-28 -left-28 h-80 w-80 rounded-full bg-cyan-400/10 blur-3xl" />
            <div className="absolute -bottom-28 -right-28 h-80 w-80 rounded-full bg-sky-400/10 blur-3xl" />

            <div className="relative grid lg:grid-cols-[1.2fr_0.8fr] gap-10 items-center">
              <div className="text-center lg:text-right">
                <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-white/5 px-4 py-2 text-xs font-bold text-cyan-100">
                  <span className="h-2 w-2 rounded-full bg-cyan-300" />
                  منصة التفوق لإدارة التعليم والمتابعة
                </div>

                <h2 className="text-3xl md:text-5xl font-extrabold leading-tight">
                  ابدأ تجربة تعليمية منظمة مع منصة التفوق
                </h2>

                <p className="mx-auto mt-4 max-w-2xl text-base md:text-lg leading-relaxed text-slate-300 lg:mx-0">
                  نظام يساعد المدرس أو الأكاديمية على إدارة الطلاب، المواد، الحضور،
                  الاختبارات، النتائج، ولوحة المتصدرين من مكان واحد بشكل واضح واحترافي.
                </p>

                <div className="mt-8 flex flex-wrap justify-center lg:justify-start gap-3">
                  <Link
                    to="/register"
                    className="inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-7 py-3.5 font-extrabold text-cyan-950 shadow-soft transition hover:-translate-y-0.5 hover:bg-cyan-300 hover:shadow-lg"
                  >
                    إنشاء حساب
                    <ArrowLeft size={18} />
                  </Link>

                  <Link
                    to="/login"
                    className="inline-flex items-center gap-2 rounded-xl border border-cyan-200/20 bg-white/5 px-7 py-3.5 font-extrabold text-white transition hover:-translate-y-0.5 hover:bg-white/10"
                  >
                    <LogIn size={18} />
                    تسجيل الدخول
                  </Link>
                </div>
              </div>

              <div className="rounded-3xl border border-cyan-200/15 bg-white/5 p-5 md:p-6">
                <p className="mb-4 text-sm font-extrabold text-cyan-100">
                  ما الذي توفره منصة التفوق؟
                </p>

                <div className="space-y-3">
                  {benefits.map((item) => (
                    <div key={item} className="flex items-start gap-3 text-sm md:text-base">
                      <CheckCircle2
                        className="mt-0.5 shrink-0 text-cyan-300"
                        size={18}
                      />
                      <span className="leading-relaxed text-slate-200">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-6 rounded-2xl border border-cyan-200/15 bg-slate-900/70 p-4">
                  <p className="mb-1 text-xs text-slate-400">
                    إجمالي المستخدمين الحاليين
                  </p>

                  <p className="text-3xl font-extrabold text-white">
                    {totalUsers > 0 ? totalUsers : 'جاهزة للبدء'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}