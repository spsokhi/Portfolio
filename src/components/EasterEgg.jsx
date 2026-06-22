import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const KONAMI = [
  'ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown',
  'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight',
  'b', 'a',
]

const SECRET = '(one day) build a GPT model that can replace my friend 😅'

export default function EasterEgg() {
  const [show, setShow] = useState(false)

  // Console easter egg
  useEffect(() => {
    const style = 'color:#fbbf24;font-size:13px;font-family:monospace;'
    // eslint-disable-next-line no-console
    console.log('%c👋 Hey, curious dev!', 'color:#f59e0b;font-size:16px;font-weight:bold;')
    // eslint-disable-next-line no-console
    console.log(`%cSecret goal: ${SECRET}`, style)
    // eslint-disable-next-line no-console
    console.log('%cPsst… try the Konami code 👀  ↑ ↑ ↓ ↓ ← → ← → b a', 'color:#666;font-size:12px;font-family:monospace;')
  }, [])

  // Konami code listener
  useEffect(() => {
    let idx = 0
    const onKey = (e) => {
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key
      if (key === KONAMI[idx]) {
        idx += 1
        if (idx === KONAMI.length) {
          setShow(true)
          idx = 0
          setTimeout(() => setShow(false), 6000)
        }
      } else {
        idx = key === KONAMI[0] ? 1 : 0
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: 60, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 60, scale: 0.9 }}
          transition={{ type: 'spring', stiffness: 260, damping: 22 }}
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[70] px-4 w-[calc(100%-2rem)] max-w-md"
        >
          <div className="relative overflow-hidden rounded-2xl border border-accent/30 bg-surface/95 backdrop-blur-md p-5 shadow-2xl shadow-accent/20">
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent to-transparent" />
            <div className="flex items-start gap-3">
              <div className="text-2xl">🎮</div>
              <div>
                <p className="text-xs font-mono text-accent uppercase tracking-widest mb-1">
                  Secret unlocked
                </p>
                <p className="text-sm text-white leading-relaxed">{SECRET}</p>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
