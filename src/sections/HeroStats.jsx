import { motion } from 'framer-motion'
import { GraduationCap, BookOpenText, Users } from 'lucide-react'
import { Counter } from '../components/ui/Counter'

export function HeroStats({ stats }) {
    const items = [
        {
            label: 'طالب',
            value: stats.students,
            icon: Users,
            tone: 'from-brand-500 to-brand-400'
        },
        {
            label: 'مدرس',
            value: stats.teachers,
            icon: GraduationCap,
            tone: 'from-accent-500 to-accent-400'
        },
        {
            label: 'مادة',
            value: stats.subjects,
            icon: BookOpenText,
            tone: 'from-mint-500 to-mint-400'
        }
    ]

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="grid grid-cols-3 gap-4 mt-12 max-w-md"
        >
            {items.map((item) => (
                <motion.div
                    key={item.label}
                    whileHover={{ y: -4, rotateY: 8 }}
                    style={{ transformStyle: 'preserve-3d' }}
                    className="glass p-3.5 text-center rounded-2xl"
                >
                    <div
                        className={`mx-auto w-10 h-10 rounded-xl bg-gradient-to-br ${item.tone} text-white flex items-center justify-center mb-2 shadow-neon`}
                    >
                        <item.icon size={18} />
                    </div>

                    <Counter
                        value={item.value}
                        className="text-2xl font-extrabold gradient-text-static"
                    />

                    <p className="text-[11px] font-semibold text-ink-500">
                        {item.label}
                    </p>
                </motion.div>
            ))}
        </motion.div>
    )
}