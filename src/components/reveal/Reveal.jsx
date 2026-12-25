import { useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'

const EASE = [0.22, 1, 0.36, 1]

// Թաքնված վիճակը՝ ըստ անիմացիայի տեսակի
const VARIANTS = {
    up: (d) => ({ y: d }),
    down: (d) => ({ y: -d }),
    left: (d) => ({ x: -d }),
    right: (d) => ({ x: d }),
    zoom: (d) => ({ y: d / 2, scale: 0.9 }),
    flip: (d) => ({ y: d, rotateX: -35, transformPerspective: 900 }),
    fade: () => ({}),
}

const VISIBLE = { x: 0, y: 0, scale: 1, rotateX: 0 }

// 100, 200 → միլիվայրկյան, 0.1, 0.3 → վայրկյան
const toSeconds = (value) => (value > 10 ? value / 1000 : value)

export default function Reveal({
    children,
    className = '',
    as = 'div',
    variant = 'up',
    delay = 0,
    distance = 30,
    duration = 0.7,
    blur = 8,
    once = true,
    hover = false,
    ...rest
}) {
    const reduceMotion = useReducedMotion()
    const [shown, setShown] = useState(false)
    const Component = motion[as]

    const offset = (VARIANTS[variant] || VARIANTS.up)(distance)

    const hidden = reduceMotion
        ? { opacity: 0 }
        : { opacity: 0, filter: `blur(${blur}px)`, ...offset }

    const visible = reduceMotion
        ? { opacity: 1 }
        : { opacity: 1, filter: 'blur(0px)', ...VISIBLE, transitionEnd: { filter: 'none' } }

    return (
        <Component
            className={className}
            initial={hidden}
            whileInView={visible}
            viewport={{ once, amount: 0.15, margin: '0px 0px -40px 0px' }}
            transition={{
                duration,
                // delay-ը միայն առաջին հայտնվելու համար է, ոչ թե hover-ի
                delay: shown ? 0 : toSeconds(delay),
                ease: EASE,
            }}
            onAnimationComplete={() => setShown(true)}
            onViewportLeave={() => !once && setShown(false)}
            whileHover={
                hover && !reduceMotion
                    ? { y: -8, scale: 1.02, transition: { duration: 0.25, ease: EASE } }
                    : undefined
            }
            {...rest}
        >
            {children}
        </Component>
    )
}

// Վերնագիրը հայտնվում է բառ առ բառ
export function RevealText({ text, as = 'h2', className = '', delay = 0, stagger = 0.08 }) {
    const reduceMotion = useReducedMotion()
    const Component = motion[as]
    const words = text.split(' ')

    return (
        <Component
            className={className}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            transition={{ delayChildren: toSeconds(delay), staggerChildren: stagger }}
            aria-label={text}
        >
            {words.map((word, i) => (
                <span key={i} aria-hidden="true">
                    <motion.span
                        style={{ display: 'inline-block' }}
                        variants={{
                            hidden: { opacity: 0, y: reduceMotion ? 0 : '0.6em' },
                            visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
                        }}
                    >
                        {word}
                    </motion.span>
                    {i < words.length - 1 && ' '}
                </span>
            ))}
        </Component>
    )
}