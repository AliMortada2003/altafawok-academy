import { useEffect, useState } from 'react'
import { db } from '../../db/database.js'
import { HeroSection } from '../../sections/HeroSection.jsx'
import { FeaturesSection } from '../../sections/FeaturesSection.jsx'
import { WorkflowSection } from './../../sections/WorkflowSection';
import { SubjectsPreviewSection } from './../../sections/SubjectsPreviewSection';
import { TestimonialsSection } from './../../sections/TestimonialsSection';
import { CTASection } from './../../sections/CTASection';


export default function Landing() {
  const [stats, setStats] = useState({
    students: 0,
    teachers: 0,
    subjects: 0,
    exams: 0
  })

  const [subjects, setSubjects] = useState([])

  useEffect(() => {
    const users = db.all('users') || []
    const subs = db.all('subjects') || []
    const exams = db.all('exams') || []

    setStats({
      students: users.filter((user) => user.role === 'student').length,
      teachers: users.filter((user) => user.role === 'teacher' && user.status === 'approved').length,
      subjects: subs.length,
      exams: exams.length
    })

    setSubjects(subs)
  }, [])

  return (
    <div className="overflow-x-hidden">
      <HeroSection stats={stats} />
      <FeaturesSection />
      <WorkflowSection />
      <SubjectsPreviewSection subjects={subjects} />
      <TestimonialsSection />
      <CTASection stats={stats} />
    </div>
  )
}