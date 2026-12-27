import { useState, type CSSProperties } from 'react'
import { motion } from 'motion/react'
import { GlowingEffect } from '../GlowingEffect'
import { sizes } from '../HowItWorks/howItWorksData'
import { sizeUses } from './windowsData'

/** The processor squares light up one by one the first time the cards are seen. */
export function SizeCards() {
  const [seen, setSeen] = useState(false)

  return (
    <motion.ul className="windows-sizes" data-seen={seen} viewport={{ once: true, amount: 0.4 }} onViewportEnter={() => setSeen(true)}>
      {sizes.map(({ label, cpu, ram }, index) => (
        <li key={label}>
          <GlowingEffect />
          <span className="windows-cores" aria-hidden="true">
            {Array.from({ length: 16 }, (_, core) => <i key={core} data-on={core < cpu} style={{ '--core': core } as CSSProperties} />)}
          </span>
          <h3>{label}</h3>
          <p>{cpu} CPU, {ram} GB RAM</p>
          <p>{sizeUses[index]}</p>
        </li>
      ))}
    </motion.ul>
  )
}
