import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import { skills } from '../data'

export default function Skills() {
  const [ref, inView] = useInView()

  return (
    <section id="skills" className="py-32 px-6 bg-surface/30">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="text-xs font-mono text-accent mb-4 tracking-widest uppercase">Skills</p>
          <h2 className="font-display text-3xl md:text-5xl font-semibold">Tech Stack</h2>
        </motion.div>

        <div ref={ref} className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((group, gi) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: gi * 0.08, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="bg-surface border border-border rounded-xl p-6 hover:border-accent/30 transition-colors duration-300 group"
            >
              <h3 className="text-xs font-mono text-accent uppercase tracking-widest mb-4 group-hover:text-accent-light transition-colors">
                {group.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item, ii) => (
                  <motion.span
                    key={item}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: gi * 0.08 + ii * 0.04, duration: 0.4 }}
                    className="px-2.5 py-1 text-xs rounded-md bg-bg border border-border text-white/70 hover:text-white hover:border-accent/40 transition-colors cursor-default"
                  >
                    {item}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
