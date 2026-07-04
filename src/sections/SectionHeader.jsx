import { Reveal } from '../components/fx/Reveal'

export function SectionHeader({
    badge,
    title,
    highlight,
    description,
    action,
    align = 'center'
}) {
    const isCenter = align === 'center'

    return (
        <Reveal
            direction="up"
            className={`mb-12 ${isCenter ? 'text-center mx-auto max-w-2xl' : ''}`}
        >
            <div className={action ? 'flex items-end justify-between gap-4 flex-wrap' : ''}>
                <div className={isCenter ? 'mx-auto' : ''}>
                    {badge && (
                        <div
                            className={`mb-3 inline-flex items-center gap-2 rounded-full border border-cyan-200 bg-cyan-50 px-4 py-1.5 text-xs font-extrabold tracking-wide text-cyan-700 ${
                                isCenter ? 'mx-auto' : ''
                            }`}
                        >
                            <span className="h-1.5 w-1.5 rounded-full bg-cyan-500" />
                            {badge}
                        </div>
                    )}

                    <h2 className="text-3xl md:text-5xl font-extrabold leading-tight text-slate-950">
                        {title}{' '}
                        {highlight && (
                            <span className="bg-gradient-to-l from-cyan-600 to-sky-600 bg-clip-text text-transparent">
                                {highlight}
                            </span>
                        )}
                    </h2>

                    {description && (
                        <p className="mt-4 text-base md:text-lg leading-relaxed text-slate-600">
                            {description}
                        </p>
                    )}
                </div>

                {action}
            </div>
        </Reveal>
    )
}