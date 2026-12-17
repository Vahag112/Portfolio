import { useEffect, useRef, useState } from 'react'
import './Reveal.scss'

export default function Reveal({
    children,
    delay = 0,
    className = '',
    as: Tag = 'div',
    distance = 30,
    duration = 600,
    once = false
}) {
    const ref = useRef(null)
    const hasRevealed = useRef(false)
    const [state, setState] = useState('below')

    useEffect(() => {
        const el = ref.current
        if (!el) return

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    hasRevealed.current = true
                    setState('visible')
                    if (once) observer.unobserve(entry.target)
                    return
                }

                if (once && hasRevealed.current) return

                const rootTop = entry.rootBounds ? entry.rootBounds.top : 0
                setState(entry.boundingClientRect.top < rootTop ? 'above' : 'below')
            },
            {
                threshold: 0,
                rootMargin: '0px 0px 12% 0px'
            }
        )

        observer.observe(el)
        return () => observer.disconnect()
    }, [once])

    return (
        <Tag
            ref={ref}
            data-state={state}
            className={`reveal ${className}`}
            style={{
                '--reveal-distance': `${distance}px`,
                '--reveal-duration': `${duration}ms`,
                transitionDelay: state === 'visible' ? `${delay}ms` : '0ms'
            }}
        >
            {children}
        </Tag>
    )
}