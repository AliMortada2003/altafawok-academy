import { useEffect, useState } from 'react'
import { db } from '../db/database.js'

export function useLandingData() {
    const [stats, setStats] = useState({
        students: 0,
        teachers: 0,
        subjects: 0,
        exams: 0
    })

    const [subjects, setSubjects] = useState([])

    useEffect(() => {
        const users = db.all('users') || []
        const subjectsList = db.all('subjects') || []
        const examsList = db.all('exams') || []

        setStats({
            students: users.filter((user) => user.role === 'student').length,
            teachers: users.filter((user) => user.role === 'teacher' && user.status === 'approved').length,
            subjects: subjectsList.length,
            exams: examsList.length
        })

        setSubjects(subjectsList)
    }, [])

    return { stats, subjects }
}