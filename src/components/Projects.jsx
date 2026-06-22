import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import { projects } from '../data'
import TiltCard from './TiltCard'

function ArrowIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
      <path d="M2 12L12 2M12 2H5M12 2V9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function GithubIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
    </svg>
  )
}

export default function Projects() {
  const [ref, inView] = useInView()

  const featured = projects.filter((p) => p.featured)
  const rest = projects.filter((p) => !p.featured)

  return (
    <section id="projects" className="py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="text-xs font-mono text-accent mb-4 tracking-widest uppercase">Work</p>
          <h2 className="font-display text-3xl md:text-5xl font-semibold">Projects</h2>
        </motion.div>

        <div ref={ref} className="space-y-6">
          {/* Featured — large cards */}
          <div className="grid md:grid-cols-2 gap-6">
            {featured.map((project, i) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.15, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              >
              <TiltCard
                as="article"
                className="group relative h-full bg-surface border border-border rounded-xl p-8 transition-colors duration-300 hover:border-accent/40 hover:shadow-xl hover:shadow-accent/10 flex flex-col overflow-hidden"
              >
                {/* Hover gradient accent line */}
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                {/* Hover radial glow */}
                <div className="absolute -right-20 -top-20 h-48 w-48 rounded-full bg-accent/10 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                <div className="relative flex items-start justify-between mb-6">
                  <div className="w-10 h-10 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center text-accent-light text-lg font-bold">
                    {project.title[0]}
                  </div>
                  <div className="flex gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="text-muted hover:text-white transition-colors"
                      title="View source"
                    >
                      <GithubIcon />
                    </a>
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noreferrer"
                        className="text-muted hover:text-white transition-colors"
                        title="Live demo"
                      >
                        <ArrowIcon />
                      </a>
                    )}
                  </div>
                </div>

                <h3 className="relative text-xl font-semibold mb-3 group-hover:text-accent-light transition-colors">
                  {project.title}
                </h3>
                <p className="relative text-sm text-muted leading-relaxed mb-6 flex-1">
                  {project.description}
                </p>

                <div className="relative flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-0.5 text-xs rounded-full bg-bg border border-border text-muted group-hover:border-accent/30 transition-colors"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </TiltCard>
              </motion.div>
            ))}
          </div>

          {/* Rest — compact list */}
          <div className="grid md:grid-cols-2 gap-4">
            {rest.map((project, i) => (
              <motion.article
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.3 + i * 0.1, duration: 0.6 }}
                className="group bg-surface border border-border rounded-xl p-6 hover:border-accent/40 transition-all duration-300 flex items-start gap-4"
              >
                <div className="w-8 h-8 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center text-accent-light text-sm font-bold shrink-0">
                  {project.title[0]}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-sm font-semibold group-hover:text-accent-light transition-colors truncate pr-4">
                      {project.title}
                    </h3>
                    <div className="flex gap-2 shrink-0">
                      <a href={project.github} target="_blank" rel="noreferrer" className="text-muted hover:text-white transition-colors">
                        <GithubIcon />
                      </a>
                      {project.live && (
                        <a href={project.live} target="_blank" rel="noreferrer" className="text-muted hover:text-white transition-colors">
                          <ArrowIcon />
                        </a>
                      )}
                    </div>
                  </div>
                  <p className="text-xs text-muted leading-relaxed mb-3">{project.description}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span key={tag} className="px-2 py-0.5 text-xs rounded-full bg-bg border border-border text-muted">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          {/* View all on GitHub */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.6 }}
            className="text-center pt-4"
          >
            <a
              href="https://github.com/spsokhi"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-sm text-muted hover:text-white transition-colors group"
            >
              View all projects on GitHub
              <span className="translate-x-0 group-hover:translate-x-1 transition-transform">
                <ArrowIcon />
              </span>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
