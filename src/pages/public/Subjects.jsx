import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowLeft,
  BookOpenText,
  Search,
  Users,
  X
} from 'lucide-react'
import { db } from '../../db/database.js'
import { Reveal, RevealGroup, RevealItem } from '../../components/fx/Reveal.jsx'

const subjectImages = {
  math: '/images/subjects/math.jpg',
  mathematics: '/images/subjects/math.jpg',
  physics: '/images/subjects/physics.jpg',
  chemistry: '/images/subjects/chemistry.jpg',
  biology: '/images/subjects/biology.jpg',
  english: '/images/subjects/english.jpg',
  arabic: '/images/subjects/arabic.jpg',
  history: '/images/subjects/history.jpg',
  geography: '/images/subjects/geography.jpg'
}

function getSubjectImage(subject) {
  if (subject.imageUrl) return subject.imageUrl
  if (subject.image) return subject.image
  if (subject.coverImage) return subject.coverImage

  const code = subject.code?.toLowerCase()
  const name = subject.name?.toLowerCase()

  return (
    subjectImages[code] ||
    subjectImages[name] ||
    '/images/carousel-1.jpg'
  )
}

export default function Subjects() {
  const [subjects, setSubjects] = useState([])
  const [query, setQuery] = useState('')

  useEffect(() => {
    const subs = db.all('subjects') || []
    const lessons = db.all('lessons') || []
    const users = db.all('users') || []

    const mappedSubjects = subs.map((subject) => ({
      ...subject,
      imageUrl: getSubjectImage(subject),
      lessonsCount: lessons.filter((lesson) => lesson.subjectId === subject.id).length,
      studentsCount: users.filter(
        (user) =>
          user.role === 'student' &&
          user.subjectIds?.includes(subject.id)
      ).length
    }))

    setSubjects(mappedSubjects)
  }, [])

  const normalizedQuery = query.trim().toLowerCase()

  const filteredSubjects = subjects.filter((subject) => {
    const name = subject.name?.toLowerCase() || ''
    const code = subject.code?.toLowerCase() || ''
    const description = subject.description?.toLowerCase() || ''

    return (
      name.includes(normalizedQuery) ||
      code.includes(normalizedQuery) ||
      description.includes(normalizedQuery)
    )
  })

  return (
    <div className="overflow-x-hidden bg-slate-50">
      <section className="relative overflow-hidden px-6 py-20">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-100 via-slate-50 to-slate-50" />
        <div className="absolute -top-28 -left-28 h-80 w-80 rounded-full bg-cyan-200/40 blur-3xl" />
        <div className="absolute -bottom-28 -right-28 h-80 w-80 rounded-full bg-sky-200/40 blur-3xl" />

        <div className="container-lg relative mx-auto max-w-3xl text-center">
          <Reveal direction="scale">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-200 bg-cyan-50 px-4 py-2 text-xs font-extrabold text-cyan-700">
              <span className="h-2 w-2 rounded-full bg-cyan-500" />
              {subjects.length} مادة دراسية
            </div>
          </Reveal>

          <Reveal direction="up" delay={0.1}>
            <h1 className="text-4xl font-extrabold leading-tight text-slate-950 md:text-6xl">
              اكتشف مواد{' '}
              <span className="bg-gradient-to-l from-cyan-600 to-sky-600 bg-clip-text text-transparent">
                منصة التفوق
              </span>
            </h1>
          </Reveal>

          <Reveal direction="up" delay={0.2}>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-600 md:text-lg">
              تصفّح المواد المتاحة، تابع عدد الدروس والطلاب، واختر المسار المناسب
              لبدء تجربة تعليمية منظمة وواضحة.
            </p>
          </Reveal>

          <Reveal direction="up" delay={0.3}>
            <div className="relative mx-auto mt-8 max-w-md">
              <Search
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400"
                size={18}
              />

              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="ابحث عن مادة..."
                className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3.5 pr-11 text-sm font-semibold text-slate-800 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-cyan-300 focus:ring-4 focus:ring-cyan-100"
              />

              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="absolute left-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-xl text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
                  aria-label="مسح البحث"
                >
                  <X size={16} />
                </button>
              )}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="px-6 pb-24">
        <div className="container-lg">
          {filteredSubjects.length > 0 ? (
            <RevealGroup
              stagger={0.05}
              className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
            >
              {filteredSubjects.map((subject) => (
                <RevealItem key={subject.id} direction="up" className="h-full">
                  <div className="group relative h-full overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-cyan-200 hover:shadow-soft">
                    <div className="relative h-48 overflow-hidden bg-slate-100">
                      <img
                        src={subject.imageUrl}
                        alt={subject.name}
                        loading="lazy"
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                        onError={(event) => {
                          event.currentTarget.src = '/images/subjects/default.jpg'
                        }}
                      />

                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-950/10 to-transparent" />

                      <div className="absolute right-4 top-4 rounded-full border border-white/20 bg-white/90 px-3 py-1 text-xs font-extrabold text-cyan-700 shadow-sm">
                        {subject.code || 'مادة'}
                      </div>

                      <div className="absolute bottom-4 right-4 left-4">
                        <h3 className="text-2xl font-extrabold text-white">
                          {subject.name}
                        </h3>
                      </div>
                    </div>

                    <div className="p-6">
                      <p className="line-clamp-2 min-h-[3rem] text-sm leading-relaxed text-slate-600">
                        {subject.description || 'مادة تعليمية منظمة داخل منصة التفوق.'}
                      </p>

                      <div className="mt-5 grid grid-cols-2 gap-3">
                        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3">
                          <div className="flex items-center gap-2.5">
                            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-50 text-cyan-700 ring-1 ring-cyan-100">
                              <BookOpenText size={15} />
                            </div>

                            <div>
                              <p className="text-[11px] font-bold text-slate-500">
                                الدروس
                              </p>
                              <p className="text-base font-extrabold text-slate-950">
                                {subject.lessonsCount}
                              </p>
                            </div>
                          </div>
                        </div>

                        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3">
                          <div className="flex items-center gap-2.5">
                            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-50 text-cyan-700 ring-1 ring-cyan-100">
                              <Users size={15} />
                            </div>

                            <div>
                              <p className="text-[11px] font-bold text-slate-500">
                                الطلاب
                              </p>
                              <p className="text-base font-extrabold text-slate-950">
                                {subject.studentsCount}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>

                      <Link
                        to="/register"
                        className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-l from-cyan-600 to-sky-600 px-5 py-3 text-sm font-extrabold text-white shadow-soft transition hover:shadow-lg"
                      >
                        اشترك الآن
                        <ArrowLeft size={16} />
                      </Link>
                    </div>
                  </div>
                </RevealItem>
              ))}
            </RevealGroup>
          ) : (
            <div className="mx-auto max-w-xl rounded-3xl border border-slate-200 bg-white p-10 text-center shadow-sm">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-500 to-sky-600 text-white shadow-soft">
                <BookOpenText size={24} />
              </div>

              <h3 className="text-xl font-extrabold text-slate-950">
                لا توجد مواد مطابقة للبحث
              </h3>

              <p className="mt-2 text-slate-600">
                جرّب البحث باسم مختلف أو امسح كلمة البحث لعرض كل المواد.
              </p>

              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="mt-5 rounded-xl bg-cyan-600 px-5 py-2.5 text-sm font-extrabold text-white transition hover:bg-cyan-700"
                >
                  عرض كل المواد
                </button>
              )}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}