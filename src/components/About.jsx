import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'

const stats = [
  { value: '1.5+', label: 'Years Coding' },
  { value: '15+', label: 'Projects Built' },
  { value: '7+', label: 'Languages' },
  { value: '20+', label: 'Tools & Frameworks' },
]

const aboutPoints = [
  {
    emoji: '🚀',
    text: 'Developer who codes best with a cup of black coffee and an anime playing in the background.',
  },
  {
    emoji: '🌱',
    text: 'Currently growing my skills across the full stack — chasing industry standards and best practices.',
  },
  {
    emoji: '🎯',
    text: 'Goal: land my first dev job, ship real-world projects, and keep leveling up every single day.',
  },
  {
    emoji: '🎬',
    text: "Off-screen: watching anime, movies, or rewatching them because the first time didn't count.",
  },
]

export default function About() {
  const [ref, inView] = useInView()

  return (
    <section id="about" className="py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <div ref={ref} className="grid md:grid-cols-2 gap-16 items-center">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-xs font-mono text-accent mb-4 tracking-widest uppercase">About Me</p>
            <h2 className="font-display text-3xl md:text-5xl font-semibold mb-8 leading-[1.15]">
              Turning complex ideas<br />into clean code.
            </h2>
            <ul className="space-y-5">
              {aboutPoints.map((point, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -16 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.2 + i * 0.12, duration: 0.5 }}
                  className="flex items-start gap-3 text-muted leading-relaxed"
                >
                  <span className="text-lg leading-tight shrink-0">{point.emoji}</span>
                  <span>{point.text}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-2 gap-4"
          >
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.3 + i * 0.1, duration: 0.5 }}
                className="bg-surface border border-border rounded-xl p-6 hover:border-accent/40 transition-colors duration-300"
              >
                <div className="text-3xl font-bold text-accent-light mb-1">{stat.value}</div>
                <div className="text-sm text-muted">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
