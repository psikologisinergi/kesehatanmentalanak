import { motion } from 'framer-motion'
import { CAT_COLOR } from '../lib/sdq'

export default function ScaleBar({ scale, score, delay = 0 }) {
  const cells = scale.max + 1
  const pos = ((score + 0.5) / cells) * 100
  return (
    <div className="relative py-2">
      <div className="flex h-3 overflow-hidden rounded-full">
        {scale.bands.map(([c, n], i) => <div key={i} style={{ flex: n, background: CAT_COLOR[c], opacity: 0.3 }} />)}
      </div>
      <motion.div
        className="absolute top-0.5 h-6 w-6 rounded-full border-[3px] border-white bg-ink shadow-md"
        style={{ x: '-50%' }}
        initial={{ left: '0%' }} animate={{ left: `${pos}%` }}
        transition={{ delay: 0.3 + delay, duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
      />
    </div>
  )
}
