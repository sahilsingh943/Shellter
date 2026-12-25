import { useId, useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react'
import { manifesto } from './aboutData'

const words = manifesto.text.split(' ')

function Word({ text, index, progress }: { text: string; index: number; progress: MotionValue<number> }) {
  const opacity = useTransform(progress, [index / words.length, (index + 1) / words.length], [0.2, 1])
  return <><motion.span style={{ opacity }}>{text}</motion.span>{' '}</>
}

export function Manifesto() {
  const id = useId()
  const text = useRef<HTMLParagraphElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: text, offset: ['start 0.85', 'end 0.55'] })

  return (
    <section className="about-section about-manifesto" aria-labelledby={id}>
      <h2 id={id}>{manifesto.heading}</h2>
      <p ref={text}>
        {reduced ? manifesto.text : words.map((word, index) => (
          <Word key={`${word}-${index}`} text={word} index={index} progress={scrollYProgress} />
        ))}
      </p>
    </section>
  )
}
